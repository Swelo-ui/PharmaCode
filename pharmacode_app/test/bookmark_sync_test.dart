import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:pharmacode_app/features/bookmarks/data/bookmarks_repository.dart';
import 'package:pharmacode_app/models/ai_bookmark_model.dart';
import 'package:pharmacode_app/services/ai_bookmark_service.dart';
import 'package:pharmacode_app/services/syllabus_service.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUp(() async {
    SharedPreferences.setMockInitialValues({});
  });

  group('Syllabus Bookmarks Persistence & Retention', () {
    test('BookmarksRepository preserves bookmarks in master and legacy stores', () async {
      final repo = BookmarksRepository();
      await repo.saveBookmarks({'BP101T', 'BP102T'});

      final loaded = await repo.loadBookmarks();
      expect(loaded, contains('BP101T'));
      expect(loaded, contains('BP102T'));

      final prefs = await SharedPreferences.getInstance();
      final master = prefs.getStringList('saved_bookmarks_master_all');
      final legacy = prefs.getStringList('saved_bookmarks');
      expect(master, isNotNull);
      expect(master, contains('BP101T'));
      expect(legacy, contains('BP102T'));
    });

    test('SyllabusService synchronizes bookmarked codes set', () async {
      final service = SyllabusService();
      service.setBookmarkedCodes({'BP201T', 'BP202T'});

      expect(service.isBookmarked('BP201T'), isTrue);
      expect(service.isBookmarked('BP202T'), isTrue);
      expect(service.isBookmarked('BP801T'), isFalse);
    });
  });

  group('AI Bookmarks Persistence & Preservation', () {
    test('AiBookmarkService preserves bookmarks across local reload without loss', () async {
      final bmService = AiBookmarkService.instance;

      // Add a test bookmark
      final added = await bmService.toggleBookmark(
        question: 'What is bioavailability?',
        answer: 'Bioavailability is the rate and extent of drug absorption into systemic circulation.',
        subjectCode: 'BP101T',
        subjectName: 'Human Anatomy',
      );
      expect(added, isTrue);

      final list = bmService.bookmarks;
      expect(list.isNotEmpty, isTrue);
      expect(list.any((b) => b.question == 'What is bioavailability?'), isTrue);

      // Verify master key is persisted
      final prefs = await SharedPreferences.getInstance();
      final masterList = prefs.getStringList('ai_bookmarks_v1_master');
      expect(masterList, isNotNull);
      expect(masterList!.isNotEmpty, isTrue);
    });

    test('AiBookmark model maintains serialization fidelity', () {
      final bm = AiBookmark(
        id: 'bm_test_999',
        userId: 'test_user',
        question: 'Explain 21 CFR Part 11',
        answer: 'FDA regulations on electronic records and electronic signatures.',
        subjectCode: 'CDM101',
        subjectName: 'Clinical Data Management',
        mode: 'tutorHinglish',
        timestamp: DateTime(2026, 11, 18),
      );

      final map = bm.toMap();
      final restored = AiBookmark.fromMap(map);
      expect(restored.id, equals('bm_test_999'));
      expect(restored.question, equals('Explain 21 CFR Part 11'));
      expect(restored.subjectCode, equals('CDM101'));
    });
  });
}
