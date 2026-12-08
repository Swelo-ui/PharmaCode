import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../models/syllabus_models.dart';
import '../../screens/notes/offline_downloads_screen.dart';
import '../../screens/notes/secure_pdf_reader_screen.dart';
import '../../screens/syllabus/subject_detail_screen.dart';
import '../../services/pdf_service.dart';
import '../ads/ad_service.dart';
import '../billing/in_app_purchase_service.dart';
import '../services/offline_storage_service.dart';
import '../theme.dart';
import 'guide_purchase_sheet.dart';

/// Shared bottom sheet for browsing, reading in SecurePdfReaderScreen,
/// and downloading unit-wise study notes into the encrypted Offline Library
/// (organized as Semester -> Subject -> Unit PDFs).
class UnitNotesSheet extends StatefulWidget {
  final Subject subject;
  final int semesterNum;
  final SubjectUnit? focusUnit;

  const UnitNotesSheet({
    super.key,
    required this.subject,
    required this.semesterNum,
    this.focusUnit,
  });

  static Future<void> show(
    BuildContext context, {
    required Subject subject,
    required int semesterNum,
    SubjectUnit? focusUnit,
  }) {
    return showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => UnitNotesSheet(
        subject: subject,
        semesterNum: semesterNum,
        focusUnit: focusUnit,
      ),
    );
  }

  @override
  State<UnitNotesSheet> createState() => _UnitNotesSheetState();
}

class _UnitNotesSheetState extends State<UnitNotesSheet> {
  final Map<String, bool> _downloadedMap = {};

  @override
  void initState() {
    super.initState();
    _refreshOfflineStatuses();
  }

  Future<void> _refreshOfflineStatuses() async {
    final pdfs = PdfService.instance.getUnitPdfsForSubject(widget.subject.code);
    if (pdfs.isEmpty) return;
    final allOfflineIds = await OfflineStorageService.instance.getDownloadedPdfIds();
    final updated = <String, bool>{
      for (final p in pdfs) p.id: allOfflineIds.contains(p.id),
    };
    if (mounted) {
      setState(() {
        _downloadedMap
          ..clear()
          ..addAll(updated);
      });
    }
  }

  void _openSecureReader(AdminPdfItem pdfItem) {
    final parentNav = Navigator.of(context);
    final isOffline = _downloadedMap[pdfItem.id] == true;

    void pushReader() {
      parentNav.push(
        MaterialPageRoute(builder: (_) => SecurePdfReaderScreen(pdfItem: pdfItem)),
      );
    }

    if (pdfItem.isPremium) {
      final isUnlocked = InAppPurchaseService.instance.isUnlocked(pdfItem.playProductId);
      parentNav.pop();
      if (isUnlocked) {
        pushReader();
      } else {
        GuidePurchaseSheet.show(parentNav.context, pdfItem);
      }
      return;
    }

    parentNav.pop();
    if (isOffline || InAppPurchaseService.instance.isVipUnlocked) {
      pushReader();
    } else {
      AdService.instance.showInterstitialAd(onDismissed: pushReader);
    }
  }

  @override
  Widget build(BuildContext context) {
    final semColor = AppTheme.getSemesterColor(widget.semesterNum);
    final unitPdfs = PdfService.instance.getUnitPdfsForSubject(widget.subject.code);
    final hasAnyOffline = unitPdfs.any((p) => _downloadedMap[p.id] == true);

    return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      padding: EdgeInsets.only(
        left: 20,
        right: 20,
        top: 12,
        bottom: MediaQuery.of(context).padding.bottom + 20,
      ),
      child: ConstrainedBox(
        constraints: BoxConstraints(maxHeight: MediaQuery.of(context).size.height * 0.82),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(
              child: Container(
                width: 42,
                height: 4,
                decoration: BoxDecoration(
                  color: Colors.grey.shade300,
                  borderRadius: BorderRadius.circular(4),
                ),
              ),
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(11),
                  decoration: BoxDecoration(
                    color: semColor.withValues(alpha: 0.12),
                    borderRadius: BorderRadius.circular(14),
                  ),
                  child: Icon(Icons.picture_as_pdf_rounded, color: semColor, size: 26),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        '${widget.subject.code} · Study Notes',
                        style: GoogleFonts.dmSans(
                          color: AppTheme.primaryNavy,
                          fontSize: 16,
                          fontWeight: FontWeight.w900,
                        ),
                      ),
                      Text(
                        widget.subject.name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: GoogleFonts.dmSans(
                          color: AppTheme.textMuted,
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.close_rounded, color: AppTheme.textMuted),
                  onPressed: () => Navigator.pop(context),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              decoration: BoxDecoration(
                color: AppTheme.surface,
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: AppTheme.borderSoft),
              ),
              child: Row(
                children: [
                  const Icon(Icons.verified_user_rounded, color: AppTheme.primaryNavy, size: 16),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      'Opens in Secure Viewer · Save offline anytime from inside the reader',
                      style: GoogleFonts.dmSans(
                        color: AppTheme.primaryNavy,
                        fontSize: 11.5,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 14),
            Flexible(
              child: ListView.builder(
                shrinkWrap: true,
                physics: const BouncingScrollPhysics(),
                itemCount: widget.subject.units.length,
                itemBuilder: (context, index) {
                  final unit = widget.subject.units[index];
                  final pdfItem = PdfService.instance.getExactUnitPdf(
                    widget.subject.code,
                    unit.num,
                    index + 1,
                  );
                  final isFocused = widget.focusUnit?.num == unit.num;

                  return _buildUnitRow(unit, pdfItem, semColor, isFocused);
                },
              ),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                if (widget.focusUnit == null)
                  Expanded(
                    child: OutlinedButton(
                      onPressed: () {
                        final nav = Navigator.of(context, rootNavigator: true);
                        Navigator.pop(context);
                        nav.push(
                          MaterialPageRoute(
                            builder: (_) => SubjectDetailScreen(subject: widget.subject),
                          ),
                        );
                      },
                      style: OutlinedButton.styleFrom(
                        side: BorderSide(color: semColor, width: 1.5),
                        minimumSize: const Size(0, 44),
                        padding: const EdgeInsets.symmetric(vertical: 12),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                      ),
                      child: Text(
                        'View Syllabus',
                        style: GoogleFonts.dmSans(color: semColor, fontWeight: FontWeight.w800),
                      ),
                    ),
                  ),
                if (widget.focusUnit == null && hasAnyOffline) const SizedBox(width: 10),
                if (hasAnyOffline)
                  Expanded(
                    child: ElevatedButton.icon(
                      onPressed: () {
                        final nav = Navigator.of(context, rootNavigator: true);
                        Navigator.pop(context);
                        nav.push(
                          MaterialPageRoute(builder: (_) => const OfflineDownloadsScreen()),
                        );
                      },
                      icon: const Icon(Icons.folder_open_rounded, size: 17),
                      label: Text(
                        'Offline Vault',
                        style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 13),
                      ),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: AppTheme.primaryNavy,
                        foregroundColor: Colors.white,
                        minimumSize: const Size(0, 44),
                        padding: const EdgeInsets.symmetric(vertical: 12),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                        elevation: 0,
                      ),
                    ),
                  ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildUnitRow(SubjectUnit unit, AdminPdfItem? pdfItem, Color semColor, bool isFocused) {
    final isDownloaded = pdfItem != null && (_downloadedMap[pdfItem.id] == true);

    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: isFocused ? semColor.withValues(alpha: 0.05) : const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(
          color: isFocused ? semColor : AppTheme.borderSoft,
          width: isFocused ? 1.8 : 1.2,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: semColor.withValues(alpha: 0.14),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  'UNIT ${unit.num}',
                  style: TextStyle(
                    fontFamily: 'JetBrains Mono',
                    fontSize: 10.5,
                    fontWeight: FontWeight.w800,
                    color: semColor,
                  ),
                ),
              ),
              const SizedBox(width: 8),
              if (pdfItem != null)
                Text(
                  '${pdfItem.pages} Pages · ${pdfItem.fileSize}',
                  style: GoogleFonts.dmSans(
                    color: AppTheme.textMuted,
                    fontSize: 11,
                    fontWeight: FontWeight.w600,
                  ),
                )
              else
                Text(
                  'Uploading Soon',
                  style: GoogleFonts.dmSans(
                    color: const Color(0xFFD97706),
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              const Spacer(),
              if (isDownloaded)
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
                  decoration: BoxDecoration(
                    color: const Color(0xFFF1F5F9),
                    borderRadius: BorderRadius.circular(6),
                    border: Border.all(color: const Color(0xFFCBD5E1)),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(Icons.offline_pin_rounded, size: 12, color: AppTheme.brandGreen),
                      const SizedBox(width: 4),
                      Text(
                        'Offline',
                        style: GoogleFonts.dmSans(
                          fontSize: 10,
                          fontWeight: FontWeight.w800,
                          color: AppTheme.primaryNavy,
                        ),
                      ),
                    ],
                  ),
                ),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            unit.title,
            style: GoogleFonts.dmSans(
              color: AppTheme.textDark,
              fontSize: 13,
              fontWeight: FontWeight.w800,
              height: 1.3,
            ),
          ),
          if (pdfItem != null) ...[
            const SizedBox(height: 10),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton.icon(
                onPressed: () => _openSecureReader(pdfItem),
                icon: Icon(
                  isDownloaded ? Icons.offline_pin_rounded : Icons.menu_book_rounded,
                  size: 16,
                ),
                label: Text(
                  isDownloaded ? 'Read Offline' : 'Read Securely',
                  style: GoogleFonts.dmSans(fontSize: 12.5, fontWeight: FontWeight.w800),
                ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppTheme.primaryNavy,
                  foregroundColor: Colors.white,
                  minimumSize: const Size(0, 44),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                  elevation: 0,
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }
}
