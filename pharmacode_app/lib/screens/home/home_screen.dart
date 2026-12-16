import 'dart:async';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../core/animations.dart';
import '../../core/billing/in_app_purchase_service.dart';
import '../../core/security/secure_doc_resolver.dart';
import '../../core/theme.dart';
import '../../core/widgets/prebook_vip_sheet.dart';
import '../../core/widgets/ad_native_card.dart';
import '../../data/ticker_data.dart';
import '../../data/faqs_data.dart';
import '../../services/app_comments_service.dart';
import '../../services/pdf_service.dart';
import '../../services/syllabus_service.dart';
import '../syllabus/subject_detail_screen.dart';
import '../ai/pharma_helper_screen.dart';
import '../blogs/guide_detail_screen.dart';
import '../../widgets/pharma_mascot_widget.dart';
import '../../widgets/student_reviews_section.dart';

class HomeScreen extends StatefulWidget {
  final bool isActive;
  final Function(int) onNavigateToSemester;
  final VoidCallback onNavigateToNotes;
  final VoidCallback onNavigateToBlogs;
  final GlobalKey? reviewsKey;

  const HomeScreen({
    super.key,
    this.isActive = true,
    required this.onNavigateToSemester,
    required this.onNavigateToNotes,
    required this.onNavigateToBlogs,
    this.reviewsKey,
  });

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen>
    with TickerProviderStateMixin, WidgetsBindingObserver {
  late AnimationController _tickerCtrl;
  late Animation<double> _tickerFade;
  late PageController _guidePageCtrl;
  final ValueNotifier<int> _tickerIndexNotifier = ValueNotifier<int>(0);
  final ValueNotifier<int> _guideIndexNotifier = ValueNotifier<int>(0);
  int _expandedFaq = -1;
  Timer? _tickerTimer;
  Timer? _guideTimer;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _tickerCtrl = AnimationController(vsync: this, duration: const Duration(milliseconds: 600));
    _tickerFade = CurvedAnimation(parent: _tickerCtrl, curve: Curves.easeInOut);
    _guidePageCtrl = PageController(initialPage: 4500);
    _tickerCtrl.forward();
    if (widget.isActive) {
      _startTicker();
      _startGuideCarousel();
    }
  }

  @override
  void didUpdateWidget(covariant HomeScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.isActive != oldWidget.isActive) {
      if (widget.isActive) {
        _startTicker();
        _startGuideCarousel();
      } else {
        _pauseTimers();
      }
    }
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed && widget.isActive) {
      _startTicker();
      _startGuideCarousel();
    } else if (state == AppLifecycleState.paused ||
        state == AppLifecycleState.inactive ||
        state == AppLifecycleState.detached) {
      _pauseTimers();
    }
  }

  void _pauseTimers() {
    _tickerTimer?.cancel();
    _tickerTimer = null;
    _guideTimer?.cancel();
    _guideTimer = null;
  }

  void _startGuideCarousel() {
    _guideTimer?.cancel();
    _guideTimer = Timer.periodic(const Duration(milliseconds: 4000), (timer) {
      if (!mounted) {
        timer.cancel();
        return;
      }
      if (_guidePageCtrl.hasClients) {
        _guidePageCtrl.nextPage(
          duration: const Duration(milliseconds: 550),
          curve: Curves.easeInOutCubic,
        );
      }
    });
  }

  void _goToGuidePage(int targetIndex, int totalItems) {
    if (!_guidePageCtrl.hasClients) return;
    final currentPage = _guidePageCtrl.page?.round() ?? 4500;
    final currentMod = currentPage % totalItems;
    final diff = targetIndex - currentMod;
    final targetPage = currentPage + diff;
    _guidePageCtrl.animateToPage(
      targetPage,
      duration: const Duration(milliseconds: 400),
      curve: Curves.easeInOutCubic,
    );
    _startGuideCarousel();
  }

  void _startTicker() {
    _tickerTimer?.cancel();
    _tickerTimer = Timer.periodic(const Duration(seconds: 4), (timer) {
      if (!mounted) {
        timer.cancel();
        return;
      }
      _tickerCtrl.reverse().then((_) {
        if (!mounted) return;
        _tickerIndexNotifier.value = (_tickerIndexNotifier.value + 1) % tickerItems.length;
        _tickerCtrl.forward();
      });
    });
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    _pauseTimers();
    _guidePageCtrl.dispose();
    _tickerCtrl.dispose();
    _tickerIndexNotifier.dispose();
    _guideIndexNotifier.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final svc = SyllabusService();
    final semesters = svc.semesters;
    final screenW = MediaQuery.of(context).size.width;

    return ListView(
      physics: kSmoothScrollPhysics,
      children: [
        // ─── 1. SEM 1 & SEM 2 LIVE NOTES MARQUEE BANNER ──────────────────
        _Sem1MarqueeBanner(
          isActive: widget.isActive,
          onTap: () => widget.onNavigateToSemester(1),
          onTapSemester: widget.onNavigateToSemester,
        ),

        // ─── 2. HERO ──────────────────────────────────────────────────────
        RepaintBoundary(child: _buildHero(context)),

        // ─── 3. TICKER (ISOLATED REBUILD) ─────────────────────────────────
        RepaintBoundary(
          child: ValueListenableBuilder<int>(
            valueListenable: _tickerIndexNotifier,
            builder: (context, idx, _) => _buildTicker(tickerItems[idx]),
          ),
        ),

        // ─── 4. CAREER KITS & PRO GUIDES (HIGH PRIORITY SPOTLIGHT) ────────
        _buildCareerKitsHeader(context),
        RepaintBoundary(child: _buildPremiumGuidesStrip(context)),

        // ─── 4. AI PHARMAHELPER CARD ───────────────────────────────────────
        RepaintBoundary(child: _buildAiTutorCard(context)),

        // ─── 5. SEMESTER GRID ──────────────────────────────────────────────
        _buildSectionHeader(context, 'All 8 Semesters', Icons.menu_book_rounded, AppTheme.brandBlue),
        RepaintBoundary(child: _buildSemesterGrid(semesters, screenW)),

        // ─── 6. PHOTO CAROUSEL ────────────────────────────────────────────
        RepaintBoundary(child: _buildPhotoCarousel(context)),

        // ─── 7. FEATURED SUBJECTS ──────────────────────────────────────────
        _buildSectionHeader(context, 'Key B.Pharm Subjects', Icons.star_rounded, AppTheme.brandAmber),
        RepaintBoundary(child: _buildFeaturedSubjects(context, svc)),

        // ─── 8. IN-FEED NATIVE AD (Zero shift on failure, 100% Ad-Free for VIP) ───
        const RepaintBoundary(child: AdNativeCard()),

        // ─── 9. WHY PHARMACODE ────────────────────────────────────────────
        RepaintBoundary(child: _buildWhySection(context)),

        // ─── 9B. STUDENT REVIEWS, FIREBASE COMMENTS & PLAY STORE CTA ──────
        RepaintBoundary(
          child: StudentReviewsSection(
            key: widget.reviewsKey,
            isActive: widget.isActive,
          ),
        ),

        // ─── 10. FAQ ───────────────────────────────────────────────────────
        _buildSectionHeader(context, 'Frequently Asked', Icons.help_outline_rounded, AppTheme.brandTeal),
        RepaintBoundary(child: _buildFaqs(context)),

        const SizedBox(height: 32),
      ],
    );
  }

  // ─── HERO ──────────────────────────────────────────────────────────────────
  Widget _buildHero(BuildContext context) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.fromLTRB(16, 12, 16, 8),
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFF0F1D5C), Color(0xFF1E3A8A), Color(0xFF3B5BDB)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(24),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF1A2B6B).withValues(alpha: 0.4),
            blurRadius: 24,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Stack(
        children: [
          // Decorative circles
          Positioned(top: -40, right: -40,
            child: Container(width: 160, height: 160,
              decoration: BoxDecoration(shape: BoxShape.circle,
                color: Colors.white.withValues(alpha: 0.05)))),
          Positioned(bottom: -30, left: -20,
            child: Container(width: 120, height: 120,
              decoration: BoxDecoration(shape: BoxShape.circle,
                color: Colors.white.withValues(alpha: 0.04)))),

          Padding(
            padding: const EdgeInsets.fromLTRB(18, 18, 18, 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Live badge / Golden VIP Badge
                ValueListenableBuilder<Set<String>>(
                  valueListenable: InAppPurchaseService.instance.unlockedNotifier,
                  builder: (context, _, unused) {
                    final isVip = InAppPurchaseService.instance.isVipUnlocked;
                    if (isVip) {
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                        decoration: BoxDecoration(
                          gradient: const LinearGradient(
                            colors: [Color(0xFFF59E0B), Color(0xFFD97706)],
                            begin: Alignment.topLeft,
                            end: Alignment.bottomRight,
                          ),
                          borderRadius: BorderRadius.circular(20),
                          boxShadow: [
                            BoxShadow(
                              color: const Color(0xFFF59E0B).withValues(alpha: 0.4),
                              blurRadius: 8,
                              offset: const Offset(0, 2),
                            ),
                          ],
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Icon(Icons.stars_rounded, color: Colors.white, size: 14),
                            const SizedBox(width: 5),
                            Text(
                              'VIP MEMBER · 100% AD-FREE',
                              style: GoogleFonts.dmSans(
                                color: Colors.white,
                                fontSize: 10.5,
                                fontWeight: FontWeight.w900,
                                letterSpacing: 0.3,
                              ),
                            ),
                          ],
                        ),
                      );
                    }
                    return Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                      decoration: BoxDecoration(
                        color: Colors.white.withValues(alpha: 0.15),
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(color: Colors.white.withValues(alpha: 0.25)),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Container(
                            width: 7,
                            height: 7,
                            decoration: const BoxDecoration(color: Color(0xFF6EE7B7), shape: BoxShape.circle),
                          ),
                          const SizedBox(width: 6),
                          Text(
                            'PCI NEP 2020  ·  Batch 2026–27',
                            style: GoogleFonts.dmSans(color: Colors.white, fontSize: 11, fontWeight: FontWeight.w700),
                          ),
                        ],
                      ),
                    );
                  },
                ),
                const SizedBox(height: 12),

                // Logo + Headline row
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      width: 56, height: 56,
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(14),
                        boxShadow: [BoxShadow(
                          color: Colors.black.withValues(alpha: 0.2), blurRadius: 12, offset: const Offset(0, 4))],
                      ),
                      padding: const EdgeInsets.all(5),
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(10),
                        child: Image.asset('assets/images/app_icon.png',
                          fit: BoxFit.contain, filterQuality: FilterQuality.high),
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('B.Pharm Complete\nSyllabus & Notes',
                            style: GoogleFonts.dmSans(
                              color: Colors.white, fontSize: 20,
                              fontWeight: FontWeight.w900, height: 1.2, letterSpacing: -0.4)),
                          const SizedBox(height: 6),
                          Wrap(
                            spacing: 8,
                            children: [
                              _dotTag('Code', const Color(0xFF93C5FD)),
                              _dotTag('Cure', const Color(0xFF6EE7B7)),
                              _dotTag('Care', const Color(0xFFFCA5A5)),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 14),

                // Stats Row
                Row(
                  children: [
                    _statChip('8', 'Semesters'),
                    const SizedBox(width: 8),
                    _statChip(
                      SyllabusService().isLoaded && SyllabusService().totalCredits > 0
                          ? '${SyllabusService().totalCredits}'
                          : '193',
                      'Credits',
                    ),
                    const SizedBox(width: 8),
                    _statChip(
                      SyllabusService().isLoaded && SyllabusService().totalSubjects > 0
                          ? '${SyllabusService().totalSubjects}'
                          : '88',
                      'Subjects',
                    ),
                    const SizedBox(width: 8),
                    _statChip('100%', 'Free'),
                  ],
                ),
                const SizedBox(height: 14),

                // CTA Buttons
                Row(
                  children: [
                    Expanded(
                      child: ElevatedButton.icon(
                        onPressed: () => widget.onNavigateToSemester(1),
                        icon: const Icon(Icons.menu_book_rounded, size: 16),
                        label: Text('Syllabus', style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 13)),
                        style: ElevatedButton.styleFrom(
                          backgroundColor: Colors.white,
                          foregroundColor: AppTheme.primaryNavy,
                          padding: const EdgeInsets.symmetric(vertical: 12),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                        ),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: widget.onNavigateToNotes,
                        icon: const Icon(Icons.auto_stories_rounded, size: 16, color: Colors.white),
                        label: Text('Free Notes', style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 13, color: Colors.white)),
                        style: OutlinedButton.styleFrom(
                          side: const BorderSide(color: Colors.white54, width: 1.5),
                          padding: const EdgeInsets.symmetric(vertical: 12),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _dotTag(String text, Color color) {
    return Row(mainAxisSize: MainAxisSize.min, children: [
      Container(width: 6, height: 6, decoration: BoxDecoration(color: color, shape: BoxShape.circle)),
      const SizedBox(width: 4),
      Text(text, style: GoogleFonts.dmSans(color: color, fontSize: 12, fontWeight: FontWeight.w700)),
    ]);
  }

  Widget _statChip(String value, String label) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 8),
        decoration: BoxDecoration(
          color: Colors.white.withValues(alpha: 0.1),
          borderRadius: BorderRadius.circular(10),
          border: Border.all(color: Colors.white.withValues(alpha: 0.2)),
        ),
        child: Column(children: [
          Text(value, style: GoogleFonts.dmSans(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 15)),
          Text(label, style: GoogleFonts.dmSans(color: Colors.white70, fontWeight: FontWeight.w600, fontSize: 9)),
        ]),
      ),
    );
  }

  // ─── TICKER ───────────────────────────────────────────────────────────────
  Widget _buildTicker(TickerItem ticker) {
    final color = AppTheme.parseHex(ticker.colorHex);
    return Container(
      margin: const EdgeInsets.fromLTRB(16, 0, 16, 4),
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: const Color(0xFF0F1D5C),
        borderRadius: BorderRadius.circular(12),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF0F1D5C).withValues(alpha: 0.15),
            blurRadius: 8,
            offset: const Offset(0, 3),
          ),
        ],
      ),
      child: FadeTransition(
        opacity: _tickerFade,
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
              decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(6)),
              child: Text(
                ticker.tag,
                style: GoogleFonts.dmSans(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 10),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Text(
                ticker.text,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: GoogleFonts.dmSans(
                  color: Colors.white,
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  height: 1.3,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ─── AI PHARMAHELPER CARD ──────────────────────────────────────────────────
  Widget _buildAiTutorCard(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(16, 6, 16, 12),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFF1E1B4B), Color(0xFF2E1065), Color(0xFF312E81)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF312E81).withValues(alpha: 0.35),
            blurRadius: 16,
            offset: const Offset(0, 6),
          ),
        ],
        border: Border.all(color: Colors.white.withValues(alpha: 0.15)),
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          borderRadius: BorderRadius.circular(20),
          onTap: () {
            Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => const PharmaHelperScreen()),
            );
          },
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const PharmaMascotWidget(size: 46, showBadge: true),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Flexible(
                                child: Text(
                                  'PharmaHelper',
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: GoogleFonts.dmSans(
                                    color: Colors.white,
                                    fontWeight: FontWeight.w900,
                                    fontSize: 17,
                                    letterSpacing: -0.3,
                                  ),
                                ),
                              ),
                              const SizedBox(width: 8),
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                decoration: BoxDecoration(
                                  gradient: const LinearGradient(
                                    colors: [Color(0xFF10B981), Color(0xFF059669)],
                                  ),
                                  borderRadius: BorderRadius.circular(6),
                                ),
                                child: Text(
                                  'FREE AI TUTOR',
                                  style: GoogleFonts.inter(
                                    color: Colors.white,
                                    fontSize: 9,
                                    fontWeight: FontWeight.w800,
                                  ),
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 3),
                          Text(
                            'Your 24/7 B.Pharm Mentor • Hinglish & English',
                            style: GoogleFonts.inter(
                              color: const Color(0xFFC7D2FE),
                              fontSize: 12,
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Text(
                  'Tough pharmacology ya chemistry concepts ko easy Hinglish me samjho, 5-mark exam answers banao, aur full syllabus navigate karo!',
                  style: GoogleFonts.inter(
                    color: Colors.white.withValues(alpha: 0.9),
                    fontSize: 12.5,
                    height: 1.4,
                  ),
                ),
                const SizedBox(height: 14),
                Row(
                  children: [
                    Expanded(
                      child: Container(
                        padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 12),
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(12),
                          boxShadow: [
                            BoxShadow(
                              color: Colors.black.withValues(alpha: 0.1),
                              blurRadius: 6,
                              offset: const Offset(0, 2),
                            ),
                          ],
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            const Icon(Icons.chat_bubble_outline_rounded, color: Color(0xFF312E81), size: 16),
                            const SizedBox(width: 8),
                            Text(
                              'Ask PharmaHelper Now',
                              style: GoogleFonts.dmSans(
                                color: const Color(0xFF312E81),
                                fontWeight: FontWeight.w800,
                                fontSize: 13,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  // ─── SECTION HEADER ───────────────────────────────────────────────────────
  Widget _buildSectionHeader(BuildContext context, String title, IconData icon, Color color, {VoidCallback? onMore}) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 20, 16, 10),
      child: Row(
        children: [
          Container(
            width: 32, height: 32,
            decoration: BoxDecoration(color: color.withValues(alpha: 0.12), borderRadius: BorderRadius.circular(8)),
            alignment: Alignment.center,
            child: Icon(icon, color: color, size: 17),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Text(title, style: GoogleFonts.dmSans(
              color: AppTheme.textDark, fontWeight: FontWeight.w900, fontSize: 16)),
          ),
          if (onMore != null)
            TextButton(
              onPressed: onMore,
              child: Text('See all', style: GoogleFonts.dmSans(
                color: AppTheme.brandBlue, fontWeight: FontWeight.w700, fontSize: 12)),
            ),
        ],
      ),
    );
  }

  // ─── SEMESTER GRID ────────────────────────────────────────────────────────
  Widget _buildSemesterGrid(List semesters, double screenW) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: GridView.builder(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2,
          crossAxisSpacing: 12,
          mainAxisSpacing: 12,
          childAspectRatio: 1.4,
        ),
        itemCount: semesters.length,
        itemBuilder: (context, i) {
          final sem = semesters[i];
          final color = AppTheme.getSemesterColor(sem.num);
          final bg = AppTheme.getSemesterBg(sem.num);
          final tCount = sem.subjects.where((s) => s.type == 'T').length;
          final pCount = sem.subjects.where((s) => s.type == 'P').length;

          return BouncingCard(
            onTap: () => widget.onNavigateToSemester(sem.num),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppTheme.borderSoft, width: 1.5),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withValues(alpha: 0.02),
                    blurRadius: 8,
                    offset: const Offset(0, 2),
                  ),
                ],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Row(
                    children: [
                      Container(
                        width: 36, height: 36,
                        decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(10)),
                        alignment: Alignment.center,
                        child: Text('${sem.num}', style: GoogleFonts.dmSans(
                          color: Colors.white, fontWeight: FontWeight.w900, fontSize: 16)),
                      ),
                      const Spacer(),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
                        decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(6)),
                        child: Text('${sem.credits}cr', style: GoogleFonts.dmSans(
                          color: color, fontWeight: FontWeight.w900, fontSize: 10)),
                      ),
                    ],
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text('Semester ${sem.num}', style: GoogleFonts.dmSans(
                        color: AppTheme.textDark, fontWeight: FontWeight.w800, fontSize: 13)),
                      const SizedBox(height: 3),
                      Row(
                        children: [
                          if (tCount > 0) _miniBadge('${tCount}T', const Color(0xFFEEF2FF), const Color(0xFF3730A3)),
                          if (tCount > 0 && pCount > 0) const SizedBox(width: 4),
                          if (pCount > 0) _miniBadge('${pCount}P', const Color(0xFFECFDF5), const Color(0xFF14532D)),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }

  Widget _miniBadge(String label, Color bg, Color fg) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(5)),
      child: Text(label, style: GoogleFonts.dmSans(color: fg, fontWeight: FontWeight.w800, fontSize: 9)),
    );
  }

  void _openFullImageViewer(BuildContext context, String imagePath, String title) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (ctx) => Scaffold(
          backgroundColor: Colors.black,
          appBar: AppBar(
            backgroundColor: Colors.black,
            iconTheme: const IconThemeData(color: Colors.white),
            title: Text(
              title,
              style: GoogleFonts.dmSans(color: Colors.white, fontSize: 15, fontWeight: FontWeight.w800),
            ),
            actions: [
              IconButton(
                icon: const Icon(Icons.close_rounded, color: Colors.white),
                onPressed: () => Navigator.pop(ctx),
              ),
            ],
          ),
          body: Center(
            child: InteractiveViewer(
              panEnabled: true,
              minScale: 0.8,
              maxScale: 5.0,
              child: Image.asset(
                imagePath,
                fit: BoxFit.contain,
                filterQuality: FilterQuality.high,
              ),
            ),
          ),
        ),
      ),
    );
  }

  // ─── PHOTO CAROUSEL ───────────────────────────────────────────────────────
  Widget _buildPhotoCarousel(BuildContext context) {
    final photos = [
      ('assets/images/pic1.webp', 'B.Pharm NEP 2020 Curriculum', 'Official Career Guidance Banner'),
      ('assets/images/pic2.jpg', 'Career Roadmap & Training', 'Student Knowledge & Skills Chart'),
      ('assets/images/pic3.jpg', 'Guidance & Success Roadmap', 'Your Career. Our Guidance.'),
      ('assets/images/pic4.jpg', 'Smart Resource & Community Hub', 'Empowering Pharmacy Students'),
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 20, 16, 10),
          child: Row(
            children: [
              Container(
                width: 32,
                height: 32,
                decoration: BoxDecoration(
                  color: AppTheme.brandPink.withValues(alpha: 0.12),
                  borderRadius: BorderRadius.circular(8),
                ),
                alignment: Alignment.center,
                child: const Icon(Icons.photo_library_rounded, color: AppTheme.brandPink, size: 17),
              ),
              const SizedBox(width: 10),
              Text(
                'Guidance Posters & Gallery',
                style: GoogleFonts.dmSans(
                  color: AppTheme.textDark,
                  fontWeight: FontWeight.w900,
                  fontSize: 16,
                ),
              ),
              const Spacer(),
              Text(
                'Tap to zoom',
                style: GoogleFonts.dmSans(
                  color: AppTheme.textMuted,
                  fontSize: 11,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
          ),
        ),
        SizedBox(
          height: 250,
          child: ListView.builder(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16),
            physics: const BouncingScrollPhysics(),
            itemCount: photos.length,
            itemBuilder: (context, i) {
              final (src, title, subtitle) = photos[i];
              final isLandscape = src.endsWith('.png');
              final cardWidth = isLandscape ? 260.0 : 175.0;

              return Container(
                width: cardWidth,
                margin: const EdgeInsets.only(right: 12),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: AppTheme.borderSoft, width: 1.5),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withValues(alpha: 0.04),
                      blurRadius: 10,
                      offset: const Offset(0, 4),
                    ),
                  ],
                ),
                child: Material(
                  color: Colors.transparent,
                  child: InkWell(
                    onTap: () => _openFullImageViewer(context, src, title),
                    borderRadius: BorderRadius.circular(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Image Container with BoxFit.contain - NEVER CROPPED!
                        Expanded(
                          child: Stack(
                            children: [
                              Container(
                                width: double.infinity,
                                decoration: const BoxDecoration(
                                  color: Color(0xFFF8FAFC),
                                  borderRadius: BorderRadius.vertical(top: Radius.circular(15)),
                                ),
                                padding: const EdgeInsets.all(6),
                                child: ClipRRect(
                                  borderRadius: BorderRadius.circular(10),
                                  child: Image.asset(
                                    src,
                                    fit: BoxFit.contain,
                                    cacheWidth: 520,
                                    filterQuality: FilterQuality.medium,
                                  ),
                                ),
                              ),
                              Positioned(
                                top: 8,
                                right: 8,
                                child: Container(
                                  padding: const EdgeInsets.all(5),
                                  decoration: BoxDecoration(
                                    color: Colors.white.withValues(alpha: 0.9),
                                    shape: BoxShape.circle,
                                    boxShadow: [
                                      BoxShadow(
                                        color: Colors.black.withValues(alpha: 0.1),
                                        blurRadius: 4,
                                      ),
                                    ],
                                  ),
                                  child: const Icon(Icons.zoom_in_rounded, size: 14, color: AppTheme.primaryNavy),
                                ),
                              ),
                            ],
                          ),
                        ),
                        // Caption Bar
                        Container(
                          padding: const EdgeInsets.fromLTRB(10, 8, 10, 10),
                          decoration: const BoxDecoration(
                            border: Border(top: BorderSide(color: AppTheme.borderSoft, width: 1)),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                title,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: GoogleFonts.dmSans(
                                  color: AppTheme.textDark,
                                  fontWeight: FontWeight.w800,
                                  fontSize: 11,
                                ),
                              ),
                              const SizedBox(height: 2),
                              Text(
                                subtitle,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: GoogleFonts.dmSans(
                                  color: AppTheme.textMuted,
                                  fontSize: 10,
                                  fontWeight: FontWeight.w500,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              );
            },
          ),
        ),
      ],
    );
  }

  // ─── FEATURED SUBJECTS ────────────────────────────────────────────────────
  Widget _buildFeaturedSubjects(BuildContext context, SyllabusService svc) {
    final featuredCodes = ['BP101T', 'BP104T', 'BP202T', 'BP301T', 'BP402T', 'BP505T', 'BP604T', 'BP705T'];
    final subjects = featuredCodes
        .map((code) => svc.getSubjectByCode(code))
        .where((s) => s != null)
        .cast<dynamic>()
        .toList();

    if (subjects.isEmpty) return const SizedBox();

    return ListView.separated(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      padding: const EdgeInsets.symmetric(horizontal: 16),
      itemCount: subjects.length,
      separatorBuilder: (context, index) => const SizedBox(height: 8),
      itemBuilder: (context, i) {
        final sub = subjects[i];
        final semNum = _findSemNum(svc, sub.code);
        final color = AppTheme.getSemesterColor(semNum);
        final bg = AppTheme.getSemesterBg(semNum);

        return Material(
          color: Colors.white,
          borderRadius: BorderRadius.circular(14),
          child: InkWell(
            onTap: () => Navigator.push(context,
              MaterialPageRoute(builder: (_) => SubjectDetailScreen(subject: sub))),
            borderRadius: BorderRadius.circular(14),
            child: Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: AppTheme.borderSoft, width: 1.5),
              ),
              child: Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    decoration: BoxDecoration(color: const Color(0xFFEEF2FF), borderRadius: BorderRadius.circular(7)),
                    child: Text(sub.code,
                      style: GoogleFonts.dmSans(
                        color: const Color(0xFF3730A3), fontWeight: FontWeight.w900, fontSize: 10)),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(sub.name,
                      style: GoogleFonts.dmSans(
                        color: AppTheme.textDark, fontWeight: FontWeight.w700, fontSize: 13)),
                  ),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
                    decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(6)),
                    child: Text('${sub.credits}cr', style: GoogleFonts.dmSans(
                      color: color, fontWeight: FontWeight.w900, fontSize: 10)),
                  ),
                  const SizedBox(width: 8),
                  Icon(Icons.arrow_forward_ios_rounded, size: 13, color: AppTheme.textMuted),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  int _findSemNum(SyllabusService svc, String code) {
    for (final sem in svc.semesters) {
      for (final sub in sem.subjects) {
        if (sub.code == code) return sem.num;
      }
    }
    return 1;
  }

  // ─── PREMIUM STUDY GUIDES & CAREER KITS STRIP ─────────────────────────────
  static final AdminPdfItem _defaultPvGuide = AdminPdfItem(
    id: 'pdf-pv-guide',
    title: 'Pharmacovigilance (PV) Master Interview Guide & ICSR Cases',
    subjectCode: 'BP805ET',
    subjectName: 'Pharmacovigilance',
    semester: 8,
    unit: 'Complete Interview Kit',
    category: 'Notes',
    url: SecureDocResolver.resolveSecureUrl('pdf-pv-guide'),
    fileSize: '11.6 MB',
    pages: 44,
    downloadsCount: 340,
    isPremium: true,
    playProductId: PlayProducts.guidePvInterview,
    priceRupees: 49,
    description: 'PV Interview Questions, Argus & MedDRA Case Studies (Included in ₹499 VIP Pass)',
  );

  static final AdminPdfItem _defaultRaGuide = AdminPdfItem(
    id: 'pdf-ra-guide',
    title: 'Regulatory Affairs (RA) Complete eCTD Dossier & Filing Guide',
    subjectCode: 'BP707T',
    subjectName: 'Regulatory Affairs',
    semester: 7,
    unit: 'Modules 1-5 Dossier Kit',
    category: 'Notes',
    url: SecureDocResolver.resolveSecureUrl('pdf-ra-guide'),
    fileSize: '1.2 MB',
    pages: 26,
    downloadsCount: 280,
    isPremium: true,
    playProductId: PlayProducts.guideRaDossier,
    priceRupees: 99,
    description: 'eCTD Modules 1-5, USFDA 21 CFR, DMF & ANDA (Included in ₹499 VIP Pass)',
  );

  static final AdminPdfItem _defaultCareerFreeGuide = AdminPdfItem(
    id: 'pdf-career-free',
    title: 'CRO Operations Manual – PharmaCode (2026 Edition)',
    subjectCode: 'CRO-OPS',
    subjectName: 'Clinical Research & CRO Operations',
    semester: 8,
    unit: '15 Chapters & Onboarding Kit',
    category: 'Career Guide',
    url: SecureDocResolver.resolveSecureUrl('pdf-career-free'),
    fileSize: '4.8 MB',
    pages: 41,
    downloadsCount: 520,
    isPremium: false,
    priceRupees: 0,
    description: '15-Chapter Complete CRO Ecosystem Manual: Clinical Trials, CRA, CDM, QA, GCP & 30-Day Onboarding Checklist (100% Free)',
  );

  static final AdminPdfItem _defaultInterviewGuide = AdminPdfItem(
    id: 'pdf-pharma-interview-guide',
    title: 'Pharma Interview Complete Preparation Kit (QA | QC | Production)',
    subjectCode: 'INTERVIEW-KIT',
    subjectName: 'QA | QC | Production Career Kit',
    semester: 8,
    unit: '11 Sections · 200+ Q&A · 58 Pages',
    category: 'Career Kit',
    url: SecureDocResolver.resolveSecureUrl('pdf-pharma-interview-guide'),
    fileSize: '8.4 MB',
    pages: 58,
    downloadsCount: 150,
    isPremium: true,
    playProductId: PlayProducts.guidePharmaInterview,
    priceRupees: 149,
    description: 'Complete Interview Handbook for B.Pharm Freshers: HR, QA, QC & Production (Included in ₹499 VIP Pass)',
  );

  static final AdminPdfItem _defaultCdmGuide = AdminPdfItem(
    id: 'pdf-cdm-guide',
    title: 'Clinical Data Management (CDM) Training Manual (2026 Edition)',
    subjectCode: 'CDM-OPS',
    subjectName: 'Clinical Data Management & Research',
    semester: 8,
    unit: '13 Chapters & 4 Appendices · 36 Pages',
    category: 'Career Kit',
    url: SecureDocResolver.resolveSecureUrl('pdf-cdm-guide'),
    fileSize: '1.7 MB',
    pages: 36,
    downloadsCount: 120,
    isPremium: true,
    playProductId: PlayProducts.guideCdmManual,
    priceRupees: 149,
    description: 'Practitioner-to-leadership guide to CDM in clinical research: DMP, eCRF, CDISC, edit checks, SAE reconciliation, MedDRA/WHO-DD coding (Included in ₹499 VIP Pass)',
  );

  static final AdminPdfItem _defaultQaGuide = AdminPdfItem(
    id: 'pdf-qa-qms-guide',
    title: 'Pharma Quality Assurance & QMS Mastery Kit',
    subjectCode: 'QA-QMS',
    subjectName: 'Quality Assurance, IPQA & QMS Playbook',
    semester: 6,
    unit: '14 Chapters · 8 Technical Visuals · 5 Forms · 55 Pages',
    category: 'Career Kit',
    url: SecureDocResolver.resolveSecureUrl('pdf-qa-qms-guide'),
    fileSize: '3.4 MB',
    pages: 55,
    downloadsCount: 180,
    isPremium: true,
    playProductId: PlayProducts.guideQaQmsMastery,
    priceRupees: 199,
    description: 'Industrial QA, IPQA & QMS Playbook: Deviations, CAPA, OOS/OOT, Change Control, ALCOA+, Revised Schedule M & Top 30 Technical Interview Q&A (Included in ₹499 VIP Pass)',
  );

  static final AdminPdfItem _defaultUvGuide = AdminPdfItem(
    id: 'pdf-uv-spectroscopy-kit',
    title: 'UV-Visible-IR Spectroscopy: A Practical Training Manual (2026 Edition)',
    subjectCode: 'BP701T',
    subjectName: 'Instrumental Methods of Analysis',
    semester: 7,
    unit: '4 Chapters · Quick Revision Sheet · 51 Pages',
    category: 'Career Kit',
    url: SecureDocResolver.resolveSecureUrl('pdf-uv-spectroscopy-kit'),
    fileSize: '2.8 MB',
    pages: 51,
    downloadsCount: 165,
    isPremium: true,
    playProductId: PlayProducts.guideUvSpectroscopy89,
    priceRupees: 89,
    description: 'Beer-Lambert Law, Woodward-Fieser Rules & IR Group Frequencies with Solved GPAT Numericals (Included in ₹499 VIP Pass)',
  );

  static final AdminPdfItem _defaultGpatGuide = AdminPdfItem(
    id: 'pdf-gpat-pharmacology-kit',
    title: 'GPAT Pharmacology Quick Revision Notes (2026 Edition)',
    subjectCode: 'GPAT-PHARM',
    subjectName: 'GPAT Pharmacology & Clinical Revision',
    semester: 6,
    unit: '10 High-Yield Units · 25 MCQs · 30 Pages',
    category: 'Career Kit',
    url: SecureDocResolver.resolveSecureUrl('pdf-gpat-pharmacology-kit'),
    fileSize: '1.9 MB',
    pages: 30,
    downloadsCount: 240,
    isPremium: true,
    playProductId: PlayProducts.guideGpatPharmacologyReview,
    priceRupees: 0,
    description: 'Complete 10-Unit GPAT Pharmacology Rapid Revision + Master Tables & 25 Solved MCQs — Free Unlock via In-App Review!',
  );

  // ─── CAREER KITS & PRO GUIDES SPOTLIGHT ─────────────────────────────
  Widget _buildCareerKitsHeader(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 14, 16, 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 28,
                height: 28,
                decoration: BoxDecoration(
                  color: const Color(0xFFD97706).withValues(alpha: 0.12),
                  borderRadius: BorderRadius.circular(8),
                ),
                alignment: Alignment.center,
                child: const Icon(Icons.workspace_premium_rounded, color: Color(0xFFD97706), size: 16),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  'Career Kits & Pro Guides',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: GoogleFonts.dmSans(
                    color: AppTheme.textDark,
                    fontWeight: FontWeight.w900,
                    fontSize: 16,
                  ),
                ),
              ),
              InkWell(
                borderRadius: BorderRadius.circular(6),
                onTap: widget.onNavigateToBlogs,
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(
                        'See all',
                        style: GoogleFonts.dmSans(
                          color: AppTheme.brandBlue,
                          fontWeight: FontWeight.w700,
                          fontSize: 12.5,
                        ),
                      ),
                      const SizedBox(width: 3),
                      const Icon(Icons.arrow_forward_ios_rounded, size: 10, color: AppTheme.brandBlue),
                    ],
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 5),
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3.5),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFFBEB),
                  borderRadius: BorderRadius.circular(6),
                  border: Border.all(color: const Color(0xFFFDE68A), width: 0.9),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Icon(Icons.lunch_dining_rounded, size: 13, color: Color(0xFFD97706)),
                    const SizedBox(width: 5),
                    Text(
                      'At the price of a burger, grow your knowledge & career',
                      style: GoogleFonts.dmSans(
                        color: const Color(0xFF92400E),
                        fontWeight: FontWeight.w800,
                        fontSize: 10.5,
                        letterSpacing: 0.1,
                      ),
                    ),
                    const SizedBox(width: 4),
                    const Icon(Icons.arrow_downward_rounded, size: 11, color: Color(0xFFD97706)),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildShowcaseCard(BuildContext context, _HomeGuideCardData item, {Key? key}) {
    return Container(
      key: key,
      width: double.infinity,
      margin: const EdgeInsets.symmetric(horizontal: 16),
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        gradient: LinearGradient(
          colors: item.gradientColors,
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(22),
        border: Border.all(color: Colors.white.withValues(alpha: 0.18), width: 1.2),
        boxShadow: [
          BoxShadow(
            color: item.accentColor.withValues(alpha: 0.28),
            blurRadius: 18,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          borderRadius: BorderRadius.circular(22),
          onTap: item.onTap,
          child: Stack(
            children: [
              // Decorative ambient circles
              Positioned(
                top: -30,
                right: -30,
                child: Container(
                  width: 130,
                  height: 130,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: Colors.white.withValues(alpha: 0.08),
                  ),
                ),
              ),
              Positioned(
                bottom: -20,
                left: 80,
                child: Container(
                  width: 90,
                  height: 90,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: Colors.white.withValues(alpha: 0.04),
                  ),
                ),
              ),

              Padding(
                padding: const EdgeInsets.fromLTRB(16, 15, 16, 14),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    // 1. Top Row: Domain Pill + Price Pill
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Flexible(
                          child: Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3.5),
                            decoration: BoxDecoration(
                              color: Colors.white.withValues(alpha: 0.16),
                              borderRadius: BorderRadius.circular(20),
                              border: Border.all(color: Colors.white.withValues(alpha: 0.25)),
                            ),
                            child: Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                Icon(item.domainIcon, size: 12, color: Colors.white),
                                const SizedBox(width: 5),
                                Flexible(
                                  child: Text(
                                    item.domainTag,
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: GoogleFonts.dmSans(
                                      color: Colors.white,
                                      fontSize: 9.5,
                                      fontWeight: FontWeight.w800,
                                      letterSpacing: 0.3,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3.5),
                          decoration: BoxDecoration(
                            color: item.isUnlocked ? const Color(0xFF10B981) : Colors.white,
                            borderRadius: BorderRadius.circular(20),
                            boxShadow: [
                              BoxShadow(
                                color: Colors.black.withValues(alpha: 0.15),
                                blurRadius: 6,
                                offset: const Offset(0, 2),
                              ),
                            ],
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              if (item.isUnlocked) ...[
                                const Icon(Icons.check_circle_rounded, size: 11, color: Colors.white),
                                const SizedBox(width: 3),
                              ],
                              Text(
                                item.priceText,
                                style: GoogleFonts.dmSans(
                                  color: item.isUnlocked ? Colors.white : const Color(0xFF0F172A),
                                  fontWeight: FontWeight.w900,
                                  fontSize: 10.5,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 10),

                    // 2. Middle Row: Title + Subtitle
                    Text(
                      item.title,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: GoogleFonts.dmSans(
                        color: Colors.white,
                        fontWeight: FontWeight.w900,
                        fontSize: 15.5,
                        height: 1.25,
                        letterSpacing: -0.2,
                      ),
                    ),
                    const SizedBox(height: 3),
                    Text(
                      item.subtitle,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: GoogleFonts.dmSans(
                        color: Colors.white.withValues(alpha: 0.85),
                        fontSize: 11,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                    const SizedBox(height: 12),

                    // 3. Bottom Row: Meta specs + CTA action button
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(
                            color: Colors.black.withValues(alpha: 0.22),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              const Icon(Icons.layers_rounded, size: 11, color: Colors.white70),
                              const SizedBox(width: 4),
                              Text(
                                item.metaText,
                                style: GoogleFonts.dmSans(
                                  color: Colors.white.withValues(alpha: 0.95),
                                  fontSize: 10,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ],
                          ),
                        ),
                        const Spacer(),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                          decoration: BoxDecoration(
                            color: Colors.white.withValues(alpha: 0.22),
                            borderRadius: BorderRadius.circular(8),
                            border: Border.all(color: Colors.white.withValues(alpha: 0.35)),
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Text(
                                item.actionText,
                                style: GoogleFonts.dmSans(
                                  color: Colors.white,
                                  fontWeight: FontWeight.w800,
                                  fontSize: 11,
                                ),
                              ),
                              const SizedBox(width: 4),
                              const Icon(Icons.arrow_forward_rounded, size: 12, color: Colors.white),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildPremiumGuidesStrip(BuildContext context) {
    final allPdfs = PdfService.instance.allPdfs;

    final pvPdf = allPdfs.firstWhere(
      (p) => p.id == 'pdf-pv-guide' || p.playProductId == PlayProducts.guidePvInterview,
      orElse: () => _defaultPvGuide,
    );

    final raPdf = allPdfs.firstWhere(
      (p) => p.id == 'pdf-ra-guide' || p.playProductId == PlayProducts.guideRaDossier,
      orElse: () => _defaultRaGuide,
    );

    final careerPdf = allPdfs.firstWhere(
      (p) => p.id == 'pdf-career-free',
      orElse: () => _defaultCareerFreeGuide,
    );

    final interviewPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-pharma-interview-guide' ||
          p.id == 'pdf-interview-prep-guide' ||
          p.playProductId == PlayProducts.guidePharmaInterview ||
          p.playProductId == PlayProducts.guidePharmaInterviewAlias,
      orElse: () => _defaultInterviewGuide,
    );

    final cdmPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-cdm-guide' ||
          p.id == 'pdf-cdm-manual' ||
          p.playProductId == PlayProducts.guideCdmManual ||
          p.playProductId == PlayProducts.guideCdmManualAlias,
      orElse: () => _defaultCdmGuide,
    );

    final qaPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-qa-qms-guide' ||
          p.id == 'pdf-qa-qms-mastery-kit' ||
          p.playProductId == PlayProducts.guideQaQmsMastery ||
          p.playProductId == PlayProducts.guideQaQmsMasteryAlias,
      orElse: () => _defaultQaGuide,
    );

    final uvPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-uv-spectroscopy-kit' ||
          p.playProductId == PlayProducts.guideUvSpectroscopy89 ||
          p.playProductId == PlayProducts.guideUvSpectroscopy89Alias,
      orElse: () => _defaultUvGuide,
    );

    final gpatPdf = allPdfs.firstWhere(
      (p) =>
          p.id == 'pdf-gpat-pharmacology-kit' ||
          p.playProductId == PlayProducts.guideGpatPharmacologyReview,
      orElse: () => _defaultGpatGuide,
    );

    return ListenableBuilder(
      listenable: Listenable.merge([
        InAppPurchaseService.instance.unlockedNotifier,
        AppCommentsService.instance.hasSubmittedReviewNotifier,
      ]),
      builder: (context, _) {
        final billing = InAppPurchaseService.instance;
        final isVip = billing.isVipUnlocked;
        final isPvUnlocked = billing.isUnlocked(PlayProducts.guidePvInterview);
        final isRaUnlocked = billing.isUnlocked(PlayProducts.guideRaDossier);
        final isInterviewUnlocked = billing.isUnlocked(PlayProducts.guidePharmaInterview);
        final isCdmUnlocked = billing.isUnlocked(PlayProducts.guideCdmManual);
        final isQaUnlocked = billing.isUnlocked(PlayProducts.guideQaQmsMastery);
        final isUvUnlocked = billing.isUnlocked(PlayProducts.guideUvSpectroscopy89);
        final isGpatUnlocked = billing.isUnlocked(PlayProducts.guideGpatPharmacologyReview);

        final items = [
          // 1. PV Guide
          _HomeGuideCardData(
            domainTag: 'PV & DRUG SAFETY',
            domainIcon: Icons.health_and_safety_rounded,
            accentColor: const Color(0xFFFB7185),
            gradientColors: const [Color(0xFF4C0519), Color(0xFF881337), Color(0xFFBE123C)],
            title: 'Pharmacovigilance (PV) Master Kit',
            subtitle: 'Argus Safety · ICSR Processing · MedDRA Cases',
            metaText: '44 Pages · 8 Previews',
            priceText: isPvUnlocked ? 'UNLOCKED' : '₹49',
            actionText: isPvUnlocked ? 'Read Kit' : 'Explore',
            isUnlocked: isPvUnlocked,
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => GuideDetailScreen(guideType: 'pv', pdfItem: pvPdf)),
              );
            },
          ),
          // 2. RA Guide
          _HomeGuideCardData(
            domainTag: 'REGULATORY AFFAIRS',
            domainIcon: Icons.description_rounded,
            accentColor: const Color(0xFF60A5FA),
            gradientColors: const [Color(0xFF0C1E4A), Color(0xFF1E3A8A), Color(0xFF2563EB)],
            title: 'RA eCTD Dossier & Filing Guide',
            subtitle: 'Modules 1–5 · USFDA 21 CFR · DMF & ANDA',
            metaText: '26 Pages · 6 Previews',
            priceText: isRaUnlocked ? 'UNLOCKED' : '₹99',
            actionText: isRaUnlocked ? 'Read Guide' : 'Explore',
            isUnlocked: isRaUnlocked,
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => GuideDetailScreen(guideType: 'ra', pdfItem: raPdf)),
              );
            },
          ),
          // 3. Pharma Interview Prep Kit (QA | QC | Production)
          _HomeGuideCardData(
            domainTag: 'QA · QC · PRODUCTION',
            domainIcon: Icons.psychology_rounded,
            accentColor: const Color(0xFFA78BFA),
            gradientColors: const [Color(0xFF240747), Color(0xFF4C1D95), Color(0xFF7C3AED)],
            title: 'Pharma Interview Preparation Kit',
            subtitle: '200+ Questions & Answers · QA, QC & Production',
            metaText: '58 Pages · 6 Previews',
            priceText: isInterviewUnlocked ? 'UNLOCKED' : '₹149',
            actionText: isInterviewUnlocked ? 'Read Kit' : 'Explore',
            isUnlocked: isInterviewUnlocked,
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => GuideDetailScreen(guideType: 'interview', pdfItem: interviewPdf)),
              );
            },
          ),
          // 4. Clinical Data Management (CDM) Training Manual
          _HomeGuideCardData(
            domainTag: 'CLINICAL DATA MANAGEMENT',
            domainIcon: Icons.dataset_linked_rounded,
            accentColor: const Color(0xFF2DD4BF),
            gradientColors: const [Color(0xFF042F2E), Color(0xFF0F766E), Color(0xFF0D9488)],
            title: 'Clinical Data Management (CDM) Manual',
            subtitle: 'CDISC · eCRF · SAE Reconciliation · DB Lock',
            metaText: '36 Pages · 7 Previews',
            priceText: isCdmUnlocked ? 'UNLOCKED' : '₹149',
            actionText: isCdmUnlocked ? 'Read Manual' : 'Explore',
            isUnlocked: isCdmUnlocked,
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => GuideDetailScreen(guideType: 'cdm', pdfItem: cdmPdf)),
              );
            },
          ),
          // 5. 100% Free CRO Operations Manual
          _HomeGuideCardData(
            domainTag: 'CLINICAL RESEARCH',
            domainIcon: Icons.biotech_rounded,
            accentColor: const Color(0xFF34D399),
            gradientColors: const [Color(0xFF063326), Color(0xFF065F46), Color(0xFF059669)],
            title: 'CRO Operations Manual (2026 Edition)',
            subtitle: 'Clinical Trials · CRA · CDM · QA & GCP Manual',
            metaText: '41 Pages · 15 Chapters',
            priceText: 'FREE',
            actionText: 'Read Free',
            isUnlocked: true,
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => GuideDetailScreen(guideType: 'cro', pdfItem: careerPdf)),
              );
            },
          ),
          // 6. QA & QMS Mastery Kit (₹199)
          _HomeGuideCardData(
            domainTag: 'QA · IPQA · QMS MASTERY',
            domainIcon: Icons.verified_rounded,
            accentColor: const Color(0xFFFB923C),
            gradientColors: const [Color(0xFF7C2D12), Color(0xFFC2410C), Color(0xFFEA580C)],
            title: 'QA & QMS Mastery Kit (2026)',
            subtitle: 'Deviations · CAPA · OOS Tree · ALCOA+ · 30 Q&A',
            metaText: '55 Pages · 6 Previews',
            priceText: isQaUnlocked ? 'UNLOCKED' : '₹199',
            actionText: isQaUnlocked ? 'Read Kit' : 'Explore',
            isUnlocked: isQaUnlocked,
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => GuideDetailScreen(guideType: 'qa', pdfItem: qaPdf)),
              );
            },
          ),
          // 7. UV-Visible-IR Spectroscopy Manual (₹89)
          _HomeGuideCardData(
            domainTag: 'BP701T · SPECTROSCOPY',
            domainIcon: Icons.waves_rounded,
            accentColor: const Color(0xFF818CF8),
            gradientColors: const [Color(0xFF1E1B4B), Color(0xFF3730A3), Color(0xFF4F46E5)],
            title: 'UV-Vis-IR Spectroscopy Manual',
            subtitle: 'Beer-Lambert · Woodward-Fieser · IR Frequencies',
            metaText: '51 Pages · 7 Previews',
            priceText: isUvUnlocked ? 'UNLOCKED' : '₹89',
            actionText: isUvUnlocked ? 'Read Kit' : 'Explore',
            isUnlocked: isUvUnlocked,
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => GuideDetailScreen(guideType: 'uv', pdfItem: uvPdf)),
              );
            },
          ),
          // 8. GPAT Pharmacology Quick Revision (Free via Review)
          _HomeGuideCardData(
            domainTag: 'GPAT 2027 · PHARMACOLOGY',
            domainIcon: Icons.medication_rounded,
            accentColor: const Color(0xFF34D399),
            gradientColors: const [Color(0xFF064E3B), Color(0xFF0F766E), Color(0xFF10B981)],
            title: 'GPAT Pharmacology Revision',
            subtitle: '10 Units · Mnemonics · Master Tables · 25 MCQs',
            metaText: '30 Pages · 7 Previews',
            priceText: isGpatUnlocked ? 'UNLOCKED' : 'REVIEW FREE',
            actionText: isGpatUnlocked ? 'Read Kit' : 'Unlock Free',
            isUnlocked: isGpatUnlocked,
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => GuideDetailScreen(guideType: 'gpat', pdfItem: gpatPdf)),
              );
            },
          ),
          // 9. All-Access VIP Pass Banner
          _HomeGuideCardData(
            domainTag: 'ALL-ACCESS VIP PASS',
            domainIcon: Icons.stars_rounded,
            accentColor: const Color(0xFFFCD34D),
            gradientColors: const [Color(0xFF3B1502), Color(0xFF78350F), Color(0xFFD97706)],
            title: 'PharmaCode VIP Study Pass',
            subtitle: 'Unlocks All Guides + All Notes 100% Ad-Free',
            metaText: 'Lifetime All-Access',
            priceText: isVip ? 'ACTIVE' : '₹499',
            actionText: isVip ? 'VIP Active' : 'Get Pass',
            isUnlocked: isVip,
            onTap: () => showPreBookVipSheet(context),
          ),
        ];

        return Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            SizedBox(
              height: 154,
              child: NotificationListener<ScrollNotification>(
                onNotification: (notification) {
                  if (notification is ScrollStartNotification) {
                    _guideTimer?.cancel();
                  } else if (notification is ScrollEndNotification) {
                    _startGuideCarousel();
                  }
                  return false;
                },
                child: PageView.builder(
                  controller: _guidePageCtrl,
                  physics: const BouncingScrollPhysics(),
                  onPageChanged: (page) {
                    _guideIndexNotifier.value = page % items.length;
                  },
                  itemBuilder: (context, index) {
                    final item = items[index % items.length];
                    return _buildShowcaseCard(context, item);
                  },
                ),
              ),
            ),
            const SizedBox(height: 6),
            // Animated indicator pills (isolated ValueListenable rebuild)
            ValueListenableBuilder<int>(
              valueListenable: _guideIndexNotifier,
              builder: (context, activeIdx, _) {
                return Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: List.generate(items.length, (index) {
                    final isActive = index == (activeIdx % items.length);
                    return GestureDetector(
                      onTap: () => _goToGuidePage(index, items.length),
                      child: AnimatedContainer(
                        duration: const Duration(milliseconds: 280),
                        margin: const EdgeInsets.symmetric(horizontal: 3, vertical: 2),
                        width: isActive ? 22 : 6,
                        height: 5,
                        decoration: BoxDecoration(
                          color: isActive ? items[index].accentColor : AppTheme.borderSoft,
                          borderRadius: BorderRadius.circular(3),
                        ),
                      ),
                    );
                  }),
                );
              },
            ),
          ],
        );
      },
    );
  }

  // ─── WHY PHARMACODE ───────────────────────────────────────────────────────
  Widget _buildWhySection(BuildContext context) {
    final features = [
      (Icons.code_rounded, 'Python & AI Built-In', 'BP101T to BP801T includes Python, ML, AI Ethics & QSAR', AppTheme.brandBlue),
      (Icons.layers_rounded, 'Unit-wise Breakdown', 'Every subject split into 5 units with topics & hours', AppTheme.brandGreen),
      (Icons.download_done_rounded, '100% Free Notes', 'No login, no paywall — all PDF notes completely free', AppTheme.brandTeal),
      (Icons.search_rounded, 'Instant Search', 'Search any subject, code, topic or unit keyword instantly', AppTheme.brandPurple),
      (Icons.work_outline_rounded, 'Internship Guides', 'Hospital (Sem 4) & Industry (Sem 6) internship kit', AppTheme.brandAmber),
      (Icons.emoji_events_rounded, 'GPAT Ready', 'High-yield topics and unit headings marked for GPAT 2027', AppTheme.brandPink),
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _buildSectionHeader(context, 'Why PharmaCode?', Icons.verified_rounded, AppTheme.brandGreen),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2, crossAxisSpacing: 10, mainAxisSpacing: 10, childAspectRatio: 1.6),
            itemCount: features.length,
            itemBuilder: (context, i) {
              final (icon, title, desc, color) = features[i];
              return Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: AppTheme.borderSoft, width: 1.5),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      width: 32, height: 32,
                      decoration: BoxDecoration(
                        color: color.withValues(alpha: 0.1), borderRadius: BorderRadius.circular(8)),
                      alignment: Alignment.center,
                      child: Icon(icon, color: color, size: 16),
                    ),
                    const Spacer(),
                    Text(title, style: GoogleFonts.dmSans(
                      color: AppTheme.textDark, fontWeight: FontWeight.w800, fontSize: 12, height: 1.2)),
                    const SizedBox(height: 3),
                    Text(desc, maxLines: 2, overflow: TextOverflow.ellipsis,
                      style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 10, height: 1.3)),
                  ],
                ),
              );
            },
          ),
        ),
      ],
    );
  }

  // ─── FAQ ─────────────────────────────────────────────────────────────────
  Widget _buildFaqs(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Column(
        children: List.generate(faqsData.length, (i) {
          final faq = faqsData[i];
          final isExpanded = _expandedFaq == i;
          return AnimatedContainer(
            duration: const Duration(milliseconds: 250),
            curve: Curves.easeOutCubic,
            margin: const EdgeInsets.only(bottom: 8),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(14),
              border: Border.all(
                color: isExpanded ? AppTheme.brandBlue.withValues(alpha: 0.4) : AppTheme.borderSoft,
                width: 1.5,
              ),
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                onTap: () => setState(() => _expandedFaq = isExpanded ? -1 : i),
                borderRadius: BorderRadius.circular(14),
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: Text(faq.question, style: GoogleFonts.dmSans(
                              color: AppTheme.textDark, fontWeight: FontWeight.w800, fontSize: 13)),
                          ),
                          const SizedBox(width: 8),
                          AnimatedRotation(
                            turns: isExpanded ? 0.5 : 0,
                            duration: const Duration(milliseconds: 250),
                            child: Icon(Icons.expand_more_rounded,
                              color: isExpanded ? AppTheme.brandBlue : AppTheme.textMuted, size: 20),
                          ),
                        ],
                      ),
                      AnimatedCrossFade(
                        duration: const Duration(milliseconds: 250),
                        firstChild: const SizedBox.shrink(),
                        secondChild: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const SizedBox(height: 10),
                            const Divider(color: AppTheme.borderSoft, height: 1),
                            const SizedBox(height: 10),
                            Text(faq.answer, style: GoogleFonts.dmSans(
                              color: AppTheme.textBody, fontSize: 13, height: 1.5)),
                          ],
                        ),
                        crossFadeState: isExpanded ? CrossFadeState.showSecond : CrossFadeState.showFirst,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          );
        }),
      ),
    );
  }
}

class _HomeGuideCardData {
  final String domainTag;
  final IconData domainIcon;
  final Color accentColor;
  final List<Color> gradientColors;
  final String title;
  final String subtitle;
  final String metaText;
  final String priceText;
  final String actionText;
  final bool isUnlocked;
  final VoidCallback onTap;

  _HomeGuideCardData({
    required this.domainTag,
    required this.domainIcon,
    required this.accentColor,
    required this.gradientColors,
    required this.title,
    required this.subtitle,
    required this.metaText,
    required this.priceText,
    required this.actionText,
    required this.isUnlocked,
    required this.onTap,
  });
}

class _BannerSlide {
  final int semester;
  final String badge;
  final Color badgeColor;
  final String text;

  const _BannerSlide({
    required this.semester,
    required this.badge,
    required this.badgeColor,
    required this.text,
  });
}

class _Sem1MarqueeBanner extends StatefulWidget {
  final VoidCallback onTap;
  final Function(int)? onTapSemester;
  final bool isActive;

  const _Sem1MarqueeBanner({
    required this.onTap,
    this.onTapSemester,
    this.isActive = true,
  });

  @override
  State<_Sem1MarqueeBanner> createState() => _Sem1MarqueeBannerState();
}

class _Sem1MarqueeBannerState extends State<_Sem1MarqueeBanner>
    with SingleTickerProviderStateMixin {
  late final AnimationController _ctrl;
  final GlobalKey _textKey = GlobalKey();
  double _itemWidth = 0;
  Timer? _rotateTimer;
  int _slideIdx = 0;

  List<_BannerSlide> _buildSlides() {
    final all = PdfService().allPdfs.where((p) => p.id.startsWith('note-')).toList();
    final slides = <_BannerSlide>[];

    for (final sem in [1, 2]) {
      final semNotes = all.where((p) => p.semester == sem).toList();
      if (semNotes.isEmpty) continue;

      final bySubject = <String, int>{};
      final subjectLabels = <String, String>{};
      for (final n in semNotes) {
        final code = n.subjectCode.toUpperCase().trim();
        bySubject[code] = (bySubject[code] ?? 0) + 1;
        subjectLabels.putIfAbsent(code, () {
          final shortName = n.subjectName.split(' for ').first.split(',').first.trim();
          return '$code $shortName';
        });
      }

      final subjectSummary = bySubject.entries
          .map((e) => '${subjectLabels[e.key]} (${e.value} ${e.value == 1 ? 'Unit' : 'Units'})')
          .join('  •  ');

      if (sem == 1) {
        slides.add(_BannerSlide(
          semester: 1,
          badge: 'SEM 1 FREE',
          badgeColor: const Color(0xFFF59E0B),
          text:
              'Semester 1 Complete Unit-Wise Notes FREE for Limited Time  •  All ${bySubject.length} Subjects (${semNotes.length}/30 PDFs) Live  •  $subjectSummary  •  Tap to Explore   ★   ',
        ));
      } else {
        slides.add(_BannerSlide(
          semester: 2,
          badge: 'SEM 2 LIVE',
          badgeColor: const Color(0xFF10B981),
          text:
              'Semester 2 Unit-Wise Notes Now Available!  •  ${bySubject.length} Subjects (${semNotes.length} PDFs) Live  •  $subjectSummary  •  Tap to Explore   ★   ',
        ));
      }
    }

    if (slides.isEmpty) {
      slides.add(const _BannerSlide(
        semester: 1,
        badge: 'SEM 1 FREE',
        badgeColor: Color(0xFFF59E0B),
        text: 'Semester 1 Complete Unit-Wise Notes FREE for Limited Time  •  Tap to Explore Subjects   ★   ',
      ));
    }
    return slides;
  }

  @override
  void initState() {
    super.initState();
    _ctrl = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 26),
    );
    PdfService().versionNotifier.addListener(_onPdfsUpdated);
    WidgetsBinding.instance.addPostFrameCallback((_) => _measureAndStart());
    _startRotateTimer();
  }

  void _onPdfsUpdated() {
    if (!mounted) return;
    setState(() {});
    WidgetsBinding.instance.addPostFrameCallback((_) => _measureAndStart());
  }

  void _startRotateTimer() {
    _rotateTimer?.cancel();
    if (!widget.isActive) return;
    _rotateTimer = Timer.periodic(const Duration(seconds: 7), (_) {
      if (!mounted) return;
      final slides = _buildSlides();
      if (slides.length <= 1) return;
      setState(() {
        _slideIdx = (_slideIdx + 1) % slides.length;
      });
      WidgetsBinding.instance.addPostFrameCallback((_) => _measureAndStart());
    });
  }

  @override
  void didUpdateWidget(covariant _Sem1MarqueeBanner oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.isActive != oldWidget.isActive) {
      if (widget.isActive) {
        if (_itemWidth > 0 && !_ctrl.isAnimating) _ctrl.repeat();
        _startRotateTimer();
      } else {
        _ctrl.stop();
        _rotateTimer?.cancel();
      }
    }
  }

  void _measureAndStart() {
    final renderObj = _textKey.currentContext?.findRenderObject();
    if (renderObj is RenderBox && renderObj.hasSize && mounted) {
      final width = renderObj.size.width;
      if (width > 0) {
        _itemWidth = width;
        final durationMs = ((width / 42.0) * 1000).round().clamp(4000, 60000);
        _ctrl.duration = Duration(milliseconds: durationMs);
        if (widget.isActive) {
          _ctrl.forward(from: 0);
          _ctrl.repeat();
        }
      }
    }
  }

  @override
  void dispose() {
    _rotateTimer?.cancel();
    PdfService().versionNotifier.removeListener(_onPdfsUpdated);
    _ctrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final slides = _buildSlides();
    final current = slides[_slideIdx % slides.length];

    final textStyle = GoogleFonts.dmSans(
      color: Colors.white,
      fontSize: 11.5,
      fontWeight: FontWeight.w700,
    );

    final marqueeRow = Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(current.text, key: _textKey, style: textStyle),
        Text(current.text, style: textStyle),
      ],
    );

    return RepaintBoundary(
      child: Container(
        margin: const EdgeInsets.fromLTRB(16, 10, 16, 2),
        decoration: BoxDecoration(
          color: AppTheme.primaryNavy,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: AppTheme.brandBlue.withValues(alpha: 0.45)),
          boxShadow: [
            BoxShadow(
              color: AppTheme.primaryNavy.withValues(alpha: 0.16),
              blurRadius: 8,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        child: Material(
          color: Colors.transparent,
          borderRadius: BorderRadius.circular(12),
          child: InkWell(
            onTap: () {
              if (widget.onTapSemester != null) {
                widget.onTapSemester!(current.semester);
              } else {
                widget.onTap();
              }
            },
            borderRadius: BorderRadius.circular(12),
            child: SizedBox(
              height: 40,
              child: Row(
                children: [
                  const SizedBox(width: 8),
                  AnimatedSwitcher(
                    duration: const Duration(milliseconds: 300),
                    child: Container(
                      key: ValueKey(current.badge),
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                      decoration: BoxDecoration(
                        color: current.badgeColor,
                        borderRadius: BorderRadius.circular(7),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Icon(Icons.campaign_rounded, size: 13, color: Color(0xFF0F172A)),
                          const SizedBox(width: 4),
                          Text(
                            current.badge,
                            style: GoogleFonts.dmSans(
                              color: const Color(0xFF0F172A),
                              fontWeight: FontWeight.w900,
                              fontSize: 9.5,
                              letterSpacing: 0.3,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: ClipRect(
                      child: LayoutBuilder(
                        builder: (context, constraints) {
                          return Stack(
                            alignment: Alignment.centerLeft,
                            children: [
                              OverflowBox(
                                minWidth: 0,
                                maxWidth: double.infinity,
                                minHeight: 0,
                                maxHeight: constraints.maxHeight,
                                alignment: Alignment.centerLeft,
                                child: AnimatedBuilder(
                                  animation: _ctrl,
                                  child: marqueeRow,
                                  builder: (context, child) {
                                    return Transform.translate(
                                      offset: Offset(-_ctrl.value * _itemWidth, 0),
                                      child: child,
                                    );
                                  },
                                ),
                              ),
                            ],
                          );
                        },
                      ),
                    ),
                  ),
                  const Padding(
                    padding: EdgeInsets.only(right: 8, left: 4),
                    child: Icon(Icons.arrow_forward_ios_rounded, size: 12, color: Colors.white70),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
