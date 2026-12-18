import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:url_launcher/url_launcher.dart';
import '../core/notification_service.dart';
import '../core/services/app_share_service.dart';
import '../core/services/offline_storage_service.dart';
import '../core/services/remote_config_service.dart';
import '../core/widgets/app_update_dialog.dart';
import '../core/animations.dart';
import '../core/constants/api_constants.dart';
import '../core/in_app_browser.dart';
import '../core/theme.dart';
import '../core/tour/guided_tour_model.dart';
import '../core/tour/guided_tour_service.dart';
import '../core/tour/guided_tour_overlay.dart';
import '../features/auth/domain/user_entity.dart';
import '../features/auth/presentation/auth_controller.dart';
import '../features/notifications/presentation/notification_controller.dart';
import '../widgets/user_avatar.dart';
import 'auth/login_screen.dart';
import 'profile/profile_screen.dart';
import 'home/home_screen.dart';
import 'syllabus/syllabus_screen.dart';
import 'notes/notes_screen.dart';
import 'notes/offline_downloads_screen.dart';
import 'blogs/blogs_screen.dart';
import 'blogs/guide_detail_screen.dart';
import 'bookmarks/bookmarks_screen.dart';
import 'notifications/notifications_screen.dart';
import 'search/global_search_delegate.dart';
import 'ai/pharma_helper_screen.dart';

class MainNavigationScreen extends ConsumerStatefulWidget {
  const MainNavigationScreen({super.key});

  @override
  ConsumerState<MainNavigationScreen> createState() => _MainNavigationScreenState();
}

class _MainNavigationScreenState extends ConsumerState<MainNavigationScreen>
    with SingleTickerProviderStateMixin, WidgetsBindingObserver {
  int _currentIndex = 0;
  int _targetSemester = 1;
  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey<ScaffoldState>();

  final GlobalKey _keyAiNav = GlobalKey();
  final GlobalKey _keySyllabusTab = GlobalKey();
  final GlobalKey _keySearchAction = GlobalKey();
  final GlobalKey _keyDrawerMenu = GlobalKey();
  final GlobalKey _reviewsSectionKey = GlobalKey();

  bool _isTourActive = false;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    NotificationService().pendingDeepLinkNotifier.addListener(_onPendingDeepLink);
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      try {
        final prefs = await SharedPreferences.getInstance();
        final savedSem = prefs.getInt('user_semester');
        if (savedSem != null && savedSem >= 1 && savedSem <= 8 && mounted) {
          setState(() => _targetSemester = savedSem);
        }
      } catch (_) {}
      _checkAndLaunchGuidedTour();
      NotificationService().syncRemoteNotifications();
      OfflineStorageService.instance.init();
      AppRemoteConfigService.instance.init().then((_) {
        Future.delayed(const Duration(milliseconds: 1200), () {
          if (mounted) {
            AppUpdateDialog.showIfAvailable(context);
          }
        });
      });
      _onPendingDeepLink();
    });
  }

  void _onPendingDeepLink() {
    final raw = NotificationService().pendingDeepLinkNotifier.value;
    if (raw == null || raw.isEmpty || !mounted) return;
    NotificationService().consumePendingDeepLink();
    final link = raw.toLowerCase();

    if (link.contains('sem2')) {
      _navigateToSemester(2);
    } else if (link.contains('sem1')) {
      _navigateToSemester(1);
    } else if (link.contains('rate') || link.contains('play_store')) {
      final uri = Uri.parse(
        'https://play.google.com/store/apps/details?id=com.pharmacode.bpharm&pcampaignid=web_share',
      );
      canLaunchUrl(uri).then((ok) {
        if (ok) launchUrl(uri, mode: LaunchMode.externalApplication);
      });
    } else if (link.contains('review') || link.contains('comment')) {
      setState(() => _currentIndex = 0);
      WidgetsBinding.instance.addPostFrameCallback((_) {
        final ctx = _reviewsSectionKey.currentContext;
        if (ctx != null) {
          Scrollable.ensureVisible(
            ctx,
            duration: const Duration(milliseconds: 500),
            curve: Curves.easeOutCubic,
          );
        }
      });
    } else if (link.contains('/guide/uv')) {
      Navigator.push(
        context,
        MaterialPageRoute(builder: (_) => const GuideDetailScreen(guideType: 'uv')),
      );
    } else if (link.contains('/guide/gpat')) {
      Navigator.push(
        context,
        MaterialPageRoute(builder: (_) => const GuideDetailScreen(guideType: 'gpat')),
      );
    } else if (link.contains('/ai')) {
      Navigator.push(
        context,
        MaterialPageRoute(builder: (_) => const PharmaHelperScreen()),
      );
    } else if (link.contains('career')) {
      setState(() => _currentIndex = 3);
    } else if (link.contains('syllabus')) {
      setState(() => _currentIndex = 1);
    } else if (link.contains('notes')) {
      setState(() => _currentIndex = 2);
    } else if (link.contains('saved') || link.contains('bookmark')) {
      setState(() => _currentIndex = 4);
    }
  }

  @override
  void dispose() {
    NotificationService().pendingDeepLinkNotifier.removeListener(_onPendingDeepLink);
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed) {
      NotificationService().startPeriodicSync();
      NotificationService().syncRemoteNotifications();
    } else if (state == AppLifecycleState.paused ||
        state == AppLifecycleState.inactive ||
        state == AppLifecycleState.detached) {
      NotificationService().stopPeriodicSync();
    }
  }

  Future<void> _checkAndLaunchGuidedTour() async {
    final isTourDone = await GuidedTourService().isGuidedTourCompleted();
    if (!isTourDone && mounted) {
      setState(() {
        _currentIndex = 0;
        _isTourActive = true;
      });
    }
  }

  void _startGuidedTour() {
    setState(() {
      _currentIndex = 0;
      _isTourActive = true;
    });
  }

  void _finishGuidedTour() {
    GuidedTourService().setGuidedTourCompleted(true);
    setState(() {
      _isTourActive = false;
    });
  }

  void _skipGuidedTour() {
    GuidedTourService().setGuidedTourCompleted(true);
    setState(() {
      _isTourActive = false;
    });
  }

  List<TourStep> _buildTourSteps() {
    return [
      TourStep(
        id: 'ai_tutor',
        title: 'PharmaHelper AI Tutor',
        description: 'Your 24/7 B.Pharm study mentor. Tap here anytime to get instant 5-mark exam answers, understand pharmacology mechanisms, and clear doubts in Hinglish & English.',
        targetKey: _keyAiNav,
        targetPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
        borderRadius: 22,
        preferredPosition: TourTooltipPosition.above,
        icon: Icons.smart_toy_rounded,
      ),
      TourStep(
        id: 'syllabus_tab',
        title: 'PCI NEP 2020 Syllabus',
        description: 'Explore all 8 semesters, 88 subjects, and 193 credits mapped unit-by-unit with official learning objectives and reference textbooks.',
        targetKey: _keySyllabusTab,
        targetPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
        borderRadius: 16,
        preferredPosition: TourTooltipPosition.above,
        icon: Icons.menu_book_rounded,
      ),
      TourStep(
        id: 'search_action',
        title: 'Global Search & Quick Find',
        description: 'Search any drug name, chemical structure, topic, or subject code across the entire syllabus in milliseconds.',
        targetKey: _keySearchAction,
        targetPadding: const EdgeInsets.all(4),
        borderRadius: 12,
        preferredPosition: TourTooltipPosition.below,
        icon: Icons.search_rounded,
      ),
      TourStep(
        id: 'drawer_menu',
        title: 'All Semesters & Career Kits',
        description: 'Open the menu to jump directly to any semester, view free study downloads, and access industry career interview kits.',
        targetKey: _keyDrawerMenu,
        targetPadding: const EdgeInsets.all(4),
        borderRadius: 12,
        preferredPosition: TourTooltipPosition.below,
        icon: Icons.menu_rounded,
      ),
      const TourStep(
        id: 'tour_finish',
        title: "You're All Set! 🎓",
        description: "You're ready to explore PharmaCode. You can restart this guided tour anytime from your Profile or the Drawer menu.",
        isFinalStep: true,
        nextButtonText: 'Start Learning',
        icon: Icons.verified_rounded,
      ),
    ];
  }

  void _navigateToSemester(int semNum) {
    setState(() {
      _targetSemester = semNum;
      _currentIndex = 1;
    });
  }

  void _openWebsite() {
    openInAppUrl(context, ApiConstants.baseUrl);
  }

  void _shareApp() {
    AppShareService.shareApp();
  }

  void _onProfileButtonTapped() {
    _openProfileScreen();
  }

  void _openProfileScreen() {
    Navigator.push<bool>(
      context,
      MaterialPageRoute(
        builder: (_) => ProfileScreen(
          onProfileUpdated: () {
            ref.read(authControllerProvider.notifier).refreshUser();
          },
        ),
      ),
    ).then((result) {
      ref.read(authControllerProvider.notifier).refreshUser();
      if (result == true && mounted) {
        Future.delayed(const Duration(milliseconds: 250), () {
          if (mounted) _startGuidedTour();
        });
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final user = ref.watch(currentUserProvider);
    final isLoggedIn = ref.watch(isLoggedInProvider);
    final unreadCount = ref.watch(unreadNotificationsCountProvider);

    final List<Widget> screens = [
      HomeScreen(
        isActive: _currentIndex == 0,
        onNavigateToSemester: _navigateToSemester,
        onNavigateToNotes: () => setState(() => _currentIndex = 2),
        onNavigateToBlogs: () => setState(() => _currentIndex = 3),
        reviewsKey: _reviewsSectionKey,
      ),
      SyllabusScreen(initialSemester: _targetSemester),
      const NotesScreen(),
      BlogsScreen(onNavigateToNotes: () => setState(() => _currentIndex = 2)),
      const BookmarksScreen(),
    ];

    return PopScope(
      canPop: _currentIndex == 0,
      onPopInvokedWithResult: (didPop, result) {
        if (didPop) return;
        if (_currentIndex != 0) {
          setState(() => _currentIndex = 0);
        }
      },
      child: Stack(
        children: [
          Scaffold(
            key: _scaffoldKey,
            backgroundColor: AppTheme.background,
            appBar: _buildAppBar(
              isLoggedIn: isLoggedIn,
              avatarKey: user?.avatarKey ?? 'mascot',
              photoUrl: user?.photoUrl ?? '',
              displayName: user?.displayName ?? 'Student',
              unreadCount: unreadCount,
            ),
            drawer: _buildDrawer(isLoggedIn: isLoggedIn, user: user, unreadCount: unreadCount),
            body: IndexedStack(
              index: _currentIndex,
              children: screens,
            ),
            bottomNavigationBar: _buildBottomNav(),
          ),
          if (_isTourActive)
            GuidedTourOverlay(
              steps: _buildTourSteps(),
              onComplete: _finishGuidedTour,
              onSkip: _skipGuidedTour,
            ),
        ],
      ),
    );
  }

  AppBar _buildAppBar({
    required bool isLoggedIn,
    required String avatarKey,
    required String photoUrl,
    required String displayName,
    required int unreadCount,
  }) {
    const titles = ['PharmaCode', 'Syllabus', 'Free Notes', 'Career Guides', 'Bookmarks'];

    return AppBar(
      titleSpacing: 0,
      leading: _currentIndex == 2
          ? IconButton(
              icon: const Icon(Icons.arrow_back_rounded),
              onPressed: () => setState(() => _currentIndex = 0),
              tooltip: 'Back to Home',
            )
          : IconButton(
              key: _keyDrawerMenu,
              icon: const Icon(Icons.menu_rounded),
              onPressed: () => _scaffoldKey.currentState?.openDrawer(),
              tooltip: 'Menu',
            ),
      title: _currentIndex == 0
          ? FittedBox(
              fit: BoxFit.scaleDown,
              alignment: Alignment.centerLeft,
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 36,
                    height: 36,
                    margin: const EdgeInsets.only(right: 7),
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(9),
                      child: Image.asset(
                        'assets/images/app_icon.png',
                        fit: BoxFit.contain,
                        filterQuality: FilterQuality.high,
                      ),
                    ),
                  ),
                  RichText(
                    text: TextSpan(
                      children: [
                        TextSpan(
                          text: 'Pharma',
                          style: GoogleFonts.dmSans(
                            color: AppTheme.primaryNavy,
                            fontWeight: FontWeight.w900,
                            fontSize: 22.5,
                            letterSpacing: -0.5,
                          ),
                        ),
                        TextSpan(
                          text: 'Code',
                          style: GoogleFonts.dmSans(
                            color: AppTheme.brandBlue,
                            fontWeight: FontWeight.w900,
                            fontSize: 22.5,
                            letterSpacing: -0.5,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            )
          : Text(
              titles[_currentIndex],
              style: GoogleFonts.dmSans(
                color: AppTheme.primaryNavy,
                fontWeight: FontWeight.w900,
                fontSize: 19,
              ),
            ),
      actions: [
        IconButton(
          key: _keySearchAction,
          constraints: const BoxConstraints(minWidth: 32, minHeight: 32),
          padding: const EdgeInsets.all(4),
          icon: const Icon(Icons.search_rounded, size: 20),
          onPressed: () => showSearch(context: context, delegate: GlobalSearchDelegate()),
          tooltip: 'Search',
        ),
        ValueListenableBuilder<int>(
          valueListenable: OfflineStorageService.instance.offlineCountNotifier,
          builder: (context, offlineCount, _) {
            return Stack(
              alignment: Alignment.center,
              children: [
                IconButton(
                  constraints: const BoxConstraints(minWidth: 32, minHeight: 32),
                  padding: const EdgeInsets.all(4),
                  icon: Icon(
                    offlineCount > 0 ? Icons.download_done_rounded : Icons.file_download_outlined,
                    size: 20,
                    color: offlineCount > 0 ? const Color(0xFF059669) : AppTheme.primaryNavy,
                  ),
                  onPressed: () {
                    AppHaptics.selectionClick();
                    Navigator.push(
                      context,
                      MaterialPageRoute(builder: (_) => const OfflineDownloadsScreen()),
                    );
                  },
                  tooltip: 'Offline Downloads',
                ),
                if (offlineCount > 0)
                  Positioned(
                    right: 4,
                    top: 4,
                    child: Container(
                      padding: const EdgeInsets.all(2),
                      decoration: const BoxDecoration(
                        color: Color(0xFF059669),
                        shape: BoxShape.circle,
                      ),
                      constraints: const BoxConstraints(minWidth: 14, minHeight: 14),
                      child: Text(
                        '$offlineCount',
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 8.5,
                          fontWeight: FontWeight.bold,
                        ),
                        textAlign: TextAlign.center,
                      ),
                    ),
                  ),
              ],
            );
          },
        ),
        Stack(
          alignment: Alignment.center,
          children: [
            IconButton(
              constraints: const BoxConstraints(minWidth: 32, minHeight: 32),
              padding: const EdgeInsets.all(4),
              icon: const Icon(Icons.notifications_outlined, size: 20),
              onPressed: () => Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const NotificationsScreen()),
              ),
              tooltip: 'Notifications',
            ),
            if (unreadCount > 0)
              Positioned(
                top: 3,
                right: 3,
                child: Container(
                  width: 14,
                  height: 14,
                  decoration: const BoxDecoration(color: Color(0xFFEF4444), shape: BoxShape.circle),
                  alignment: Alignment.center,
                  child: Text(
                    unreadCount > 9 ? '9+' : '$unreadCount',
                    style: const TextStyle(color: Colors.white, fontSize: 8, fontWeight: FontWeight.bold),
                  ),
                ),
              ),
          ],
        ),
        if (isLoggedIn)
          GestureDetector(
            onTap: _onProfileButtonTapped,
            child: Container(
              margin: const EdgeInsets.only(right: 4, left: 2),
              padding: const EdgeInsets.all(1.5),
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(color: const Color(0xFF10B981), width: 1.8),
              ),
              child: UserAvatar(
                avatarKey: avatarKey,
                photoUrl: photoUrl,
                name: displayName,
                size: 25,
                showOnlineDot: true,
              ),
            ),
          )
        else
          IconButton(
            constraints: const BoxConstraints(minWidth: 32, minHeight: 32),
            padding: const EdgeInsets.all(4),
            icon: const Icon(
              Icons.account_circle_outlined,
              color: AppTheme.primaryNavy,
              size: 21,
            ),
            onPressed: _onProfileButtonTapped,
            tooltip: 'Sign In',
          ),
        const SizedBox(width: 2),
      ],
    );
  }

  Widget _buildBottomNav() {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        border: const Border(top: BorderSide(color: Color(0xFFE2E8F0), width: 1)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.04),
            blurRadius: 12,
            offset: const Offset(0, -3),
          ),
        ],
      ),
      child: SafeArea(
        top: false,
        child: SizedBox(
          height: 64,
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              _buildNavItem(
                index: 0,
                label: 'Home',
                icon: Icons.home_outlined,
                selectedIcon: Icons.home_rounded,
              ),
              _buildNavItem(
                key: _keySyllabusTab,
                index: 1,
                label: 'Syllabus',
                icon: Icons.menu_book_outlined,
                selectedIcon: Icons.menu_book_rounded,
              ),
              Expanded(
                child: AiNavButton(
                  key: _keyAiNav,
                  onTap: () {
                    AppHaptics.lightImpact();
                    Navigator.push(
                      context,
                      MaterialPageRoute(builder: (_) => const PharmaHelperScreen()),
                    );
                  },
                ),
              ),
              _buildNavItem(
                index: 3,
                label: 'Career',
                icon: Icons.work_outline_rounded,
                selectedIcon: Icons.work_rounded,
              ),
              _buildNavItem(
                index: 4,
                label: 'Saved',
                icon: Icons.bookmark_outline_rounded,
                selectedIcon: Icons.bookmark_rounded,
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildNavItem({
    Key? key,
    required int index,
    required String label,
    required IconData icon,
    required IconData selectedIcon,
  }) {
    final isSelected = _currentIndex == index;
    final color = isSelected ? const Color(0xFF1D4ED8) : const Color(0xFF64748B);

    return Expanded(
      child: InkWell(
        key: key,
        onTap: () {
          AppHaptics.selectionClick();
          setState(() => _currentIndex = index);
        },
        splashColor: Colors.transparent,
        highlightColor: Colors.transparent,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            AnimatedContainer(
              duration: const Duration(milliseconds: 180),
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 3.5),
              decoration: BoxDecoration(
                color: isSelected ? const Color(0xFFEFF6FF) : Colors.transparent,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Icon(
                isSelected ? selectedIcon : icon,
                color: color,
                size: 22,
              ),
            ),
            const SizedBox(height: 2),
            Text(
              label,
              style: GoogleFonts.inter(
                fontSize: 10.8,
                fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                color: color,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildDrawer({
    required bool isLoggedIn,
    required UserEntity? user,
    required int unreadCount,
  }) {
    final userName = user != null && user.displayName.isNotEmpty ? user.displayName : 'Guest Student';
    final userEmail = user != null && user.email.isNotEmpty ? user.email : 'Offline Mode • Free Study Access';
    final avatarKey = user?.avatarKey ?? 'mascot';
    final photoUrl = user?.photoUrl ?? '';

    return Drawer(
      backgroundColor: Colors.white,
      child: Column(
        children: [
          // Drawer Header
          Container(
            width: double.infinity,
            padding: EdgeInsets.only(
              top: MediaQuery.of(context).padding.top + 16,
              left: 20, right: 20, bottom: 20,
            ),
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                colors: [Color(0xFF0F1D5C), Color(0xFF1A2B6B), Color(0xFF2E4BAD)],
                begin: Alignment.topLeft, end: Alignment.bottomRight,
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      width: 46, height: 46,
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(14),
                      ),
                      padding: const EdgeInsets.all(4),
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(10),
                        child: Image.asset('assets/images/app_icon.png',
                            fit: BoxFit.contain, filterQuality: FilterQuality.high),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        RichText(
                          text: TextSpan(children: [
                            TextSpan(text: 'Pharma', style: GoogleFonts.dmSans(
                                color: Colors.white, fontSize: 20, fontWeight: FontWeight.w900)),
                            TextSpan(text: 'Code', style: GoogleFonts.dmSans(
                                color: const Color(0xFF93C5FD), fontSize: 20, fontWeight: FontWeight.w900)),
                          ]),
                        ),
                        Text('B.Pharm PCI NEP 2020',
                          style: GoogleFonts.dmSans(color: const Color(0xFFC7D2FE), fontSize: 11, fontWeight: FontWeight.w600)),
                      ],
                    ),
                  ],
                ),
                const SizedBox(height: 16),

                // Student User Profile Box (Spacious 2-Row Layout)
                Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: Colors.white.withValues(alpha: 0.12),
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: Colors.white.withValues(alpha: 0.2)),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      InkWell(
                        onTap: () {
                          Navigator.pop(context);
                          _onProfileButtonTapped();
                        },
                        borderRadius: BorderRadius.circular(10),
                        child: Row(
                          children: [
                            UserAvatar(
                              avatarKey: avatarKey,
                              photoUrl: photoUrl,
                              name: isLoggedIn ? userName : 'Guest',
                              size: 40,
                              showOnlineDot: isLoggedIn,
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    children: [
                                      Flexible(
                                        child: Text(
                                          isLoggedIn ? userName : 'Guest Student',
                                          maxLines: 1,
                                          overflow: TextOverflow.ellipsis,
                                          style: GoogleFonts.dmSans(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 13),
                                        ),
                                      ),
                                      if (isLoggedIn) ...[
                                        const SizedBox(width: 4),
                                        const Icon(Icons.verified_rounded, color: Color(0xFF6EE7B7), size: 14),
                                      ],
                                    ],
                                  ),
                                  const SizedBox(height: 2),
                                  Text(
                                    userEmail,
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: GoogleFonts.dmSans(color: const Color(0xFFC7D2FE), fontSize: 11, fontWeight: FontWeight.w500),
                                  ),
                                ],
                              ),
                            ),
                            if (isLoggedIn)
                              const Icon(Icons.arrow_forward_ios_rounded, color: Colors.white70, size: 12),
                          ],
                        ),
                      ),
                      const SizedBox(height: 12),
                      if (isLoggedIn)
                        Row(
                          children: [
                            Expanded(
                              child: SizedBox(
                                height: 35,
                                child: ElevatedButton.icon(
                                  onPressed: () {
                                    Navigator.pop(context);
                                    _onProfileButtonTapped();
                                  },
                                  icon: const Icon(Icons.manage_accounts_rounded, size: 14, color: AppTheme.primaryNavy),
                                  label: Text(
                                    'Edit Profile & Settings',
                                    style: GoogleFonts.dmSans(
                                      color: AppTheme.primaryNavy,
                                      fontSize: 11.5,
                                      fontWeight: FontWeight.w800,
                                    ),
                                  ),
                                  style: ElevatedButton.styleFrom(
                                    backgroundColor: Colors.white,
                                    elevation: 0,
                                    padding: EdgeInsets.zero,
                                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(9)),
                                  ),
                                ),
                              ),
                            ),
                            const SizedBox(width: 8),
                            SizedBox(
                              height: 35,
                              width: 38,
                              child: ElevatedButton(
                                onPressed: () {
                                  Navigator.pop(context);
                                  _showLogoutConfirmation();
                                },
                                style: ElevatedButton.styleFrom(
                                  backgroundColor: Colors.white.withValues(alpha: 0.15),
                                  elevation: 0,
                                  padding: EdgeInsets.zero,
                                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(9)),
                                ),
                                child: const Icon(Icons.logout_rounded, size: 16, color: Color(0xFFFCA5A5)),
                              ),
                            ),
                          ],
                        )
                      else
                        Row(
                          children: [
                            Expanded(
                              child: SizedBox(
                                height: 35,
                                child: ElevatedButton.icon(
                                  onPressed: () {
                                    Navigator.pop(context);
                                    Navigator.push(
                                      context,
                                      MaterialPageRoute(
                                        builder: (_) => LoginScreen(
                                          onLoginSuccess: () {
                                            ref.read(authControllerProvider.notifier).refreshUser();
                                          },
                                        ),
                                      ),
                                    );
                                  },
                                  icon: const Icon(Icons.login_rounded, size: 14, color: AppTheme.primaryNavy),
                                  label: Text(
                                    'Sign In / Register',
                                    style: GoogleFonts.dmSans(
                                      color: AppTheme.primaryNavy,
                                      fontSize: 11.5,
                                      fontWeight: FontWeight.w800,
                                    ),
                                  ),
                                  style: ElevatedButton.styleFrom(
                                    backgroundColor: Colors.white,
                                    elevation: 0,
                                    padding: EdgeInsets.zero,
                                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(9)),
                                  ),
                                ),
                              ),
                            ),
                            const SizedBox(width: 8),
                            SizedBox(
                              height: 35,
                              width: 38,
                              child: ElevatedButton(
                                onPressed: () {
                                  Navigator.pop(context);
                                  _openProfileScreen();
                                },
                                style: ElevatedButton.styleFrom(
                                  backgroundColor: Colors.white.withValues(alpha: 0.15),
                                  elevation: 0,
                                  padding: EdgeInsets.zero,
                                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(9)),
                                ),
                                child: const Icon(Icons.settings_rounded, size: 16, color: Colors.white),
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

          // Navigation Items
          Expanded(
            child: ListView(
              physics: const ClampingScrollPhysics(parent: AlwaysScrollableScrollPhysics()),
              padding: const EdgeInsets.symmetric(vertical: 8),
              children: [
                _drawerItem(Icons.home_rounded, 'Home', 0),
                const Divider(height: 8, indent: 16, endIndent: 16),

                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 8, 16, 4),
                  child: Text('ALL SEMESTERS',
                    style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 10, fontWeight: FontWeight.w800, letterSpacing: 1.2)),
                ),
                ...List.generate(8, (i) {
                  final n = i + 1;
                  final color = AppTheme.getSemesterColor(n);
                  final bg = AppTheme.getSemesterBg(n);
                  return ListTile(
                    contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 0),
                    dense: true,
                    leading: Container(
                      width: 32, height: 32,
                      decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(8)),
                      alignment: Alignment.center,
                      child: Text('$n', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 13)),
                    ),
                    title: Text('Semester $n', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, fontSize: 14, color: AppTheme.textDark)),
                    trailing: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(6)),
                      child: Text('Sem $n', style: GoogleFonts.dmSans(color: color, fontSize: 10, fontWeight: FontWeight.w900)),
                    ),
                    onTap: () {
                      Navigator.pop(context);
                      _navigateToSemester(n);
                    },
                  );
                }),

                const Divider(height: 16, indent: 16, endIndent: 16),
                _drawerItem(Icons.download_rounded, 'Free PDF Notes', 2, color: AppTheme.brandTeal),
                _drawerItem(Icons.work_rounded, 'Career Guides & Kits', 3, color: AppTheme.brandPurple),
                _drawerItem(Icons.bookmark_rounded, 'Saved Bookmarks', 4, color: AppTheme.brandAmber),

                const Divider(height: 16, indent: 16, endIndent: 16),
                ListTile(
                  leading: const Icon(Icons.notifications_active_rounded, color: Color(0xFFEC4899), size: 22),
                  title: Text('Notifications', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, fontSize: 14)),
                  trailing: unreadCount > 0
                      ? Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                          decoration: BoxDecoration(
                            color: const Color(0xFFEF4444),
                            borderRadius: BorderRadius.circular(10),
                          ),
                          child: Text(
                            '$unreadCount NEW',
                            style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w900),
                          ),
                        )
                      : const SizedBox.shrink(),
                  onTap: () {
                    Navigator.pop(context);
                    Navigator.push(context, MaterialPageRoute(builder: (_) => const NotificationsScreen()));
                  },
                ),
                ListTile(
                  leading: const Icon(Icons.settings_rounded, color: AppTheme.brandBlue, size: 22),
                  title: Text('Settings & Preferences', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, fontSize: 14)),
                  subtitle: Text('Theme, AI engine, batch & alerts', style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 11)),
                  onTap: () {
                    Navigator.pop(context);
                    _openProfileScreen();
                  },
                ),
                ListTile(
                  leading: const Icon(Icons.explore_rounded, color: AppTheme.brandBlue, size: 22),
                  title: Text('App Feature Tour', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, fontSize: 14)),
                  subtitle: Text('Re-explore key features', style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 11)),
                  onTap: () {
                    Navigator.pop(context);
                    Future.delayed(const Duration(milliseconds: 250), () {
                      if (mounted) _startGuidedTour();
                    });
                  },
                ),
                ListTile(
                  leading: const Icon(Icons.public_rounded, color: AppTheme.textMuted, size: 22),
                  title: Text('Visit Website', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, fontSize: 14)),
                  subtitle: Text(ApiConstants.domain, style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 11)),
                  onTap: () { Navigator.pop(context); _openWebsite(); },
                ),
                ListTile(
                  leading: const Icon(Icons.share_rounded, color: AppTheme.textMuted, size: 22),
                  title: Text('Share with Friends', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, fontSize: 14)),
                  onTap: () { Navigator.pop(context); _shareApp(); },
                ),
              ],
            ),
          ),

          // Footer
          Container(
            padding: EdgeInsets.only(bottom: MediaQuery.of(context).padding.bottom + 12, top: 12),
            child: Text('PharmaCode v1.0.61 · PCI NEP 2020',
              style: GoogleFonts.dmSans(color: AppTheme.textMuted, fontSize: 11)),
          ),
        ],
      ),
    );
  }

  void _showLogoutConfirmation() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
        title: Text('Sign Out', style: GoogleFonts.dmSans(fontWeight: FontWeight.w900, color: AppTheme.primaryNavy)),
        content: Text('Are you sure you want to sign out from your student account?',
            style: GoogleFonts.dmSans(fontSize: 13, color: AppTheme.textDark)),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: Text('Cancel', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, color: AppTheme.textMuted)),
          ),
          ElevatedButton(
            onPressed: () async {
              Navigator.pop(ctx);
              await ref.read(authControllerProvider.notifier).signOut();
              if (mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    content: Text('Signed out successfully', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700)),
                    behavior: SnackBarBehavior.floating,
                  ),
                );
              }
            },
            style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFDC2626)),
            child: Text('Sign Out', style: GoogleFonts.dmSans(fontWeight: FontWeight.w800)),
          ),
        ],
      ),
    );
  }

  Widget _drawerItem(IconData icon, String label, int index, {Color? color}) {
    final isSelected = _currentIndex == index;
    final c = color ?? AppTheme.brandBlue;
    return ListTile(
      leading: Icon(icon, color: isSelected ? c : AppTheme.textMuted, size: 22),
      title: Text(label,
        style: GoogleFonts.dmSans(
          fontWeight: isSelected ? FontWeight.w800 : FontWeight.w700,
          fontSize: 14,
          color: isSelected ? c : AppTheme.textDark,
        )),
      selected: isSelected,
      selectedTileColor: c.withValues(alpha: 0.08),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      contentPadding: const EdgeInsets.symmetric(horizontal: 16),
      onTap: () {
        Navigator.pop(context);
        setState(() => _currentIndex = index);
      },
    );
  }
}

/// Modern, Sleek, Professional AI Tutor Nav Button (without tacky looping effects)
class AiNavButton extends StatefulWidget {
  final VoidCallback onTap;

  const AiNavButton({super.key, required this.onTap});

  @override
  State<AiNavButton> createState() => _AiNavButtonState();
}

class _AiNavButtonState extends State<AiNavButton> {
  bool _isPressed = false;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTapDown: (_) => setState(() => _isPressed = true),
      onTapUp: (_) {
        setState(() => _isPressed = false);
        widget.onTap();
      },
      onTapCancel: () => setState(() => _isPressed = false),
      behavior: HitTestBehavior.opaque,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          AnimatedScale(
            scale: _isPressed ? 0.92 : 1.0,
            duration: const Duration(milliseconds: 120),
            curve: Curves.easeOutCubic,
            child: Container(
              width: 42,
              height: 42,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: const LinearGradient(
                  colors: [Color(0xFF0F1D5C), Color(0xFF1D4ED8), Color(0xFF2563EB)],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                border: Border.all(
                  color: const Color(0xFF93C5FD).withValues(alpha: 0.35),
                  width: 1.2,
                ),
                boxShadow: [
                  BoxShadow(
                    color: const Color(0xFF1D4ED8).withValues(alpha: 0.28),
                    blurRadius: 8,
                    offset: const Offset(0, 3),
                  ),
                ],
              ),
              child: const Center(
                child: Icon(
                  Icons.auto_awesome_rounded,
                  color: Colors.white,
                  size: 20,
                ),
              ),
            ),
          ),
          const SizedBox(height: 3),
          Text(
            'AI Tutor',
            style: GoogleFonts.inter(
              fontSize: 10.5,
              fontWeight: FontWeight.w700,
              color: const Color(0xFF1D4ED8),
              letterSpacing: 0.1,
            ),
          ),
        ],
      ),
    );
  }
}


