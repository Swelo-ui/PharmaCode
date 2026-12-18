import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../constants/api_constants.dart';

class AppRemoteConfig {
  final int latestVersionCode;
  final String latestVersionName;
  final int minSupportedVersionCode;
  final String updateTitle;
  final String updateMessage;
  final List<String> releaseHighlights;
  final String playStoreUrl;
  final bool reduceAnimations;
  final bool enableRemoteBanner;
  final String announcementText;
  final bool announcementEnabled;

  const AppRemoteConfig({
    this.latestVersionCode = AppRemoteConfigService.currentVersionCode,
    this.latestVersionName = AppRemoteConfigService.currentVersionName,
    this.minSupportedVersionCode = 1,
    this.updateTitle = 'New PharmaCode Update Available!',
    this.updateMessage =
        'Update to the latest version from Google Play Store for smoother performance, faster notes loading, and billing improvements.',
    this.releaseHighlights = const [],
    this.playStoreUrl = 'https://play.google.com/store/apps/details?id=com.pharmacode.bpharm',
    this.reduceAnimations = false,
    this.enableRemoteBanner = true,
    this.announcementText = '',
    this.announcementEnabled = false,
  });

  factory AppRemoteConfig.fromApiJson(Map<String, dynamic> root) {
    final config = (root['config'] is Map<String, dynamic>)
        ? root['config'] as Map<String, dynamic>
        : root;
    final mobile = (config['mobileApp'] is Map<String, dynamic>)
        ? config['mobileApp'] as Map<String, dynamic>
        : const <String, dynamic>{};
    final announcement = (config['announcement'] is Map<String, dynamic>)
        ? config['announcement'] as Map<String, dynamic>
        : const <String, dynamic>{};

    final rawHighlights = mobile['releaseHighlights'];
    final highlights = (rawHighlights is List)
        ? rawHighlights.map((e) => e.toString().trim()).where((e) => e.isNotEmpty).take(4).toList()
        : const <String>[];

    return AppRemoteConfig(
      latestVersionCode: (mobile['latestVersionCode'] is num)
          ? (mobile['latestVersionCode'] as num).toInt()
          : AppRemoteConfigService.currentVersionCode,
      latestVersionName: mobile['latestVersionName']?.toString().trim().isNotEmpty == true
          ? mobile['latestVersionName'].toString().trim()
          : AppRemoteConfigService.currentVersionName,
      minSupportedVersionCode: (mobile['minSupportedVersionCode'] is num)
          ? (mobile['minSupportedVersionCode'] as num).toInt()
          : 1,
      updateTitle: mobile['updateTitle']?.toString().trim().isNotEmpty == true
          ? mobile['updateTitle'].toString().trim()
          : 'New PharmaCode Update Available!',
      updateMessage: mobile['updateMessage']?.toString().trim().isNotEmpty == true
          ? mobile['updateMessage'].toString().trim()
          : 'Update to the latest version from Google Play Store for smoother performance and latest notes.',
      releaseHighlights: highlights,
      playStoreUrl: mobile['playStoreUrl']?.toString().trim().isNotEmpty == true
          ? mobile['playStoreUrl'].toString().trim()
          : 'https://play.google.com/store/apps/details?id=com.pharmacode.bpharm',
      reduceAnimations: mobile['reduceAnimations'] == true,
      enableRemoteBanner: mobile['enableRemoteBanner'] != false,
      announcementText: announcement['text']?.toString().trim() ?? '',
      announcementEnabled: announcement['enabled'] == true,
    );
  }

  bool get hasUpdate => latestVersionCode > AppRemoteConfigService.currentVersionCode;
  bool get isMandatoryUpdate =>
      AppRemoteConfigService.currentVersionCode < minSupportedVersionCode;
}

class AppRemoteConfigService {
  AppRemoteConfigService._();
  static final AppRemoteConfigService instance = AppRemoteConfigService._();

  /// Must match `version:` in pubspec.yaml (`1.0.65+68`)
  static const int currentVersionCode = 68;
  static const String currentVersionName = '1.0.65';

  static const String _cacheKey = 'cached_app_remote_config_v1';
  static const String _snoozePrefix = 'snoozed_update_version_';

  final ValueNotifier<AppRemoteConfig> configNotifier =
      ValueNotifier<AppRemoteConfig>(const AppRemoteConfig());

  bool _checkedThisSession = false;

  AppRemoteConfig get config => configNotifier.value;
  bool get reduceAnimations => configNotifier.value.reduceAnimations;

  Future<void> init() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final cached = prefs.getString(_cacheKey);
      if (cached != null && cached.isNotEmpty) {
        final jsonMap = jsonDecode(cached) as Map<String, dynamic>;
        configNotifier.value = AppRemoteConfig.fromApiJson(jsonMap);
      }
    } catch (_) {}
  }

  Future<AppRemoteConfig> syncConfig() async {
    try {
      final res = await http
          .get(Uri.parse(ApiConstants.websiteConfigUrl))
          .timeout(const Duration(seconds: 6));
      if (res.statusCode == 200) {
        final jsonMap = jsonDecode(res.body) as Map<String, dynamic>;
        if (jsonMap['success'] == true) {
          final parsed = AppRemoteConfig.fromApiJson(jsonMap);
          configNotifier.value = parsed;
          final prefs = await SharedPreferences.getInstance();
          await prefs.setString(_cacheKey, res.body);
          return parsed;
        }
      }
    } catch (e) {
      debugPrint('[AppRemoteConfigService] Sync skipped: $e');
    }
    return configNotifier.value;
  }

  Future<bool> shouldPromptUpdate() async {
    if (_checkedThisSession) return false;
    _checkedThisSession = true;

    final cfg = await syncConfig();
    if (!cfg.hasUpdate && !cfg.isMandatoryUpdate) return false;
    if (cfg.isMandatoryUpdate) return true;

    try {
      final prefs = await SharedPreferences.getInstance();
      final snoozedAtMs = prefs.getInt('$_snoozePrefix${cfg.latestVersionCode}');
      if (snoozedAtMs != null) {
        final elapsed = DateTime.now().millisecondsSinceEpoch - snoozedAtMs;
        if (elapsed < const Duration(hours: 24).inMilliseconds) {
          return false;
        }
      }
    } catch (_) {}

    return true;
  }

  Future<void> snoozeUpdate(int versionCode) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setInt(
        '$_snoozePrefix$versionCode',
        DateTime.now().millisecondsSinceEpoch,
      );
    } catch (_) {}
  }
}
