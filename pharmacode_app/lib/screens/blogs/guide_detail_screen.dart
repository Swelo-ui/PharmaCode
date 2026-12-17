import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:share_plus/share_plus.dart';
import '../../core/ads/ad_service.dart';
import '../../core/animations.dart';
import '../../core/billing/in_app_purchase_service.dart';
import '../../core/security/secure_doc_resolver.dart';
import '../../core/theme.dart';
import '../../core/widgets/prebook_vip_sheet.dart';
import '../../services/app_comments_service.dart';
import '../../services/auth_service.dart';
import '../../services/pdf_service.dart';
import '../../widgets/student_reviews_section.dart';
import '../notes/secure_pdf_reader_screen.dart';

/// Production Guide Detail & In-App Purchase Screen
/// Directly mirrors the high-conversion, professional website blog pages:
/// - PV Kit: /blog/pharmacovigilance-interview-preparation-kit/
/// - RA Kit: /blog/regulatory-affairs-complete-guide/
/// - CRO Manual: /career/ Clinical Research & Trial Operations
class GuideDetailScreen extends StatefulWidget {
  final String guideType; // 'pv', 'ra', or 'cro'
  final AdminPdfItem? pdfItem;

  const GuideDetailScreen({
    super.key,
    required this.guideType,
    this.pdfItem,
  });

  @override
  State<GuideDetailScreen> createState() => _GuideDetailScreenState();
}

class _GuideDetailScreenState extends State<GuideDetailScreen> {
  final InAppPurchaseService _billing = InAppPurchaseService.instance;
  final Set<int> _expandedQuestions = {}; // All questions collapsed by default; tap to open/close

  @override
  void initState() {
    super.initState();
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
          content: Text(msg, style: GoogleFonts.dmSans(fontWeight: FontWeight.w600)),
          backgroundColor: isSuccess ? const Color(0xFF059669) : const Color(0xFF1E293B),
          behavior: SnackBarBehavior.floating,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
        ),
      );
    }
  }

  bool get _isPv => widget.guideType.toLowerCase() == 'pv';
  bool get _isCro => widget.guideType.toLowerCase() == 'cro';
  bool get _isInterview =>
      widget.guideType.toLowerCase() == 'interview' ||
      widget.guideType.toLowerCase() == 'pharma_interview' ||
      widget.guideType.toLowerCase() == 'prep_kit';
  bool get _isCdm =>
      widget.guideType.toLowerCase() == 'cdm' ||
      widget.guideType.toLowerCase() == 'clinical_data_management' ||
      widget.guideType.toLowerCase() == 'data_management';
  bool get _isQa =>
      widget.guideType.toLowerCase() == 'qa' ||
      widget.guideType.toLowerCase() == 'qms' ||
      widget.guideType.toLowerCase() == 'qa_qms' ||
      widget.guideType.toLowerCase() == 'quality_assurance';
  bool get _isUv =>
      widget.guideType.toLowerCase() == 'uv' ||
      widget.guideType.toLowerCase() == 'uv_spectroscopy' ||
      widget.guideType.toLowerCase() == 'spectroscopy';
  bool get _isGpat =>
      widget.guideType.toLowerCase() == 'gpat' ||
      widget.guideType.toLowerCase() == 'gpat_pharmacology' ||
      widget.guideType.toLowerCase() == 'pharmacology';

  String get _productId {
    if (_isPv) return PlayProducts.guidePvInterview;
    if (_isCro) return '';
    if (_isInterview) return PlayProducts.guidePharmaInterview;
    if (_isCdm) return PlayProducts.guideCdmManual;
    if (_isQa) return PlayProducts.guideQaQmsMastery;
    if (_isUv) return PlayProducts.guideUvSpectroscopy89;
    if (_isGpat) return PlayProducts.guideGpatPharmacologyReview;
    return PlayProducts.guideRaDossier;
  }

  AdminPdfItem get _resolvedItem {
    if (widget.pdfItem != null) return widget.pdfItem!;
    final all = PdfService.instance.allPdfs;

    if (_isCro) {
      return all.firstWhere(
        (p) => p.id == 'pdf-career-free' || p.id == 'pdf-cro-manual',
        orElse: () => _defaultCroItem,
      );
    }

    if (_isInterview) {
      return all.firstWhere(
        (p) =>
            p.playProductId == _productId ||
            p.playProductId == PlayProducts.guidePharmaInterviewAlias ||
            p.id == 'pdf-pharma-interview-guide' ||
            p.id == 'pdf-interview-prep-guide',
        orElse: () => _defaultInterviewItem,
      );
    }

    if (_isCdm) {
      return all.firstWhere(
        (p) =>
            p.playProductId == _productId ||
            p.playProductId == PlayProducts.guideCdmManualAlias ||
            p.id == 'pdf-cdm-guide' ||
            p.id == 'pdf-cdm-manual',
        orElse: () => _defaultCdmItem,
      );
    }

    if (_isQa) {
      return all.firstWhere(
        (p) =>
            p.playProductId == _productId ||
            p.playProductId == PlayProducts.guideQaQmsMasteryAlias ||
            p.id == 'pdf-qa-qms-guide' ||
            p.id == 'pdf-qa-qms-mastery-kit',
        orElse: () => _defaultQaItem,
      );
    }

    if (_isUv) {
      return all.firstWhere(
        (p) =>
            p.playProductId == _productId ||
            p.playProductId == PlayProducts.guideUvSpectroscopy89Alias ||
            p.id == 'pdf-uv-spectroscopy-kit',
        orElse: () => _defaultUvItem,
      );
    }

    if (_isGpat) {
      return all.firstWhere(
        (p) =>
            p.playProductId == _productId ||
            p.id == 'pdf-gpat-pharmacology-kit',
        orElse: () => _defaultGpatItem,
      );
    }

    return all.firstWhere(
      (p) => p.playProductId == _productId || (_isPv ? p.id == 'pdf-pv-guide' : p.id == 'pdf-ra-guide'),
      orElse: () => _isPv ? _defaultPvItem : _defaultRaItem,
    );
  }

  static final AdminPdfItem _defaultPvItem = AdminPdfItem(
    id: 'pdf-pv-guide',
    title: 'Pharmacovigilance (PV) Master Interview Guide & ICSR Cases',
    subjectCode: 'BP805ET',
    subjectName: 'Pharmacovigilance',
    semester: 8,
    unit: 'Complete Interview Kit',
    category: 'Notes',
    url: '',
    fileSize: '11.6 MB',
    pages: 44,
    downloadsCount: 340,
    isPremium: true,
    playProductId: PlayProducts.guidePvInterview,
    priceRupees: 49,
    previewPages: 8,
    description: 'PV Interview Questions, Argus & MedDRA Case Studies (Included in ₹499 VIP Pass)',
  );

  static final AdminPdfItem _defaultRaItem = AdminPdfItem(
    id: 'pdf-ra-guide',
    title: 'Regulatory Affairs (RA) Complete eCTD Dossier & Filing Guide',
    subjectCode: 'BP707T',
    subjectName: 'Regulatory Affairs',
    semester: 7,
    unit: 'Modules 1-5 Dossier Kit',
    category: 'Notes',
    url: '',
    fileSize: '1.2 MB',
    pages: 26,
    downloadsCount: 280,
    isPremium: true,
    playProductId: PlayProducts.guideRaDossier,
    priceRupees: 99,
    previewPages: 6,
    description: 'eCTD Modules 1-5, USFDA 21 CFR, DMF, ANDA & CDSCO Approval Guide (Included in ₹499 VIP Pass)',
  );

  static final AdminPdfItem _defaultCroItem = AdminPdfItem(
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
    previewPages: 41,
    description: 'CRO Ecosystem Manual: Clinical Trials, CRA, CDM, QA, GCP & 30-Day Onboarding Checklist (100% Free)',
  );

  static final AdminPdfItem _defaultInterviewItem = AdminPdfItem(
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
    previewPages: 6,
    description:
        'The complete interview handbook for B.Pharm freshers. Covers HR, Production, QA and QC questions, scenario-based answers, full forms, rapid revision and interview tips.',
  );

  static final List<Map<String, String>> _interviewPreviews = [
    {
      'title': 'Official Cover — QA | QC | Production',
      'tag': 'Cover',
      'desc': 'PharmaCode Interview Series: The complete interview handbook for B.Pharm freshers.',
      'asset': 'assets/images/interview_prep_preview/preview-01.webp',
      'url': '',
    },
    {
      'title': 'Contents & 11-Section Roadmap',
      'tag': 'Table of Contents',
      'desc': '11-section structured curriculum with page numbers and topic flow.',
      'asset': 'assets/images/interview_prep_preview/preview-02.webp',
      'url': '',
    },
    {
      'title': 'Production — Granulation Flow Diagrams',
      'tag': 'Section 03',
      'desc': 'Wet, dry and direct-compression granulation flow diagrams and critical process parameters.',
      'asset': 'assets/images/interview_prep_preview/preview-03.webp',
      'url': '',
    },
    {
      'title': 'QA — OOS Investigation & Change Control',
      'tag': 'Section 04',
      'desc': 'Phase 1 & Phase 2 Out of Specification investigation workflow and change control process.',
      'asset': 'assets/images/interview_prep_preview/preview-04.webp',
      'url': '',
    },
    {
      'title': 'QC — Dissolution Test & Q-Value Criteria',
      'tag': 'Section 05',
      'desc': 'Dissolution apparatus table (USP 1-7), calibration and Stage S1, S2, S3 acceptance criteria.',
      'asset': 'assets/images/interview_prep_preview/preview-05.webp',
      'url': '',
    },
    {
      'title': 'Scenario Answers — Step-by-Step Problem Solving',
      'tag': 'Section 06',
      'desc': 'Model answers to real plant situations: batch failure, contamination and low yield.',
      'asset': 'assets/images/interview_prep_preview/preview-06.webp',
      'url': '',
    },
  ];

  static final AdminPdfItem _defaultCdmItem = AdminPdfItem(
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
    previewPages: 7,
    description:
        'Practitioner-to-leadership guide to CDM in clinical research: DMP, eCRF, CDISC standards (CDASH/SDTM/ADaM), edit checks, query lifecycle, SAE reconciliation, MedDRA/WHO-DD coding, and database lock.',
  );

  static final List<Map<String, String>> _cdmPreviews = [
    {
      'title': 'Official Cover — CDM Training Manual',
      'tag': 'Cover',
      'desc': 'PharmaCode Corporate Training Series: Practitioner-to-leadership guide to Clinical Data Management.',
      'asset': 'assets/images/cdm_preview/cdm-01.webp',
      'url': '',
    },
    {
      'title': 'Manual Contents & 13-Chapter Roadmap',
      'tag': 'Contents',
      'desc': 'Complete syllabus roadmap across 13 core chapters and Appendices A-D.',
      'asset': 'assets/images/cdm_preview/cdm-02.webp',
      'url': '',
    },
    {
      'title': 'Abbreviations & Shortforms Quick Reference',
      'tag': 'Reference',
      'desc': 'Essential CDM shorthand: CDASH, SDTM, ADaM, DBL, eCRF, QTL, SAE, and MedDRA.',
      'asset': 'assets/images/cdm_preview/cdm-03.webp',
      'url': '',
    },
    {
      'title': 'Chapter 01 — Foundations of CDM',
      'tag': 'Chapter 01',
      'desc': 'Core definitions, data quality as a regulatory requirement & end-to-end CDM lifecycle.',
      'asset': 'assets/images/cdm_preview/cdm-04.webp',
      'url': '',
    },
    {
      'title': 'Chapter 13 — Quality, Audits & Inspections',
      'tag': 'Chapter 13',
      'desc': 'CDM Quality Management System (QMS), sponsor audits and common regulatory findings.',
      'asset': 'assets/images/cdm_preview/cdm-05.webp',
      'url': '',
    },
    {
      'title': 'Appendix A — CDM Roles & RACI Matrix',
      'tag': 'Appendix A',
      'desc': 'RACI ownership matrix across Data Associates, Lead DM, Biostat, Safety, CRA & PI.',
      'asset': 'assets/images/cdm_preview/cdm-06.webp',
      'url': '',
    },
    {
      'title': 'Appendix B — Glossary of Key Terms (A-Z)',
      'tag': 'Appendix B',
      'desc': 'Plain-English industry explanations of vital clinical data management concepts.',
      'asset': 'assets/images/cdm_preview/cdm-07.webp',
      'url': '',
    },
  ];

  static final AdminPdfItem _defaultQaItem = AdminPdfItem(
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
    previewPages: 6,
    description:
        'Industrial QA, IPQA & QMS Playbook: Deviations, CAPA, OOS/OOT, Change Control, ALCOA+, Revised Schedule M & Top 30 Technical Interview Q&A (Included in ₹499 VIP Pass).',
  );

  static final List<Map<String, String>> _qaPreviews = [
    {
      'title': 'Official Cover — QA & QMS Mastery Kit',
      'tag': 'Cover · Page 1',
      'desc': 'Industrial QA, IPQA & QMS Playbook: Complete practical guide to pharmaceutical quality systems.',
      'asset': 'assets/images/qa_preview/qa-01.webp',
      'url': '',
    },
    {
      'title': 'Complete 14-Chapter Index & Visual Roadmap',
      'tag': 'Contents · Page 3',
      'desc': '14 chapters, 8 technical visuals, 5 sample forms & checklists, and top 30 technical interview Q&A.',
      'asset': 'assets/images/qa_preview/qa-02.webp',
      'url': '',
    },
    {
      'title': 'Plant Structure & Hierarchy Case Study',
      'tag': 'Chapter 1 · Page 6',
      'desc': 'Plant departments, reporting hierarchy, and independent QA authority when line clearance fails.',
      'asset': 'assets/images/qa_preview/qa-03.webp',
      'url': '',
    },
    {
      'title': 'Industrial CAPA Form & Root Cause Analysis',
      'tag': 'Chapter 5 · Page 19',
      'desc': 'Real plant CAPA record template with Fishbone 6M & 5-Why root cause analysis framework.',
      'asset': 'assets/images/qa_preview/qa-04.webp',
      'url': '',
    },
    {
      'title': 'Master OOS Investigation Decision Tree',
      'tag': 'Chapter 7 · Page 27',
      'desc': 'FDA May 2022 compliant Phase I laboratory vs Phase II manufacturing investigation workflow.',
      'asset': 'assets/images/qa_preview/qa-05.webp',
      'url': '',
    },
    {
      'title': 'Top 30 Technical QA/QC Interview Q&A',
      'tag': 'Chapter 13 · Page 47',
      'desc': 'Real plant questions with Definition, Practical Explanation, Plant Example & Interview Keywords.',
      'asset': 'assets/images/qa_preview/qa-06.webp',
      'url': '',
    },
  ];

  // ─── VERIFIED SAMPLE PREVIEW DATA (Mirrors Official Website Previews & Curriculum) ─────────
  static final List<Map<String, String>> _raPreviews = [
    {
      'title': 'Official Cover & Overview',
      'tag': 'Cover',
      'desc': 'PharmaCode Learning Series: From Dossier to Drug Approval, Simplified.',
      'asset': 'assets/images/ra_preview/ra-01.webp',
      'url': 'https://res.cloudinary.com/dhf7udqhi/image/upload/v1788238873/48909edc-90b9-4e4f-ae81-64c3dd81a507.png',
    },
    {
      'title': 'Contents & Curriculum',
      'tag': 'Curriculum',
      'desc': 'Complete 20-section roadmap, 9 regulatory body corrections & study guide.',
      'asset': 'assets/images/ra_preview/ra-02.webp',
      'url': 'https://res.cloudinary.com/dhf7udqhi/image/upload/v1788238888/70da3ac5-beb7-47d2-b2e9-1c8620faeab1.png',
    },
    {
      'title': 'What Is Regulatory Affairs?',
      'tag': 'Section 01',
      'desc': 'Core definition, RA vs QA vs PV comparison & role inside pharma.',
      'asset': 'assets/images/ra_preview/ra-03.webp',
      'url': 'https://res.cloudinary.com/dhf7udqhi/image/upload/v1788239051/df5f1141-d700-4a9e-b96a-05a43b7b51c2.png',
    },
    {
      'title': 'Regulatory Bodies of the World',
      'tag': 'Section 03',
      'desc': 'Country-wise list (FDA, EMA, MHRA, CDSCO) & updated agency names.',
      'asset': 'assets/images/ra_preview/ra-04.webp',
      'url': 'https://res.cloudinary.com/dhf7udqhi/image/upload/v1788238979/4dd3e64a-5c50-481e-9fcb-2a97ebd08cb2.png',
    },
    {
      'title': 'The CTD Triangle & Modules 1–5',
      'tag': 'Section 08',
      'desc': 'Visual dossier hierarchy, Module 1 regional admin vs Modules 2–5 scientific data.',
      'asset': 'assets/images/ra_preview/ra-05.webp',
      'url': 'https://res.cloudinary.com/dhf7udqhi/image/upload/v1788239079/3716fc61-19db-4892-9db5-2d7a1a27b1e1.png',
    },
    {
      'title': '10 Real RA Interview Questions',
      'tag': 'Section 17',
      'desc': 'Model answers for freshers: NDA vs MAA, CTD in 30s, eCTD & DMF.',
      'asset': 'assets/images/ra_preview/ra-06.webp',
      'url': 'https://res.cloudinary.com/dhf7udqhi/image/upload/v1788239152/a98654b1-c24e-4365-b4cc-3c3c58059fb7.png',
    },
  ];

  static final List<Map<String, String>> _pvPreviews = [
    {
      'title': 'Cover & Positioning',
      'tag': 'Page 1',
      'desc': 'Official PharmaCode guide positioning for B.Pharm freshers.',
      'asset': 'assets/images/pv_preview/demo-01.webp',
      'url': 'https://pharmacode.in/blog/pv-kit/demo-01.png',
    },
    {
      'title': '15-Chapter Table of Contents',
      'tag': 'Pages 2-3',
      'desc': 'Structured sequence from PV basics to advanced Q&A.',
      'asset': 'assets/images/pv_preview/demo-02.webp',
      'url': 'https://pharmacode.in/blog/pv-kit/demo-02.png',
    },
    {
      'title': 'How to Use the Kit',
      'tag': 'Page 4',
      'desc': 'Maximizing your preparation strategy for MNC interviews.',
      'asset': 'assets/images/pv_preview/demo-03.webp',
      'url': 'https://pharmacode.in/blog/pv-kit/demo-03.png',
    },
    {
      'title': 'Chapter 01 — PV Foundations',
      'tag': 'Pages 5-7',
      'desc': 'Core terminology, definitions, Thalidomide tragedy & evolution.',
      'asset': 'assets/images/pv_preview/demo-04.webp',
      'url': 'https://pharmacode.in/blog/pv-kit/demo-04.png',
    },
    {
      'title': 'MedDRA & Signal Detection',
      'tag': 'Pages 8-11',
      'desc': '5-tier hierarchy, coding conventions & signal management.',
      'asset': 'assets/images/pv_preview/demo-05.webp',
      'url': 'https://pharmacode.in/blog/pv-kit/demo-05.png',
    },
    {
      'title': 'ICSR & Case Processing',
      'tag': 'Pages 12-15',
      'desc': 'End-to-end flowchart from case receipt to regulatory submission.',
      'asset': 'assets/images/pv_preview/demo-06.webp',
      'url': 'https://pharmacode.in/blog/pv-kit/demo-06.png',
    },
    {
      'title': 'Causality Assessment WHO-UMC',
      'tag': 'Pages 16-19',
      'desc': 'WHO-UMC criteria, Naranjo scoring & decision matrix.',
      'asset': 'assets/images/pv_preview/demo-07.webp',
      'url': 'https://pharmacode.in/blog/pv-kit/demo-07.png',
    },
    {
      'title': 'Interview Questions Solved',
      'tag': 'Pages 20-25',
      'desc': 'High-yield technical and HR interview questions answered.',
      'asset': 'assets/images/pv_preview/demo-08.webp',
      'url': 'https://pharmacode.in/blog/pv-kit/demo-08.png',
    },
  ];

  static final List<Map<String, String>> _croPreviews = [
    {
      'title': 'Official Cover & 2026 Edition',
      'tag': 'Cover',
      'desc': "A Fresher's Field Guide to Contract Research Organizations & Clinical Trial Operations (ICH E6(R3)-aligned).",
      'asset': 'assets/images/cro_preview/cro-01.webp',
      'url': '',
    },
    {
      'title': 'Table of Contents & Structure',
      'tag': 'Page 1',
      'desc': '15 structured chapters: What is a CRO, Anatomy, BD & Trial Lifecycle Roadmap.',
      'asset': 'assets/images/cro_preview/cro-02.webp',
      'url': '',
    },
    {
      'title': 'Definition & 4 Types of CROs',
      'tag': 'Page 6',
      'desc': 'Full-Service CRO, Functional Service Provider (FSP), Boutique & Virtual CRO comparison.',
      'asset': 'assets/images/cro_preview/cro-03.webp',
      'url': '',
    },
    {
      'title': 'The Clinical Trial Journey',
      'tag': 'Page 12',
      'desc': 'Phases I-IV breakdown, study lifecycle from protocol design to closeout & key terms.',
      'asset': 'assets/images/cro_preview/cro-04.webp',
      'url': '',
    },
    {
      'title': 'Glossary of CRO Abbreviations',
      'tag': 'Page 36',
      'desc': 'Essential shorthand used in SOPs: CRA, CRF, ALCOA+, CTMS, MedDRA, and SAE.',
      'asset': 'assets/images/cro_preview/cro-05.webp',
      'url': '',
    },
  ];

  static final AdminPdfItem _defaultUvItem = AdminPdfItem(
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
    previewPages: 7,
    description:
        'Master EMR, Beer-Lambert Law with solved GPAT numericals, Woodward-Fieser Rules for dienes & enones, and IR Group Frequencies with KBr/Nujol instrumentation.',
  );

  static final List<Map<String, String>> _uvPreviews = [
    {
      'title': 'Official Cover — Practical Training Manual',
      'tag': 'Cover · Page 1',
      'desc': 'UV-Visible-IR Spectroscopy: 2026 Edition covering EMR, Colorimetry, UV & IR.',
      'asset': 'assets/images/uv_preview/page_01.png',
      'url': '',
    },
    {
      'title': 'Contents & 4-Chapter Roadmap',
      'tag': 'Page 3',
      'desc': 'Structured chapter layout from EMR fundamentals to IR group frequencies.',
      'asset': 'assets/images/uv_preview/page_03.png',
      'url': '',
    },
    {
      'title': 'Ch 1 Start: Introduction to Spectroscopy',
      'tag': 'Chapter 1 · Page 5',
      'desc': 'Chapter 1 opening: Electromagnetic radiation, wave mechanics & spectroscopy units.',
      'asset': 'assets/images/uv_preview/page_05.png',
      'url': '',
    },
    {
      'title': 'Ch 2 Start: Visible Spectroscopy (Colorimetry)',
      'tag': 'Chapter 2 · Page 12',
      'desc': 'Chapter 2 opening: Beer-Lambert Law, colorimetry principles & assay methods.',
      'asset': 'assets/images/uv_preview/page_12.png',
      'url': '',
    },
    {
      'title': 'Ch 3 Start: Ultraviolet (UV) Spectroscopy',
      'tag': 'Chapter 3 · Page 22',
      'desc': 'Chapter 3 opening: Electronic transitions, chromophores & Woodward-Fieser rules.',
      'asset': 'assets/images/uv_preview/page_22.png',
      'url': '',
    },
    {
      'title': 'Ch 4 Start: Infrared (IR) Spectroscopy',
      'tag': 'Chapter 4 · Page 36',
      'desc': 'Chapter 4 opening: Vibrational spectroscopy, dipole moment rule & group frequencies.',
      'asset': 'assets/images/uv_preview/page_36.png',
      'url': '',
    },
    {
      'title': 'One-Page Quick Revision Sheet',
      'tag': 'Page 50',
      'desc': 'Last-minute GPAT/semester formula sheet for UV-Vis & IR instrumentation.',
      'asset': 'assets/images/uv_preview/page_50.png',
      'url': '',
    },
  ];

  static final AdminPdfItem _defaultGpatItem = AdminPdfItem(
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
    previewPages: 7,
    description:
        'Complete 10-unit GPAT Pharmacology rapid revision with mnemonics, Drug-of-Choice & Antidote master tables, PK formulas, and 25 solved GPAT-level MCQs.',
  );

  static final List<Map<String, String>> _gpatPreviews = [
    {
      'title': 'Official Cover — GPAT Pharmacology',
      'tag': 'Cover · Page 1',
      'desc': 'GPAT 2027 · 2026 Edition — 30-page high-yield Pharmacology quick revision.',
      'asset': 'assets/images/gpat_preview/page_01.png',
      'url': '',
    },
    {
      'title': 'Unit 1: General Pharmacology & PK',
      'tag': 'Page 2',
      'desc': 'ADME, ion trapping, first-pass "VP SINGH" mnemonic, CYP inducers & inhibitors.',
      'asset': 'assets/images/gpat_preview/page_02.png',
      'url': '',
    },
    {
      'title': 'Unit 1: Receptors, ADRs & Tachyphylaxis',
      'tag': 'Page 3',
      'desc': 'Receptor response times, Type A–D ADRs, tolerance vs tachyphylaxis.',
      'asset': 'assets/images/gpat_preview/page_03.png',
      'url': '',
    },
    {
      'title': 'Unit 2: ANS & Adrenergic Master Table',
      'tag': 'Page 6',
      'desc': 'DUMBELS, Physostigmine vs Neostigmine, Propranolol "ABCDE" & BEAST β-blockers.',
      'asset': 'assets/images/gpat_preview/page_06.png',
      'url': '',
    },
    {
      'title': 'Unit 6: CVS, Diuretics & Antiarrhythmics',
      'tag': 'Page 17',
      'desc': 'Vaughan Williams Class I–IV, ACEi prodrugs, Digitalis & Nephron diuretics.',
      'asset': 'assets/images/gpat_preview/page_17.png',
      'url': '',
    },
    {
      'title': 'Unit 8: DOC, Antidotes & Teratogens',
      'tag': 'Page 22',
      'desc': 'Master high-yield tables: Drug of Choice, Poisoning Antidotes & Teratogens.',
      'asset': 'assets/images/gpat_preview/page_22.png',
      'url': '',
    },
    {
      'title': 'Unit 10: 25 Solved GPAT Practice MCQs',
      'tag': 'Page 27',
      'desc': 'Exam-grade pharmacology MCQs with crisp one-line explanations & trap alerts.',
      'asset': 'assets/images/gpat_preview/page_27.png',
      'url': '',
    },
  ];

  void _handlePrimaryAction(bool isUnlocked) async {
    AppHaptics.selectionClick();

    if (_isCro) {
      AdService.instance.showInterstitialAd(
        onDismissed: () {
          if (!mounted) return;
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (_) => SecurePdfReaderScreen(pdfItem: _resolvedItem),
            ),
          );
        },
      );
      return;
    }

    if (isUnlocked) {
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (_) => SecurePdfReaderScreen(pdfItem: _resolvedItem),
        ),
      );
      return;
    }

    if (_isGpat) {
      final unlocked = await StudentReviewsSection.showSubmitReviewSheet(
        context,
        unlockBannerText:
            'Submit a quick honest review below to unlock the GPAT Pharmacology Quick Revision Kit (30 Pages) immediately!',
      );
      if (unlocked && mounted) {
        setState(() {});
      }
      return;
    }

    final user = AuthService().currentUser;
    if (user == null) {
      final cred = await AuthService().signInWithGoogle();
      if (cred != null && mounted) {
        await _billing.syncUserEntitlements(
          cred.user?.uid ?? '',
          email: cred.user?.email,
        );
        if (!mounted) return;
        if (_billing.isUnlocked(_productId)) {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (_) => SecurePdfReaderScreen(pdfItem: _resolvedItem),
            ),
          );
          return;
        }
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Logged in as ${AuthService().displayName}. Ready to purchase guide!'),
            backgroundColor: const Color(0xFF059669),
          ),
        );
      }
      return;
    }

    // Direct Google Play checkout
    _billing.buyProductById(_productId);
  }

  void _shareGuide() {
    final url = _isPv
        ? 'https://pharmacode.in/blog/pharmacovigilance-interview-preparation-kit/'
        : _isCro
            ? 'https://pharmacode.in/career/'
            : _isInterview
                ? 'https://pharmacode.in/blog/pharma-interview-preparation-kit/'
                : _isCdm
                    ? 'https://pharmacode.in/blog/clinical-data-management-guide/'
                    : _isQa
                        ? 'https://pharmacode.in/blog/qa-qms-mastery-kit/'
                        : _isUv
                            ? 'https://pharmacode.in/blog/uv-visible-ir-spectroscopy-practical-manual/'
                            : _isGpat
                                ? 'https://pharmacode.in/blog/gpat-pharmacology-quick-revision-notes/'
                                : 'https://pharmacode.in/blog/regulatory-affairs-complete-guide/';
    final title = _isPv
        ? 'Pharmacovigilance Complete Guide & Interview Preparation Kit'
        : _isCro
            ? 'CRO Operations Manual – PharmaCode (2026 Edition)'
            : _isInterview
                ? 'Pharma Interview Complete Preparation Kit (QA | QC | Production)'
                : _isCdm
                    ? 'Clinical Data Management (CDM) Training Manual (2026 Edition)'
                    : _isQa
                        ? 'Pharma Quality Assurance & QMS Mastery Kit (Industrial QA, IPQA & QMS Playbook)'
                        : _isUv
                            ? 'UV-Visible-IR Spectroscopy: A Practical Training Manual (2026 Edition)'
                            : _isGpat
                                ? 'GPAT Pharmacology Quick Revision Notes (2026 Edition)'
                                : 'Regulatory Affairs (RA) Complete Guide — From Dossier to Drug Approval';

    SharePlus.instance.share(
      ShareParams(
        text: '📖 $title\n\n'
            'Check out this verified study guide on PharmaCode:\n$url',
        subject: title,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder<bool>(
      valueListenable: AppCommentsService.instance.hasSubmittedReviewNotifier,
      builder: (context, _, _) {
        return ValueListenableBuilder<Set<String>>(
      valueListenable: _billing.unlockedNotifier,
      builder: (context, unlockedSet, _) {
        final isUnlocked = _isCro ? true : _billing.isUnlocked(_productId);
        final primaryColor = _isPv
            ? const Color(0xFFDC2626)
            : _isCro
                ? const Color(0xFF059669)
                : _isInterview
                    ? const Color(0xFF7C3AED)
                    : _isCdm
                        ? const Color(0xFF0D9488)
                        : _isQa
                            ? const Color(0xFFEA580C)
                            : _isUv
                                ? const Color(0xFF4338CA)
                                : _isGpat
                                    ? const Color(0xFF0F766E)
                                    : const Color(0xFF2563EB);
        final gradientColors = _isPv
            ? [const Color(0xFF991B1B), const Color(0xFFDC2626)]
            : _isCro
                ? [const Color(0xFF065F46), const Color(0xFF059669)]
                : _isInterview
                    ? [const Color(0xFF4C1D95), const Color(0xFF7C3AED)]
                    : _isCdm
                        ? [const Color(0xFF042F2E), const Color(0xFF0F766E), const Color(0xFF0D9488)]
                        : _isQa
                            ? [const Color(0xFF7C2D12), const Color(0xFFC2410C), const Color(0xFFEA580C)]
                            : _isUv
                                ? [const Color(0xFF1E1B4B), const Color(0xFF3730A3), const Color(0xFF4F46E5)]
                                : _isGpat
                                    ? [const Color(0xFF064E3B), const Color(0xFF0F766E), const Color(0xFF10B981)]
                                    : [const Color(0xFF1E3A8A), const Color(0xFF2563EB)];

        return Scaffold(
          backgroundColor: AppTheme.background,
          appBar: AppBar(
            title: Text(
              _isPv
                  ? 'PV Interview Kit'
                  : _isCro
                      ? 'CRO Operations Manual'
                      : _isInterview
                          ? 'Pharma Interview Prep Kit'
                          : _isCdm
                              ? 'CDM Training Manual'
                              : _isQa
                                  ? 'QA & QMS Mastery Kit'
                                  : _isUv
                                      ? 'UV-Vis-IR Spectroscopy'
                                      : _isGpat
                                          ? 'GPAT Pharmacology Kit'
                                          : 'RA Complete Guide',
              style: GoogleFonts.dmSans(
                color: AppTheme.primaryNavy,
                fontWeight: FontWeight.w900,
                fontSize: 17,
              ),
            ),
            actions: [
              IconButton(
                icon: const Icon(Icons.share_rounded, size: 20),
                onPressed: _shareGuide,
                tooltip: 'Share Guide',
              ),
            ],
          ),
          bottomNavigationBar: _buildStickyBottomBar(isUnlocked, primaryColor),
          body: SingleChildScrollView(
            physics: kSmoothScrollPhysics,
            padding: const EdgeInsets.only(bottom: 30),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // 1. HERO HEADER
                _buildHeroBanner(gradientColors, isUnlocked),

                const SizedBox(height: 18),

                // 2. KEY VALUE PILLS & STATS
                _buildFeaturesGrid(primaryColor),

                const SizedBox(height: 22),

                // 3. SAMPLE PREVIEW CARDS (Real Previews With Zoom Lightbox)
                _buildSamplePreviewSection(primaryColor),

                const SizedBox(height: 24),

                // 4. CHAPTER ROADMAP (Complete Curriculum)
                _buildChapterRoadmap(primaryColor),

                const SizedBox(height: 24),

                // 5. INTERVIEW Q&A PREVIEW
                _buildInterviewQnAPreview(primaryColor),

                const SizedBox(height: 24),

                // 6. VALUE PROPOSITION / TRUST CARD
                _buildTrustCard(primaryColor, isUnlocked),

                const SizedBox(height: 16),
              ],
            ),
          ),
        );
      },
    );
      },
    );
  }

  Widget _buildHeroBanner(List<Color> gradientColors, bool isUnlocked) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.fromLTRB(16, 8, 16, 0),
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          colors: gradientColors,
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: gradientColors.first.withValues(alpha: 0.28),
            blurRadius: 16,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Flexible(
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3.5),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Text(
                    _isPv
                        ? 'OFFICIAL INTERVIEW PREP KIT'
                        : _isCro
                            ? 'CRO OPERATIONS MANUAL'
                            : _isInterview
                                ? 'INTERVIEW PREP & CAREER KIT'
                                : _isCdm
                                    ? 'CDM TRAINING MANUAL & WORKFLOW'
                                    : _isQa
                                        ? 'INDUSTRIAL QA, IPQA & QMS PLAYBOOK'
                                        : _isUv
                                            ? 'PRACTICAL SPECTROSCOPY TRAINING MANUAL'
                                            : _isGpat
                                                ? 'GPAT 2027 · HIGH-YIELD REVISION KIT'
                                                : 'COMPLETE DOSSIER & REGULATORY KIT',
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: GoogleFonts.dmSans(
                      color: gradientColors.first,
                      fontSize: 10,
                      fontWeight: FontWeight.w900,
                      letterSpacing: 0.3,
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              if (isUnlocked)
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3.5),
                  decoration: BoxDecoration(
                    color: Colors.white.withValues(alpha: 0.2),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(Icons.check_circle_rounded, color: Colors.white, size: 13),
                      const SizedBox(width: 4),
                      Text(
                        _isCro ? '100% FREE ACCESS' : 'UNLOCKED',
                        style: GoogleFonts.dmSans(
                          color: Colors.white,
                          fontSize: 10,
                          fontWeight: FontWeight.w800,
                        ),
                      ),
                    ],
                  ),
                ),
            ],
          ),
          const SizedBox(height: 12),
          Text(
            _isPv
                ? 'Pharmacovigilance (PV) Master Interview Guide'
                : _isCro
                    ? 'CRO Operations Manual (2026 Edition)'
                    : _isInterview
                        ? 'Pharma Interview Complete Preparation Kit (QA | QC | Production)'
                        : _isCdm
                            ? 'Clinical Data Management (CDM) Training Manual'
                            : _isQa
                                ? 'Pharma Quality Assurance & QMS Mastery Kit'
                                : _isUv
                                    ? 'UV-Visible-IR Spectroscopy: Practical Training Manual'
                                    : _isGpat
                                        ? 'GPAT Pharmacology Quick Revision Notes'
                                        : 'Regulatory Affairs (RA) Complete eCTD Guide',
            style: GoogleFonts.dmSans(
              color: Colors.white,
              fontSize: 21,
              fontWeight: FontWeight.w900,
              height: 1.2,
              letterSpacing: -0.4,
            ),
          ),
          const SizedBox(height: 6),
          Text(
            _isPv
                ? 'The definitive handbook covering ICSR case processing, MedDRA coding, WHO-UMC causality, and 100+ solved interview questions.'
                : _isCro
                    ? 'Comprehensive operational manual covering ICH-GCP E6(R2), clinical trial monitoring, SAE reporting, TMF management, and 50+ interview Q&As.'
                : _isInterview
                    ? 'The complete interview handbook for B.Pharm freshers. Covers HR, Production, QA and QC questions, scenario-based answers, full forms, rapid revision and interview tips, all in simple, easy English.'
                : _isCdm
                    ? 'A practitioner-to-leadership guide covering DMP, eCRF design, CDISC standards (CDASH/SDTM/ADaM), edit checks, query lifecycle, SAE reconciliation, MedDRA/WHO-DD coding, and database lock.'
                    : _isQa
                        ? 'The complete industrial playbook covering Deviations, CAPA, OOS/OOT Decision Trees, ALCOA+ Data Integrity, Revised Schedule M, and Top 30 Technical Interview Q&As.'
                        : _isUv
                            ? 'Complete 51-page practical manual covering EMR, Beer-Lambert Law with solved GPAT numericals, Woodward-Fieser Rules (dienes & enones), and IR Group Frequencies.'
                            : _isGpat
                                ? 'Complete 30-page GPAT Pharmacology rapid revision covering 10 high-yield units, mnemonics, DOC & Antidote master tables, PK formulas, and 25 solved MCQs.'
                                : 'The complete eCTD handbook covering Modules 1-5, USFDA 21 CFR, DMF, ANDA filing pathways, CDSCO regulations, and MNC interview Q&As.',
            style: GoogleFonts.dmSans(
              color: Colors.white.withValues(alpha: 0.9),
              fontSize: 12,
              height: 1.4,
            ),
          ),
          const SizedBox(height: 14),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              _buildWhiteTag(_isPv
                  ? 'Interview Kit'
                  : _isCro
                      ? 'Free Manual'
                      : _isInterview
                          ? 'Interview Kit'
                          : _isCdm
                              ? 'CDM Manual'
                              : _isQa
                                  ? 'QA & QMS Kit'
                                  : _isUv
                                      ? 'BP701T · Spectroscopy'
                                      : _isGpat
                                          ? 'GPAT Pharmacology'
                                          : 'eCTD Dossier'),
              _buildWhiteTag(_isPv
                  ? '15 Chapters'
                  : _isCro
                      ? '15 Chapters'
                      : _isInterview
                          ? '11 Sections'
                          : _isCdm
                              ? '13 Chapters'
                              : _isQa
                                  ? '14 Chapters'
                                  : _isUv
                                      ? '4 Chapters + Sheet'
                                      : _isGpat
                                          ? '10 Units + 25 MCQs'
                                          : '20 Sections'),
              _buildWhiteTag(_isPv
                  ? 'Argus & MedDRA'
                  : _isCro
                      ? 'CRA & GCP Manual'
                      : _isInterview
                          ? '200+ Q&A'
                          : _isCdm
                              ? 'CDISC Standards'
                              : _isQa
                                  ? '8 Tech Visuals'
                                  : _isUv
                                      ? 'Woodward-Fieser & IR'
                                      : _isGpat
                                          ? 'Master Tables'
                                          : 'Modules 1-5 eCTD'),
              _buildWhiteTag(_isPv
                  ? 'Offline Reading Enabled'
                  : _isCro
                      ? '100% Free Access'
                      : _isInterview
                          ? '58 Pages'
                          : _isCdm
                              ? '36 Pages'
                              : _isQa
                                  ? '55 Pages'
                                  : _isUv
                                      ? '51 Pages'
                                      : _isGpat
                                          ? '30 Pages'
                                          : 'Offline Reading Enabled'),
              if (_isInterview || _isCdm || _isQa || _isUv || _isGpat) _buildWhiteTag('Offline Reading Enabled'),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildWhiteTag(String label) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3.5),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.16),
        borderRadius: BorderRadius.circular(6),
      ),
      child: Text(
        label,
        style: GoogleFonts.dmSans(
          color: Colors.white,
          fontSize: 10.5,
          fontWeight: FontWeight.w700,
        ),
      ),
    );
  }

  Widget _buildFeaturesGrid(Color primaryColor) {
    final features = _isPv
        ? [
            {'icon': Icons.psychology_rounded, 'title': '100% Fresher Friendly', 'desc': 'Simple English with no gatekeeping jargon'},
            {'icon': Icons.assignment_turned_in_rounded, 'title': 'Real ICSR Cases', 'desc': 'WHO-UMC & Naranjo algorithm walk-throughs'},
            {'icon': Icons.forum_rounded, 'title': 'HR & Technical Q&A', 'desc': '100+ Solved questions asked by TCS, IQVIA, Cognizant'},
            {'icon': Icons.offline_pin_rounded, 'title': 'Offline Smart Reader', 'desc': 'Read anytime with zero mobile data inside PharmaCode'},
          ]
        : _isCro
            ? [
                {'icon': Icons.biotech_rounded, 'title': '100% Free & Open', 'desc': 'Complete sponsored access with zero registration'},
                {'icon': Icons.verified_user_rounded, 'title': 'ICH-GCP E6(R2) Ready', 'desc': 'Site selection, protocol, ICF, and SDV checklists'},
                {'icon': Icons.assignment_turned_in_rounded, 'title': 'Real Case Scenarios', 'desc': '24hr SAE escalation, deviation logs & query tracking'},
                {'icon': Icons.forum_rounded, 'title': 'MNC Interview Prep', 'desc': '50+ Solved scenario questions for CRA & CRC trainees'},
              ]
            : _isInterview
                ? [
                    {'icon': Icons.forum_rounded, 'title': '200+ Interview Q&A', 'desc': 'Real answers for HR, Production, QA and QC rounds'},
                    {'icon': Icons.account_tree_rounded, 'title': '15+ Flow Diagrams', 'desc': 'Granulation, deviation, OOS, validation, HPLC & dissolution'},
                    {'icon': Icons.text_fields_rounded, 'title': '65+ Full Forms', 'desc': 'Written-test favourites, grouped for easy memory'},
                    {'icon': Icons.quiz_rounded, 'title': 'Practice Zone', 'desc': 'Self-test with answer key, mock interview sheet & 7-day plan'},
                  ]
                : _isCdm
                    ? [
                        {'icon': Icons.table_chart_rounded, 'title': 'CDISC Standards', 'desc': 'CDASH, SDTM, ADaM, controlled terminology & Define-XML'},
                        {'icon': Icons.rule_folder_rounded, 'title': 'Validation & Queries', 'desc': 'Automated edit checks, discrepancy workflows & SLA tracking'},
                        {'icon': Icons.sync_alt_rounded, 'title': 'SAE Reconciliation', 'desc': 'Clinical EDC vs safety database reconciliation matrix'},
                        {'icon': Icons.lock_clock_rounded, 'title': 'Database Lock (DBL)', 'desc': 'Soft lock, hard lock, unlock governance & readiness checklist'},
                      ]
                    : _isQa
                        ? [
                            {'icon': Icons.account_tree_rounded, 'title': '8 Technical Visuals', 'desc': 'Master OOS decision tree, 6M Fishbone, QMS lifecycle & V-model'},
                            {'icon': Icons.assignment_rounded, 'title': '5 Sample Forms', 'desc': 'Deviation, CAPA, Change Control, OOS report & Line Clearance checklists'},
                            {'icon': Icons.rule_folder_rounded, 'title': 'Revised Schedule M', 'desc': '2023/2024 compliance, WHO & US FDA 21 CFR 211 cross-mapped'},
                            {'icon': Icons.forum_rounded, 'title': 'Top 30 Technical Q&A', 'desc': '4-part structured interview answers with definitions, examples & keywords'},
                          ]
                        : _isUv
                            ? [
                                {'icon': Icons.calculate_rounded, 'title': 'Beer-Lambert Numericals', 'desc': 'Solved Methyl Testosterone, Paracetamol & two-component assay problems'},
                                {'icon': Icons.auto_graph_rounded, 'title': 'Woodward-Fieser Rules', 'desc': 'Base values (217/253/215/202 nm) + step-by-step λmax calculations'},
                                {'icon': Icons.sensors_rounded, 'title': 'IR Group Frequencies', 'desc': 'Hooke\'s Law, Fermi resonance, KBr pellet & 4000–650 cm⁻¹ master table'},
                                {'icon': Icons.bolt_rounded, 'title': 'One-Page Revision Sheet', 'desc': 'Dedicated page-50 formula sheet for GPAT & B.Pharm Sem 7 exams'},
                              ]
                            : _isGpat
                                ? [
                                    {'icon': Icons.menu_book_rounded, 'title': '10 High-Yield Units', 'desc': 'General PK, ANS, Autacoids, Endocrine, CNS, CVS, Chemo & Master Tables'},
                                    {'icon': Icons.psychology_rounded, 'title': 'Exam Mnemonics', 'desc': 'VP SINGH, DUMBELS, ABCDE, BEAST, PERIS, DISCO & trap alerts'},
                                    {'icon': Icons.table_chart_rounded, 'title': 'DOC & Antidote Tables', 'desc': 'Instant lookup for Drug of Choice, Poisoning Antidotes & Teratogens'},
                                    {'icon': Icons.quiz_rounded, 'title': '25 Solved GPAT MCQs', 'desc': 'Exam-standard MCQs with crisp one-line reasoning & formula book'},
                                  ]
                                : [
                {'icon': Icons.account_tree_rounded, 'title': 'eCTD 5 Modules', 'desc': 'Complete ICH M4 dossier architecture explained'},
                {'icon': Icons.gavel_rounded, 'title': 'Global Regulations', 'desc': 'USFDA 21 CFR, EMA Centralised & CDSCO Sugam'},
                {'icon': Icons.folder_special_rounded, 'title': 'DMF & ANDA Filings', 'desc': 'Bioequivalence criteria, SUPAC & stability'},
                {'icon': Icons.verified_rounded, 'title': 'Industry Verified Notes', 'desc': 'ICH CTD dossiers, DMF templates & submission checklists'},
              ];

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Key Highlights & Inclusions',
            style: GoogleFonts.dmSans(
              color: AppTheme.primaryNavy,
              fontSize: 16,
              fontWeight: FontWeight.w900,
              letterSpacing: -0.3,
            ),
          ),
          const SizedBox(height: 10),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              crossAxisSpacing: 10,
              mainAxisSpacing: 10,
              childAspectRatio: 1.65,
            ),
            itemCount: features.length,
            itemBuilder: (context, i) {
              final f = features[i];
              return Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: AppTheme.borderSoft),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withValues(alpha: 0.02),
                      blurRadius: 6,
                      offset: const Offset(0, 2),
                    ),
                  ],
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Icon(f['icon'] as IconData, size: 20, color: primaryColor),
                    const SizedBox(height: 6),
                    Text(
                      f['title'] as String,
                      style: GoogleFonts.dmSans(
                        fontWeight: FontWeight.w800,
                        fontSize: 12,
                        color: AppTheme.primaryNavy,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    const SizedBox(height: 2),
                    Text(
                      f['desc'] as String,
                      style: GoogleFonts.dmSans(
                        fontSize: 10.5,
                        color: AppTheme.textMuted,
                        height: 1.25,
                      ),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              );
            },
          ),
        ],
      ),
    );
  }

  // ─── VERIFIED SAMPLE PREVIEW SECTION WITH REAL DOCUMENT IMAGES ───────────────
  Widget _buildSamplePreviewSection(Color primaryColor) {
    final items = _isPv
        ? _pvPreviews
        : _isCro
            ? _croPreviews
            : _isInterview
                ? _interviewPreviews
                : _isCdm
                    ? _cdmPreviews
                    : _isQa
                        ? _qaPreviews
                        : _isUv
                            ? _uvPreviews
                            : _isGpat
                                ? _gpatPreviews
                                : _raPreviews;

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Inside the PDF · Verified Samples',
                      style: GoogleFonts.dmSans(
                        color: AppTheme.primaryNavy,
                        fontSize: 16,
                        fontWeight: FontWeight.w900,
                        letterSpacing: -0.3,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    const SizedBox(height: 2),
                    Text(
                      'Tap any sample to zoom & preview high-res pages',
                      style: GoogleFonts.dmSans(
                        color: AppTheme.textMuted,
                        fontSize: 11,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3.5),
                decoration: BoxDecoration(
                  color: primaryColor.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  '${items.length} Samples',
                  style: GoogleFonts.dmSans(
                    color: primaryColor,
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          // Horizontal carousel of sample preview cards with real document images
          SizedBox(
            height: 245,
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              physics: const ClampingScrollPhysics(parent: AlwaysScrollableScrollPhysics()),
              itemCount: items.length,
              itemBuilder: (context, i) {
                final item = items[i];
                return GestureDetector(
                  onTap: () => _openLightbox(items, i, primaryColor),
                  child: Container(
                    width: 180,
                    margin: const EdgeInsets.only(right: 12),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: AppTheme.borderSoft),
                      boxShadow: [
                        BoxShadow(
                          color: Colors.black.withValues(alpha: 0.04),
                          blurRadius: 8,
                          offset: const Offset(0, 3),
                        ),
                      ],
                    ),
                    clipBehavior: Clip.antiAlias,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Document page image container
                        SizedBox(
                          height: 145,
                          width: double.infinity,
                          child: Stack(
                            fit: StackFit.expand,
                            children: [
                              _buildPreviewImage(item),
                              // Top page badge
                              Positioned(
                                top: 8,
                                left: 8,
                                child: Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2.5),
                                  decoration: BoxDecoration(
                                    color: Colors.black.withValues(alpha: 0.72),
                                    borderRadius: BorderRadius.circular(5),
                                  ),
                                  child: Text(
                                    item['tag'] ?? '',
                                    style: GoogleFonts.dmSans(
                                      color: Colors.white,
                                      fontSize: 10,
                                      fontWeight: FontWeight.w800,
                                    ),
                                  ),
                                ),
                              ),
                              // Zoom hint badge
                              Positioned(
                                top: 8,
                                right: 8,
                                child: Container(
                                  padding: const EdgeInsets.all(4),
                                  decoration: BoxDecoration(
                                    color: Colors.black.withValues(alpha: 0.55),
                                    shape: BoxShape.circle,
                                  ),
                                  child: const Icon(
                                    Icons.zoom_in_rounded,
                                    color: Colors.white,
                                    size: 14,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                        // Title and Description
                        Expanded(
                          child: Padding(
                            padding: const EdgeInsets.all(10),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  item['title'] ?? '',
                                  style: GoogleFonts.dmSans(
                                    color: AppTheme.primaryNavy,
                                    fontWeight: FontWeight.w800,
                                    fontSize: 12,
                                    height: 1.2,
                                  ),
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                ),
                                const SizedBox(height: 3),
                                Expanded(
                                  child: Text(
                                    item['desc'] ?? '',
                                    style: GoogleFonts.dmSans(
                                      color: AppTheme.textMuted,
                                      fontSize: 10.5,
                                      height: 1.25,
                                    ),
                                    maxLines: 2,
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildPreviewImage(Map<String, String> item, {BoxFit fit = BoxFit.cover}) {
    final asset = item['asset'];
    final url = item['url'];

    if (asset != null && asset.isNotEmpty) {
      return Image.asset(
        asset,
        fit: fit,
        errorBuilder: (context, error, stackTrace) {
          if (url != null && url.isNotEmpty) {
            return CachedNetworkImage(
              imageUrl: url,
              fit: fit,
              placeholder: (context, url) => Container(
                color: const Color(0xFFF1F5F9),
                child: const Center(
                  child: SizedBox(
                    width: 20,
                    height: 20,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  ),
                ),
              ),
              errorWidget: (context, url, error) => _buildPlaceholderTile(item),
            );
          }
          return _buildPlaceholderTile(item);
        },
      );
    } else if (url != null && url.isNotEmpty) {
      return CachedNetworkImage(
        imageUrl: url,
        fit: fit,
        placeholder: (context, url) => Container(
          color: const Color(0xFFF1F5F9),
          child: const Center(
            child: SizedBox(
              width: 20,
              height: 20,
              child: CircularProgressIndicator(strokeWidth: 2),
            ),
          ),
        ),
        errorWidget: (context, url, error) => _buildPlaceholderTile(item),
      );
    }
    return _buildPlaceholderTile(item);
  }

  Widget _buildPlaceholderTile(Map<String, String> item) {
    return Container(
      color: const Color(0xFFEEF2FF),
      alignment: Alignment.center,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const Icon(Icons.picture_as_pdf_rounded, color: Color(0xFF4C6EF5), size: 28),
          const SizedBox(height: 4),
          Text(
            item['tag'] ?? 'Preview',
            style: GoogleFonts.dmSans(
              color: const Color(0xFF4C6EF5),
              fontWeight: FontWeight.w700,
              fontSize: 10,
            ),
          ),
        ],
      ),
    );
  }

  void _openLightbox(List<Map<String, String>> items, int initialIndex, Color primaryColor) {
    showDialog(
      context: context,
      barrierColor: Colors.black.withValues(alpha: 0.92),
      builder: (ctx) => _SampleLightboxDialog(
        items: items,
        initialIndex: initialIndex,
        primaryColor: primaryColor,
        isUnlocked: _isCro ? true : _billing.isUnlocked(_productId),
        onPrimaryAction: () {
          Navigator.pop(ctx);
          _handlePrimaryAction(_isCro ? true : _billing.isUnlocked(_productId));
        },
        actionButtonText: _isCro
            ? 'Read CRO Manual (Free)'
            : (_billing.isUnlocked(_productId)
                ? 'Read Full PDF'
                : (_isPv
                    ? 'Unlock Guide · ₹49'
                    : (_isInterview
                        ? 'Unlock Kit · ₹149'
                        : (_isCdm
                            ? 'Unlock Manual · ₹149'
                            : (_isQa
                                ? 'Unlock Kit · ₹199'
                                : (_isUv
                                    ? 'Unlock Manual · ₹89'
                                    : (_isGpat
                                        ? 'Unlock Free via Review'
                                        : 'Unlock Guide · ₹99'))))))),
      ),
    );
  }

  Widget _buildChapterRoadmap(Color primaryColor) {
    final pvChapters = [
      {'ch': '01', 'title': 'PV Fundamentals & Terminology', 'desc': 'Core concepts, definitions, Thalidomide tragedy & industry evolution.'},
      {'ch': '02', 'title': 'Global & Indian Regulatory Framework', 'desc': 'WHO, US FDA 21 CFR, EMA, CDSCO regulations & PvPI.'},
      {'ch': '03', 'title': 'ICSR & Case Processing Workflow', 'desc': 'Case intake, triage, duplicate check, data entry & quality review.'},
      {'ch': '04', 'title': 'Four Minimum Criteria for Valid Case', 'desc': 'Identifiable patient, reporter, suspect drug & adverse event rules.'},
      {'ch': '05', 'title': 'MedDRA & WHODrug Concepts', 'desc': '5-tier hierarchy (SOC, HLGT, HLT, PT, LLT) & dictionary coding.'},
      {'ch': '06', 'title': 'Causality Assessment Algorithms', 'desc': 'Step-by-step WHO-UMC criteria & Naranjo score calculation.'},
      {'ch': '07', 'title': 'Safety Signal Detection & Management', 'desc': 'Disproportionality analysis, PRR, ROR & post-marketing surveillance.'},
      {'ch': '08', 'title': 'PSUR / PBRER / DSUR Aggregate Reports', 'desc': 'Periodic safety update report structures and regulatory timelines.'},
      {'ch': '09', 'title': 'Risk Management Plans (RMP & REMS)', 'desc': 'Proactive risk mitigation, educational materials & safety alerts.'},
      {'ch': '10', 'title': 'Good Pharmacovigilance Practices (GVP)', 'desc': 'EU GVP modules I-XVI and inspection readiness standard.'},
      {'ch': '11', 'title': 'PV Databases (Argus Safety & ArisGlobal)', 'desc': 'Software navigation, audit trails & E2B(R3) electronic transmission.'},
      {'ch': '12', 'title': 'HR Interview Behavioral Questions', 'desc': 'Situational questions with STAR technique model answers.'},
      {'ch': '13', 'title': 'Core Technical Interview Q&A', 'desc': '50+ High-frequency technical questions asked in pharma MNCs.'},
      {'ch': '14', 'title': 'Real-World Scenarios & Case Studies', 'desc': 'Complex case studies: multiple suspects, pregnancy & off-label use.'},
      {'ch': '15', 'title': 'ATS Resume Templates & Mock Strategy', 'desc': 'Keywords, resume builder checklist & final day revision sheet.'},
    ];

    final croChapters = [
      {'ch': '01', 'title': 'Welcome: What Exactly Is a CRO?', 'desc': 'Definition, why the industry exists, 4 types of CROs & fresher entry points.'},
      {'ch': '02', 'title': 'Anatomy of a CRO — Where Freshers Fit', 'desc': 'Core departments, career ladders, governance & the SOP hierarchy.'},
      {'ch': '03', 'title': 'Business Development & Contracts', 'desc': 'RFP lifecycle, winning proposals, contract models & change orders.'},
      {'ch': '04', 'title': 'The Clinical Trial Journey', 'desc': 'Phases I to IV, trial lifecycle end-to-end & key daily terminology.'},
      {'ch': '05', 'title': 'ICH-GCP Guidelines & Ethical Oversight', 'desc': '13 Core principles, Institutional Ethics Committees & participant rights.'},
      {'ch': '06', 'title': 'Site Selection & Feasibility Assessment', 'desc': 'Investigator capabilities, site infrastructure & greenlight qualifications.'},
      {'ch': '07', 'title': 'Site Initiation Visits (SIV)', 'desc': 'Site activation checklist, staff training, delegation logs & readiness sign-off.'},
      {'ch': '08', 'title': 'Investigational Medicinal Products (IMP)', 'desc': 'Accountability logs, temperature management, dispensing & drug returns.'},
      {'ch': '09', 'title': 'Interim Monitoring Visits (IMV)', 'desc': 'On-site monitoring workflows, finding classifications & visit reports.'},
      {'ch': '10', 'title': 'Source Document Verification (SDV)', 'desc': 'ALCOA+ principles, hospital source verification & data discrepancy queries.'},
      {'ch': '11', 'title': 'Safety Desk & SAE Expedited Reporting', 'desc': '24-Hour regulatory clock for fatal/unexpected events & CIOMS-I reporting.'},
      {'ch': '12', 'title': 'Clinical Data Management (CDM)', 'desc': 'eCRF specifications, automated edit checks, query resolution & DB lock.'},
      {'ch': '13', 'title': 'Trial Master File (TMF / eTMF)', 'desc': 'DIA reference model, essential document archiving & audit readiness.'},
      {'ch': '14', 'title': 'Close-Out Visits (COV) & Archiving', 'desc': 'Site closeout, 25-year record retention & clinical study reports (CSR).'},
      {'ch': '15', 'title': 'Your Career Roadmap & 90-Day Blueprint', 'desc': '50+ Interview Q&As for CRA/CRC freshers, resume tips & onboarding survival.'},
    ];

    final raSections = [
      {'ch': '01', 'title': 'What Is Regulatory Affairs?', 'desc': 'Clear definition, purpose and scope — why RA exists and what the function actually does.'},
      {'ch': '02', 'title': 'Role of the RA Professional', 'desc': 'What an RA person does day-to-day across submission, review, labelling and lifecycle.'},
      {'ch': '03', 'title': 'Regulatory Bodies of the World', 'desc': 'FDA, EMA, MHRA, PMDA, NMPA, ANVISA and all major regulators — mapped and explained.'},
      {'ch': '04', 'title': 'India Spotlight — CDSCO', 'desc': "India's central drug regulatory body — structure, DCGI, licensing and enforcement."},
      {'ch': '05', 'title': 'India 2026 Update & ICH Status', 'desc': "Latest regulatory updates, India's ICH membership progress and what it means."},
      {'ch': '06', 'title': 'Dossier & Drug Master File (DMF)', 'desc': 'What is a dossier? Types of DMFs, contents and how they feed into applications.'},
      {'ch': '07', 'title': 'Common Technical Document (CTD)', 'desc': 'The globally harmonised dossier format — purpose, structure and ICH M4 guidance.'},
      {'ch': '08', 'title': 'CTD Triangle & Module 1', 'desc': 'Visual CTD triangle explained module-by-module, including the region-specific Module 1.'},
      {'ch': '09', 'title': 'eCTD — Electronic Submissions', 'desc': 'Electronic CTD format, backbone, sequence numbering and regulatory expectations.'},
      {'ch': '10', 'title': 'New Drug Application (NDA)', 'desc': 'US NDA process — when to file, what sections are required and the FDA review pathway.'},
      {'ch': '11', 'title': 'IND, ANDA & BLA Explained', 'desc': 'Investigational, generic and biologics application types — clearly differentiated.'},
      {'ch': '12', 'title': 'Marketing Authorisation Application (MAA)', 'desc': 'EU MAA filing — EMA procedures, CHMP, centralised vs decentralised pathways.'},
      {'ch': '13', 'title': 'US vs EU vs India — Quick Compare', 'desc': 'Side-by-side comparison table for key regulatory requirements, timelines and terminology.'},
      {'ch': '14', 'title': 'RA Across the Product Lifecycle', 'desc': "RA's role from clinical development through approval to post-marketing variations."},
      {'ch': '15', 'title': 'Skills & Career Ladder', 'desc': 'Skills the industry looks for and the career path from associate to director.'},
      {'ch': '16', 'title': 'Who Hires RA Professionals?', 'desc': 'Innovator pharma, generics, biotech, CROs, consultancies — the full hiring landscape.'},
      {'ch': '17', 'title': 'Interview Preparation', 'desc': '10 real RA interview questions with model answers and explanation strategies.'},
      {'ch': '18', 'title': 'End-to-End Submission Flow', 'desc': 'Visual flowchart from pre-clinical studies through IND, dossier, review to approval.'},
      {'ch': '19', 'title': 'Tricky Points & Mix-Ups', 'desc': 'Common confusions cleared — CTD vs eCTD, NDA vs MAA, CDSCO vs DCGI and more.'},
      {'ch': '20', 'title': 'Glossary — Quick Reference', 'desc': 'All key terms, abbreviations and acronyms in one clean, scannable glossary.'},
    ];

    final interviewSections = [
      {'ch': '01', 'title': 'Introduction', 'desc': 'QA vs QC vs Production, how they work together, regulators and GMP documents.'},
      {'ch': '02', 'title': 'HR Interview Q&A', 'desc': 'Tell me about yourself, strengths, salary, shifts, plus do\'s and don\'ts.'},
      {'ch': '03', 'title': 'Production Questions', 'desc': 'GMP, BMR, line clearance, granulation, compression, tablet defects, cleaning, HVAC, yield.'},
      {'ch': '04', 'title': 'QA Questions', 'desc': 'Deviation, CAPA, change control, OOS/OOT, validation, audits, ALCOA, data integrity.'},
      {'ch': '05', 'title': 'QC Questions', 'desc': 'HPLC, UV, dissolution, limit tests, stability studies, calculations.'},
      {'ch': '06', 'title': 'Scenario-Based Questions', 'desc': 'Batch fail, contamination, low yield, calibration issue, data falsification.'},
      {'ch': '07', 'title': 'Short Notes', 'desc': 'GMP, GLP, GDP, ALCOA, validation types, cleanroom grades, stability zones, water systems.'},
      {'ch': '08', 'title': 'Important Full Forms (65+)', 'desc': 'Complete list with memory groups and tips for written tests.'},
      {'ch': '09', 'title': 'Rapid Revision', 'desc': 'One-line answers and master tables for the night before.'},
      {'ch': '10', 'title': 'Interview Tips', 'desc': 'Checklist, common mistakes, tough questions, interview-day guide, resume tips.'},
      {'ch': '11', 'title': 'Extra Practice Zone', 'desc': '30-question self-test, mock interview sheet, 7-day study plan, glossary, rapid-fire Q&A.'},
    ];

    final cdmChapters = [
      {'ch': '01', 'title': 'Foundations of CDM', 'desc': 'Definition, why data quality is a regulatory requirement, and the end-to-end trial lifecycle.'},
      {'ch': '02', 'title': 'The Data Management Plan (DMP)', 'desc': 'Purpose, core sections, and study-level vs program-level governance.'},
      {'ch': '03', 'title': 'CRF & eCRF Design', 'desc': 'From clinical protocol to case report forms, design principles & database validation.'},
      {'ch': '04', 'title': 'Clinical Data Standards (CDISC)', 'desc': 'CDASH acquisition, SDTM tabulation, ADaM analysis models & Define-XML metadata.'},
      {'ch': '05', 'title': 'Validation & Edit Checks', 'desc': 'Edit check categories, logic specifications, lifecycle & manual listing review.'},
      {'ch': '06', 'title': 'Query Management', 'desc': 'Query lifecycle, issue prioritisation, SLA resolution & study oversight metrics.'},
      {'ch': '07', 'title': 'SAE Reconciliation', 'desc': 'Safety database vs clinical database divergence, reconciliation matrix & discrepancy handling.'},
      {'ch': '08', 'title': 'Medical Coding', 'desc': 'MedDRA hierarchy, WHO Drug Dictionary (WHO-DD), coding workflow & quality control.'},
      {'ch': '09', 'title': 'External Data Management', 'desc': 'Central labs, eCOA, ePRO, imaging, ECG & wearables integration via DTA.'},
      {'ch': '10', 'title': 'Risk-Based Quality Management (RBQM)', 'desc': 'Critical-to-Quality (CtQ) factors, Quality Tolerance Limits (QTLs) & centralised monitoring.'},
      {'ch': '11', 'title': 'Database Lock & Unlock (DBL)', 'desc': 'Lock readiness checklist, soft vs hard lock, blind breaking & controlled unlock procedures.'},
      {'ch': '12', 'title': 'The CDM Technology Stack', 'desc': 'EDC, CTMS, RTSM/IWRS, safety databases & seamless systems interoperability.'},
      {'ch': '13', 'title': 'Quality, Audits & Inspections', 'desc': 'CDM Quality Management System (QMS), sponsor audits & recurring regulatory findings.'},
      {'ch': 'A', 'title': 'Appendix A: CDM RACI Matrix', 'desc': 'Role responsibilities across Data Associate, Lead DM, Biostat, Safety, CRA & PI.'},
      {'ch': 'B', 'title': 'Appendix B: Glossary of Terms', 'desc': 'Plain-English alphabetical definitions of 40+ clinical data management terms.'},
      {'ch': 'C', 'title': 'Appendix C: Sample DMP Template', 'desc': 'Illustrative Data Management Plan table of contents for trial kickoff.'},
      {'ch': 'D', 'title': 'Appendix D: Quality Metrics Dashboard', 'desc': 'Key performance indicators reviewed at monthly study oversight meetings.'},
    ];

    final qaChapters = [
      {'ch': '01', 'title': 'QA vs QC vs Production', 'desc': 'Three plant departments, responsibilities, reporting hierarchy & independent QA authority.'},
      {'ch': '02', 'title': 'GMP, cGMP & Revised Schedule M', 'desc': 'Good manufacturing practice, legal requirements, Schedule M 2023/2024 & WHO/FDA comparison.'},
      {'ch': '03', 'title': 'Pharmaceutical Quality System (QMS)', 'desc': 'ICH Q10 lifecycle model, management responsibility, CAPA system & continuous quality improvement.'},
      {'ch': '04', 'title': 'Deviations & Incidents', 'desc': 'Detection, Minor/Major/Critical classification, 24h reporting, 30-day closure & deviation report form.'},
      {'ch': '05', 'title': 'CAPA & Root Cause Analysis (RCA)', 'desc': 'Corrective vs Preventive Action, Fishbone 6M, 5-Why methodology & sample CAPA record form.'},
      {'ch': '06', 'title': 'Change Control Management', 'desc': 'Formal change triggers, Minor vs Major changes, risk assessment & sample Change Control Request form.'},
      {'ch': '07', 'title': 'OOS, OOT & OOC Investigation', 'desc': 'US FDA May 2022 guidance, Phase I Lab Investigation, Phase II Manufacturing Investigation & Master Decision Tree.'},
      {'ch': '08', 'title': 'Data Integrity, ALCOA+ & 21 CFR Part 11', 'desc': 'Attributable, Legible, Contemporaneous, Original, Accurate + Complete, audit trails & electronic signatures.'},
      {'ch': '09', 'title': 'IPQA in Action — Shop Floor Mastery', 'desc': 'Line clearance (A/B/C), environmental monitoring, AQL sampling, in-process testing & shop floor checklist.'},
      {'ch': '10', 'title': 'Validation & Qualification', 'desc': 'URS, DQ, IQ, OQ, PQ (V-Model), Process Validation (Stages 1-3), Cleaning Validation & MAC calculation.'},
      {'ch': '11', 'title': 'Market Complaints & Product Recall', 'desc': 'Complaint triage, retain sample testing, Class I, II, III recall criteria under CDSCO & mock recalls.'},
      {'ch': '12', 'title': 'Audit Facing & US FDA Form 483', 'desc': 'Front room / back room inspection strategy, Form 483 15-day response roadmap, Warning Letters & Import Alerts.'},
      {'ch': '13', 'title': 'Top 30 Technical QA/QC Interview Q&A', 'desc': 'High-frequency industrial questions with 4-part model: Definition, Plant Explanation, Example & Keywords.'},
      {'ch': '14', 'title': 'One-Page Industrial Cheat Sheet', 'desc': 'Last-minute revision covering core terms, timelines, formulas, investigation steps & audit rules.'},
    ];

    final uvChapters = [
      {'ch': '01', 'title': 'Introduction to Spectroscopy (pp. 4–11)', 'desc': 'EMR wave mechanics, Planck equation (E = hν = hc/λ), Kayser & Fresnel units, dispersion & EM spectrum.'},
      {'ch': '02', 'title': 'Visible Spectroscopy & Colorimetry (pp. 12–21)', 'desc': '400–800 nm, Beer-Lambert Law (A = εcl = A¹%·l·c), solved GPAT/GATE assay numericals & complementary filters.'},
      {'ch': '03', 'title': 'UV Spectroscopy & Woodward-Fieser (pp. 22–35)', 'desc': 'Electronic transitions (σ→σ*, n→σ*, π→π*, n→π*), K/R/B/E bands, spectral shifts, diene/enone rules & D₂ lamps.'},
      {'ch': '04', 'title': 'Infrared (IR) Spectroscopy (pp. 36–49)', 'desc': '4000–650 cm⁻¹ functional/fingerprint regions, dipole rule, Hooke\'s law, DOF (3n−5 / 3n−6), KBr pellet & detectors.'},
      {'ch': '05', 'title': 'One-Page Quick Revision Sheet (p. 50)', 'desc': 'High-speed exam cheat sheet of all formulas, lamps, cuvettes, base values & IR frequencies.'},
    ];

    final gpatUnits = [
      {'ch': '01', 'title': 'General Pharmacology (PK & PD)', 'desc': 'ADME, ion trapping, first-pass "VP SINGH", CYP inducers/inhibitors, receptor response times & Type A–D ADRs.'},
      {'ch': '02', 'title': 'Autonomic Nervous System (ANS)', 'desc': 'DUMBELS, Physostigmine vs Neostigmine, Atropine, Propranolol "ABCDE", BEAST β-blockers & receptor table.'},
      {'ch': '03', 'title': 'Autacoids & Respiratory', 'desc': 'Histamine H₁–H₃, triptans, COX-1/2 NSAIDs, Paracetamol NAPQI + N-acetylcysteine, Gout & Asthma.'},
      {'ch': '04', 'title': 'Endocrine Pharmacology', 'desc': 'Antithyroid "PCM", Insulin 51 aa, OHA (SU, Metformin, DPP-4, SGLT-2), Corticosteroids & SERMs.'},
      {'ch': '05', 'title': 'CNS & Muscle Relaxants', 'desc': 'NMJ blockers, Guedel stages, N₂O diffusion hypoxia, Halothane MH, BZDs, Antiepileptics "BD Hisab", Opioids.'},
      {'ch': '06', 'title': 'CVS, Diuretics, Blood & GIT', 'desc': 'ACEi prodrugs "Captain Lassi", Digitalis, Vaughan Williams Class I–IV, Nephron diuretics & H. pylori "COMT".'},
      {'ch': '07', 'title': 'Chemotherapy & Anticancer', 'desc': 'β-lactams, Cotrimoxazole 1:5/1:20, Anti-TB "PERIS", Leprosy MDT, Doxorubicin/Dexrazoxane & Cyclophosphamide/Mesna.'},
      {'ch': '08', 'title': 'Master Tables (DOC, Antidotes, Teratogens)', 'desc': 'Drug of Choice, Poisoning Antidotes, ADRs "DISCO", Teratogens (Lithium = Ebstein\'s anomaly) & mAbs.'},
      {'ch': '09', 'title': 'PK Formulas & 13 MCQ Trap Alerts', 'desc': 'Vd, Cl, t½, loading/maintenance dose, injection angles & common GPAT exam traps.'},
      {'ch': '10', 'title': '25 Solved GPAT Practice MCQs', 'desc': 'High-yield exam questions with one-line explanations for final self-testing.'},
    ];

    final chapters = _isPv
        ? pvChapters
        : _isCro
            ? croChapters
            : _isInterview
                ? interviewSections
                : _isCdm
                    ? cdmChapters
                    : _isQa
                        ? qaChapters
                        : _isUv
                            ? uvChapters
                            : _isGpat
                                ? gpatUnits
                                : raSections;

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Expanded(
                child: Text(
                  _isPv
                      ? '15-Chapter Curriculum'
                      : _isCro
                          ? '15-Chapter Curriculum'
                          : _isInterview
                              ? '11-Section Curriculum'
                              : _isCdm
                                  ? '13 Chapters & 4 Appendices'
                                  : _isQa
                                      ? '14-Chapter Industrial Playbook'
                                      : _isUv
                                          ? '4 Chapters + Revision Sheet'
                                          : _isGpat
                                              ? '10 Units + 25 Solved MCQs'
                                              : '20-Section Curriculum',
                  style: GoogleFonts.dmSans(
                    color: AppTheme.primaryNavy,
                    fontSize: 16,
                    fontWeight: FontWeight.w900,
                    letterSpacing: -0.3,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              const SizedBox(width: 8),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3.5),
                decoration: BoxDecoration(
                  color: primaryColor.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  'Complete PDF',
                  style: GoogleFonts.dmSans(
                    color: primaryColor,
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          ListView.separated(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: chapters.length,
            separatorBuilder: (context, index) => const SizedBox(height: 8),
            itemBuilder: (context, i) {
              final ch = chapters[i];
              return Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppTheme.borderSoft),
                ),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      width: 28,
                      height: 28,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(
                        color: primaryColor.withValues(alpha: 0.1),
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Text(
                        ch['ch']!,
                        style: GoogleFonts.dmSans(
                          color: primaryColor,
                          fontWeight: FontWeight.w900,
                          fontSize: 11,
                        ),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            ch['title']!,
                            style: GoogleFonts.dmSans(
                              color: AppTheme.primaryNavy,
                              fontWeight: FontWeight.w800,
                              fontSize: 13,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            ch['desc']!,
                            style: GoogleFonts.dmSans(
                              color: AppTheme.textMuted,
                              fontSize: 11.5,
                              height: 1.3,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              );
            },
          ),
        ],
      ),
    );
  }

  Widget _buildInterviewQnAPreview(Color primaryColor) {
    final pvQuestions = <Map<String, dynamic>>[
      {
        'q': 'What are the 4 mandatory criteria for an ICSR to be valid?',
        'lead': 'For an Individual Case Safety Report (ICSR) to be accepted and processed by drug regulatory agencies (USFDA, EMA, CDSCO), all 4 criteria must be present simultaneously:',
        'numbered': [
          'Identifiable Patient: Initials, age, sex, date of birth, or patient hospital ID number.',
          'Identifiable Reporter: Primary reporting source name, qualifications (physician, pharmacist, nurse, or consumer), and contact details.',
          'At least one Suspect Drug: Specific medicinal product name suspected of causing the adverse reaction.',
          'At least one Adverse Event: Verifiable sign, symptom, disease, or unexpected medical outcome.',
        ],
        'note': 'Critical Rule: If ANY of these 4 criteria is missing, the case is considered non-valid and cannot be expedited until necessary follow-up queries are answered.',
      },
      {
        'q': 'What is the difference between an Adverse Event (AE) and an Adverse Drug Reaction (ADR)?',
        'lead': 'Understanding causality is the cornerstone of drug safety evaluations:',
        'bullets': [
          {
            'label': 'Adverse Event (AE)',
            'desc': 'ANY untoward medical occurrence in a patient administered a pharmaceutical product, which does NOT necessarily have a causal relationship with the treatment. (e.g. Patient on antihypertensives fractures a limb in an accident).',
          },
          {
            'label': 'Adverse Drug Reaction (ADR)',
            'desc': 'A response to a medicinal product which is noxious and unintended, occurring at normal doses, where a reasonable possibility of a causal relationship exists. (e.g. Anaphylactic shock 15 minutes after penicillin).',
          },
        ],
        'note': 'Key takeaway: All ADRs are Adverse Events, but NOT all Adverse Events are Adverse Drug Reactions.',
      },
      {
        'q': 'What are the regulatory reporting timelines for expedited serious ICSRs?',
        'lead': 'According to ICH E2A guidelines and global regulatory agencies (FDA 21 CFR 314.80, EMA GVP Module VI):',
        'numbered': [
          'Fatal or Life-Threatening Unexpected ADRs: Must be reported within 7 calendar days to the authority, followed by a complete report within 8 additional calendar days.',
          'All Other Serious Unexpected ADRs (SUSARs): Must be submitted within 15 calendar days from first receipt by the marketing authorization holder.',
          'Non-Serious Adverse Reactions: Documented and submitted periodically via Periodic Safety Update Reports (PSUR / PBRER), not expedited.',
        ],
      },
    ];

    final croQuestions = <Map<String, dynamic>>[
      {
        'q': 'What are the 13 core ethical principles of ICH-GCP E6(R2)?',
        'lead': 'ICH-GCP E6(R2) Section 2 outlines the 13 non-negotiable ethical and scientific principles governing all clinical trials worldwide:',
        'numbered': [
          'Declaration of Helsinki: Clinical trials must be conducted in accordance with the ethical principles rooted in the Declaration of Helsinki.',
          'Risk vs Benefit: Foreseeable risks and inconveniences must be weighed against anticipated benefits for the trial subject and society.',
          'Subject Well-Being: Rights, safety, and well-being of trial subjects are the most important considerations and prevail over science and society.',
          'Nonclinical & Clinical Support: Available nonclinical and clinical information on an investigational medicinal product (IMP) must adequately support the proposed trial.',
          'Sound Protocol: Clinical trials must be scientifically sound and described in a clear, detailed protocol.',
          'Ethics Approval (IEC/IRB): Prior approval from an independent Institutional Ethics Committee must be obtained before initiating any trial procedure.',
          'Medical Decisions: Medical care and decisions on behalf of subjects must always be the responsibility of a qualified physician.',
          'Qualified Personnel: Each individual conducting the trial must be qualified by education, training, and experience to perform assigned tasks.',
          'Freely Given Informed Consent: Freely given informed consent must be documented from every subject prior to clinical trial participation.',
          'Accurate Documentation: All trial information must be recorded, handled, and stored to allow accurate reporting, interpretation, and verification (ALCOA+).',
          'Subject Confidentiality: The confidentiality of records identifying subjects must be strictly protected in compliance with privacy laws.',
          'GMP Manufacturing: Investigational products must be manufactured, handled, and stored in accordance with Good Manufacturing Practice (GMP).',
          'Quality Systems: Systems with procedures assuring quality across every aspect of the trial must be implemented.',
        ],
      },
      {
        'q': 'What is the expedited reporting timeline for a Serious Adverse Event (SAE)?',
        'lead': 'In clinical trials governed by ICH-GCP and CDSCO New Drugs & Clinical Trials Rules 2019, reporting adheres to strict emergency timelines:',
        'bullets': [
          {
            'badge': '24h',
            'label': 'Investigator → Sponsor & Ethics Committee (IEC)',
            'desc': 'The Principal Investigator must report ANY Serious Adverse Event (SAE) to both the trial Sponsor and the Ethics Committee within 24 HOURS of becoming aware of the occurrence.',
          },
          {
            'badge': '7d',
            'label': 'Fatal or Life-Threatening SUSAR to Authority',
            'desc': 'Sponsor/CRO must report to the licensing authority (CDSCO / USFDA) within 7 calendar days, followed by a detailed complete investigation report within 14 calendar days.',
          },
          {
            'badge': '15d',
            'label': 'Other Serious Unexpected ADRs to Authority',
            'desc': 'All other serious unexpected adverse reactions must be submitted to the regulatory authority within 15 calendar days.',
          },
        ],
      },
      {
        'q': 'What is the difference between CRA, CRC, and CDM roles?',
        'lead': 'Clinical trial operations rely on three distinct foundational roles spanning trial site, monitoring, and data management:',
        'bullets': [
          {
            'badge': 'CRC',
            'label': 'Clinical Research Coordinator (Site / Hospital-Based)',
            'desc': 'Works under the Principal Investigator at the trial site. Manages subject recruitment, informed consent documentation, patient visit schedules, drug accountability, and source data entry into eCRFs.',
          },
          {
            'badge': 'CRA',
            'label': 'Clinical Research Associate / Monitor (CRO / Sponsor)',
            'desc': 'Travels across hospital trial sites. Acts as the primary bridge between sponsor and site, performing Source Data Verification (SDV), investigational product accountability, and GCP compliance audits.',
          },
          {
            'badge': 'CDM',
            'label': 'Clinical Data Manager (Office / Tech-Based)',
            'desc': 'Technical role designing Electronic Case Report Forms (eCRF), programming automated edit checks, issuing data queries to sites, resolving discrepancies, and executing final database lock.',
          },
        ],
      },
    ];

    final raQuestions = <Map<String, dynamic>>[
      {
        'q': 'What is the 5-module structure of the Common Technical Document (CTD)?',
        'lead': 'The ICH M4 guideline defines the Common Technical Document (CTD) triangle format used for filing drug dossiers across US, EU, and Japan:',
        'bullets': [
          {
            'badge': 'M1',
            'label': 'Module 1: Administrative Information',
            'desc': 'Region-specific legal paperwork: application forms, proposed prescribing label, packaging mockups, and cover letters (non-harmonized per country).',
          },
          {
            'badge': 'M2',
            'label': 'Module 2: CTD Summaries',
            'desc': 'Executive scientific summaries: Quality Overall Summary (QOS), Nonclinical Overview & Summary, and Clinical Overview & Summary.',
          },
          {
            'badge': 'M3',
            'label': 'Module 3: Quality (CMC)',
            'desc': 'Chemistry, Manufacturing & Controls data for Drug Substance (API synthesis, impurities, stability) and Drug Product (formulation, batch records, packaging).',
          },
          {
            'badge': 'M4',
            'label': 'Module 4: Nonclinical Study Reports',
            'desc': 'Full study reports for animal pharmacology, pharmacokinetics (ADME), toxicology, genotoxicity, and carcinogenicity.',
          },
          {
            'badge': 'M5',
            'label': 'Module 5: Clinical Study Reports',
            'desc': 'Comprehensive reports of Phase I-III clinical trials in humans, bioequivalence study data, and post-marketing clinical safety records.',
          },
        ],
      },
      {
        'q': 'What is the difference between an NDA and an ANDA?',
        'lead': 'Under US FDA regulations, drug applications are divided based on innovation versus generic equivalence:',
        'bullets': [
          {
            'label': 'NDA (New Drug Application)',
            'desc': 'Filed under US FDA Section 505(b)(1) for new chemical entities (innovator drugs). Requires comprehensive original preclinical animal studies and Phase I-III human clinical trials costing hundreds of millions of dollars.',
          },
          {
            'label': 'ANDA (Abbreviated New Drug Application)',
            'desc': 'Filed under US FDA Section 505(j) for generic copies of already approved reference drugs (RLD). Bypasses animal toxicology and Phase II/III clinical efficacy trials; only requires demonstrating pharmaceutical equivalence and Bioequivalence (80.00% – 125.00% 90% CI).',
          },
        ],
        'note': 'Key Benefit: ANDAs allow generic medicines to reach the market at a fraction of the cost while ensuring identical safety and clinical efficacy.',
      },
      {
        'q': 'What is a Drug Master File (DMF) and what are its components?',
        'lead': 'A Drug Master File (DMF) is a confidential submission to health authorities (FDA / EMA / CDSCO) providing proprietary chemistry and manufacturing details for APIs or packaging without exposing trade secrets to drug formulation partners:',
        'bullets': [
          {
            'label': 'Open Part (Applicant\'s Part)',
            'desc': 'Supplied directly to the generic drug formulation manufacturer. Contains non-confidential chemical structure, specifications, stability data, analytical test methods, and certificates of analysis.',
          },
          {
            'label': 'Closed Part (Restricted Part)',
            'desc': 'Confidential section submitted solely to the regulatory agency. Contains proprietary synthetic route, critical process parameters, reaction mechanisms, solvent recoverability, and internal impurity profiles.',
          },
        ],
      },
    ];

    final List<Map<String, dynamic>> interviewQuestions = [
      {
        'q': 'What is the core difference between QA and QC?',
        'lead': 'In pharmaceutical manufacturing, Quality Assurance and Quality Control perform complementary but fundamentally distinct roles:',
        'bullets': [
          {
            'label': 'Quality Assurance (QA)',
            'desc': 'Proactive and process-oriented. Ensures systems, procedures, and documentation (GMP, SOPs, BMR, Validation) are properly designed and adhered to so defects are prevented before they happen.',
          },
          {
            'label': 'Quality Control (QC)',
            'desc': 'Reactive and product-oriented. Tests raw materials, in-process samples, and finished dosage forms using analytical equipment (HPLC, UV, Dissolution) to detect defects and verify compliance against finished product specifications.',
          },
        ],
        'note': 'Golden Interview Tip: QA builds quality into the process; QC verifies quality in the end product.',
      },
      {
        'q': 'What is CAPA and how is it executed?',
        'lead': 'CAPA stands for Corrective Action and Preventive Action, a mandatory GMP requirement under 21 CFR 211 and ICH Q10:',
        'bullets': [
          {
            'label': 'Corrective Action (CA)',
            'desc': 'Action taken to eliminate the root cause of an existing non-conformity or defect that has already occurred, preventing its recurrence.',
          },
          {
            'label': 'Preventive Action (PA)',
            'desc': 'Proactive action taken to identify potential risk factors and eliminate root causes before a non-conformity or failure happens in similar equipment or processes.',
          },
        ],
        'note': 'Always remember: Root Cause Analysis (5-Why, Ishikawa/Fishbone diagram) MUST precede CAPA initiation.',
      },
      {
        'q': 'What will you do if a batch sample gives an Out of Specification (OOS) result?',
        'lead': 'An Out of Specification (OOS) result must be handled rigorously per USFDA OOS Guidance without blind retesting:',
        'bullets': [
          {
            'label': 'Phase 1: Laboratory Investigation',
            'desc': 'Immediately preserve sample preparations. Verify calculation, instruments, column, standards, calibration, and analyst technique. Confirm or invalidate laboratory error.',
          },
          {
            'label': 'Phase 2: Manufacturing Investigation',
            'desc': 'If no laboratory error is found, initiate full batch investigation involving QA and Production: review BMR, environmental controls, raw materials, machine parameters, and operator logs. Document everything in the deviation management system.',
          },
        ],
        'note': 'Critical Rule: Never retest to test into compliance without identifying and documenting assignable cause.',
      },
    ];

    final cdmQuestions = [
      {
        'q': 'What is Clinical Data Management (CDM) and what is its role in a clinical trial?',
        'lead': 'Clinical Data Management (CDM) turns raw clinical trial observations into clean, analysis-ready datasets that regulators can trust:',
        'bullets': [
          {
            'label': 'Ecosystem Position',
            'desc': 'CDM sits directly between Clinical Operations (site monitoring) and Biostatistics (statistical analysis).',
          },
          {
            'label': 'End-to-End Ownership',
            'desc': 'Owns the data journey: CRF design, database build, edit checks, query management, medical coding, external data reconciliation, and database lock.',
          },
        ],
        'note': 'Core regulatory principle: If clinical data is not verifiable, contemporaneous and complete per ALCOA+, the trial cannot support drug approval.',
      },
      {
        'q': 'What is the difference between CDASH, SDTM, and ADaM in CDISC standards?',
        'lead': 'CDISC standards define the lifecycle stages of clinical trial data from capture to statistical modeling:',
        'bullets': [
          {
            'label': 'CDASH (Data Acquisition)',
            'desc': 'Standardizes data entry fields on Case Report Forms (eCRF) at sites, ensuring uniform questions, naming conventions, and prompts.',
          },
          {
            'label': 'SDTM (Data Tabulation)',
            'desc': 'Standardizes data tabulation structure into regulatory submission domains (e.g., DM, AE, LB, CM) submitted in eCTD Module 5 to FDA/EMA.',
          },
          {
            'label': 'ADaM (Analysis Data Model)',
            'desc': 'Standardizes datasets derived directly from SDTM for statistical tables, listings, and figures (TLFs) specified in the Statistical Analysis Plan (SAP).',
          },
        ],
        'note': 'Submission rule: FDA requires data to be submitted in CDISC SDTM and ADaM formats alongside Define-XML metadata.',
      },
      {
        'q': 'Explain the clinical query lifecycle from generation to resolution.',
        'lead': 'A query represents a formal data discrepancy flag raised against questionable or missing CRF data:',
        'bullets': [
          {
            'label': '1. Generation',
            'desc': 'Automatically fired by EDC edit checks or manually logged during CDM listing review / CRA source data verification.',
          },
          {
            'label': '2. Review & Resolution',
            'desc': 'Sent to the investigative site. The Clinical Research Coordinator (CRC) or Principal Investigator (PI) answers or corrects the data point.',
          },
          {
            'label': '3. Verification & Closure',
            'desc': 'CDM reviews the site response. If acceptable and audit trail is clear, the query is closed; if ambiguous, it is re-issued.',
          },
        ],
        'note': 'Best practice: Query resolution SLAs must be maintained so no open queries remain at database lock.',
      },
      {
        'q': 'What is SAE Reconciliation and why do the clinical and safety databases diverge?',
        'lead': 'SAE Reconciliation is the systematic comparison between the clinical EDC database and the pharmacovigilance safety database (e.g. Argus):',
        'bullets': [
          {
            'label': 'Why Databases Diverge',
            'desc': 'Different reporting timelines (safety has 24-hr expedited clock vs routine CRF batch entry), different personnel, and different coding dictionary versions.',
          },
          {
            'label': 'Critical Variables Reconciled',
            'desc': 'Subject ID, onset date, resolution date, seriousness criteria, causality assessment, severity, event term (PT), and drug relation.',
          },
        ],
        'note': 'Regulatory compliance: Zero unreconciled SAE discrepancies are permitted at final database lock.',
      },
      {
        'q': 'What conditions must be satisfied before executing a Database Lock (DBL)?',
        'lead': 'Database Lock (DBL) certifies that all study data is clean, complete, and unchangeable. The mandatory readiness checklist requires:',
        'bullets': [
          {
            'label': '100% Query Closure',
            'desc': 'All system-generated and manual discrepancies must be formally closed or answered.',
          },
          {
            'label': 'Complete Medical Coding',
            'desc': 'All Adverse Events and Concomitant Medications fully coded up to MedDRA and WHO-DD final versions.',
          },
          {
            'label': 'External Data Reconciled & Sign-offs',
            'desc': 'Central lab, ePRO/eCOA, and safety SAE reconciliation complete with formal PI e-signatures in place.',
          },
        ],
        'note': 'Governance rule: Unlocking a locked database requires strict executive and Quality Assurance change control approval.',
      },
    ];

    final qaQuestions = [
      {
        'q': 'What is the difference between an Incident and a Deviation?',
        'lead': 'In industrial pharmaceutical manufacturing, terminology follows strict site Quality Management System (QMS) classifications:',
        'bullets': [
          {
            'label': 'Incident',
            'desc': 'An unexpected event that occurs on the shop floor or in the laboratory which needs documented assessment under the site reporting system (e.g. unexpected power dip, utility fluctuation, glass breakage in warehouse).',
          },
          {
            'label': 'Deviation',
            'desc': 'A confirmed departure from an approved instruction, SOP, Batch Manufacturing Record (BMR), or established regulatory requirement (e.g. continuing tableting during power outage, temperature outside validated limits).',
          },
        ],
        'note': 'Interview Golden Tip: An incident triggers an assessment; if it causes non-compliance with an approved requirement, it is escalated to a formal Deviation.',
      },
      {
        'q': 'What is CAPA and what is the difference between Correction and Corrective Action?',
        'lead': 'CAPA (Corrective and Preventive Action) is a core requirement under US FDA 21 CFR 211, ICH Q10, and Revised Schedule M:',
        'bullets': [
          {
            'label': 'Correction (Immediate Containment)',
            'desc': 'Action taken immediately to fix a detected problem (e.g. stopping the line, quarantining mislabelled blister strips, re-cleaning a dirty punch).',
          },
          {
            'label': 'Corrective Action (CA)',
            'desc': 'Action taken to eliminate the root cause of an existing non-conformity to prevent its recurrence (e.g. modifying the vision system sensor calibration and retraining operators).',
          },
          {
            'label': 'Preventive Action (PA)',
            'desc': 'Proactive action taken to eliminate the potential cause of non-conformities in similar processes, equipment, or lines before an error occurs.',
          },
        ],
        'note': 'Mandatory Rule: Root Cause Analysis (Fishbone 6M & 5-Why) must be completed before closing a CAPA plan.',
      },
      {
        'q': 'What is the step-by-step investigation workflow for an Out of Specification (OOS) result?',
        'lead': 'Per US FDA Guidance for Industry (May 2022), OOS investigations are executed in two distinct, non-negotiable phases:',
        'bullets': [
          {
            'label': 'Phase I: Laboratory Investigation',
            'desc': 'Immediate preservation of sample preparations. QC analyst and supervisor check math calculations, instrument calibration, system suitability, standard purity, column integrity, and technique. Identify or rule out laboratory error.',
          },
          {
            'label': 'Phase II: Manufacturing Investigation',
            'desc': 'If no clear lab error is identified, QA triggers Phase II: comprehensive cross-functional review of BMR, equipment logs, HVAC data, raw material lots, utility deviations, and related batches across the plant.',
          },
        ],
        'note': 'Critical Rule: "Testing into compliance" without documented assignable cause is a severe US FDA Form 483 violation.',
      },
      {
        'q': 'What is ALCOA+ in Data Integrity and 21 CFR Part 11 compliance?',
        'lead': 'ALCOA+ represents the 9 non-negotiable data integrity principles enforced by global health regulators (FDA, WHO, PIC/S):',
        'numbered': [
          'Attributable: Traces who recorded the data, on what instrument, with time-stamped individual user credentials.',
          'Legible & Contemporaneous: Readable throughout record lifecycle and recorded at the exact moment of execution.',
          'Original & Accurate: Primary source record preserved without unverified transcription; accurate truth without manipulation.',
          'Complete, Consistent, Enduring & Available: Full audit trails, timestamp sequencing, durable storage, and ready for auditor inspection.',
        ],
        'note': '21 CFR Part 11 Rule: Shared passwords and disabled audit trails represent immediate regulatory citations and Warning Letters.',
      },
      {
        'q': 'What is Line Clearance and what are the three distinct stages checked by IPQA?',
        'lead': 'Line clearance is the documented verification that equipment and packaging lines are completely free from previous product, packaging, and labels before new batch startup:',
        'bullets': [
          {
            'label': 'Stage 1: Clearing Previous Batch',
            'desc': 'Verification that all leftover tablets, foils, cartons, labels, rejected blisters, and paperwork from the previous lot have been removed and quarantined.',
          },
          {
            'label': 'Stage 2: Cleaning & Status Labeling',
            'desc': 'Inspection of equipment cleanliness, swab/rinse limits, "CLEANED" status tags with valid validity dates, and area housekeeping.',
          },
          {
            'label': 'Stage 3: Readiness Verification',
            'desc': 'Verification of correct target BMR/BPR, approved stereo/embossing details, correct packaging materials, and active environmental monitoring parameters before giving formal written clearance.',
          },
        ],
        'note': 'Shop Floor Reality: IPQA possesses independent authority to refuse line clearance and halt line startup if any extraneous material is discovered.',
      },
    ];

    final uvQuestions = [
      {
        'tag': 'Ch 2 · Beer-Lambert Numerical',
        'q': 'Paracetamol 10 mg/L gives absorbance A = 0.715 at 257 nm in 1 cm cuvette. What is A(1%, 1 cm)?',
        'a': 'Convert concentration: 10 mg/L = 0.001 g/100 mL = 0.001% w/v. Using A = A(1%, 1 cm) × c × l → A(1%, 1 cm) = 0.715 / (0.001 × 1) = 715.',
      },
      {
        'tag': 'Ch 3 · Woodward-Fieser Rule',
        'q': 'Why does a homoannular conjugated diene absorb at higher λmax (253 nm) than a heteroannular diene (215 nm)?',
        'a': 'Homoannular dienes are locked in an s-cis conformation inside the same ring, giving shorter end-to-end distance and lower HOMO–LUMO energy gap, shifting λmax to 253 nm.',
      },
      {
        'tag': 'Ch 4 · IR Selection Rule',
        'q': 'Why is the symmetric stretch of CO₂ IR-inactive while its asymmetric stretch at 2349 cm⁻¹ is IR-active?',
        'a': 'IR absorption requires a change in net dipole moment during vibration. CO₂ symmetric stretching keeps net dipole moment zero (inactive), whereas asymmetric stretching creates a changing dipole (active).',
      },
    ];

    final gpatQuestions = [
      {
        'tag': 'Unit 2 · ANS Pharmacology',
        'q': 'Why is Physostigmine preferred over Neostigmine in Atropine (belladonna) poisoning?',
        'a': 'Physostigmine is a tertiary amine that crosses the blood-brain barrier (BBB) to reverse both central and peripheral anticholinergic toxicity; Neostigmine is quaternary and cannot enter the CNS.',
      },
      {
        'tag': 'Unit 3 · Toxicology & Antidotes',
        'q': 'How does N-acetylcysteine (NAC) prevent hepatotoxicity in Paracetamol overdose?',
        'a': 'Paracetamol forms toxic metabolite NAPQI via CYP2E1. NAC replenishes hepatic glutathione (GSH) stores and acts as a direct sulfhydryl donor to detoxify NAPQI into non-toxic mercapturic acid.',
      },
      {
        'tag': 'Unit 6 · Cardiovascular',
        'q': 'Which ACE inhibitors are active drugs themselves rather than prodrugs?',
        'a': 'Captopril and Lisinopril ("Captain Lassi" mnemonic) are active as administered; all other ACE inhibitors (Enalapril, Ramipril, Perindopril) are ester prodrugs requiring hepatic activation.',
      },
    ];

    final questions = _isPv
        ? pvQuestions
        : _isCro
            ? croQuestions
            : _isInterview
                ? interviewQuestions
                : _isCdm
                    ? cdmQuestions
                    : _isQa
                        ? qaQuestions
                        : _isUv
                            ? uvQuestions
                            : _isGpat
                                ? gpatQuestions
                                : raQuestions;

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Icon(Icons.help_outline_rounded, size: 18, color: Color(0xFFD97706)),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  'Sample Solved Interview Questions',
                  style: GoogleFonts.dmSans(
                    color: AppTheme.primaryNavy,
                    fontSize: 16,
                    fontWeight: FontWeight.w900,
                    letterSpacing: -0.3,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          ...questions.asMap().entries.map((entry) {
            final idx = entry.key;
            final item = entry.value;
            final isExpanded = _expandedQuestions.contains(idx);

            return Container(
              margin: const EdgeInsets.only(bottom: 8),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(
                  color: isExpanded ? primaryColor.withValues(alpha: 0.3) : AppTheme.borderSoft,
                ),
              ),
              child: Theme(
                data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
                child: ExpansionTile(
                  key: Key('q_$idx'),
                  initiallyExpanded: isExpanded,
                  onExpansionChanged: (open) {
                    setState(() {
                      if (open) {
                        _expandedQuestions.add(idx);
                      } else {
                        _expandedQuestions.remove(idx);
                      }
                    });
                  },
                  tilePadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
                  title: Text(
                    item['q'] as String,
                    style: GoogleFonts.dmSans(
                      color: AppTheme.primaryNavy,
                      fontWeight: FontWeight.w800,
                      fontSize: 13,
                    ),
                  ),
                  children: [
                    Padding(
                      padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                      child: _buildStructuredAnswer(item, primaryColor),
                    ),
                  ],
                ),
              ),
            );
          }),
        ],
      ),
    );
  }

  Widget _buildStructuredAnswer(Map<String, dynamic> item, Color primaryColor) {
    final lead = item['lead'] as String?;
    final numbered = item['numbered'] as List<String>?;
    final bullets = item['bullets'] as List<Map<String, String>>?;
    final note = item['note'] as String?;
    final rawAnswer = item['a'] as String?;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Divider(height: 1, thickness: 1, color: Color(0xFFF1F5F9)),
        const SizedBox(height: 12),
        if (lead != null && lead.isNotEmpty) ...[
          Text(
            lead,
            style: GoogleFonts.dmSans(
              color: const Color(0xFF1E293B),
              fontSize: 12.5,
              fontWeight: FontWeight.w700,
              height: 1.4,
            ),
          ),
          const SizedBox(height: 10),
        ],
        if (numbered != null && numbered.isNotEmpty) ...[
          ...numbered.asMap().entries.map((entry) {
            final i = entry.key;
            final point = entry.value;
            final colonIndex = point.indexOf(': ');
            final hasPrefix = colonIndex != -1;
            final prefix = hasPrefix ? point.substring(0, colonIndex + 2) : '';
            final suffix = hasPrefix ? point.substring(colonIndex + 2) : point;

            return Padding(
              padding: const EdgeInsets.only(bottom: 9),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: 24,
                    height: 24,
                    alignment: Alignment.center,
                    decoration: BoxDecoration(
                      color: primaryColor.withValues(alpha: 0.12),
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Text(
                      (i + 1).toString().padLeft(2, '0'),
                      style: GoogleFonts.dmSans(
                        color: primaryColor,
                        fontWeight: FontWeight.w900,
                        fontSize: 10.5,
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text.rich(
                      TextSpan(
                        children: [
                          if (hasPrefix)
                            TextSpan(
                              text: prefix,
                              style: GoogleFonts.dmSans(
                                color: AppTheme.primaryNavy,
                                fontWeight: FontWeight.w800,
                                fontSize: 12.5,
                                height: 1.4,
                              ),
                            ),
                          TextSpan(
                            text: suffix,
                            style: GoogleFonts.dmSans(
                              color: const Color(0xFF334155),
                              fontWeight: FontWeight.w500,
                              fontSize: 12,
                              height: 1.45,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            );
          }),
        ],
        if (bullets != null && bullets.isNotEmpty) ...[
          ...bullets.map((b) {
            final badge = b['badge'];
            final label = b['label'] ?? '';
            final desc = b['desc'] ?? '';

            return Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      if (badge != null && badge.isNotEmpty) ...[
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                          decoration: BoxDecoration(
                            color: primaryColor,
                            borderRadius: BorderRadius.circular(4),
                          ),
                          child: Text(
                            badge,
                            style: GoogleFonts.dmSans(
                              color: Colors.white,
                              fontSize: 10,
                              fontWeight: FontWeight.w900,
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                      ] else ...[
                        Icon(Icons.check_circle_rounded, size: 14, color: primaryColor),
                        const SizedBox(width: 6),
                      ],
                      Expanded(
                        child: Text(
                          label,
                          style: GoogleFonts.dmSans(
                            color: AppTheme.primaryNavy,
                            fontWeight: FontWeight.w800,
                            fontSize: 12.5,
                          ),
                        ),
                      ),
                    ],
                  ),
                  if (desc.isNotEmpty) ...[
                    const SizedBox(height: 3),
                    Padding(
                      padding: const EdgeInsets.only(left: 4),
                      child: Text(
                        desc,
                        style: GoogleFonts.dmSans(
                          color: const Color(0xFF475569),
                          fontSize: 12,
                          height: 1.45,
                        ),
                      ),
                    ),
                  ],
                ],
              ),
            );
          }),
        ],
        if (rawAnswer != null && rawAnswer.isNotEmpty && (numbered == null || numbered.isEmpty) && (bullets == null || bullets.isEmpty)) ...[
          Text(
            rawAnswer,
            style: GoogleFonts.dmSans(
              color: const Color(0xFF334155),
              fontSize: 12.5,
              height: 1.45,
            ),
          ),
        ],
        if (note != null && note.isNotEmpty) ...[
          Container(
            margin: const EdgeInsets.only(top: 4),
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
            decoration: BoxDecoration(
              color: const Color(0xFFFFFBEB),
              borderRadius: BorderRadius.circular(8),
            ),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Icon(Icons.tips_and_updates_rounded, color: Color(0xFFD97706), size: 15),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    note,
                    style: GoogleFonts.dmSans(
                      color: const Color(0xFF92400E),
                      fontSize: 11.5,
                      fontWeight: FontWeight.w700,
                      height: 1.4,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ],
    );
  }

  Widget _buildTrustCard(Color primaryColor, bool isUnlocked) {
    if (_isCro) {
      return Container(
        margin: const EdgeInsets.symmetric(horizontal: 16),
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: const Color(0xFFF0FDF4),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: const Color(0xFFBBF7D0)),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: const [
                Icon(Icons.verified_rounded, size: 18, color: Color(0xFF059669)),
                SizedBox(width: 8),
                Text(
                  '100% Free Sponsored Clinical Manual',
                  style: TextStyle(
                    fontFamily: 'Nunito',
                    fontSize: 13,
                    fontWeight: FontWeight.w800,
                    color: Color(0xFF065F46),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 6),
            Text(
              '• 100% Free full in-app access sponsored by short non-intrusive ads.\n'
              '• Complete 15 chapters covering ICH-GCP, site monitoring, and TMF workflows.\n'
              '• Includes 50+ solved interview questions for CRA, CRC & CDM roles.\n'
              '• Read anytime inside PharmaCode with zero registration hurdles.',
              style: GoogleFonts.dmSans(
                fontSize: 11.5,
                color: const Color(0xFF047857),
                height: 1.45,
              ),
            ),
          ],
        ),
      );
    }

    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: const Color(0xFFE2E8F0)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: const [
              Icon(Icons.verified_user_rounded, size: 18, color: Color(0xFF059669)),
              SizedBox(width: 8),
              Text(
                '100% Official Google Play Purchase',
                style: TextStyle(
                  fontFamily: 'Nunito',
                  fontSize: 13,
                  fontWeight: FontWeight.w800,
                  color: Color(0xFF0F172A),
                ),
              ),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            '• Permanent lifetime access bound to your Google account.\n'
            '• Read anytime inside PharmaCode with zero mobile data (offline mode).\n'
            '• Curated by industry veterans matching top pharma MNC interview standards.\n'
            '• Also unlocked automatically for all ₹499 VIP Pass holders.',
            style: GoogleFonts.dmSans(
              fontSize: 11.5,
              color: const Color(0xFF64748B),
              height: 1.45,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStickyBottomBar(bool isUnlocked, Color primaryColor) {
    if (_isCro) {
      return Container(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        decoration: BoxDecoration(
          color: Colors.white,
          border: const Border(top: BorderSide(color: AppTheme.borderSoft)),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.05),
              blurRadius: 10,
              offset: const Offset(0, -3),
            ),
          ],
        ),
        child: SafeArea(
          child: Row(
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    '100% FREE',
                    style: GoogleFonts.dmSans(
                      color: const Color(0xFF059669),
                      fontWeight: FontWeight.w900,
                      fontSize: 18,
                      height: 1,
                    ),
                  ),
                  Text(
                    'Complete Industry Manual',
                    style: GoogleFonts.dmSans(
                      color: const Color(0xFF64748B),
                      fontSize: 10.5,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
              const SizedBox(width: 16),
              Expanded(
                child: SizedBox(
                  height: 48,
                  child: ElevatedButton.icon(
                    onPressed: () => _handlePrimaryAction(true),
                    icon: const Icon(Icons.menu_book_rounded, size: 18),
                    label: Text(
                      'Read CRO Manual (Free)',
                      style: GoogleFonts.dmSans(
                        fontWeight: FontWeight.w900,
                        fontSize: 14,
                      ),
                    ),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF059669),
                      foregroundColor: Colors.white,
                      elevation: 2,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      );
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      decoration: BoxDecoration(
        color: Colors.white,
        border: const Border(top: BorderSide(color: AppTheme.borderSoft)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.05),
            blurRadius: 10,
            offset: const Offset(0, -3),
          ),
        ],
      ),
      child: SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Row(
              children: [
                if (!isUnlocked) ...[
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Row(
                        children: [
                          Text(
                            _isPv
                                ? '₹49'
                                : (_isInterview || _isCdm
                                    ? '₹149'
                                    : (_isQa
                                        ? '₹199'
                                        : (_isUv
                                            ? '₹89'
                                            : (_isGpat
                                                ? 'FREE'
                                                : '₹99')))),
                            style: GoogleFonts.dmSans(
                              color: primaryColor,
                              fontWeight: FontWeight.w900,
                              fontSize: 22,
                              height: 1,
                            ),
                          ),
                          const SizedBox(width: 6),
                          Text(
                            _isPv
                                ? '₹499'
                                : (_isInterview || _isCdm || _isQa
                                    ? '₹999'
                                    : (_isUv
                                        ? '₹499'
                                        : (_isGpat
                                            ? '₹299'
                                            : '₹699'))),
                            style: GoogleFonts.dmSans(
                              color: const Color(0xFF94A3B8),
                              decoration: TextDecoration.lineThrough,
                              fontSize: 13,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      ),
                      Text(
                        _isPv
                            ? 'Lifetime In-App Access'
                            : _isCro
                                ? '100% Free · Lifetime Access'
                                : _isGpat
                                    ? 'Unlock via 1 Quick In-App Review'
                                    : 'Lifetime In-App Access',
                        style: GoogleFonts.dmSans(
                          color: const Color(0xFF64748B),
                          fontSize: 10.5,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(width: 16),
                ],
                Expanded(
                  child: SizedBox(
                    height: 48,
                    child: ElevatedButton.icon(
                      onPressed: () => _handlePrimaryAction(isUnlocked),
                      icon: Icon(
                        isUnlocked ? Icons.menu_book_rounded : Icons.shopping_bag_rounded,
                        size: 18,
                      ),
                      label: Text(
                        isUnlocked
                            ? 'Open Full PDF Reader'
                            : (_isPv
                                ? 'Unlock Guide · ₹49'
                                : (_isInterview
                                    ? 'Unlock Kit · ₹149'
                                    : (_isCdm
                                        ? 'Unlock Manual · ₹149'
                                        : (_isQa
                                            ? 'Unlock Kit · ₹199'
                                            : (_isUv
                                                ? 'Unlock Manual · ₹89'
                                                : (_isGpat
                                                    ? 'Unlock Free via Review'
                                                    : 'Unlock Guide · ₹99')))))),
                        style: GoogleFonts.dmSans(
                          fontWeight: FontWeight.w900,
                          fontSize: 14,
                        ),
                      ),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: isUnlocked ? const Color(0xFF059669) : primaryColor,
                        foregroundColor: Colors.white,
                        elevation: 2,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                      ),
                    ),
                  ),
                ),
              ],
            ),
            if (!isUnlocked) ...[
              const SizedBox(height: 6),
              FittedBox(
                fit: BoxFit.scaleDown,
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    GestureDetector(
                      onTap: () => showPreBookVipSheet(context),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Icon(Icons.auto_awesome_rounded, size: 12, color: Color(0xFFD97706)),
                          const SizedBox(width: 4),
                          Text(
                            'Or unlock All Guides with ₹499 VIP',
                            style: GoogleFonts.dmSans(
                              fontSize: 11,
                              fontWeight: FontWeight.w800,
                              color: const Color(0xFFB45309),
                              decoration: TextDecoration.underline,
                            ),
                          ),
                        ],
                      ),
                    ),
                    const Padding(
                      padding: EdgeInsets.symmetric(horizontal: 8),
                      child: Text(
                        '•',
                        style: TextStyle(
                          color: Color(0xFFCBD5E1),
                          fontSize: 11,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                    GestureDetector(
                      onTap: () => _billing.restorePurchases(),
                      child: Text(
                        'Restore Purchases',
                        style: GoogleFonts.dmSans(
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                          color: const Color(0xFF64748B),
                          decoration: TextDecoration.underline,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

/// Fullscreen Interactive Sample Lightbox Dialog with Double-Tap Zoom & Pan
class _SampleLightboxDialog extends StatefulWidget {
  final List<Map<String, String>> items;
  final int initialIndex;
  final Color primaryColor;
  final bool isUnlocked;
  final VoidCallback onPrimaryAction;
  final String actionButtonText;

  const _SampleLightboxDialog({
    required this.items,
    required this.initialIndex,
    required this.primaryColor,
    required this.isUnlocked,
    required this.onPrimaryAction,
    required this.actionButtonText,
  });

  @override
  State<_SampleLightboxDialog> createState() => _SampleLightboxDialogState();
}

class _SampleLightboxDialogState extends State<_SampleLightboxDialog> {
  late PageController _pageController;
  late int _currentIndex;
  bool _isZoomed = false;

  @override
  void initState() {
    super.initState();
    _currentIndex = widget.initialIndex;
    _pageController = PageController(initialPage: widget.initialIndex);
  }

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final currentItem = widget.items[_currentIndex];

    return Scaffold(
      backgroundColor: Colors.transparent,
      body: SafeArea(
        child: Column(
          children: [
            // Top Bar
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              child: Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
                    decoration: BoxDecoration(
                      color: widget.primaryColor,
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Text(
                      currentItem['tag'] ?? 'Preview',
                      style: GoogleFonts.dmSans(
                        color: Colors.white,
                        fontSize: 11,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Text(
                    '${_currentIndex + 1} / ${widget.items.length}',
                    style: GoogleFonts.dmSans(
                      color: Colors.white70,
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const Spacer(),
                  // Double Tap Hint Pill
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3.5),
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.15),
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Row(
                      children: [
                        Icon(
                          _isZoomed ? Icons.zoom_out_map_rounded : Icons.touch_app_rounded,
                          color: Colors.white70,
                          size: 13,
                        ),
                        const SizedBox(width: 4),
                        Text(
                          _isZoomed ? 'Double-tap reset' : 'Double-tap zoom',
                          style: GoogleFonts.dmSans(
                            color: Colors.white70,
                            fontSize: 10.5,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 6),
                  IconButton(
                    icon: const Icon(Icons.close_rounded, color: Colors.white, size: 24),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
            ),

            // Zoomable Page View with Clamped Clipping to prevent overlaps
            Expanded(
              child: PageView.builder(
                controller: _pageController,
                itemCount: widget.items.length,
                physics: _isZoomed
                    ? const NeverScrollableScrollPhysics()
                    : kSmoothInnerScrollPhysics,
                onPageChanged: (idx) {
                  setState(() {
                    _currentIndex = idx;
                    _isZoomed = false;
                  });
                },
                itemBuilder: (context, idx) {
                  return _ZoomablePageViewItem(
                    key: ValueKey('page_$idx'),
                    item: widget.items[idx],
                    onZoomChanged: (zoomed) {
                      if (_isZoomed != zoomed) {
                        setState(() => _isZoomed = zoomed);
                      }
                    },
                  );
                },
              ),
            ),

            // Bottom Caption & CTA
            Container(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 16),
              decoration: BoxDecoration(
                color: const Color(0xFF0F172A).withValues(alpha: 0.95),
                border: const Border(top: BorderSide(color: Color(0xFF1E293B))),
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(
                    children: [
                      IconButton(
                        icon: const Icon(Icons.chevron_left_rounded, color: Colors.white, size: 28),
                        onPressed: _currentIndex > 0
                            ? () => _pageController.previousPage(
                                  duration: const Duration(milliseconds: 250),
                                  curve: Curves.easeOut,
                                )
                            : null,
                      ),
                      Expanded(
                        child: Column(
                          children: [
                            Text(
                              currentItem['title'] ?? '',
                              textAlign: TextAlign.center,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: GoogleFonts.dmSans(
                                color: Colors.white,
                                fontWeight: FontWeight.w800,
                                fontSize: 13,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              currentItem['desc'] ?? '',
                              textAlign: TextAlign.center,
                              maxLines: 2,
                              overflow: TextOverflow.ellipsis,
                              style: GoogleFonts.dmSans(
                                color: const Color(0xFF94A3B8),
                                fontSize: 11,
                              ),
                            ),
                          ],
                        ),
                      ),
                      IconButton(
                        icon: const Icon(Icons.chevron_right_rounded, color: Colors.white, size: 28),
                        onPressed: _currentIndex < widget.items.length - 1
                            ? () => _pageController.nextPage(
                                  duration: const Duration(milliseconds: 250),
                                  curve: Curves.easeOut,
                                )
                            : null,
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  SizedBox(
                    width: double.infinity,
                    height: 44,
                    child: ElevatedButton.icon(
                      onPressed: widget.onPrimaryAction,
                      icon: Icon(
                        widget.isUnlocked ? Icons.menu_book_rounded : Icons.shopping_bag_rounded,
                        size: 16,
                      ),
                      label: Text(
                        widget.actionButtonText,
                        style: GoogleFonts.dmSans(fontWeight: FontWeight.w900, fontSize: 13),
                      ),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: widget.isUnlocked ? const Color(0xFF059669) : widget.primaryColor,
                        foregroundColor: Colors.white,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Individual Zoomable Page Item with animated double-tap zoom & strict boundary clipping
class _ZoomablePageViewItem extends StatefulWidget {
  final Map<String, String> item;
  final ValueChanged<bool> onZoomChanged;

  const _ZoomablePageViewItem({
    super.key,
    required this.item,
    required this.onZoomChanged,
  });

  @override
  State<_ZoomablePageViewItem> createState() => _ZoomablePageViewItemState();
}

class _ZoomablePageViewItemState extends State<_ZoomablePageViewItem>
    with SingleTickerProviderStateMixin {
  late TransformationController _transformController;
  late AnimationController _animController;
  Animation<Matrix4>? _zoomAnimation;
  TapDownDetails? _doubleTapDetails;

  @override
  void initState() {
    super.initState();
    _transformController = TransformationController();
    _animController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 260),
    )..addListener(() {
        if (mounted && _zoomAnimation != null) {
          _transformController.value = _zoomAnimation!.value;
        }
      });
    _transformController.addListener(_onScaleChanged);
  }

  void _onScaleChanged() {
    final scale = _transformController.value.getMaxScaleOnAxis();
    widget.onZoomChanged(scale > 1.05);
  }

  @override
  void dispose() {
    _transformController.removeListener(_onScaleChanged);
    _transformController.dispose();
    _animController.dispose();
    super.dispose();
  }

  void _handleDoubleTap() {
    final currentScale = _transformController.value.getMaxScaleOnAxis();
    final Matrix4 endMatrix;

    if (currentScale > 1.1) {
      endMatrix = Matrix4.identity();
    } else {
      final pos = _doubleTapDetails?.localPosition ?? const Offset(150, 250);
      endMatrix = Matrix4.identity()
        ..setEntry(0, 0, 2.5)
        ..setEntry(1, 1, 2.5)
        ..setEntry(0, 3, -pos.dx * 1.5)
        ..setEntry(1, 3, -pos.dy * 1.5);
    }

    _zoomAnimation = Matrix4Tween(
      begin: _transformController.value,
      end: endMatrix,
    ).animate(CurvedAnimation(parent: _animController, curve: Curves.easeOutCubic));

    _animController.forward(from: 0).then((_) {
      if (mounted) {
        _transformController.value = endMatrix;
      }
    });
  }

  Widget _buildFallback(Map<String, String> item) {
    return Container(
      color: const Color(0xFF1E293B),
      padding: const EdgeInsets.all(24),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const Icon(Icons.picture_as_pdf_rounded, color: Colors.white54, size: 48),
          const SizedBox(height: 12),
          Text(
            item['title'] ?? 'Sample Preview',
            textAlign: TextAlign.center,
            style: GoogleFonts.dmSans(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 16),
          ),
          const SizedBox(height: 6),
          Text(
            item['desc'] ?? '',
            textAlign: TextAlign.center,
            style: GoogleFonts.dmSans(color: Colors.white70, fontSize: 13),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final asset = widget.item['asset'];
    final url = widget.item['url'];

    Widget imageWidget;
    if (asset != null && asset.isNotEmpty) {
      imageWidget = Image.asset(
        asset,
        fit: BoxFit.contain,
        errorBuilder: (context, error, stackTrace) {
          if (url != null && url.isNotEmpty) {
            return CachedNetworkImage(
              imageUrl: url,
              fit: BoxFit.contain,
              placeholder: (context, url) => const Center(
                child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
              ),
              errorWidget: (context, url, error) => _buildFallback(widget.item),
            );
          }
          return _buildFallback(widget.item);
        },
      );
    } else if (url != null && url.isNotEmpty) {
      imageWidget = CachedNetworkImage(
        imageUrl: url,
        fit: BoxFit.contain,
        placeholder: (context, url) => const Center(
          child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
        ),
        errorWidget: (context, url, error) => _buildFallback(widget.item),
      );
    } else {
      imageWidget = _buildFallback(widget.item);
    }

    return ClipRect(
      child: GestureDetector(
        onDoubleTapDown: (d) => _doubleTapDetails = d,
        onDoubleTap: _handleDoubleTap,
        child: InteractiveViewer(
          transformationController: _transformController,
          minScale: 1.0,
          maxScale: 4.5,
          clipBehavior: Clip.hardEdge,
          child: Center(
            child: Container(
              margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withValues(alpha: 0.5),
                    blurRadius: 20,
                    offset: const Offset(0, 4),
                  ),
                ],
              ),
              clipBehavior: Clip.antiAlias,
              child: imageWidget,
            ),
          ),
        ),
      ),
    );
  }
}
