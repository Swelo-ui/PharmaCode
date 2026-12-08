import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/notification_service.dart';

final notificationServiceProvider = Provider<NotificationService>((ref) {
  return NotificationService();
});

class NotificationListNotifier extends StateNotifier<List<AppNotification>> {
  final NotificationService _service;

  NotificationListNotifier(this._service) : super([]) {
    _load();
    _service.notificationsNotifier.addListener(_load);
    _service.unreadCountNotifier.addListener(_load);
  }

  @override
  void dispose() {
    _service.notificationsNotifier.removeListener(_load);
    _service.unreadCountNotifier.removeListener(_load);
    super.dispose();
  }

  void _load() {
    if (!mounted) return;
    state = List.from(_service.history);
  }

  Future<void> markAsRead(String id) async {
    await _service.markAsRead(id);
    if (!mounted) return;
    state = List.from(_service.history);
  }

  Future<void> markAllAsRead() async {
    await _service.markAllAsRead();
    if (!mounted) return;
    state = List.from(_service.history);
  }

  Future<void> deleteNotification(String id) async {
    await _service.deleteNotification(id);
    if (!mounted) return;
    state = List.from(_service.history);
  }

  Future<void> sync() async {
    await _service.syncRemoteNotifications(force: true);
    if (!mounted) return;
    state = List.from(_service.history);
  }

  Future<void> triggerTest() async {
    await _service.triggerTestNotification();
    if (!mounted) return;
    state = _service.history;
  }

  Future<void> triggerDelayedTest(int seconds) async {
    await _service.scheduleDelayedTestNotification(seconds);
  }
}

final notificationsListProvider = StateNotifierProvider<NotificationListNotifier, List<AppNotification>>((ref) {
  return NotificationListNotifier(ref.watch(notificationServiceProvider));
});

final unreadNotificationsCountProvider = Provider<int>((ref) {
  final list = ref.watch(notificationsListProvider);
  return list.where((n) => !n.isRead).length;
});
