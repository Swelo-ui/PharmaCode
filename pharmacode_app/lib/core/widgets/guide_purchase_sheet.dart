import 'package:flutter/material.dart';
import '../../services/auth_service.dart';
import '../../services/pdf_service.dart';
import '../../widgets/student_reviews_section.dart';
import '../billing/in_app_purchase_service.dart';
import '../../screens/notes/secure_pdf_reader_screen.dart';
import 'prebook_vip_sheet.dart';

/// Classplus-Style Modal Sheet for Purchasing Individual Premium Study Guides
/// Requires Firebase Auth login before purchase so entitlements are permanently tied to account.
class GuidePurchaseSheet extends StatefulWidget {
  final AdminPdfItem pdfItem;

  const GuidePurchaseSheet({
    super.key,
    required this.pdfItem,
  });

  static Future<void> show(BuildContext context, AdminPdfItem pdfItem) async {
    if (pdfItem.playProductId == PlayProducts.guideGpatPharmacologyReview ||
        pdfItem.id == 'pdf-gpat-pharmacology-kit') {
      await StudentReviewsSection.showSubmitReviewSheet(
        context,
        unlockBannerText:
            'Submit a quick honest review below to unlock the GPAT Pharmacology Quick Revision Kit (30 Pages) immediately!',
      );
      return;
    }
    return showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) => GuidePurchaseSheet(pdfItem: pdfItem),
    );
  }

  @override
  State<GuidePurchaseSheet> createState() => _GuidePurchaseSheetState();
}

class _GuidePurchaseSheetState extends State<GuidePurchaseSheet> {
  final AuthService _auth = AuthService();
  final InAppPurchaseService _billing = InAppPurchaseService.instance;

  bool _isSigningIn = false;

  @override
  void initState() {
    super.initState();
    // Register product ID in billing client
    if (widget.pdfItem.playProductId.isNotEmpty) {
      _billing.registerProductIds([widget.pdfItem.playProductId]);
    }
    _billing.purchaseStatusMessage.addListener(_onBillingStatusMessage);
  }

  @override
  void dispose() {
    _billing.purchaseStatusMessage.removeListener(_onBillingStatusMessage);
    super.dispose();
  }

  void _onBillingStatusMessage() {
    final msg = _billing.purchaseStatusMessage.value;
    if (msg != null && mounted) {
      final isSuccess = msg.contains('successful') ||
          msg.contains('restored') ||
          msg.contains('unlocked');
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(msg, style: const TextStyle(fontFamily: 'Nunito', fontWeight: FontWeight.w700)),
          backgroundColor: isSuccess ? const Color(0xFF059669) : const Color(0xFF1E293B),
          behavior: SnackBarBehavior.floating,
        ),
      );
    }
  }

  void _onBuyPressed() async {
    // 1. Enforce compulsory authentication
    if (!_auth.isLoggedIn) {
      _promptLogin();
      return;
    }

    // 2. Launch Google Play Billing flow
    final productId = widget.pdfItem.playProductId.isNotEmpty
        ? widget.pdfItem.playProductId
        : 'guide_vip_${widget.pdfItem.id}';

    await _billing.buyProductById(productId);
  }

  void _promptLogin() async {
    setState(() => _isSigningIn = true);
    try {
      final cred = await _auth.signInWithGoogle();
      if (cred != null && mounted) {
        // Sync entitlements for the new login
        await _billing.syncUserEntitlements(
          cred.user?.uid ?? '',
          email: cred.user?.email,
        );
        if (!mounted) return;
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Logged in as ${_auth.displayName}. Ready to unlock guide!'),
            backgroundColor: const Color(0xFF059669),
          ),
        );
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Login cancelled or failed: $e'),
            backgroundColor: Colors.redAccent,
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _isSigningIn = false);
    }
  }

  void _openSecureReader() {
    final nav = Navigator.of(context, rootNavigator: true);
    Navigator.of(context).pop();
    nav.push(
      MaterialPageRoute(
        builder: (_) => SecurePdfReaderScreen(pdfItem: widget.pdfItem),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final productId = widget.pdfItem.playProductId.isNotEmpty
        ? widget.pdfItem.playProductId
        : 'guide_vip_${widget.pdfItem.id}';

    final priceStr = _billing.getProductPrice(productId, fallback: '₹${widget.pdfItem.priceRupees}');

    return ValueListenableBuilder<Set<String>>(
      valueListenable: _billing.unlockedNotifier,
      builder: (context, _, _) {
        final isUnlocked = _billing.isUnlocked(productId);
        return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
      ),
      padding: EdgeInsets.only(
        top: 12,
        left: 20,
        right: 20,
        bottom: (MediaQuery.of(context).viewInsets.bottom > MediaQuery.of(context).viewPadding.bottom
                ? MediaQuery.of(context).viewInsets.bottom
                : MediaQuery.of(context).viewPadding.bottom) +
            24,
      ),
      child: ConstrainedBox(
        constraints: BoxConstraints(
          maxHeight: MediaQuery.of(context).size.height * 0.88,
        ),
        child: SingleChildScrollView(
          physics: const ClampingScrollPhysics(parent: AlwaysScrollableScrollPhysics()),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
          // Drag handle
          Center(
            child: Container(
              width: 44,
              height: 4,
              decoration: BoxDecoration(
                color: Colors.grey.shade300,
                borderRadius: BorderRadius.circular(4),
              ),
            ),
          ),
          const SizedBox(height: 16),

          // Header with Badge
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    colors: [Color(0xFFD97706), Color(0xFFF59E0B)],
                  ),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.workspace_premium_rounded, color: Colors.white, size: 14),
                    SizedBox(width: 4),
                    Text(
                      'PREMIUM STUDY GUIDE',
                      style: TextStyle(
                        fontFamily: 'Nunito',
                        fontSize: 10,
                        fontWeight: FontWeight.w900,
                        color: Colors.white,
                        letterSpacing: 0.8,
                      ),
                    ),
                  ],
                ),
              ),
              const Spacer(),
              IconButton(
                icon: const Icon(Icons.close_rounded, color: Color(0xFF64748B), size: 20),
                onPressed: () => Navigator.pop(context),
              ),
            ],
          ),

          const SizedBox(height: 8),

          // Title & Subject Code
          Text(
            widget.pdfItem.title,
            style: const TextStyle(
              fontFamily: 'Nunito',
              fontSize: 18,
              fontWeight: FontWeight.w800,
              color: Color(0xFF0F172A),
              height: 1.25,
            ),
          ),
          const SizedBox(height: 6),
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                decoration: BoxDecoration(
                  color: const Color(0xFF1E3A8A).withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  widget.pdfItem.subjectCode,
                  style: const TextStyle(
                    fontFamily: 'JetBrains Mono',
                    fontSize: 11,
                    fontWeight: FontWeight.bold,
                    color: Color(0xFF1E3A8A),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Text(
                'Sem ${widget.pdfItem.semester} • ${widget.pdfItem.unit}',
                style: const TextStyle(
                  fontFamily: 'Nunito',
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: Color(0xFF64748B),
                ),
              ),
              const Spacer(),
              Text(
                '${widget.pdfItem.pages} Pages • ${widget.pdfItem.fileSize}',
                style: const TextStyle(
                  fontFamily: 'Nunito',
                  fontSize: 11,
                  fontWeight: FontWeight.w600,
                  color: Color(0xFF94A3B8),
                ),
              ),
            ],
          ),

          const SizedBox(height: 16),

          // Price & Security Highlight Box
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF0F172A), Color(0xFF1E293B)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Row(
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'Google Play One-Time Purchase',
                      style: TextStyle(
                        fontFamily: 'Nunito',
                        fontSize: 11,
                        fontWeight: FontWeight.w600,
                        color: Color(0xFF94A3B8),
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      priceStr,
                      style: const TextStyle(
                        fontFamily: 'Nunito',
                        fontSize: 24,
                        fontWeight: FontWeight.w900,
                        color: Colors.white,
                      ),
                    ),
                  ],
                ),
                const Spacer(),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  decoration: BoxDecoration(
                    color: const Color(0xFF10B981).withValues(alpha: 0.2),
                    borderRadius: BorderRadius.circular(10),
                    border: Border.all(color: const Color(0xFF10B981).withValues(alpha: 0.4)),
                  ),
                  child: const Row(
                    children: [
                      Icon(Icons.verified_user_rounded, color: Color(0xFF10B981), size: 14),
                      SizedBox(width: 4),
                      Text(
                        'Lifetime Access',
                        style: TextStyle(
                          fontFamily: 'Nunito',
                          fontSize: 11,
                          fontWeight: FontWeight.w800,
                          color: Color(0xFF10B981),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 16),

          // VIP Pass Upsell Banner (Unlocks both PV + RA + all future notes + 100% Ad-Free for ₹499)
          InkWell(
            onTap: () {
              final rootCtx = Navigator.of(context, rootNavigator: true).context;
              Navigator.pop(context);
              showPreBookVipSheet(rootCtx);
            },
            borderRadius: BorderRadius.circular(12),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
              decoration: BoxDecoration(
                color: const Color(0xFFFEF3C7),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: const Color(0xFFFDE68A)),
              ),
              child: Row(
                children: [
                  const Icon(Icons.stars_rounded, color: Color(0xFFD97706), size: 20),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: const [
                        Text(
                          'Unlock ALL Guides + 100% Ad-Free with ₹499 VIP Pass',
                          style: TextStyle(
                            fontFamily: 'Nunito',
                            fontSize: 12,
                            fontWeight: FontWeight.w800,
                            color: Color(0xFF92400E),
                          ),
                        ),
                        Text(
                          'Unlocks PV (₹49) + RA (₹99) + Pharma Kit (₹149) + all notes 100% ad-free!',
                          style: TextStyle(
                            fontFamily: 'Nunito',
                            fontSize: 10.5,
                            fontWeight: FontWeight.w600,
                            color: Color(0xFFB45309),
                          ),
                        ),
                      ],
                    ),
                  ),
                  const Icon(Icons.arrow_forward_ios_rounded, color: Color(0xFFD97706), size: 12),
                ],
              ),
            ),
          ),

          const SizedBox(height: 16),
          _buildCurriculumBreakdown(),
          _buildFeatureRow(Icons.offline_pin_rounded, 'Zero-Data In-App Offline Reading', 'Save securely in private storage and read anywhere with zero mobile data.'),
          _buildFeatureRow(Icons.workspace_premium_rounded, 'Verified Industry Curriculum', 'Curated by experienced pharma professionals matching MNC interview standards.'),
          _buildFeatureRow(Icons.devices_rounded, 'Permanent Account Binding', 'Bound to your Google account — stays active after app reinstalls.'),

          const SizedBox(height: 16),

          // Login requirement status banner
          if (!_auth.isLoggedIn)
            Container(
              margin: const EdgeInsets.only(bottom: 14),
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: const Color(0xFFEFF6FF),
                border: Border.all(color: const Color(0xFFBFDBFE)),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Row(
                children: [
                  const Icon(Icons.account_circle_outlined, color: Color(0xFF2563EB), size: 20),
                  const SizedBox(width: 10),
                  const Expanded(
                    child: Text(
                      'Account required: Sign in so your purchased guide remains permanently linked.',
                      style: TextStyle(
                        fontFamily: 'Nunito',
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                        color: Color(0xFF1E40AF),
                      ),
                    ),
                  ),
                ],
              ),
            ),

          // Main Action Button
          if (isUnlocked)
            SizedBox(
              width: double.infinity,
              height: 50,
              child: ElevatedButton.icon(
                onPressed: _openSecureReader,
                icon: const Icon(Icons.menu_book_rounded, color: Colors.white, size: 18),
                label: const Text(
                  'Already Unlocked · Open Secure Reader',
                  style: TextStyle(fontFamily: 'Nunito', fontSize: 14, fontWeight: FontWeight.w800),
                ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF059669),
                  foregroundColor: Colors.white,
                  elevation: 0,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                ),
              ),
            )
          else if (!_auth.isLoggedIn)
            SizedBox(
              width: double.infinity,
              height: 50,
              child: ElevatedButton.icon(
                onPressed: _isSigningIn ? null : _promptLogin,
                icon: _isSigningIn
                    ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                    : const Icon(Icons.login_rounded, color: Colors.white, size: 18),
                label: Text(
                  _isSigningIn ? 'Connecting Account...' : 'Sign in with Google to Purchase',
                  style: const TextStyle(fontFamily: 'Nunito', fontSize: 14, fontWeight: FontWeight.w800),
                ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF1E3A8A),
                  foregroundColor: Colors.white,
                  elevation: 0,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                ),
              ),
            )
          else
            ValueListenableBuilder<bool>(
              valueListenable: _billing.isPurchasingNotifier,
              builder: (context, isPurchasing, _) {
                return SizedBox(
                  width: double.infinity,
                  height: 50,
                  child: ElevatedButton.icon(
                    onPressed: isPurchasing ? null : _onBuyPressed,
                    icon: isPurchasing
                        ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                        : const Icon(Icons.shopping_bag_outlined, color: Colors.white, size: 18),
                    label: Text(
                      isPurchasing ? 'Processing with Google Play...' : 'Unlock via Google Play ($priceStr)',
                      style: const TextStyle(fontFamily: 'Nunito', fontSize: 14, fontWeight: FontWeight.w800),
                    ),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF1E3A8A),
                      foregroundColor: Colors.white,
                      elevation: 0,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                    ),
                  ),
                );
              },
            ),

          const SizedBox(height: 10),

          // Restore Purchases (Official Google Play Requirement)
          Center(
            child: ValueListenableBuilder<bool>(
              valueListenable: _billing.isPurchasingNotifier,
              builder: (context, isPurchasing, _) {
                return TextButton(
                  onPressed: isPurchasing ? null : () => _billing.restorePurchases(),
                  child: Text(
                    isPurchasing ? 'Checking Google Play...' : 'Restore Purchases',
                    style: const TextStyle(
                      fontFamily: 'Nunito',
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF64748B),
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    ),
  ),
);
      },
    );
  }

  Widget _buildCurriculumBreakdown() {
    final isPv = widget.pdfItem.id == 'pdf-pv-guide' || widget.pdfItem.playProductId == PlayProducts.guidePvInterview;
    final isRa = widget.pdfItem.id == 'pdf-ra-guide' || widget.pdfItem.playProductId == PlayProducts.guideRaDossier;
    final isInterview = widget.pdfItem.id == 'pdf-pharma-interview-guide' ||
        widget.pdfItem.playProductId == PlayProducts.guidePharmaInterview ||
        widget.pdfItem.playProductId == PlayProducts.guidePharmaInterviewAlias;
    final isCdm = widget.pdfItem.id == 'pdf-cdm-guide' ||
        widget.pdfItem.playProductId == PlayProducts.guideCdmManual ||
        widget.pdfItem.playProductId == PlayProducts.guideCdmManualAlias;
    final isQa = widget.pdfItem.id == 'pdf-qa-qms-guide' ||
        widget.pdfItem.id == 'pdf-qa-qms-mastery-kit' ||
        widget.pdfItem.playProductId == PlayProducts.guideQaQmsMastery ||
        widget.pdfItem.playProductId == PlayProducts.guideQaQmsMasteryAlias;

    if (!isPv && !isRa && !isInterview && !isCdm && !isQa) return const SizedBox.shrink();

    final title = isPv
        ? '15 Core Modules & Topics Included:'
        : isRa
            ? '20 Structured Dossier Sections Included:'
            : isCdm
                ? '13 Chapters & 4 Appendices Included:'
                : isQa
                    ? '14 Chapters, 8 Visuals & 5 Forms Included:'
                    : '11 Sections · 200+ Q&A Included:';

    final items = isPv
        ? [
            'PV Fundamentals, Key Terminology & Industry Scope',
            'Global (WHO, FDA, EMA) & Indian CDSCO Regulations',
            'ICSR Complete Lifecycle & Case Processing Workflow',
            'The 4 Minimum Mandatory Reportability Criteria',
            'MedDRA Hierarchy Coding & WHODrug Concepts',
            'Causality Assessment: WHO-UMC & Naranjo Algorithms',
            'Signal Detection, Management & Validation Flowcharts',
            'Periodic Aggregate Reports: PSUR, PBRER & DSUR',
            'Risk Management Plans (RMP) & REMS Strategies',
            'Good Pharmacovigilance Practices (GVP) Modules',
            'Industry Safety Databases (Argus Safety & ArisGlobal)',
            'Top Behavioral & HR Interview Questions',
            'Model Technical Interview Q&A with In-Depth Answers',
            'Practical Scenario-Based Case Studies & Narratives',
            'ATS-Optimized Resume Tips & Quick Revision Cheat Sheet',
          ]
        : isRa
            ? [
                'What is Regulatory Affairs & Industry Scope',
                'Day-to-Day Role of the RA Professional',
                'Global Regulatory Agencies (USFDA, EMA, MHRA, PMDA)',
                'India Spotlight: CDSCO Structure, DCGI & 2026 Status',
                'Drug Master File (DMF Types I-V & Open/Closed Parts)',
                'Common Technical Document (ICH M4 CTD Triangle)',
                'CTD Modules 1 to 5 Comprehensive Breakdown',
                'eCTD Electronic Submissions, XML Backbone & Lifecycle',
                'US New Drug Application (NDA Review Pathways)',
                'IND, ANDA (Generic Hatch-Waxman) & BLA (Biologics)',
                'EU Marketing Authorisation (Centralised, MRP, DCP)',
                'Side-by-Side Matrix: USFDA vs EMA vs CDSCO',
                'Lifecycle Variations, Post-Approval Changes & Annual Reports',
                'RA Salary Growth Ladder & Hiring Companies Map',
                'Top 10 Real Interview Questions with Model Answers',
                'Tricky Confusions: CTD vs eCTD, NDA vs MAA Solved',
                'Comprehensive Regulatory Acronym & Abbreviation Glossary',
              ]
            : isCdm
                ? [
                    '01 Foundations of CDM & Lifecycle Overview',
                    '02 Data Management Plan (DMP) Governance',
                    '03 CRF & eCRF Design & Validation Workflow',
                    '04 Clinical Data Standards (CDASH, SDTM, ADaM)',
                    '05 Automated Validation & Edit Check Specs',
                    '06 Discrepancy & Query Management Lifecycle',
                    '07 Safety vs Clinical SAE Reconciliation',
                    '08 Medical Coding: MedDRA & WHO Drug Dictionary',
                    '09 External Data: Labs, ePRO & Wearables DTA',
                    '10 Risk-Based Quality Management (RBQM & QTLs)',
                    '11 Database Lock, Soft Lock & Controlled Unlock',
                    '12 Technology Stack: EDC, CTMS & RTSM Systems',
                    '13 Quality Systems, Sponsor Audits & Inspections',
                    'Appendix A: CDM Roles & RACI Matrix',
                    'Appendix B: Alphabetical Glossary of 40+ Terms',
                    'Appendix C: Sample DMP Table of Contents',
                    'Appendix D: Quality Metrics Study Dashboard',
                  ]
                : isQa
                    ? [
                        '01 QA vs QC vs Production & Plant Reporting Hierarchy',
                        '02 GMP, cGMP & Revised Schedule M 2023/2024 Rules',
                        '03 Pharmaceutical Quality System (ICH Q10 Lifecycle)',
                        '04 Deviations & Incidents (Minor/Major/Critical & SOP)',
                        '05 CAPA & Root Cause Analysis (6M Fishbone & 5-Why)',
                        '06 Change Control Management & Impact Assessment',
                        '07 OOS, OOT & OOC Investigation (FDA 2022 Decision Tree)',
                        '08 Data Integrity, ALCOA+ & 21 CFR Part 11 Audit Trails',
                        '09 IPQA in Action: Line Clearance, AQL Sampling & Checks',
                        '10 Validation & Qualification (URS to PQ V-Model & Cleaning)',
                        '11 Market Complaints & Product Recall (Class I-III CDSCO)',
                        '12 Audit Facing & US FDA Form 483 Response Roadmap',
                        '13 Top 30 Technical QA/QC Interview Q&A with Keywords',
                        '14 One-Page Industrial Cheat Sheet & Quick Revision',
                        '8 Technical Visuals (OOS Tree, ALCOA+ Wheel, RCA 6M)',
                        '5 Industrial Forms (Deviation, CAPA, Change Control, Line Clearance)',
                      ]
                    : [
                    '01 Introduction: QA vs QC vs Production',
                    '02 HR Interview Model Q&A (STAR Technique)',
                    '03 Production Questions & Granulation Flow',
                    '04 QA: Deviation, CAPA, OOS & Change Control',
                    '05 QC: HPLC, Dissolution & Stability Studies',
                    '06 Scenario Answers for Real Plant Situations',
                    '07 Short Notes: GMP, GLP, GDP & Cleanroom Grades',
                    '08 65+ Full Forms Grouped for Memory',
                    '09 Rapid Revision One-Line Night-Before Notes',
                    '10 Interview Tips & Resume Keyword Guide',
                    '11 Practice Zone: 30-Question Mock Test',
                  ];

    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: const Color(0xFFE2E8F0)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(isPv ? Icons.biotech_rounded : Icons.account_tree_rounded, size: 16, color: const Color(0xFF1E3A8A)),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  title,
                  style: const TextStyle(
                    fontFamily: 'Nunito',
                    fontSize: 12.5,
                    fontWeight: FontWeight.w800,
                    color: Color(0xFF0F172A),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Container(
            constraints: const BoxConstraints(maxHeight: 140),
            child: ListView.separated(
              shrinkWrap: true,
              physics: const ClampingScrollPhysics(parent: AlwaysScrollableScrollPhysics()),
              itemCount: items.length,
              separatorBuilder: (ctx, idx) => const SizedBox(height: 4),
              itemBuilder: (ctx, i) {
                return Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Padding(
                      padding: EdgeInsets.only(top: 4, right: 6),
                      child: Icon(Icons.check_circle_rounded, size: 12, color: Color(0xFF10B981)),
                    ),
                    Expanded(
                      child: Text(
                        items[i],
                        style: const TextStyle(
                          fontFamily: 'Nunito',
                          fontSize: 11.5,
                          fontWeight: FontWeight.w600,
                          color: Color(0xFF334155),
                          height: 1.3,
                        ),
                      ),
                    ),
                  ],
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildFeatureRow(IconData icon, String title, String subtitle) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.all(6),
            decoration: BoxDecoration(
              color: const Color(0xFF1E3A8A).withValues(alpha: 0.08),
              shape: BoxShape.circle,
            ),
            child: Icon(icon, color: const Color(0xFF1E3A8A), size: 16),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(
                    fontFamily: 'Nunito',
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFF1E293B),
                  ),
                ),
                Text(
                  subtitle,
                  style: const TextStyle(
                    fontFamily: 'Nunito',
                    fontSize: 11,
                    fontWeight: FontWeight.w500,
                    color: Color(0xFF64748B),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
