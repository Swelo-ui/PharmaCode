import 'dart:async';
import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../core/billing/in_app_purchase_service.dart';
import '../core/constants/api_constants.dart';
import '../data/sem1_notes_data.dart';
import '../data/sem2_notes_data.dart';

class AdminPdfItem {
  final String id;
  final String title;
  final String subjectCode;
  final String subjectName;
  final int semester;
  final String unit;
  final String category;
  final String url;
  final String fileSize;
  final int pages;
  final int downloadsCount;
  final bool isPremium;
  final String playProductId;
  final int priceRupees;
  final int previewPages;
  final String description;

  AdminPdfItem({
    required this.id,
    required this.title,
    required this.subjectCode,
    required this.subjectName,
    required this.semester,
    required this.unit,
    required this.category,
    required this.url,
    required this.fileSize,
    required this.pages,
    required this.downloadsCount,
    this.isPremium = false,
    this.playProductId = '',
    this.priceRupees = 199,
    this.previewPages = 3,
    this.description = '',
  });

  factory AdminPdfItem.fromJson(Map<String, dynamic> json) {
    final id = json['id']?.toString() ?? '';
    String title = json['title']?.toString() ?? '';
    String subjectCode = (json['subjectCode']?.toString() ?? '').toUpperCase().trim();
    String subjectName = json['subjectName']?.toString() ?? '';
    String unit = json['unit']?.toString() ?? '';
    String category = json['category']?.toString() ?? 'Notes';
    String description = json['description']?.toString() ?? '';

    String fileSize = json['fileSize']?.toString() ?? '3.5 MB';
    int pages = (json['pages'] is num) ? (json['pages'] as num).toInt() : 20;
    int previewPages = (json['previewPages'] is num) ? (json['previewPages'] as num).toInt() : 3;
    bool isPremium = json['isPremium'] == true;
    String playProductId = json['playProductId']?.toString() ?? '';
    int priceRupees = (json['priceRupees'] is num) ? (json['priceRupees'] as num).toInt() : 199;

    // Remove any trailing "(XX Pages)" or "(XX Pages PDF)" from title if present
    title = title.replaceAll(RegExp(r'\s*\(\d+\s*Pages?(?:\s*PDF)?\)', caseSensitive: false), '').trim();

    // Normalization for official career kits and guides
    if (id == 'pdf-pv-guide') {
      title = 'Pharmacovigilance (PV) Master Interview Guide & ICSR Cases';
      fileSize = '11.6 MB';
      pages = 44;
      previewPages = 8;
      isPremium = true;
      playProductId = PlayProducts.guidePvInterview;
      priceRupees = 49;
    } else if (id == 'pdf-ra-guide') {
      title = 'Regulatory Affairs (RA) Complete eCTD Dossier & Filing Guide';
      fileSize = '1.2 MB';
      pages = 26;
      previewPages = 6;
      isPremium = true;
      playProductId = PlayProducts.guideRaDossier;
      priceRupees = 99;
    } else if (id == 'pdf-career-free' || id == 'pdf-cro-manual') {
      title = 'CRO Operations Manual – PharmaCode (2026 Edition)';
      subjectCode = 'CRO-OPS';
      subjectName = 'Clinical Research & CRO Operations';
      unit = '15 Chapters & Onboarding Kit';
      category = 'Career Guide';
      fileSize = '4.8 MB';
      pages = 41;
      previewPages = 41;
      isPremium = false;
      priceRupees = 0;
      description = '15-Chapter Complete CRO Ecosystem Manual: Clinical Trials, CRA, CDM, QA, GCP & 30-Day Onboarding Checklist (100% Free)';
    } else if (id == 'pdf-pharma-interview-guide' || id == 'pdf-interview-prep-guide') {
      title = 'Pharma Interview Complete Preparation Kit (QA | QC | Production)';
      subjectCode = 'INTERVIEW-KIT';
      subjectName = 'QA | QC | Production Career Kit';
      unit = '11 Sections · 200+ Q&A · 58 Pages';
      category = 'Career Kit';
      fileSize = '8.4 MB';
      pages = 58;
      previewPages = 6;
      isPremium = true;
      playProductId = PlayProducts.guidePharmaInterview;
      priceRupees = 149;
      description = 'The complete interview handbook for B.Pharm freshers: HR, Production, QA and QC questions, scenario-based answers, full forms, rapid revision and tips.';
    } else if (id == 'pdf-cdm-guide' || id == 'pdf-cdm-manual' || id == 'pdf-clinical-data-management') {
      title = 'Clinical Data Management (CDM) Training Manual (2026 Edition)';
      subjectCode = 'CDM-OPS';
      subjectName = 'Clinical Data Management & Research';
      unit = '13 Chapters & 4 Appendices';
      category = 'Career Kit';
      fileSize = '1.7 MB';
      pages = 36;
      previewPages = 7;
      isPremium = true;
      playProductId = PlayProducts.guideCdmManual;
      priceRupees = 149;
      description = 'Practitioner-to-leadership guide to CDM in clinical research: DMP, eCRF, CDISC standards (CDASH/SDTM/ADaM), edit checks, query lifecycle, SAE reconciliation, MedDRA/WHO-DD coding, and database lock.';
    } else if (id == 'pdf-qa-qms-guide' || id == 'pdf-qa-qms-mastery-kit' || id == 'pdf-qa-guide') {
      title = 'Pharma Quality Assurance & QMS Mastery Kit';
      subjectCode = 'QA-QMS';
      subjectName = 'Quality Assurance, IPQA & QMS Playbook';
      unit = '14 Chapters · 8 Technical Visuals · 5 Forms · 55 Pages';
      category = 'Career Kit';
      fileSize = '3.4 MB';
      pages = 55;
      previewPages = 6;
      isPremium = true;
      playProductId = PlayProducts.guideQaQmsMastery;
      priceRupees = 199;
      description = 'Industrial QA, IPQA & QMS Playbook: Deviations, CAPA, OOS/OOT, Change Control, ALCOA+, Revised Schedule M & Top 30 Technical Interview Q&A (Included in ₹499 VIP Pass).';
    }

    return AdminPdfItem(
      id: id,
      title: title,
      subjectCode: subjectCode,
      subjectName: subjectName,
      semester: (json['semester'] is num) ? (json['semester'] as num).toInt() : 1,
      unit: unit,
      category: category,
      url: json['url']?.toString() ?? '',
      fileSize: fileSize,
      pages: pages,
      downloadsCount: (json['downloadsCount'] is num) ? (json['downloadsCount'] as num).toInt() : 0,
      isPremium: isPremium,
      playProductId: playProductId,
      priceRupees: priceRupees,
      previewPages: previewPages,
      description: description,
    );
  }

  bool get isSyllabusNote => category.toLowerCase() == 'notes' && !isPremium;
  bool get allowOfflineSave => isPremium || category.toLowerCase() == 'notes';

  int get unitOrder {
    final upper = unit.toUpperCase();
    final digitMatch = RegExp(r'(\d+)').firstMatch(upper);
    if (digitMatch != null) {
      return int.tryParse(digitMatch.group(1) ?? '') ?? 99;
    }
    const romans = {'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6};
    for (final token in upper.split(RegExp(r'[^A-Z]+'))) {
      if (romans.containsKey(token)) return romans[token]!;
    }
    return 99;
  }

  Map<String, dynamic> toJson() => {
    'id': id,
    'title': title,
    'subjectCode': subjectCode,
    'subjectName': subjectName,
    'semester': semester,
    'unit': unit,
    'category': category,
    'url': url,
    'fileSize': fileSize,
    'pages': pages,
    'downloadsCount': downloadsCount,
    'isPremium': isPremium,
    'playProductId': playProductId,
    'priceRupees': priceRupees,
    'previewPages': previewPages,
    'description': description,
  };
}

class PdfService {
  static final PdfService _instance = PdfService._internal();
  factory PdfService() => _instance;
  PdfService._internal();

  static PdfService get instance => _instance;

  static final List<AdminPdfItem> _builtInCareerGuides = [
    AdminPdfItem(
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
      description: '15 Chapters: Argus Safety, MedDRA & Solved ICSR Cases (Included in ₹499 VIP Pass)',
    ),
    AdminPdfItem(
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
      description: 'eCTD Modules 1-5, USFDA 21 CFR, DMF & ANDA (Included in ₹499 VIP Pass)',
    ),
    AdminPdfItem(
      id: 'pdf-cro-manual',
      title: 'CRO Operations Manual – Clinical Research & Trial Operations (2026 Edition)',
      subjectCode: 'CRO-OPS',
      subjectName: 'Clinical Research & Trials',
      semester: 8,
      unit: '36 Pages · Complete Handbook',
      category: 'Career Kit',
      url: '',
      fileSize: '1.8 MB',
      pages: 36,
      downloadsCount: 410,
      isPremium: false,
      playProductId: '',
      priceRupees: 0,
      description: '100% Free CRO & Clinical Research handbook (ICH E6(R3) aligned).',
    ),
    AdminPdfItem(
      id: 'pdf-pharma-interview-guide',
      title: 'Pharma Interview Complete Preparation Kit (QA | QC | Production)',
      subjectCode: 'INTERVIEW-KIT',
      subjectName: 'QA | QC | Production Career Kit',
      semester: 8,
      unit: '11 Sections · 200+ Q&A · 58 Pages',
      category: 'Career Kit',
      url: '',
      fileSize: '8.4 MB',
      pages: 58,
      downloadsCount: 150,
      isPremium: true,
      playProductId: PlayProducts.guidePharmaInterview,
      priceRupees: 149,
      description: 'Complete Interview Handbook for B.Pharm Freshers (Included in ₹499 VIP Pass)',
    ),
    AdminPdfItem(
      id: 'pdf-cdm-guide',
      title: 'Clinical Data Management (CDM) Training Manual (2026 Edition)',
      subjectCode: 'CDM-OPS',
      subjectName: 'Clinical Data Management & Research',
      semester: 8,
      unit: '13 Chapters & 4 Appendices · 36 Pages',
      category: 'Career Kit',
      url: '',
      fileSize: '1.7 MB',
      pages: 36,
      downloadsCount: 120,
      isPremium: true,
      playProductId: PlayProducts.guideCdmManual,
      priceRupees: 149,
      description: 'Practitioner-to-leadership guide to CDM in clinical research (Included in ₹499 VIP Pass)',
    ),
    AdminPdfItem(
      id: 'pdf-qa-qms-guide',
      title: 'Pharma Quality Assurance & QMS Mastery Kit',
      subjectCode: 'QA-QMS',
      subjectName: 'Quality Assurance, IPQA & QMS Playbook',
      semester: 6,
      unit: '14 Chapters · 8 Technical Visuals · 5 Forms · 55 Pages',
      category: 'Career Kit',
      url: '',
      fileSize: '3.4 MB',
      pages: 55,
      downloadsCount: 180,
      isPremium: true,
      playProductId: PlayProducts.guideQaQmsMastery,
      priceRupees: 199,
      description: 'Industrial QA, IPQA & QMS Playbook (Included in ₹499 VIP Pass)',
    ),
    AdminPdfItem(
      id: 'pdf-uv-spectroscopy-kit',
      title: 'UV-Visible-IR Spectroscopy: A Practical Training Manual (2026 Edition)',
      subjectCode: 'BP701T',
      subjectName: 'Instrumental Methods of Analysis',
      semester: 7,
      unit: '4 Chapters · Quick Revision Sheet · 51 Pages',
      category: 'Career Kit',
      url: '',
      fileSize: '2.8 MB',
      pages: 51,
      downloadsCount: 165,
      isPremium: true,
      playProductId: PlayProducts.guideUvSpectroscopy89,
      priceRupees: 89,
      description: 'Beer-Lambert Law, Woodward-Fieser Rules & IR Group Frequencies with Solved GPAT Numericals (Included in ₹499 VIP Pass)',
    ),
    AdminPdfItem(
      id: 'pdf-gpat-pharmacology-kit',
      title: 'GPAT Pharmacology Quick Revision Notes (2026 Edition)',
      subjectCode: 'GPAT-PHARM',
      subjectName: 'GPAT Pharmacology & Clinical Revision',
      semester: 6,
      unit: '10 High-Yield Units · 25 MCQs · 30 Pages',
      category: 'Career Kit',
      url: '',
      fileSize: '1.9 MB',
      pages: 30,
      downloadsCount: 240,
      isPremium: true,
      playProductId: PlayProducts.guideGpatPharmacologyReview,
      priceRupees: 0,
      description: 'Complete 10-Unit GPAT Pharmacology Rapid Revision + Master Tables & 25 Solved MCQs — Free Unlock via In-App Review!',
    ),
  ];

  List<AdminPdfItem> _cachedPdfs = [
    ...Sem1NotesData.items,
    ...Sem2NotesData.items,
    ..._builtInCareerGuides,
  ];
  bool _isLoaded = true;
  Future<void>? _initFuture;
  final ValueNotifier<int> versionNotifier = ValueNotifier<int>(0);

  bool get isLoaded => _isLoaded;
  List<AdminPdfItem> get allPdfs => List.unmodifiable(_cachedPdfs);

  /// Career Guides & Paid Kits shown in the "Verified Study Guides & Kits" section
  List<AdminPdfItem> get featuredCareerGuides =>
      List.unmodifiable(_cachedPdfs.where((p) => !p.id.startsWith('note-')));

  /// Returns all unit-wise PDFs for a given subject code, ordered Unit I -> V
  List<AdminPdfItem> getUnitPdfsForSubject(String subjectCode) {
    final cleanCode = subjectCode.toUpperCase().trim();
    final list = _cachedPdfs.where((p) => p.subjectCode.toUpperCase().trim() == cleanCode).toList()
      ..sort((a, b) => a.unitOrder.compareTo(b.unitOrder));
    return list;
  }

  Future<void> initialize() {
    return _initFuture ??= _performInitialize();
  }

  Future<void> _performInitialize() async {
    await _loadFromCache();
    unawaited(fetchPdfs());
  }

  List<AdminPdfItem> _mergeWithBuiltInNotes(List<AdminPdfItem> remoteItems) {
    final byId = <String, AdminPdfItem>{};
    for (final item in Sem1NotesData.items) {
      byId[item.id] = item;
    }
    for (final item in Sem2NotesData.items) {
      byId[item.id] = item;
    }
    for (final guide in _builtInCareerGuides) {
      byId[guide.id] = guide;
    }
    for (final item in remoteItems) {
      byId[item.id] = item;
    }
    return byId.values.toList();
  }

  Future<void> _loadFromCache() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getString('cached_admin_pdfs');
      if (raw != null) {
        final List<dynamic> list = jsonDecode(raw);
        final remote = list
            .where((e) {
              final id = e['id']?.toString() ?? '';
              final code = (e['subjectCode']?.toString() ?? '').toUpperCase().trim();
              return id != 'pdf-2' && id != 'pdf-3' && code != 'BP604T';
            })
            .map((e) => AdminPdfItem.fromJson(e as Map<String, dynamic>))
            .toList();
        _cachedPdfs = _mergeWithBuiltInNotes(remote);
        _isLoaded = true;
        versionNotifier.value++;
      }
    } catch (_) {}
  }

  Future<List<AdminPdfItem>> fetchPdfs() async {
    try {
      final uri = Uri.parse('${ApiConstants.pdfsUrl}?t=${DateTime.now().millisecondsSinceEpoch}');
      final res = await http.get(uri).timeout(const Duration(seconds: 6));
      if (res.statusCode == 200) {
        final Map<String, dynamic> data = jsonDecode(utf8.decode(res.bodyBytes));
        final List<dynamic> rawList = data['pdfs'] ?? [];
        final filteredList = rawList.where((e) {
          final id = e['id']?.toString() ?? '';
          final code = (e['subjectCode']?.toString() ?? '').toUpperCase().trim();
          return id != 'pdf-2' && id != 'pdf-3' && code != 'BP604T';
        }).toList();

        final remote = filteredList.map((e) => AdminPdfItem.fromJson(e as Map<String, dynamic>)).toList();
        _cachedPdfs = _mergeWithBuiltInNotes(remote);
        _isLoaded = true;
        versionNotifier.value++;

        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('cached_admin_pdfs', jsonEncode(filteredList));
      }
    } catch (e) {
      debugPrint('PdfService sync note (offline): $e');
    }
    return _cachedPdfs;
  }

  int? _extractUnitNumber(String text) {
    final upper = text.toUpperCase();
    final digitMatch = RegExp(r'(\d+)').firstMatch(upper);
    if (digitMatch != null) {
      return int.tryParse(digitMatch.group(1) ?? '');
    }
    const romans = {'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6};
    for (final token in upper.split(RegExp(r'[^A-Z]+'))) {
      if (romans.containsKey(token)) return romans[token];
    }
    return null;
  }

  /// Resolves a PDF for a specific subject & optional unit (e.g. unitNum "I" or "Unit I")
  AdminPdfItem? getPdfForSubject(String subjectCode, {String? unit}) {
    final cleanCode = subjectCode.toUpperCase().trim();
    final subjectItems = getUnitPdfsForSubject(cleanCode);
    if (subjectItems.isEmpty) return null;

    if (unit != null && unit.trim().isNotEmpty) {
      final requestedUnitNum = _extractUnitNumber(unit);
      if (requestedUnitNum != null) {
        for (final item in subjectItems) {
          if (item.unitOrder == requestedUnitNum) return item;
        }
      }
      final cleanUnit = unit.toLowerCase().trim();
      for (final item in subjectItems) {
        if (item.unit.toLowerCase().trim() == cleanUnit ||
            item.title.toLowerCase().contains(cleanUnit)) {
          return item;
        }
      }
    }

    return subjectItems.first;
  }

  /// Resolves the exact unit PDF for [subjectCode] matching [unitNum] (e.g. "I".."V")
  /// or [oneBasedUnitIndex] (1..5). Returns null if that specific unit has no PDF yet.
  AdminPdfItem? getExactUnitPdf(
    String subjectCode,
    String unitNum, [
    int? oneBasedUnitIndex,
  ]) {
    final subjectItems = getUnitPdfsForSubject(subjectCode);
    if (subjectItems.isEmpty) return null;

    final targetOrder = _extractUnitNumber(unitNum) ?? oneBasedUnitIndex;
    if (targetOrder == null) return null;

    for (final item in subjectItems) {
      if (item.unitOrder == targetOrder) return item;
    }
    return null;
  }

  String getTrackedDownloadUrl(String id) {
    return ApiConstants.pdfDownloadUrl(id);
  }
}
