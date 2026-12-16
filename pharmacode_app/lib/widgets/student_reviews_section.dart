import 'dart:async';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:url_launcher/url_launcher.dart';
import '../core/theme.dart';
import '../services/app_comments_service.dart';

const String kPlayStoreReviewUrl =
    'https://play.google.com/store/apps/details?id=com.pharmacode.bpharm&pcampaignid=web_share';

/// PharmaLens-style Dual-Row Opposite-Direction Review Marquee +
/// Play Store Review CTA + In-App Firebase Comments Submission.
class StudentReviewsSection extends StatefulWidget {
  final bool isActive;
  const StudentReviewsSection({super.key, this.isActive = true});

  static Future<bool> showSubmitReviewSheet(
    BuildContext context, {
    String? unlockBannerText,
  }) async {
    final res = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) => _SubmitCommentSheet(unlockBannerText: unlockBannerText),
    );
    return res == true;
  }

  @override
  State<StudentReviewsSection> createState() => _StudentReviewsSectionState();
}

class _StudentReviewsSectionState extends State<StudentReviewsSection> {
  @override
  void initState() {
    super.initState();
    unawaited(AppCommentsService.instance.loadApprovedComments());
  }

  Future<void> _openPlayStoreReview() async {
    final uri = Uri.parse(kPlayStoreReviewUrl);
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  void _openCommentModal() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) => const _SubmitCommentSheet(),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(top: 12),
      padding: const EdgeInsets.symmetric(vertical: 20),
      decoration: BoxDecoration(
        color: const Color(0xFFF8FAFF),
        border: Border.symmetric(
          horizontal: BorderSide(color: AppTheme.borderSoft, width: 1),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          // Header Badge + Title
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Column(
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                  decoration: BoxDecoration(
                    color: const Color(0xFFEEF2FF),
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: const Color(0xFFC7D2FE)),
                  ),
                  child: Text(
                    'Student Reviews & Community',
                    style: GoogleFonts.dmSans(
                      color: AppTheme.brandBlue,
                      fontWeight: FontWeight.w800,
                      fontSize: 10.5,
                    ),
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  'What B.Pharm Students Say',
                  textAlign: TextAlign.center,
                  style: GoogleFonts.nunito(
                    color: AppTheme.primaryNavy,
                    fontWeight: FontWeight.w900,
                    fontSize: 20,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  'Real student feedback on notes, exams & app experience',
                  textAlign: TextAlign.center,
                  style: GoogleFonts.dmSans(
                    color: AppTheme.textMuted,
                    fontSize: 12,
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 16),

          // Dual-row opposite-direction PharmaLens-style marquee
          ValueListenableBuilder<List<AppCommentItem>>(
            valueListenable: AppCommentsService.instance.commentsNotifier,
            builder: (context, items, _) {
              final row1 = <AppCommentItem>[];
              final row2 = <AppCommentItem>[];
              for (int i = 0; i < items.length; i++) {
                if (i.isEven) {
                  row1.add(items[i]);
                } else {
                  row2.add(items[i]);
                }
              }
              if (row2.isEmpty) row2.addAll(row1);

              return Column(
                children: [
                  _MarqueeReviewRow(
                    items: row1,
                    reverse: false,
                    duration: const Duration(seconds: 40),
                    isActive: widget.isActive,
                  ),
                  const SizedBox(height: 12),
                  _MarqueeReviewRow(
                    items: row2,
                    reverse: true,
                    duration: const Duration(seconds: 45),
                    isActive: widget.isActive,
                  ),
                ],
              );
            },
          ),

          const SizedBox(height: 16),

          // Trust summary bar
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Wrap(
              alignment: WrapAlignment.center,
              crossAxisAlignment: WrapCrossAlignment.center,
              spacing: 10,
              runSpacing: 6,
              children: [
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    ...List.generate(
                      5,
                      (_) => const Icon(Icons.star_rounded, size: 14, color: Color(0xFFFBBF24)),
                    ),
                    const SizedBox(width: 4),
                    Text(
                      '4.8/5 Rating',
                      style: GoogleFonts.dmSans(
                        color: AppTheme.primaryNavy,
                        fontWeight: FontWeight.w800,
                        fontSize: 11.5,
                      ),
                    ),
                  ],
                ),
                Text('•', style: TextStyle(color: AppTheme.textMuted)),
                Text(
                  '500+ Pharmacy Students',
                  style: GoogleFonts.dmSans(
                    color: AppTheme.textMuted,
                    fontWeight: FontWeight.w600,
                    fontSize: 11.5,
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 16),

          // Action Row: Write Comment (Firebase Moderated) + Rate on Play Store
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Row(
              children: [
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: _openCommentModal,
                    icon: const Icon(Icons.add_comment_rounded, size: 17),
                    label: Text(
                      'Add Comment',
                      style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 12.5),
                    ),
                    style: OutlinedButton.styleFrom(
                      foregroundColor: AppTheme.primaryNavy,
                      backgroundColor: Colors.white,
                      side: BorderSide(color: AppTheme.brandBlue.withValues(alpha: 0.45), width: 1.4),
                      padding: const EdgeInsets.symmetric(vertical: 12),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: ElevatedButton.icon(
                    onPressed: _openPlayStoreReview,
                    icon: const Icon(Icons.star_rate_rounded, size: 18),
                    label: Text(
                      'Rate on Play Store',
                      style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 12.5),
                    ),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppTheme.primaryNavy,
                      foregroundColor: Colors.white,
                      elevation: 0,
                      padding: const EdgeInsets.symmetric(vertical: 12),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _MarqueeReviewRow extends StatefulWidget {
  final List<AppCommentItem> items;
  final bool reverse;
  final Duration duration;
  final bool isActive;

  const _MarqueeReviewRow({
    required this.items,
    required this.reverse,
    required this.duration,
    required this.isActive,
  });

  @override
  State<_MarqueeReviewRow> createState() => _MarqueeReviewRowState();
}

class _MarqueeReviewRowState extends State<_MarqueeReviewRow>
    with SingleTickerProviderStateMixin {
  late final AnimationController _ctrl;
  late Widget _cachedDoubleTrack;
  static const double _cardWidth = 276;
  static const double _gap = 12;

  @override
  void initState() {
    super.initState();
    _ctrl = AnimationController(vsync: this, duration: widget.duration);
    _cachedDoubleTrack = _buildDoubleTrack();
    if (widget.isActive) {
      _ctrl.repeat();
    }
  }

  Widget _buildDoubleTrack() {
    final track = Row(
      mainAxisSize: MainAxisSize.min,
      children: widget.items
          .map(
            (item) => Padding(
              padding: const EdgeInsets.only(right: _gap),
              child: RepaintBoundary(child: _ReviewCard(item: item, width: _cardWidth)),
            ),
          )
          .toList(),
    );
    return RepaintBoundary(
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [track, track],
      ),
    );
  }

  @override
  void didUpdateWidget(covariant _MarqueeReviewRow oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.items != widget.items) {
      _cachedDoubleTrack = _buildDoubleTrack();
    }
    if (widget.isActive != oldWidget.isActive) {
      if (widget.isActive) {
        if (!_ctrl.isAnimating) _ctrl.repeat();
      } else {
        _ctrl.stop();
      }
    }
  }

  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final trackWidth = widget.items.length * (_cardWidth + _gap);

    return GestureDetector(
      onPanDown: (_) => _ctrl.stop(),
      onPanCancel: () {
        if (widget.isActive && mounted) _ctrl.repeat();
      },
      onPanEnd: (_) {
        if (widget.isActive && mounted) _ctrl.repeat();
      },
      child: SizedBox(
        height: 176,
        child: ClipRect(
          child: OverflowBox(
            minWidth: 0,
            maxWidth: double.infinity,
            minHeight: 0,
            maxHeight: 176,
            alignment: Alignment.centerLeft,
            child: AnimatedBuilder(
              animation: _ctrl,
              child: _cachedDoubleTrack,
              builder: (context, child) {
                final progress = _ctrl.value;
                final dx = widget.reverse
                    ? -trackWidth + (progress * trackWidth)
                    : -(progress * trackWidth);
                return Transform.translate(
                  offset: Offset(dx, 0),
                  child: child,
                );
              },
            ),
          ),
        ),
      ),
    );
  }
}

class _ReviewCard extends StatelessWidget {
  final AppCommentItem item;
  final double width;

  const _ReviewCard({required this.item, required this.width});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: width,
      height: 172,
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: const Color(0xFFE2E8F0), width: 1.2),
      ),
      child: Stack(
        children: [
          // Top-right quote icon
          const Positioned(
            top: 0,
            right: 0,
            child: Icon(
              Icons.format_quote_rounded,
              size: 26,
              color: Color(0xFFDBEAFE),
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Stars
              Row(
                children: List.generate(5, (idx) {
                  final filled = idx < item.rating;
                  return Icon(
                    Icons.star_rounded,
                    size: 15,
                    color: filled ? const Color(0xFFFBBF24) : const Color(0xFFE2E8F0),
                  );
                }),
              ),
              const SizedBox(height: 8),
              // Review body (4 lines max)
              Expanded(
                child: Text(
                  '"${item.comment}"',
                  maxLines: 4,
                  overflow: TextOverflow.ellipsis,
                  style: GoogleFonts.dmSans(
                    color: const Color(0xFF475569),
                    fontSize: 11.5,
                    height: 1.4,
                  ),
                ),
              ),
              const Divider(height: 12, color: Color(0xFFF1F5F9)),
              // Author footer
              Row(
                children: [
                  Container(
                    width: 30,
                    height: 30,
                    decoration: BoxDecoration(
                      color: Color(item.avatarColorHex),
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: Text(
                      item.initials,
                      style: GoogleFonts.nunito(
                        color: Colors.white,
                        fontWeight: FontWeight.w800,
                        fontSize: 11,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          item.name,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: GoogleFonts.dmSans(
                            color: AppTheme.primaryNavy,
                            fontWeight: FontWeight.w800,
                            fontSize: 11.5,
                          ),
                        ),
                        Text(
                          item.role,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: GoogleFonts.dmSans(
                            color: const Color(0xFF64748B),
                            fontSize: 10,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _SubmitCommentSheet extends StatefulWidget {
  final String? unlockBannerText;
  const _SubmitCommentSheet({this.unlockBannerText});

  @override
  State<_SubmitCommentSheet> createState() => _SubmitCommentSheetState();
}

class _SubmitCommentSheetState extends State<_SubmitCommentSheet> {
  final _nameCtrl = TextEditingController();
  final _cityCtrl = TextEditingController();
  final _commentCtrl = TextEditingController();
  String _category = 'Notes';
  String _semester = 'B.Pharm Sem 2';
  int _rating = 5;
  bool _submitting = false;

  static const List<String> _semOptions = [
    'B.Pharm Sem 1',
    'B.Pharm Sem 2',
    'B.Pharm Sem 3',
    'B.Pharm Sem 4',
    'B.Pharm Sem 5',
    'B.Pharm Sem 6',
    'B.Pharm Sem 7',
    'B.Pharm Sem 8',
    'D.Pharm / Graduate',
  ];

  @override
  void dispose() {
    _nameCtrl.dispose();
    _cityCtrl.dispose();
    _commentCtrl.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (_submitting) return;
    setState(() => _submitting = true);

    final city = _cityCtrl.text.trim();
    final formattedRole = city.isEmpty ? _semester : '$_semester • $city';

    final res = await AppCommentsService.instance.submitComment(
      name: _nameCtrl.text,
      role: formattedRole,
      category: _category,
      rating: _rating,
      comment: _commentCtrl.text,
    );

    if (!mounted) return;
    setState(() => _submitting = false);

    if (res.ok) {
      Navigator.of(context).pop(true);
    }
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(res.message, style: GoogleFonts.dmSans(fontWeight: FontWeight.w600)),
        backgroundColor: res.ok ? const Color(0xFF10B981) : const Color(0xFFDC2626),
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final bottomInset = MediaQuery.of(context).viewInsets.bottom;
    return Container(
      padding: EdgeInsets.fromLTRB(20, 14, 20, bottomInset + 20),
      decoration: const BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(
              child: Container(
                width: 42,
                height: 4,
                decoration: BoxDecoration(
                  color: const Color(0xFFCBD5E1),
                  borderRadius: BorderRadius.circular(4),
                ),
              ),
            ),
            const SizedBox(height: 14),
            if (widget.unlockBannerText != null) ...[
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(12),
                margin: const EdgeInsets.only(bottom: 12),
                decoration: BoxDecoration(
                  color: const Color(0xFFECFDF5),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: const Color(0xFFA7F3D0)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.lock_open_rounded, color: Color(0xFF059669), size: 20),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        widget.unlockBannerText!,
                        style: GoogleFonts.dmSans(
                          color: const Color(0xFF065F46),
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
            Text(
              'Share Feedback or Request Feature',
              style: GoogleFonts.nunito(
                color: AppTheme.primaryNavy,
                fontWeight: FontWeight.w900,
                fontSize: 18,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              'Your comment will appear in the app once reviewed by our team.',
              style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 12),
            ),
            const SizedBox(height: 14),
            Wrap(
              spacing: 8,
              children: ['Notes', 'App Experience', 'Feature Request'].map((cat) {
                final selected = _category == cat;
                return ChoiceChip(
                  label: Text(cat),
                  selected: selected,
                  onSelected: (_) => setState(() => _category = cat),
                  selectedColor: AppTheme.brandBlue,
                  labelStyle: GoogleFonts.dmSans(
                    color: selected ? Colors.white : AppTheme.primaryNavy,
                    fontWeight: FontWeight.w700,
                    fontSize: 12,
                  ),
                );
              }).toList(),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Text(
                  'Rating:',
                  style: GoogleFonts.dmSans(
                    color: AppTheme.primaryNavy,
                    fontWeight: FontWeight.w700,
                    fontSize: 13,
                  ),
                ),
                const SizedBox(width: 8),
                ...List.generate(5, (i) {
                  final star = i + 1;
                  return IconButton(
                    onPressed: () => setState(() => _rating = star),
                    icon: Icon(
                      Icons.star_rounded,
                      color: star <= _rating ? const Color(0xFFFBBF24) : const Color(0xFFE2E8F0),
                      size: 26,
                    ),
                    padding: EdgeInsets.zero,
                    constraints: const BoxConstraints(minWidth: 34, minHeight: 34),
                  );
                }),
              ],
            ),
            const SizedBox(height: 10),
            TextField(
              controller: _nameCtrl,
              decoration: InputDecoration(
                labelText: 'Your Name *',
                hintText: 'e.g. Rohan Verma',
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                isDense: true,
              ),
            ),
            const SizedBox(height: 10),
            DropdownButtonFormField<String>(
              initialValue: _semester,
              decoration: InputDecoration(
                labelText: 'Semester / Course *',
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                isDense: true,
              ),
              items: _semOptions
                  .map((s) => DropdownMenuItem(value: s, child: Text(s)))
                  .toList(),
              onChanged: (val) {
                if (val != null) setState(() => _semester = val);
              },
            ),
            const SizedBox(height: 10),
            TextField(
              controller: _cityCtrl,
              decoration: InputDecoration(
                labelText: 'City / College (Optional)',
                hintText: 'e.g. Pune / Delhi',
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                isDense: true,
              ),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: _commentCtrl,
              maxLines: 3,
              maxLength: 500,
              decoration: InputDecoration(
                labelText: 'Comment / Suggestion *',
                hintText: 'How are the notes helping you? Any new subject or feature you want?',
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
              ),
            ),
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: _submitting ? null : _submit,
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppTheme.primaryNavy,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 14),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                ),
                child: _submitting
                    ? const SizedBox(
                        width: 18,
                        height: 18,
                        child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white),
                      )
                    : Text(
                        'Submit for Review',
                        style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 14),
                      ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
