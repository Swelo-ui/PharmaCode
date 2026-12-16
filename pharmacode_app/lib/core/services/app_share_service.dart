import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:path_provider/path_provider.dart';
import 'package:share_plus/share_plus.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../constants/api_constants.dart';

class AppShareService {
  static const String _prefIndexKey = 'share_banner_rotation_idx_v1';

  static const List<({String asset, String filename, String headline})> _banners = [
    (
      asset: 'assets/images/pic1.webp',
      filename: 'pharmacode_career_roadmap_1.webp',
      headline: '🚀 B.Pharm PCI NEP 2020 Notes, AI Tutor & Pharma Career Roadmaps!',
    ),
    (
      asset: 'assets/images/pic2.jpg',
      filename: 'pharmacode_career_roadmap_2.jpg',
      headline: '🎯 Pharmacovigilance, QA/QC, Regulatory Affairs & CRO Career Kits!',
    ),
    (
      asset: 'assets/images/pic3.jpg',
      filename: 'pharmacode_career_roadmap_3.jpg',
      headline: '📚 Sem 1 & Sem 2 Free Unit-Wise PDFs + GPAT 2027 Preparation!',
    ),
    (
      asset: 'assets/images/pic4.jpg',
      filename: 'pharmacode_career_roadmap_4.jpg',
      headline: '💊 PharmaCode — Code • Cure • Care | Complete Pharmacy Companion!',
    ),
  ];

  static Future<void> shareApp() async {
    int idx = 0;
    try {
      final prefs = await SharedPreferences.getInstance();
      idx = prefs.getInt(_prefIndexKey) ?? 0;
      await prefs.setInt(_prefIndexKey, (idx + 1) % _banners.length);
    } catch (_) {}

    final banner = _banners[idx % _banners.length];

    final shareText = '${banner.headline}\n\n'
        '🎓 *PharmaCode — Complete B.Pharm & D.Pharm Study Companion*\n\n'
        '📚 Sem 1 & Sem 2 Unit-Wise PDF Notes (PCI NEP 2020)\n'
        '💼 Pharma Career Roadmaps (QA, QC, PV, RA & Clinical Research)\n'
        '🤖 24/7 AI Pharma Tutor (Hinglish & English)\n'
        '⚡ GPAT & NIPER Rapid Revision Material\n\n'
        '📲 *Download Free on Google Play:*\n'
        'https://play.google.com/store/apps/details?id=com.pharmacode.bpharm&pcampaignid=web_share\n\n'
        '🌐 *Website:* ${ApiConstants.baseUrl}';

    try {
      final byteData = await rootBundle.load(banner.asset);
      final tempDir = await getTemporaryDirectory();
      final outFile = File('${tempDir.path}/${banner.filename}');
      await outFile.writeAsBytes(
        byteData.buffer.asUint8List(byteData.offsetInBytes, byteData.lengthInBytes),
        flush: true,
      );

      await SharePlus.instance.share(
        ShareParams(
          files: [XFile(outFile.path)],
          text: shareText,
          subject: 'PharmaCode — B.Pharm Notes & Career Roadmaps',
        ),
      );
    } catch (e) {
      debugPrint('[AppShareService] Image share fallback to text: $e');
      await SharePlus.instance.share(
        ShareParams(
          text: shareText,
          subject: 'PharmaCode — B.Pharm Notes & Career Roadmaps',
        ),
      );
    }
  }
}
