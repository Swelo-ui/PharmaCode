import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../core/animations.dart';
import '../../core/notification_service.dart';
import '../../core/theme.dart';
import '../../core/in_app_browser.dart';
import '../../core/widgets/empty_state_view.dart';
import '../../features/notifications/presentation/notification_controller.dart';

class NotificationsScreen extends ConsumerStatefulWidget {
  const NotificationsScreen({super.key});

  @override
  ConsumerState<NotificationsScreen> createState() => _NotificationsScreenState();
}

class _NotificationsScreenState extends ConsumerState<NotificationsScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      await NotificationService().reloadNotifications();
      if (mounted) {
        await ref.read(notificationsListProvider.notifier).sync();
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final list = ref.watch(notificationsListProvider);

    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_rounded, color: AppTheme.primaryNavy),
          onPressed: () => Navigator.pop(context),
        ),
        title: Text(
          'Notifications',
          style: GoogleFonts.dmSans(
            color: AppTheme.primaryNavy,
            fontWeight: FontWeight.w800,
            fontSize: 18,
          ),
        ),
        actions: [
          if (list.isNotEmpty && list.any((n) => !n.isRead))
            TextButton(
              onPressed: () => ref.read(notificationsListProvider.notifier).markAllAsRead(),
              child: Text(
                'Mark all read',
                style: GoogleFonts.dmSans(
                  color: AppTheme.brandBlue,
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
        ],
      ),
      body: RefreshIndicator(
        color: AppTheme.brandBlue,
        backgroundColor: Colors.white,
        onRefresh: () async {
          await ref.read(notificationsListProvider.notifier).sync();
        },
        child: list.isEmpty
            ? ListView(
                physics: kSmoothScrollPhysics,
                children: const [
                  SizedBox(height: 100),
                  EmptyStateView(
                    icon: Icons.notifications_none_rounded,
                    title: 'No Notifications Yet',
                    message: 'You are all caught up! New exam updates, notes & announcements will appear here.',
                  ),
                ],
              )
            : ListView.separated(
                physics: kSmoothScrollPhysics,
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
                itemCount: list.length,
                separatorBuilder: (ctx, idx) => const SizedBox(height: 10),
                itemBuilder: (context, index) {
                final notif = list[index];
                return Dismissible(
                  key: Key('notif_${notif.id}'),
                  direction: DismissDirection.endToStart,
                  background: Container(
                    alignment: Alignment.centerRight,
                    padding: const EdgeInsets.only(right: 20),
                    decoration: BoxDecoration(
                      color: const Color(0xFFEF4444),
                      borderRadius: BorderRadius.circular(14),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.end,
                      children: [
                        const Icon(Icons.delete_outline_rounded, color: Colors.white, size: 20),
                        const SizedBox(width: 6),
                        Text(
                          'Delete',
                          style: GoogleFonts.dmSans(
                            color: Colors.white,
                            fontWeight: FontWeight.w700,
                            fontSize: 13,
                          ),
                        ),
                      ],
                    ),
                  ),
                  onDismissed: (direction) {
                    ref.read(notificationsListProvider.notifier).deleteNotification(notif.id);
                    ScaffoldMessenger.of(context).clearSnackBars();
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(
                        content: Text(
                          'Notification deleted',
                          style: GoogleFonts.dmSans(fontSize: 13, fontWeight: FontWeight.w600),
                        ),
                        duration: const Duration(seconds: 2),
                        behavior: SnackBarBehavior.floating,
                        backgroundColor: AppTheme.primaryNavy,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                      ),
                    );
                  },
                  child: Container(
                    decoration: BoxDecoration(
                      color: notif.isRead ? Colors.white : const Color(0xFFF0F7FF),
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(
                        color: notif.isRead
                            ? const Color(0xFFE2E8F0)
                            : const Color(0xFFBFDBFE),
                        width: notif.isRead ? 1 : 1.2,
                      ),
                      boxShadow: [
                        BoxShadow(
                          color: Colors.black.withValues(alpha: 0.02),
                          blurRadius: 6,
                          offset: const Offset(0, 2),
                        ),
                      ],
                    ),
                    child: Material(
                      color: Colors.transparent,
                      child: InkWell(
                        onTap: () {
                          ref.read(notificationsListProvider.notifier).markAsRead(notif.id);
                          if (notif.deepLink != null && notif.deepLink!.trim().isNotEmpty) {
                            final link = notif.deepLink!.trim();
                            final fullUrl = link.startsWith('http')
                                ? link
                                : 'https://pharmacode.in${link.startsWith('/') ? link : '/$link'}';
                            openInAppUrl(context, fullUrl);
                          }
                        },
                        borderRadius: BorderRadius.circular(14),
                        child: Padding(
                          padding: const EdgeInsets.all(14),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Container(
                                width: 8,
                                height: 8,
                                margin: const EdgeInsets.only(top: 5, right: 10),
                                decoration: BoxDecoration(
                                  shape: BoxShape.circle,
                                  color: notif.isRead
                                      ? Colors.transparent
                                      : const Color(0xFF2563EB),
                                ),
                              ),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Row(
                                      children: [
                                        Expanded(
                                          child: Text(
                                            notif.title,
                                            style: GoogleFonts.dmSans(
                                              color: AppTheme.primaryNavy,
                                              fontSize: 13.5,
                                              fontWeight: notif.isRead
                                                  ? FontWeight.w700
                                                  : FontWeight.w900,
                                            ),
                                          ),
                                        ),
                                        Text(
                                          notif.timestamp,
                                          style: GoogleFonts.inter(
                                            color: const Color(0xFF94A3B8),
                                            fontSize: 10.5,
                                            fontWeight: FontWeight.w500,
                                          ),
                                        ),
                                      ],
                                    ),
                                    const SizedBox(height: 5),
                                    Text(
                                      notif.body,
                                      style: GoogleFonts.inter(
                                        color: notif.isRead
                                            ? const Color(0xFF64748B)
                                            : const Color(0xFF334155),
                                        fontSize: 12,
                                        height: 1.4,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ),
                );
              },
            ),
      ),
    );
  }
}
