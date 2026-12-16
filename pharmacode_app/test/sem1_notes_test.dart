import 'dart:typed_data';
import 'package:flutter_test/flutter_test.dart';
import 'package:pharmacode_app/core/security/secure_doc_resolver.dart';
import 'package:pharmacode_app/data/sem1_notes_data.dart';
import 'package:pharmacode_app/data/sem2_notes_data.dart';
import 'package:pharmacode_app/services/pdf_service.dart';

void main() {
  group('Semester 1 Unit Notes & Security', () {
    test('all 30 Sem 1 PDFs exist without plaintext URLs and resolve via SecureDocResolver', () {
      expect(Sem1NotesData.items.length, 30);

      for (final item in Sem1NotesData.items) {
        expect(item.url, isEmpty, reason: '${item.id} must not store cleartext URL');
        expect(item.semester, 1);
        expect(item.allowOfflineSave, isTrue);
        expect(item.isSyllabusNote, isTrue);

        final resolved = SecureDocResolver.resolveSecureUrl(item.id);
        expect(
          resolved.startsWith('https://drive.google.com/uc?export=download&id='),
          isTrue,
          reason: '${item.id} failed to decrypt to Drive download URL: $resolved',
        );
      }
    });

    test('PdfService returns unit PDFs ordered I..V without false substring matches', () {
      for (final code in ['BP101T', 'BP102T', 'BP103T', 'BP104T', 'BP105T', 'BP106T']) {
        final units = PdfService.instance.getUnitPdfsForSubject(code);
        expect(units.map((e) => e.unitOrder).toList(), [1, 2, 3, 4, 5], reason: '$code missing units');
      }

      // Strict Roman numeral matching: "I" must return Unit 1, not Unit 2 or 3
      final unit1 = PdfService.instance.getPdfForSubject('BP101T', unit: 'I');
      final unit2 = PdfService.instance.getPdfForSubject('BP101T', unit: 'II');
      final unit3 = PdfService.instance.getPdfForSubject('BP101T', unit: 'III');
      expect(unit1?.id, 'note-bp101t-unit-1');
      expect(unit2?.id, 'note-bp101t-unit-2');
      expect(unit3?.id, 'note-bp101t-unit-3');

      // Exact unit lookup across newly added subjects
      expect(PdfService.instance.getExactUnitPdf('BP103T', 'III', 3)?.id, 'note-bp103t-unit-3');
      expect(PdfService.instance.getExactUnitPdf('BP104T', 'I', 1)?.id, 'note-bp104t-unit-1');
      expect(PdfService.instance.getExactUnitPdf('BP104T', 'V', 5)?.id, 'note-bp104t-unit-5');
      expect(PdfService.instance.getExactUnitPdf('BP106T', 'V', 5)?.id, 'note-bp106t-unit-5');

      // Featured career guides should not be polluted with Sem 1 syllabus unit notes
      expect(
        PdfService.instance.featuredCareerGuides.any((p) => p.id.startsWith('note-')),
        isFalse,
      );
    });

    test('SecureDocResolver.transformBytes encrypts and decrypts symmetrically', () {
      final sample = Uint8List.fromList([0x25, 0x50, 0x44, 0x46, 0x2D, 0x31, 0x2E, 0x37]);
      final encrypted = SecureDocResolver.transformBytes(sample);
      expect(encrypted, isNot(equals(sample)));
      final decrypted = SecureDocResolver.transformBytes(encrypted);
      expect(decrypted, equals(sample));
    });

    test('all 16 Sem 2 PDFs exist without plaintext URLs and resolve via SecureDocResolver', () {
      expect(Sem2NotesData.items.length, 16);

      for (final item in Sem2NotesData.items) {
        expect(item.url, isEmpty, reason: '${item.id} must not store cleartext URL');
        expect(item.semester, 2);
        expect(item.allowOfflineSave, isTrue);
        expect(item.isSyllabusNote, isTrue);

        final resolved = SecureDocResolver.resolveSecureUrl(item.id);
        expect(
          resolved.startsWith('https://drive.google.com/uc?export=download&id='),
          isTrue,
          reason: '${item.id} failed to decrypt to Drive download URL: $resolved',
        );
      }

      expect(PdfService.instance.getUnitPdfsForSubject('BP202T').length, 1);
      expect(PdfService.instance.getUnitPdfsForSubject('BP203T').map((e) => e.unitOrder).toList(), [1, 2, 3, 4, 5]);
      expect(PdfService.instance.getUnitPdfsForSubject('BP205T').map((e) => e.unitOrder).toList(), [1, 2, 3, 4, 5]);
      expect(PdfService.instance.getUnitPdfsForSubject('BP206T').map((e) => e.unitOrder).toList(), [1, 2, 3, 4, 5]);
    });
  });
}
