import 'dart:convert';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class BookmarksRepository {
  static const String _legacyKey = 'saved_bookmarks';
  static const String _masterKey = 'saved_bookmarks_master_all';
  static const String _firebaseProjectId = 'pharmacode-f95c9';

  String get _currentUserId {
    try {
      return FirebaseAuth.instance.currentUser?.uid ?? 'guest';
    } catch (_) {
      return 'guest';
    }
  }

  String get _userKey => 'saved_bookmarks_$_currentUserId';

  /// Load bookmarks with cross-session and master local fallback
  Future<Set<String>> loadBookmarks() async {
    final prefs = await SharedPreferences.getInstance();
    final Set<String> result = {};

    // 1. Legacy global key
    final legacy = prefs.getStringList(_legacyKey) ?? [];
    result.addAll(legacy);

    // 2. Master persistent key
    final master = prefs.getStringList(_masterKey) ?? [];
    result.addAll(master);

    // 3. Current user key if logged in
    if (_currentUserId != 'guest') {
      final userSpecific = prefs.getStringList(_userKey) ?? [];
      result.addAll(userSpecific);
    }

    // Keep all keys synchronized locally
    final list = result.toList();
    await prefs.setStringList(_legacyKey, list);
    await prefs.setStringList(_masterKey, list);
    if (_currentUserId != 'guest') {
      await prefs.setStringList(_userKey, list);
    }

    return result;
  }

  /// Save bookmarks locally across all keys and sync to cloud if logged in
  Future<void> saveBookmarks(Set<String> codes) async {
    final prefs = await SharedPreferences.getInstance();
    final list = codes.toList();

    await prefs.setStringList(_legacyKey, list);
    await prefs.setStringList(_masterKey, list);
    if (_currentUserId != 'guest') {
      await prefs.setStringList(_userKey, list);
    }

    // Fire-and-forget sync to Cloud Firestore
    _syncToCloudAsync(codes);
  }

  /// Two-way sync with Firebase Firestore REST API
  Future<Set<String>> syncFromCloud() async {
    User? user;
    try {
      user = FirebaseAuth.instance.currentUser;
    } catch (_) {
      user = null;
    }
    final localCodes = await loadBookmarks();

    if (user == null) return localCodes;

    try {
      final token = await user.getIdToken();
      if (token == null || token.isEmpty) return localCodes;

      final url = Uri.parse(
        'https://firestore.googleapis.com/v1/projects/$_firebaseProjectId/databases/(default)/documents/users/${user.uid}/syllabus_bookmarks/user_bookmarks',
      );

      final res = await http.get(url, headers: {
        'Authorization': 'Bearer $token',
        'Content-Type': 'application/json',
      }).timeout(const Duration(seconds: 8));

      final Set<String> merged = Set<String>.from(localCodes);
      bool needCloudPush = false;

      if (res.statusCode == 200) {
        final data = jsonDecode(utf8.decode(res.bodyBytes));
        final fields = data['fields'] as Map<String, dynamic>?;
        final rawValues = fields?['codes']?['arrayValue']?['values'] as List?;

        final cloudCodes = <String>{};
        if (rawValues != null) {
          for (final v in rawValues) {
            final s = v['stringValue'] as String?;
            if (s != null && s.isNotEmpty) {
              cloudCodes.add(s);
            }
          }
        }

        merged.addAll(cloudCodes);

        // If local had codes missing in cloud, mark for cloud update
        if (merged.length > cloudCodes.length) {
          needCloudPush = true;
        }
      } else if (res.statusCode == 404 && localCodes.isNotEmpty) {
        // Document doesn't exist yet: initialize with local codes
        needCloudPush = true;
      }

      await saveBookmarks(merged);

      if (needCloudPush) {
        _syncToCloudAsync(merged);
      }

      debugPrint('[BookmarksRepository] Synced ${merged.length} syllabus bookmarks with cloud.');
      return merged;
    } catch (e) {
      debugPrint('[BookmarksRepository] Cloud sync notice: $e');
      return localCodes;
    }
  }

  /// Fire-and-forget push of syllabus bookmarks to Firestore
  void _syncToCloudAsync(Set<String> codes) {
    Future(() async {
      User? user;
      try {
        user = FirebaseAuth.instance.currentUser;
      } catch (_) {
        user = null;
      }
      if (user == null) return;

      try {
        final token = await user.getIdToken();
        if (token == null || token.isEmpty) return;

        final url = Uri.parse(
          'https://firestore.googleapis.com/v1/projects/$_firebaseProjectId/databases/(default)/documents/users/${user.uid}/syllabus_bookmarks/user_bookmarks',
        );

        final payload = jsonEncode({
          'fields': {
            'codes': {
              'arrayValue': {
                'values': codes.map((c) => {'stringValue': c}).toList(),
              }
            },
            'updatedAt': {
              'timestampValue': DateTime.now().toUtc().toIso8601String(),
            }
          }
        });

        await http.patch(
          url,
          headers: {
            'Authorization': 'Bearer $token',
            'Content-Type': 'application/json',
          },
          body: payload,
        ).timeout(const Duration(seconds: 6));
      } catch (e) {
        debugPrint('[BookmarksRepository] Cloud push notice: $e');
      }
    });
  }
}
