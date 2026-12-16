import 'dart:convert';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class AppCommentItem {
  final String id;
  final String name;
  final String role;
  final String category;
  final int rating;
  final String comment;
  final String initials;
  final int avatarColorHex;
  final bool approved;
  final String status;
  final String createdAt;

  const AppCommentItem({
    required this.id,
    required this.name,
    required this.role,
    required this.category,
    required this.rating,
    required this.comment,
    required this.initials,
    required this.avatarColorHex,
    this.approved = true,
    this.status = 'approved',
    this.createdAt = '',
  });

  factory AppCommentItem.fromFirestoreDoc(Map<String, dynamic> doc) {
    final fullName = (doc['name'] as String?) ?? '';
    final id = fullName.split('/').last;
    final fields = (doc['fields'] as Map<String, dynamic>?) ?? {};

    String str(String key, [String fallback = '']) {
      final f = fields[key];
      if (f is Map && f['stringValue'] != null) {
        return f['stringValue'].toString();
      }
      return fallback;
    }

    int integer(String key, [int fallback = 5]) {
      final f = fields[key];
      if (f is Map && f['integerValue'] != null) {
        return int.tryParse(f['integerValue'].toString()) ?? fallback;
      }
      return fallback;
    }

    bool boolean(String key, [bool fallback = false]) {
      final f = fields[key];
      if (f is Map && f['booleanValue'] != null) {
        return f['booleanValue'] == true;
      }
      return fallback;
    }

    final authorName = str('name', 'B.Pharm Student').trim();
    final parts = authorName.split(RegExp(r'\s+')).where((p) => p.isNotEmpty).toList();
    final initials = parts.length >= 2
        ? '${parts[0][0]}${parts[1][0]}'.toUpperCase()
        : (authorName.isNotEmpty ? authorName.substring(0, authorName.length >= 2 ? 2 : 1).toUpperCase() : 'PC');

    const palette = [0xFF4C6EF5, 0xFF10B981, 0xFFEC4899, 0xFFF59E0B, 0xFF8B5CF6, 0xFF06B6D4];
    final colorHex = palette[authorName.hashCode.abs() % palette.length];

    return AppCommentItem(
      id: id.isEmpty ? 'fb_${authorName.hashCode.abs()}' : id,
      name: authorName,
      role: str('role', 'B.Pharm Student'),
      category: str('category', 'App Experience'),
      rating: integer('rating', 5).clamp(1, 5),
      comment: str('comment', ''),
      initials: initials,
      avatarColorHex: colorHex,
      approved: boolean('approved', false),
      status: str('status', 'pending'),
      createdAt: str('createdAt', ''),
    );
  }
}

class AppCommentsService {
  static final AppCommentsService instance = AppCommentsService._internal();
  factory AppCommentsService() => instance;
  AppCommentsService._internal();

  static const String _firebaseProjectId = 'pharmacode-f95c9';
  static const String _pendingLocalKey = 'pending_user_comments_v1';
  static const String _reviewUnlockedKey = 'has_submitted_in_app_review_v1';

  /// Tracks whether the user has submitted a verified in-app review/comment,
  /// unlocking review-gated study kits (e.g. GPAT Pharmacology Quick Revision).
  final ValueNotifier<bool> hasSubmittedReviewNotifier = ValueNotifier<bool>(false);
  bool get hasSubmittedReview => hasSubmittedReviewNotifier.value;

  Future<bool> loadReviewUnlockStatus() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final unlocked = prefs.getBool(_reviewUnlockedKey) ?? false;
      hasSubmittedReviewNotifier.value = unlocked;
      return unlocked;
    } catch (_) {
      return hasSubmittedReviewNotifier.value;
    }
  }

  /// Realistic Indian B.Pharm student reviews (Row 1 + Row 2) shown alongside
  /// admin-approved live Firebase comments.
  static const List<AppCommentItem> curatedReviews = [
    AppCommentItem(
      id: 'curated-1',
      name: 'Sheenu Jain',
      role: 'B.Pharm Sem 2 • Indore',
      category: 'Notes',
      rating: 5,
      comment:
          'I got this app just on time 😭.. Tq tq tq. Mere sessional me marks ekdm se spike kr gye and no backlogs anymore, HAP aur General Pharmacy ke unit notes bhot crisp hai.',
      initials: 'SJ',
      avatarColorHex: 0xFF4C6EF5,
    ),
    AppCommentItem(
      id: 'curated-2',
      name: 'Priya_404',
      role: 'B.Pharm Sem 1 • Jaipur',
      category: 'Notes',
      rating: 4,
      comment:
          'You saved me thanku 🌷 Python BP101T samajh hi nahi aa raha tha college me, yaha ke notes aur AI Tutor se pandas aur loops ek raat me clear ho gaya.',
      initials: 'PR',
      avatarColorHex: 0xFFEC4899,
    ),
    AppCommentItem(
      id: 'curated-3',
      name: 'Sagar_67',
      role: 'B.Pharm Sem 2 • Pune',
      category: 'App Experience',
      rating: 5,
      comment:
          'This is amazing.. I am giving semester exam after completing unit 1 to 5 from here and feeling so confident. 🦕 11/10 highly suggested for NEP 2020 batch!',
      initials: 'SG',
      avatarColorHex: 0xFF10B981,
    ),
    AppCommentItem(
      id: 'curated-4',
      name: 'Gayatri Sharma',
      role: 'B.Pharm Sem 3 • Lucknow',
      category: 'Notes',
      rating: 5,
      comment:
          'Saved from buying expensive coaching and bulky reference books.. I can\'t afford those 3-4k courses, PharmaCode literally gives clean PCI unit PDFs for free 🙏',
      initials: 'GS',
      avatarColorHex: 0xFFF59E0B,
    ),
    AppCommentItem(
      id: 'curated-5',
      name: 'Vishu',
      role: 'B.Pharm Sem 2 • Delhi',
      category: 'Notes',
      rating: 5,
      comment:
          'Bhai your unit-wise PDFs reduced my exam revision stress by 80%.. thank you ✨🙏 Sem 2 HAP II aur Physical Pharmaceutics ke notes ekdum exam-ready hai.',
      initials: 'VS',
      avatarColorHex: 0xFF8B5CF6,
    ),
    AppCommentItem(
      id: 'curated-6',
      name: 'Ankit Patel',
      role: 'B.Pharm Sem 4 • Ahmedabad',
      category: 'Feature Request',
      rating: 4,
      comment:
          'Offline PDF viewer aur syllabus tracker kaafi smooth hai. Bas Sem 3 aur Sem 4 ke bhi saare unit PDFs jaldi daal do, baaki app top class hai 👍',
      initials: 'AP',
      avatarColorHex: 0xFF06B6D4,
    ),
    AppCommentItem(
      id: 'curated-7',
      name: 'Riya Deshmukh',
      role: 'B.Pharm Sem 6 • Nagpur',
      category: 'App Experience',
      rating: 5,
      comment:
          'PV Master Kit aur QA interview Q&A ne mere campus placement mock interview me bhot help ki. Real ICSR & MedDRA examples mil gaye ek jagah!',
      initials: 'RD',
      avatarColorHex: 0xFFF97316,
    ),
    AppCommentItem(
      id: 'curated-8',
      name: 'Karan Mehta',
      role: 'D.Pharm Graduate • Bhopal',
      category: 'App Experience',
      rating: 5,
      comment:
          'Best companion for PCI NEP 2020 syllabus. Clean UI, no annoying popups while reading notes, aur AI Tutor Hinglish me concepts samjha deta hai 💯',
      initials: 'KM',
      avatarColorHex: 0xFF3B82F6,
    ),
  ];

  final ValueNotifier<List<AppCommentItem>> commentsNotifier =
      ValueNotifier<List<AppCommentItem>>(curatedReviews);

  Future<void> loadApprovedComments() async {
    try {
      String? token;
      try {
        token = await FirebaseAuth.instance.currentUser?.getIdToken();
      } catch (_) {}

      final headers = <String, String>{
        'Content-Type': 'application/json',
        if (token != null && token.isNotEmpty) 'Authorization': 'Bearer $token',
      };

      final queryUrl = Uri.parse(
        'https://firestore.googleapis.com/v1/projects/$_firebaseProjectId/databases/(default)/documents:runQuery',
      );

      final body = jsonEncode({
        'structuredQuery': {
          'from': [
            {'collectionId': 'app_comments'}
          ],
          'where': {
            'fieldFilter': {
              'field': {'fieldPath': 'approved'},
              'op': 'EQUAL',
              'value': {'booleanValue': true},
            }
          },
          'limit': 30,
        }
      });

      final res = await http
          .post(queryUrl, headers: headers, body: body)
          .timeout(const Duration(seconds: 8));

      if (res.statusCode == 200) {
        final decoded = jsonDecode(utf8.decode(res.bodyBytes));
        if (decoded is List) {
          final live = <AppCommentItem>[];
          for (final entry in decoded) {
            if (entry is Map && entry['document'] is Map<String, dynamic>) {
              final item = AppCommentItem.fromFirestoreDoc(
                entry['document'] as Map<String, dynamic>,
              );
              if (item.comment.isNotEmpty && item.approved) {
                live.add(item);
              }
            }
          }
          if (live.isNotEmpty) {
            live.sort((a, b) => b.createdAt.compareTo(a.createdAt));
            commentsNotifier.value = [...live, ...curatedReviews];
          }
        }
      }
    } catch (e) {
      debugPrint('[AppCommentsService] Fetch notice: $e');
    }
  }

  Future<({bool ok, String message})> submitComment({
    required String name,
    required String role,
    required String category,
    required int rating,
    required String comment,
  }) async {
    final cleanName = name.trim();
    final cleanRole = role.trim().isEmpty ? 'B.Pharm Student' : role.trim();
    final cleanComment = comment.trim();

    if (cleanName.length < 2) {
      return (ok: false, message: 'Please enter your name (at least 2 characters).');
    }
    if (cleanComment.length < 5) {
      return (ok: false, message: 'Please write a short comment (at least 5 characters).');
    }

    final nowIso = DateTime.now().toUtc().toIso8601String();
    final url = Uri.parse(
      'https://firestore.googleapis.com/v1/projects/$_firebaseProjectId/databases/(default)/documents/app_comments',
    );

    final payload = {
      'fields': {
        'name': {'stringValue': cleanName},
        'role': {'stringValue': cleanRole},
        'category': {'stringValue': category},
        'rating': {'integerValue': rating.clamp(1, 5).toString()},
        'comment': {'stringValue': cleanComment},
        'approved': {'booleanValue': false},
        'status': {'stringValue': 'pending'},
        'createdAt': {'stringValue': nowIso},
      }
    };

    String? token;
    try {
      token = await FirebaseAuth.instance.currentUser?.getIdToken();
    } catch (_) {}

    try {
      final headers = <String, String>{
        'Content-Type': 'application/json',
        if (token != null && token.isNotEmpty) 'Authorization': 'Bearer $token',
      };
      final res = await http
          .post(url, headers: headers, body: jsonEncode(payload))
          .timeout(const Duration(seconds: 10));

      if (res.statusCode == 200 || res.statusCode == 201) {
        await _savePendingLocally(cleanName, cleanComment, category);
        try {
          final prefs = await SharedPreferences.getInstance();
          await prefs.setBool(_reviewUnlockedKey, true);
        } catch (_) {}
        hasSubmittedReviewNotifier.value = true;
        return (
          ok: true,
          message: 'Thank you! Your review has been submitted & GPAT Pharmacology Kit is now unlocked.',
        );
      }
      debugPrint('[AppCommentsService] Submit status ${res.statusCode}: ${res.body}');
      return (
        ok: false,
        message: 'Could not submit right now (Error ${res.statusCode}). Please try again later.',
      );
    } catch (e) {
      debugPrint('[AppCommentsService] Submit error: $e');
      return (
        ok: false,
        message: 'Network error while submitting. Please check your internet connection.',
      );
    }
  }

  Future<void> _savePendingLocally(String name, String comment, String category) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final list = prefs.getStringList(_pendingLocalKey) ?? [];
      list.insert(
        0,
        jsonEncode({
          'name': name,
          'comment': comment,
          'category': category,
          'at': DateTime.now().toIso8601String(),
        }),
      );
      if (list.length > 5) list.removeRange(5, list.length);
      await prefs.setStringList(_pendingLocalKey, list);
    } catch (_) {}
  }
}
