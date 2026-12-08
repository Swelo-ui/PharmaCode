import 'dart:convert';
import 'dart:io';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('PCI NEP 2020 Syllabus Integrity (All 8 Semesters)', () {
    late List<dynamic> semesters;

    setUpAll(() {
      final file = File('assets/data/syllabus.json');
      expect(file.existsSync(), isTrue, reason: 'assets/data/syllabus.json must exist');
      semesters = jsonDecode(file.readAsStringSync()) as List<dynamic>;
    });

    test('contains all 8 semesters and 88 subjects', () {
      expect(semesters.length, 8);
      final subjectCount = semesters.fold<int>(
        0,
        (sum, sem) => sum + ((sem as Map<String, dynamic>)['subjects'] as List).length,
      );
      expect(subjectCount, 88);
    });

    test('every unit has a clean non-trivial title, non-empty topics, and no PDF parser artifacts', () {
      final dupWord = RegExp(r'\b(in|of|and|the|to|for)\s+\1\b', caseSensitive: false);
      final badWords = {'no', 'nil', 'none', 'hours'};

      for (final semObj in semesters) {
        final sem = semObj as Map<String, dynamic>;
        final subjects = sem['subjects'] as List<dynamic>;

        for (final subjObj in subjects) {
          final subj = subjObj as Map<String, dynamic>;
          final code = subj['code'] as String;
          final type = subj['type'] as String;
          final units = subj['units'] as List<dynamic>;

          expect(units, isNotEmpty, reason: '$code must have units');

          for (final unitObj in units) {
            final unit = unitObj as Map<String, dynamic>;
            final title = (unit['title'] as String).trim();
            final topics = (unit['topics'] as List<dynamic>).cast<String>();

            expect(title.length, greaterThanOrEqualTo(5), reason: '$code U${unit['num']} title too short: "$title"');
            expect(badWords.contains(title.toLowerCase()), isFalse, reason: '$code U${unit['num']} invalid title: "$title"');
            expect(dupWord.hasMatch(title), isFalse, reason: '$code U${unit['num']} duplicate word in title: "$title"');
            expect(topics, isNotEmpty, reason: '$code U${unit['num']} has no topics');

            final first = topics.first.trim();
            expect(first.startsWith('('), isFalse, reason: '$code U${unit['num']} topic[0] starts with "(": $first');
            expect(first.startsWith(':'), isFalse, reason: '$code U${unit['num']} topic[0] starts with ":": $first');
            expect(first.startsWith('Hours '), isFalse, reason: '$code U${unit['num']} topic[0] starts with "Hours ": $first');
            if (type == 'P') {
              expect(
                RegExp(r'^2\.').hasMatch(first),
                isFalse,
                reason: '$code practical missing experiment 1: $first',
              );
            }
          }
        }
      }
    });

    test('verified shifted/missing curriculum entries stay fixed', () {
      Map<String, dynamic> findSubj(String code) {
        for (final sem in semesters) {
          for (final s in (sem as Map<String, dynamic>)['subjects'] as List<dynamic>) {
            final map = s as Map<String, dynamic>;
            if (map['code'] == code) return map;
          }
        }
        fail('Subject $code not found');
      }

      // BP204T UII has Alkenes + Dienes, not just 1 line
      final bp204 = findSubj('BP204T');
      final bp204U2 = (bp204['units'] as List)[1] as Map<String, dynamic>;
      expect((bp204U2['topics'] as List).length, greaterThanOrEqualTo(5));

      // BP306T UI title fixed from 'No'
      final bp306 = findSubj('BP306T');
      expect(((bp306['units'] as List)[0] as Map<String, dynamic>)['title'], 'Fundamentals of Dosage Form Development');

      // BP602T UII is Bioavailability, UIV is Multicompartment, UV is Non-Linear PK
      final bp602 = findSubj('BP602T');
      final bp602Units = (bp602['units'] as List).cast<Map<String, dynamic>>();
      expect(bp602Units[1]['title'], contains('Bioavailability'));
      expect(bp602Units[3]['title'], contains('Multicompartment'));
      expect(bp602Units[4]['title'], contains('Non-Linear'));

      // BP606T Unit titles match exact acts
      final bp606 = findSubj('BP606T');
      final bp606Units = (bp606['units'] as List).cast<Map<String, dynamic>>();
      expect(bp606Units[2]['title'], contains('Pharmacy Act'));
      expect(bp606Units[3]['title'], contains('Drugs & Magic Remedies'));

      // BP704T UI is NMR & MS, UV is Microscopy
      final bp704 = findSubj('BP704T');
      final bp704Units = (bp704['units'] as List).cast<Map<String, dynamic>>();
      expect(bp704Units[0]['title'], contains('NMR'));
      expect(bp704Units[4]['title'], contains('Microscopy'));

      // BP708T AEC includes all 7 options (through Precision Medicine)
      final bp708 = findSubj('BP708T AEC');
      expect((bp708['units'] as List).length, 7);
    });
  });
}
