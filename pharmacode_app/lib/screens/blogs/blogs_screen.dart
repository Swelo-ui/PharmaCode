import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../core/animations.dart';
import '../../core/billing/in_app_purchase_service.dart';
import '../../core/constants/app_spacing.dart';
import '../../core/security/secure_doc_resolver.dart';
import '../../core/theme.dart';
import '../../core/widgets/ad_native_card.dart';
import '../../features/career/presentation/career_controller.dart';
import '../../features/career/presentation/widgets/career_domain_card.dart';
import '../../features/career/presentation/widgets/career_hero_banner.dart';
import '../../features/career/presentation/widgets/community_roadmap_card.dart';
import '../../features/career/presentation/widgets/study_guides_list.dart';
import '../../services/app_comments_service.dart';
import '../../services/pdf_service.dart';
import 'guide_detail_screen.dart';
import 'package:google_mobile_ads/google_mobile_ads.dart';

class BlogsScreen extends ConsumerWidget {
  final VoidCallback? onNavigateToNotes;

  const BlogsScreen({super.key, this.onNavigateToNotes});

  Widget _buildCategorySelector(BuildContext context, WidgetRef ref, String selectedCategory) {
    final categories = [
      {'id': 'ALL', 'label': 'All Guides', 'icon': Icons.grid_view_rounded},
      {'id': 'DOMAINS', 'label': 'Career Domains', 'icon': Icons.business_center_rounded},
      {'id': 'KIT', 'label': 'Interview Kits', 'icon': Icons.library_books_rounded},
      {'id': 'COURSE', 'label': 'Certifications', 'icon': Icons.verified_rounded},
      {'id': 'TECH', 'label': 'AI & Tech', 'icon': Icons.terminal_rounded},
    ];

    return SizedBox(
      height: 38,
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        physics: kSmoothInnerScrollPhysics,
        padding: AppSpacing.horizontalMd,
        itemCount: categories.length,
        itemBuilder: (context, index) {
          final cat = categories[index];
          final isSelected = selectedCategory == cat['id'];
          final icon = cat['icon'] as IconData;

          return Padding(
            padding: const EdgeInsets.only(right: AppSpacing.sm),
            child: ChoiceChip(
              avatar: Icon(
                icon,
                size: 14,
                color: isSelected ? Colors.white : AppTheme.primaryNavy,
              ),
              label: Text(
                cat['label'] as String,
                style: GoogleFonts.dmSans(
                  fontWeight: isSelected ? FontWeight.w800 : FontWeight.w600,
                  fontSize: 12,
                  color: isSelected ? Colors.white : AppTheme.textDark,
                ),
              ),
              selected: isSelected,
              selectedColor: AppTheme.primaryNavy,
              backgroundColor: Colors.white,
              elevation: isSelected ? 1 : 0,
              side: BorderSide(
                color: isSelected ? AppTheme.primaryNavy : AppTheme.borderSoft,
                width: 1.2,
              ),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
              onSelected: (_) {
                ref.read(selectedCareerCategoryProvider.notifier).state = cat['id'] as String;
              },
            ),
          );
        },
      ),
    );
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final selectedCategory = ref.watch(selectedCareerCategoryProvider);
    final domains = ref.watch(careerDomainsProvider);
    final guides = ref.watch(filteredGuidesProvider);
    final allBlogs = ref.watch(careerRepositoryProvider).getBlogs();

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      body: SingleChildScrollView(
        physics: kSmoothScrollPhysics,
        padding: const EdgeInsets.only(bottom: AppSpacing.xl),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const SizedBox(height: AppSpacing.sm),
            // ── 1. HERO BANNER ───────────────────────────────────────────
            CareerHeroBanner(blogs: allBlogs),

            const SizedBox(height: AppSpacing.md),

            // ── 2. CATEGORY SELECTOR CHIPS ───────────────────────────────
            _buildCategorySelector(context, ref, selectedCategory),

            const SizedBox(height: AppSpacing.md),

            // ── 3. DOMAINS SECTION (Visible on 'ALL' or 'DOMAINS') ───────
            if (selectedCategory == 'ALL' || selectedCategory == 'DOMAINS') ...[
              Padding(
                padding: AppSpacing.horizontalMd,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          width: 4,
                          height: 18,
                          decoration: BoxDecoration(
                            color: AppTheme.primaryNavy,
                            borderRadius: BorderRadius.circular(2),
                          ),
                        ),
                        const SizedBox(width: AppSpacing.sm),
                        Text(
                          'Core Industry Domains',
                          style: GoogleFonts.dmSans(
                            fontSize: 16,
                            fontWeight: FontWeight.w900,
                            color: AppTheme.primaryNavy,
                            letterSpacing: -0.3,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: AppSpacing.xs),
                    Text(
                      'Explore high-paying pharma career pathways with fresher salary benchmarks.',
                      style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 12),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: AppSpacing.sm),
              Padding(
                padding: AppSpacing.horizontalMd,
                child: Column(
                  children: domains
                      .map((d) => CareerDomainCard(domain: d, blogs: allBlogs))
                      .toList(),
                ),
              ),
              const SizedBox(height: AppSpacing.sm),
            ],

            // ── 3.5 DIRECT IN-APP PDF GUIDES (FREE & PAID VIP) ─────────
            if (selectedCategory == 'ALL' || selectedCategory == 'KIT') ...[
              _buildCareerPdfGuidesSection(context),
              const SizedBox(height: AppSpacing.md),
            ],

            // ── 4. COMMUNITY ROADMAP CARD (Visible on 'ALL') ────────────
            if (selectedCategory == 'ALL') ...[
              const CommunityRoadmapCard(),
              const SizedBox(height: AppSpacing.md),
            ],

            // ── NATIVE AD CARD ──────────────────────────────────────────
            const AdNativeCard(
              templateType: TemplateType.medium,
              margin: EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            ),
            const SizedBox(height: AppSpacing.sm),

            // ── 5. STUDY GUIDES & CERTIFICATION LIST ────────────────────
            if (selectedCategory != 'DOMAINS') ...[
              Padding(
                padding: AppSpacing.horizontalMd,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          width: 4,
                          height: 18,
                          decoration: BoxDecoration(
                            color: const Color(0xFF0D9488),
                            borderRadius: BorderRadius.circular(2),
                          ),
                        ),
                        const SizedBox(width: AppSpacing.sm),
                        Text(
                          selectedCategory == 'ALL'
                              ? 'Interview Kits & Study Guides'
                              : 'Curated Guides & Certifications',
                          style: GoogleFonts.dmSans(
                            fontSize: 16,
                            fontWeight: FontWeight.w900,
                            color: AppTheme.primaryNavy,
                            letterSpacing: -0.3,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: AppSpacing.xs),
                    Text(
                      'Free study kits, technical question banks, and verified certification links.',
                      style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 12),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: AppSpacing.sm),
              StudyGuidesList(blogs: guides),
            ],
          ],
        ),
      ),
    );
  }

  Widget _buildCareerPdfGuidesSection(BuildContext context) {
    final allPdfs = PdfService.instance.allPdfs;

    final careerPdf = allPdfs.firstWhere(
      (p) => p.id == 'pdf-career-free' || p.id == 'pdf-cro-manual',
      orElse: () => AdminPdfItem(
        id: 'pdf-career-free',
        title: 'CRO Operations Manual – PharmaCode (2026 Edition)',
        subjectCode: 'CRO-OPS',
        subjectName: 'Clinical Research & CRO Operations',
        semester: 8,
        unit: '15 Chapters & Onboarding Kit',
        category: 'Career Guide',
        url: SecureDocResolver.resolveSecureUrl('pdf-career-free'),
        fileSize: '4.8 MB',
        pages: 41,
        downloadsCount: 520,
        isPremium: false,
        priceRupees: 0,
        description: '15-Chapter Complete CRO Ecosystem Manual: Clinical Trials, CRA, CDM, QA, GCP & 30-Day Onboarding Checklist (100% Free)',
      ),
    );

    final pvPdf = allPdfs.firstWhere(
      (p) => p.id == 'pdf-pv-guide' || p.playProductId == PlayProducts.guidePvInterview,
      orElse: () => AdminPdfItem(
        id: 'pdf-pv-guide',
        title: 'Pharmacovigilance (PV) Master Interview Guide & ICSR Cases',
        subjectCode: 'BP805ET',
        subjectName: 'Pharmacovigilance',
        semester: 8,
        unit: 'Complete Interview Kit',
        category: 'Notes',
        url: SecureDocResolver.resolveSecureUrl('pdf-pv-guide'),
        fileSize: '11.6 MB',
        pages: 44,
        downloadsCount: 340,
        isPremium: true,
        playProductId: PlayProducts.guidePvInterview,
        priceRupees: 49,
        description: 'PV Interview Questions & Cases (Included in ₹499 VIP Pass)',
      ),
    );

    final raPdf = allPdfs.firstWhere(
      (p) => p.id == 'pdf-ra-guide' || p.playProductId == PlayProducts.guideRaDossier,
      orElse: () => AdminPdfItem(
        id: 'pdf-ra-guide',
        title: 'Regulatory Affairs (RA) Complete eCTD Dossier & Filing Guide',
        subjectCode: 'BP707T',
        subjectName: 'Regulatory Affairs',
        semester: 7,
        unit: 'Modules 1-5 Dossier Kit',
        category: 'Notes',
        url: SecureDocResolver.resolveSecureUrl('pdf-ra-guide'),
        fileSize: '1.2 MB',
        pages: 26,
        downloadsCount: 280,
        isPremium: true,
        playProductId: PlayProducts.guideRaDossier,
        priceRupees: 99,
        description: 'eCTD Modules 1-5, USFDA 21 CFR, DMF & ANDA (Included in ₹499 VIP Pass)',
      ),
    );

    final interviewPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-pharma-interview-guide' ||
          p.id == 'pdf-interview-prep-guide' ||
          p.playProductId == PlayProducts.guidePharmaInterview ||
          p.playProductId == PlayProducts.guidePharmaInterviewAlias,
      orElse: () => AdminPdfItem(
        id: 'pdf-pharma-interview-guide',
        title: 'Pharma Interview Complete Preparation Kit (QA | QC | Production)',
        subjectCode: 'INTERVIEW-KIT',
        subjectName: 'QA | QC | Production Career Kit',
        semester: 8,
        unit: '11 Sections · 200+ Q&A · 58 Pages',
        category: 'Career Kit',
        url: SecureDocResolver.resolveSecureUrl('pdf-pharma-interview-guide'),
        fileSize: '8.4 MB',
        pages: 58,
        downloadsCount: 150,
        isPremium: true,
        playProductId: PlayProducts.guidePharmaInterview,
        priceRupees: 149,
        description: 'Complete Interview Handbook for B.Pharm Freshers (Included in ₹499 VIP Pass)',
      ),
    );

    final cdmPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-cdm-guide' ||
          p.id == 'pdf-cdm-manual' ||
          p.playProductId == PlayProducts.guideCdmManual ||
          p.playProductId == PlayProducts.guideCdmManualAlias,
      orElse: () => AdminPdfItem(
        id: 'pdf-cdm-guide',
        title: 'Clinical Data Management (CDM) Training Manual (2026 Edition)',
        subjectCode: 'CDM-OPS',
        subjectName: 'Clinical Data Management & Research',
        semester: 8,
        unit: '13 Chapters & 4 Appendices · 36 Pages',
        category: 'Career Kit',
        url: SecureDocResolver.resolveSecureUrl('pdf-cdm-guide'),
        fileSize: '1.7 MB',
        pages: 36,
        downloadsCount: 120,
        isPremium: true,
        playProductId: PlayProducts.guideCdmManual,
        priceRupees: 149,
        description: 'Practitioner-to-leadership guide to CDM in clinical research (Included in ₹499 VIP Pass)',
      ),
    );

    final qaPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-qa-qms-guide' ||
          p.id == 'pdf-qa-qms-mastery-kit' ||
          p.playProductId == PlayProducts.guideQaQmsMastery ||
          p.playProductId == PlayProducts.guideQaQmsMasteryAlias,
      orElse: () => AdminPdfItem(
        id: 'pdf-qa-qms-guide',
        title: 'Pharma Quality Assurance & QMS Mastery Kit',
        subjectCode: 'QA-QMS',
        subjectName: 'Quality Assurance, IPQA & QMS Playbook',
        semester: 6,
        unit: '14 Chapters · 8 Technical Visuals · 5 Forms · 55 Pages',
        category: 'Career Kit',
        url: SecureDocResolver.resolveSecureUrl('pdf-qa-qms-guide'),
        fileSize: '3.4 MB',
        pages: 55,
        downloadsCount: 180,
        isPremium: true,
        playProductId: PlayProducts.guideQaQmsMastery,
        priceRupees: 199,
        description: 'Industrial QA, IPQA & QMS Playbook: Deviations, CAPA, OOS/OOT, Change Control, ALCOA+, Revised Schedule M & Top 30 Technical Interview Q&A (Included in ₹499 VIP Pass)',
      ),
    );

    final uvPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-uv-spectroscopy-kit' ||
          p.playProductId == PlayProducts.guideUvSpectroscopy89 ||
          p.playProductId == PlayProducts.guideUvSpectroscopy89Alias,
      orElse: () => AdminPdfItem(
        id: 'pdf-uv-spectroscopy-kit',
        title: 'UV-Visible-IR Spectroscopy: A Practical Training Manual (2026 Edition)',
        subjectCode: 'BP701T',
        subjectName: 'Instrumental Methods of Analysis',
        semester: 7,
        unit: '4 Chapters · Quick Revision Sheet · 51 Pages',
        category: 'Career Kit',
        url: SecureDocResolver.resolveSecureUrl('pdf-uv-spectroscopy-kit'),
        fileSize: '2.8 MB',
        pages: 51,
        downloadsCount: 165,
        isPremium: true,
        playProductId: PlayProducts.guideUvSpectroscopy89,
        priceRupees: 89,
        description: 'Beer-Lambert Law, Woodward-Fieser Rules & IR Group Frequencies with Solved GPAT Numericals (Included in ₹499 VIP Pass)',
      ),
    );

    final gpatPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-gpat-pharmacology-kit' ||
          p.playProductId == PlayProducts.guideGpatPharmacologyReview,
      orElse: () => AdminPdfItem(
        id: 'pdf-gpat-pharmacology-kit',
        title: 'GPAT Pharmacology Quick Revision Notes (2026 Edition)',
        subjectCode: 'GPAT-PHARM',
        subjectName: 'GPAT Pharmacology & Clinical Revision',
        semester: 6,
        unit: '10 High-Yield Units · 25 MCQs · 30 Pages',
        category: 'Career Kit',
        url: SecureDocResolver.resolveSecureUrl('pdf-gpat-pharmacology-kit'),
        fileSize: '1.9 MB',
        pages: 30,
        downloadsCount: 240,
        isPremium: true,
        playProductId: PlayProducts.guideGpatPharmacologyReview,
        priceRupees: 0,
        description: 'Complete 10-Unit GPAT Pharmacology Rapid Revision + Master Tables & 25 Solved MCQs — Free Unlock via In-App Review!',
      ),
    );

    return ListenableBuilder(
      listenable: Listenable.merge([
        InAppPurchaseService.instance.unlockedNotifier,
        AppCommentsService.instance.hasSubmittedReviewNotifier,
      ]),
      builder: (context, _) {
        final billing = InAppPurchaseService.instance;
        final isPvUnlocked = billing.isUnlocked(PlayProducts.guidePvInterview);
        final isRaUnlocked = billing.isUnlocked(PlayProducts.guideRaDossier);
        final isInterviewUnlocked = billing.isUnlocked(PlayProducts.guidePharmaInterview);
        final isCdmUnlocked = billing.isUnlocked(PlayProducts.guideCdmManual);
        final isQaUnlocked = billing.isUnlocked(PlayProducts.guideQaQmsMastery);
        final isUvUnlocked = billing.isUnlocked(PlayProducts.guideUvSpectroscopy89);
        final isGpatUnlocked = billing.isUnlocked(PlayProducts.guideGpatPharmacologyReview);

        return Padding(
      padding: AppSpacing.horizontalMd,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 4,
                height: 18,
                decoration: BoxDecoration(
                  color: const Color(0xFFD97706),
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
              const SizedBox(width: AppSpacing.sm),
              Text(
                'Direct PDF Guides & Career Kits',
                style: GoogleFonts.dmSans(
                  fontSize: 16,
                  fontWeight: FontWeight.w900,
                  color: AppTheme.primaryNavy,
                  letterSpacing: -0.3,
                ),
              ),
            ],
          ),
          const SizedBox(height: AppSpacing.xs),
          Text(
            'High-yield career kits, verified interview question banks & industry operational manuals.',
            style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 12),
          ),
          const SizedBox(height: AppSpacing.sm),

          // 1. FREE Placement Guide (Ad Supported)
          Container(
            margin: const EdgeInsets.only(bottom: 12),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF047857), Color(0xFF059669)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(16),
              boxShadow: [
                BoxShadow(
                  color: const Color(0xFF059669).withValues(alpha: 0.25),
                  blurRadius: 10,
                  offset: const Offset(0, 3),
                ),
              ],
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => GuideDetailScreen(guideType: 'cro', pdfItem: careerPdf),
                    ),
                  );
                },
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: Colors.white.withValues(alpha: 0.2),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(Icons.biotech_rounded, color: Colors.white, size: 26),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: Colors.white,
                                    borderRadius: BorderRadius.circular(5),
                                  ),
                                  child: const Text(
                                    '100% FREE GUIDE · AD SUPPORTED',
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 9.5,
                                      fontWeight: FontWeight.w900,
                                      color: Color(0xFF047857),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 5),
                            const Text(
                              'CRO Operations Manual (2026 Edition)',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 14.5,
                                fontWeight: FontWeight.w800,
                                color: Colors.white,
                                height: 1.25,
                              ),
                            ),
                            const SizedBox(height: 3),
                            const Text(
                              '15 Chapters: Clinical Trials, CRA, CDM, QA & GCP Manual',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 11,
                                fontWeight: FontWeight.w500,
                                color: Colors.white70,
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      const Icon(Icons.arrow_forward_ios_rounded, color: Colors.white, size: 14),
                    ],
                  ),
                ),
              ),
            ),
          ),

          // 2. PV Master Guide (₹49)
          Container(
            margin: const EdgeInsets.only(bottom: 12),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: isPvUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFFFECACA),
                width: 1.5,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.02),
                  blurRadius: 8,
                  offset: const Offset(0, 2),
                ),
              ],
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => GuideDetailScreen(guideType: 'pv', pdfItem: pvPdf),
                    ),
                  );
                },
                child: Padding(
                  padding: const EdgeInsets.all(15),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFEF2F2),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(Icons.shield_rounded, color: Color(0xFFDC2626), size: 24),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: isPvUnlocked ? const Color(0xFFECFDF5) : const Color(0xFFFEF2F2),
                                    borderRadius: BorderRadius.circular(5),
                                    border: Border.all(
                                      color: isPvUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFFFECACA),
                                    ),
                                  ),
                                  child: Text(
                                    isPvUnlocked ? 'UNLOCKED' : '₹49 ONLY',
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 10,
                                      fontWeight: FontWeight.w900,
                                      color: isPvUnlocked ? const Color(0xFF059669) : const Color(0xFFDC2626),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 6),
                                const Text(
                                  'PV Interview Kit',
                                  style: TextStyle(
                                    fontFamily: 'Nunito',
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: Color(0xFF94A3B8),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 4),
                            const Text(
                              'Pharmacovigilance (PV) Master Interview Guide',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 14,
                                fontWeight: FontWeight.w800,
                                color: Color(0xFF0F172A),
                                height: 1.25,
                              ),
                            ),
                            const SizedBox(height: 2),
                            const Text(
                              '15 Chapters: Argus Safety, MedDRA & Solved ICSR Cases',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 11,
                                color: Color(0xFF64748B),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      Icon(
                        isPvUnlocked ? Icons.lock_open_rounded : Icons.arrow_forward_ios_rounded,
                        color: isPvUnlocked ? const Color(0xFF059669) : const Color(0xFFDC2626),
                        size: 16,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),

          // 3. RA Dossier Guide (₹99)
          Container(
            margin: const EdgeInsets.only(bottom: 14),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: isRaUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFFBFDBFE),
                width: 1.5,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.02),
                  blurRadius: 8,
                  offset: const Offset(0, 2),
                ),
              ],
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => GuideDetailScreen(guideType: 'ra', pdfItem: raPdf),
                    ),
                  );
                },
                child: Padding(
                  padding: const EdgeInsets.all(15),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: const Color(0xFFEFF6FF),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(Icons.description_rounded, color: Color(0xFF2563EB), size: 24),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: isRaUnlocked ? const Color(0xFFECFDF5) : const Color(0xFFEFF6FF),
                                    borderRadius: BorderRadius.circular(5),
                                    border: Border.all(
                                      color: isRaUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFFBFDBFE),
                                    ),
                                  ),
                                  child: Text(
                                    isRaUnlocked ? 'UNLOCKED' : '₹99 ONLY',
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 10,
                                      fontWeight: FontWeight.w900,
                                      color: isRaUnlocked ? const Color(0xFF059669) : const Color(0xFF2563EB),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 6),
                                const Text(
                                  'RA Dossier Kit',
                                  style: TextStyle(
                                    fontFamily: 'Nunito',
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: Color(0xFF94A3B8),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 4),
                            const Text(
                              'Regulatory Affairs (RA) eCTD Dossier & Filing Guide',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 14,
                                fontWeight: FontWeight.w800,
                                color: Color(0xFF0F172A),
                                height: 1.25,
                              ),
                            ),
                            const SizedBox(height: 2),
                            const Text(
                              '20 Sections: Modules 1-5, USFDA 21 CFR, DMF & ANDA',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 11,
                                color: Color(0xFF64748B),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      Icon(
                        isRaUnlocked ? Icons.lock_open_rounded : Icons.arrow_forward_ios_rounded,
                        color: isRaUnlocked ? const Color(0xFF059669) : const Color(0xFF2563EB),
                        size: 16,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),

          // 4. Pharma Interview Preparation Kit (₹149)
          Container(
            margin: const EdgeInsets.only(bottom: 14),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: isInterviewUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFFDDD6FE),
                width: 1.5,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.02),
                  blurRadius: 8,
                  offset: const Offset(0, 2),
                ),
              ],
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => GuideDetailScreen(guideType: 'interview', pdfItem: interviewPdf),
                    ),
                  );
                },
                child: Padding(
                  padding: const EdgeInsets.all(15),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: const Color(0xFFF5F3FF),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(Icons.psychology_rounded, color: Color(0xFF7C3AED), size: 24),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: isInterviewUnlocked ? const Color(0xFFECFDF5) : const Color(0xFFF5F3FF),
                                    borderRadius: BorderRadius.circular(5),
                                    border: Border.all(
                                      color: isInterviewUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFFDDD6FE),
                                    ),
                                  ),
                                  child: Text(
                                    isInterviewUnlocked ? 'UNLOCKED' : '₹149 ONLY',
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 10,
                                      fontWeight: FontWeight.w900,
                                      color: isInterviewUnlocked ? const Color(0xFF059669) : const Color(0xFF7C3AED),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 6),
                                const Text(
                                  'Interview Prep Kit',
                                  style: TextStyle(
                                    fontFamily: 'Nunito',
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: Color(0xFF94A3B8),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 4),
                            const Text(
                              'Pharma Interview Complete Prep Kit (QA | QC | Production)',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 14,
                                fontWeight: FontWeight.w800,
                                color: Color(0xFF0F172A),
                                height: 1.25,
                              ),
                            ),
                            const SizedBox(height: 2),
                            const Text(
                              '11 Sections: 200+ Q&A, 15+ Flow Diagrams, 65+ Full Forms',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 11,
                                color: Color(0xFF64748B),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      Icon(
                        isInterviewUnlocked ? Icons.lock_open_rounded : Icons.arrow_forward_ios_rounded,
                        color: isInterviewUnlocked ? const Color(0xFF059669) : const Color(0xFF7C3AED),
                        size: 16,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),

          // 5. Clinical Data Management (CDM) Manual (₹149)
          Container(
            margin: const EdgeInsets.only(bottom: 14),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: isCdmUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFF99F6E4),
                width: 1.5,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.02),
                  blurRadius: 8,
                  offset: const Offset(0, 2),
                ),
              ],
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => GuideDetailScreen(guideType: 'cdm', pdfItem: cdmPdf),
                    ),
                  );
                },
                child: Padding(
                  padding: const EdgeInsets.all(15),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: const Color(0xFFF0FDFA),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(Icons.dataset_linked_rounded, color: Color(0xFF0D9488), size: 24),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: isCdmUnlocked ? const Color(0xFFECFDF5) : const Color(0xFFF0FDFA),
                                    borderRadius: BorderRadius.circular(5),
                                    border: Border.all(
                                      color: isCdmUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFF99F6E4),
                                    ),
                                  ),
                                  child: Text(
                                    isCdmUnlocked ? 'UNLOCKED' : '₹149 ONLY',
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 10,
                                      fontWeight: FontWeight.w900,
                                      color: isCdmUnlocked ? const Color(0xFF059669) : const Color(0xFF0D9488),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 6),
                                const Text(
                                  'CDM Training Manual',
                                  style: TextStyle(
                                    fontFamily: 'Nunito',
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: Color(0xFF94A3B8),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 4),
                            const Text(
                              'Clinical Data Management (CDM) Training Manual',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 14,
                                fontWeight: FontWeight.w800,
                                color: Color(0xFF0F172A),
                                height: 1.25,
                              ),
                            ),
                            const SizedBox(height: 2),
                            const Text(
                              '13 Chapters & 4 Appendices: CDISC (CDASH/SDTM), eCRF, DBL & QMS',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 11,
                                color: Color(0xFF64748B),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      Icon(
                        isCdmUnlocked ? Icons.lock_open_rounded : Icons.arrow_forward_ios_rounded,
                        color: isCdmUnlocked ? const Color(0xFF059669) : const Color(0xFF0D9488),
                        size: 16,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),

          // 6. Pharma Quality Assurance & QMS Mastery Kit (₹199)
          Container(
            margin: const EdgeInsets.only(bottom: 14),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: isQaUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFF6EE7B7),
                width: 1.5,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.02),
                  blurRadius: 8,
                  offset: const Offset(0, 2),
                ),
              ],
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => GuideDetailScreen(guideType: 'qa', pdfItem: qaPdf),
                    ),
                  );
                },
                child: Padding(
                  padding: const EdgeInsets.all(15),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFF7ED),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(Icons.verified_rounded, color: Color(0xFFEA580C), size: 24),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: isQaUnlocked ? const Color(0xFFFFF7ED) : const Color(0xFFFFFBEB),
                                    borderRadius: BorderRadius.circular(5),
                                    border: Border.all(
                                      color: isQaUnlocked ? const Color(0xFFFED7AA) : const Color(0xFFFDE68A),
                                    ),
                                  ),
                                  child: Text(
                                    isQaUnlocked ? 'UNLOCKED' : '₹199 ONLY',
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 10,
                                      fontWeight: FontWeight.w900,
                                      color: isQaUnlocked ? const Color(0xFFC2410C) : const Color(0xFFEA580C),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 6),
                                const Text(
                                  'QA & QMS Mastery Kit',
                                  style: TextStyle(
                                    fontFamily: 'Nunito',
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: Color(0xFF94A3B8),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 4),
                            const Text(
                              'Pharma Quality Assurance & QMS Mastery Kit',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 14,
                                fontWeight: FontWeight.w800,
                                color: Color(0xFF0F172A),
                                height: 1.25,
                              ),
                            ),
                            const SizedBox(height: 2),
                            const Text(
                              '14 Chapters, 8 Technical Visuals, 5 Forms & 30 Technical Interview Q&As',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 11,
                                color: Color(0xFF64748B),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      Icon(
                        isQaUnlocked ? Icons.lock_open_rounded : Icons.arrow_forward_ios_rounded,
                        color: isQaUnlocked ? const Color(0xFFC2410C) : const Color(0xFFEA580C),
                        size: 16,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),

          const SizedBox(height: 12),

          // 7. UV-Visible-IR Spectroscopy Manual (₹89)
          Container(
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: isUvUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFFC7D2FE),
                width: 1.5,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.02),
                  blurRadius: 8,
                  offset: const Offset(0, 2),
                ),
              ],
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => GuideDetailScreen(guideType: 'uv', pdfItem: uvPdf),
                    ),
                  );
                },
                child: Padding(
                  padding: const EdgeInsets.all(15),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: const Color(0xFFEEF2FF),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(Icons.waves_rounded, color: Color(0xFF4F46E5), size: 24),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: isUvUnlocked ? const Color(0xFFECFDF5) : const Color(0xFFEEF2FF),
                                    borderRadius: BorderRadius.circular(5),
                                    border: Border.all(
                                      color: isUvUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFFC7D2FE),
                                    ),
                                  ),
                                  child: Text(
                                    isUvUnlocked ? 'UNLOCKED' : '₹89 · 51 PAGES',
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 9.5,
                                      fontWeight: FontWeight.w800,
                                      color: isUvUnlocked ? const Color(0xFF059669) : const Color(0xFF4338CA),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 6),
                                const Expanded(
                                  child: Text(
                                    'BP701T · GPAT',
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 10,
                                      fontWeight: FontWeight.w700,
                                      color: Color(0xFF64748B),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 6),
                            const Text(
                              'UV-Visible-IR Spectroscopy Manual (2026)',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 14,
                                fontWeight: FontWeight.w800,
                                color: AppTheme.primaryNavy,
                              ),
                            ),
                            const SizedBox(height: 2),
                            const Text(
                              'Beer-Lambert Numericals, Woodward-Fieser Rules & IR Group Frequencies',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 11,
                                color: Color(0xFF64748B),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      Icon(
                        isUvUnlocked ? Icons.lock_open_rounded : Icons.arrow_forward_ios_rounded,
                        color: isUvUnlocked ? const Color(0xFF059669) : const Color(0xFF4F46E5),
                        size: 16,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),

          const SizedBox(height: 12),

          // 8. GPAT Pharmacology Quick Revision (Free via Review)
          Container(
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: isGpatUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFF99F6E4),
                width: 1.5,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.02),
                  blurRadius: 8,
                  offset: const Offset(0, 2),
                ),
              ],
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => GuideDetailScreen(guideType: 'gpat', pdfItem: gpatPdf),
                    ),
                  );
                },
                child: Padding(
                  padding: const EdgeInsets.all(15),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: const Color(0xFFECFDF5),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(Icons.medication_rounded, color: Color(0xFF0F766E), size: 24),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: isGpatUnlocked ? const Color(0xFFECFDF5) : const Color(0xFFF0FDFA),
                                    borderRadius: BorderRadius.circular(5),
                                    border: Border.all(
                                      color: isGpatUnlocked ? const Color(0xFFA7F3D0) : const Color(0xFF99F6E4),
                                    ),
                                  ),
                                  child: Text(
                                    isGpatUnlocked ? 'UNLOCKED' : 'FREE VIA REVIEW',
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 9.5,
                                      fontWeight: FontWeight.w800,
                                      color: isGpatUnlocked ? const Color(0xFF059669) : const Color(0xFF0F766E),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 6),
                                const Expanded(
                                  child: Text(
                                    '10 UNITS · 25 MCQS',
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: TextStyle(
                                      fontFamily: 'Nunito',
                                      fontSize: 10,
                                      fontWeight: FontWeight.w700,
                                      color: Color(0xFF64748B),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 6),
                            const Text(
                              'GPAT Pharmacology Quick Revision Notes',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 14,
                                fontWeight: FontWeight.w800,
                                color: AppTheme.primaryNavy,
                              ),
                            ),
                            const SizedBox(height: 2),
                            const Text(
                              '10 High-Yield Units, Mnemonics, DOC & Antidote Tables + 25 Solved MCQs',
                              style: TextStyle(
                                fontFamily: 'Nunito',
                                fontSize: 11,
                                color: Color(0xFF64748B),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      Icon(
                        isGpatUnlocked ? Icons.lock_open_rounded : Icons.rate_review_rounded,
                        color: isGpatUnlocked ? const Color(0xFF059669) : const Color(0xFF0F766E),
                        size: 16,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
      },
    );
  }
}
