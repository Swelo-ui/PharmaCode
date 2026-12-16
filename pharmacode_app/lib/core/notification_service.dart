import 'dart:async';
import 'dart:convert';
import 'dart:math';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import 'package:timezone/data/latest_all.dart' as tz;
import 'package:timezone/timezone.dart' as tz;
import 'constants/api_constants.dart';

// ─── SHARED CONSTANTS ────────────────────────────────────────────────────────
const String _kChannelId = 'pharmacode_alerts_v2';
const String _kChannelName = 'PharmaCode Alerts';
const String _kChannelDesc =
    'Instant updates on B.Pharm syllabus, notes & announcements';
const String _kSoundName = 'pharmacode_sound';

@pragma('vm:entry-point')
Future<void> firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  debugPrint('FCM Background message received: ${message.messageId}');

  // Firebase must be initialized in background isolate
  try {
    await Firebase.initializeApp();
  } catch (e) {
    debugPrint('Firebase background init note: $e');
  }

  // Check user preference
  try {
    final prefs = await SharedPreferences.getInstance();
    final enabled = prefs.getBool('pref_notifications') ?? true;
    if (!enabled) {
      debugPrint('FCM background notification skipped: user muted notifications');
      return;
    }
  } catch (_) {}

  final title = message.notification?.title ??
      message.data['title'] ??
      'PharmaCode Alert';
  final body = message.notification?.body ??
      message.data['body'] ??
      'New study materials & updates are available.';
  final payload = message.data['deepLink'] ?? message.data['route'];

  final plugin = FlutterLocalNotificationsPlugin();
  const androidSettings =
      AndroidInitializationSettings('@mipmap/ic_notification');
  await plugin.initialize(
    settings: const InitializationSettings(android: androidSettings),
  );

  final androidPlugin = plugin
      .resolvePlatformSpecificImplementation<
          AndroidFlutterLocalNotificationsPlugin>();

  // Re-create channels in background isolate (safe / idempotent)
  const channel = AndroidNotificationChannel(
    _kChannelId,
    _kChannelName,
    description: _kChannelDesc,
    importance: Importance.max,
    sound: RawResourceAndroidNotificationSound(_kSoundName),
    playSound: true,
    enableVibration: true,
    enableLights: true,
  );
  await androidPlugin?.createNotificationChannel(channel);

  const fallbackChannel = AndroidNotificationChannel(
    'fcm_fallback_notification_channel',
    'PharmaCode Broadcast',
    description: _kChannelDesc,
    importance: Importance.max,
    sound: RawResourceAndroidNotificationSound(_kSoundName),
    playSound: true,
    enableVibration: true,
    enableLights: true,
  );
  await androidPlugin?.createNotificationChannel(fallbackChannel);

  const androidDetails = AndroidNotificationDetails(
    _kChannelId,
    _kChannelName,
    channelDescription: _kChannelDesc,
    importance: Importance.max,
    priority: Priority.high,
    playSound: true,
    sound: RawResourceAndroidNotificationSound(_kSoundName),
    icon: '@mipmap/ic_notification',
    enableVibration: true,
    enableLights: true,
    visibility: NotificationVisibility.public,
  );

  // Only show local notification if it was a data-only payload.
  // If message.notification != null, Google Play Services / Android OS already displays it.
  if (message.notification == null) {
    final notifId =
        (DateTime.now().millisecondsSinceEpoch ~/ 100) % 2147483647;
    await plugin.show(
      id: notifId,
      title: title,
      body: body,
      notificationDetails: const NotificationDetails(android: androidDetails),
      payload: payload,
    );
  }

  // Persist to SharedPreferences for in-app notification center
  try {
    final prefs = await SharedPreferences.getInstance();
    final storedJson = prefs.getString('saved_notifications');
    List<dynamic> list = [];
    if (storedJson != null) {
      try {
        list = jsonDecode(storedJson) as List<dynamic>;
      } catch (_) {}
    }
    list.insert(0, {
      'id': 'notif-${DateTime.now().millisecondsSinceEpoch}',
      'title': title,
      'body': body,
      'timestamp': 'Just now',
      'deepLink': payload,
      'isRead': false,
    });
    await prefs.setString('saved_notifications', jsonEncode(list));
  } catch (e) {
    debugPrint('Background notification storage error: $e');
  }
}


class AppNotification {
  final String id;
  final String title;
  final String body;
  final String timestamp;
  final String? deepLink;
  bool isRead;

  AppNotification({
    required this.id,
    required this.title,
    required this.body,
    required this.timestamp,
    this.deepLink,
    this.isRead = false,
  });

  Map<String, dynamic> toMap() => {
    'id': id,
    'title': title,
    'body': body,
    'timestamp': timestamp,
    'deepLink': deepLink,
    'isRead': isRead,
  };

  factory AppNotification.fromMap(Map<String, dynamic> map) => AppNotification(
    id: map['id'] ?? '',
    title: map['title'] ?? '',
    body: map['body'] ?? '',
    timestamp: map['timestamp'] ?? '',
    deepLink: map['deepLink'],
    isRead: map['isRead'] ?? false,
  );
}

class NotificationService {
  static const String channelId = 'pharmacode_alerts_v2';
  static const String channelName = 'PharmaCode Alerts';
  static const String soundResourceName = 'pharmacode_sound';

  static final NotificationService _instance = NotificationService._internal();
  factory NotificationService() => _instance;
  NotificationService._internal();

  final FlutterLocalNotificationsPlugin _notificationsPlugin =
      FlutterLocalNotificationsPlugin();

  bool _isInitialized = false;
  bool _hasInitialSynced = false;
  DateTime? _lastSyncAt;
  Future<void>? _initFuture;
  String? _fcmToken;
  final List<AppNotification> _notificationsHistory = [];
  final Set<String> _alertedNotifIds = {};
  final Set<String> _readNotifIds = {};
  final Set<String> _deletedNotifIds = {};
  Timer? _pollingTimer;
  final ValueNotifier<int> unreadCountNotifier = ValueNotifier<int>(0);
  final ValueNotifier<List<AppNotification>> notificationsNotifier =
      ValueNotifier<List<AppNotification>>([]);
  final ValueNotifier<String?> pendingDeepLinkNotifier = ValueNotifier<String?>(null);

  void dispatchDeepLink(String? raw) {
    final clean = raw?.trim();
    if (clean == null || clean.isEmpty) return;
    pendingDeepLinkNotifier.value = clean;
  }

  void consumePendingDeepLink() {
    pendingDeepLinkNotifier.value = null;
  }

  List<AppNotification> get history => List.unmodifiable(_notificationsHistory);
  int get unreadCount => _notificationsHistory.where((n) => !n.isRead).length;
  String? get fcmToken => _fcmToken;

  Future<String?> getFcmToken() async {
    try {
      _fcmToken ??= await FirebaseMessaging.instance.getToken();
    } catch (e) {
      debugPrint('getFcmToken error: $e');
    }
    return _fcmToken;
  }

  void _notifyListeners() {
    notificationsNotifier.value = List.unmodifiable(_notificationsHistory);
    unreadCountNotifier.value =
        _notificationsHistory.where((n) => !n.isRead).length;
  }

  void _updateUnreadCount() => _notifyListeners();

  Future<void> ensureInitialized() {
    if (_isInitialized) return Future.value();
    return initialize();
  }

  Future<void> initialize() {
    if (_isInitialized) return Future.value();
    return _initFuture ??= _performInitialize();
  }

  Future<void> _performInitialize() async {

    const AndroidInitializationSettings androidSettings =
        AndroidInitializationSettings('@mipmap/ic_notification');

    const InitializationSettings initSettings = InitializationSettings(
      android: androidSettings,
    );

    try {
      // Initialize timezone database (needed for zonedSchedule)
      tz.initializeTimeZones();
      await _notificationsPlugin.initialize(
        settings: initSettings,
        onDidReceiveNotificationResponse: (NotificationResponse details) {
          debugPrint('Notification tapped: ${details.payload}');
          dispatchDeepLink(details.payload);
        },
        onDidReceiveBackgroundNotificationResponse:
            _onBackgroundNotificationTapped,
      );

      // Handle cold-start tap when app was completely closed
      final launchDetails =
          await _notificationsPlugin.getNotificationAppLaunchDetails();
      if (launchDetails?.didNotificationLaunchApp == true) {
        dispatchDeepLink(launchDetails?.notificationResponse?.payload);
      }

      // Create the custom notification channel (idempotent — safe to call multiple times)
      final androidPlugin = _notificationsPlugin
          .resolvePlatformSpecificImplementation<
              AndroidFlutterLocalNotificationsPlugin>();

      const AndroidNotificationChannel channel = AndroidNotificationChannel(
        channelId,
        channelName,
        description: _kChannelDesc,
        importance: Importance.max,
        sound: RawResourceAndroidNotificationSound(soundResourceName),
        playSound: true,
        enableVibration: true,
        enableLights: true,
      );
      await androidPlugin?.createNotificationChannel(channel);

      // Create fallback channels for FCM (ensures all FCM pushes get highest priority even if channel unspecified)
      const AndroidNotificationChannel fallbackChannel = AndroidNotificationChannel(
        'fcm_fallback_notification_channel',
        'PharmaCode Broadcast',
        description: _kChannelDesc,
        importance: Importance.max,
        sound: RawResourceAndroidNotificationSound(soundResourceName),
        playSound: true,
        enableVibration: true,
        enableLights: true,
      );
      await androidPlugin?.createNotificationChannel(fallbackChannel);

      // Request runtime notification permission (Android 13+)
      final granted =
          await androidPlugin?.requestNotificationsPermission() ?? false;
      debugPrint('Notification permission granted: $granted');

      // Initialize Firebase Cloud Messaging
      await _initializeFirebaseMessaging();

      _isInitialized = true;
      await _loadStoredNotifications();
      startPeriodicSync();
      unawaited(syncRemoteNotifications());
      unawaited(scheduleRecurringStudyNotifications());
    } catch (e) {
      debugPrint('Notification initialization error: $e');
      _initFuture = null;
    }
  }

  static const List<Map<String, String>> _studyNotificationPool = [
    {
      'title': '📚 Sem 1 Complete Notes are 100% FREE!',
      'body': 'All 6 Semester 1 subjects (30 unit-wise PDFs) including Python BP101T & Anatomy are unlocked free. Revise now!',
      'deepLink': '/sem1',
    },
    {
      'title': '🆕 Semester 2 Unit-Wise Notes Now Live!',
      'body': 'BP202T Biochemistry, BP203T HAP II, BP205T Pharmacognosy & BP206T Physical Pharmaceutics PDFs are ready!',
      'deepLink': '/sem2',
    },
    {
      'title': '⭐ Loving PharmaCode? Rate Us 5★!',
      'body': 'Tap to leave a quick rating & review on Google Play Store — your support helps fellow B.Pharm students!',
      'deepLink': '/rate',
    },
    {
      'title': '💬 Share Your Feedback or Feature Idea!',
      'body': 'Tell us which subject notes or features you want next in the Student Reviews & Comments section.',
      'deepLink': '/reviews',
    },
    {
      'title': '🎯 GPAT Rapid Revision: High-Yield SAR',
      'body': 'Free time? Revise Pharmacology MOA & Medicinal Chemistry SAR shortcuts in 10 mins to stay ahead for GPAT.',
      'deepLink': '/syllabus/',
    },
    {
      'title': '🤖 Stuck on a 5-Mark B.Pharm Answer?',
      'body': 'Ask PharmaHelper AI Tutor in Hinglish or English — get instant exam-ready answers & diagrams 24/7.',
      'deepLink': '/ai',
    },
    {
      'title': '💼 Free CRO Operations Career Manual',
      'body': 'Explore Clinical Research & ICH E6(R3) trial workflows in your free Career Guide — 100% free inside PharmaCode.',
      'deepLink': '/career/',
    },
    {
      'title': '⚡ Quick 10-Min Unit Revision Break',
      'body': 'Open your saved Offline Notes Vault to revise Unit I–V anytime — works even without internet!',
      'deepLink': '/notes/',
    },
    {
      'title': '🧬 GPAT & NIPER Formula Check',
      'body': 'Brush up Bioavailability, Half-life & Dosage calculation formulas during your evening study slot.',
      'deepLink': '/syllabus/',
    },
    {
      'title': '📖 PCI NEP 2020 Unit-Wise Checklist',
      'body': 'Track your syllabus credits and bookmark important subjects before sessional & university exams.',
      'deepLink': '/syllabus/',
    },
    {
      'title': '🛡️ Pharmacovigilance & QA Career Prep',
      'body': 'Preparing for pharma MNC interviews? Check ICSR, MedDRA, ALCOA+ & QMS study guides inside Career tab.',
      'deepLink': '/career/',
    },
    {
      'title': '🔬 UV-Visible-IR Spectroscopy Manual (51 Pages)',
      'body': 'Master Beer-Lambert numericals, Woodward-Fieser Rules & IR Group Frequencies for BP701T & GPAT — just ₹89!',
      'deepLink': '/guide/uv',
    },
    {
      'title': '💊 GPAT Pharmacology Kit — Unlock FREE!',
      'body': '10 High-Yield Units, DOC & Antidote Tables + 25 Solved MCQs. Submit 1 quick in-app review to unlock free!',
      'deepLink': '/guide/gpat',
    },
  ];

  bool _isLegacyOrCorrupt(String id, String title) {
    if (id == 'notif-1' || id == 'notif-2' || id == 'notif-3') return true;
    final trimmed = title.trimLeft();
    if (trimmed.startsWith('??')) return true;
    if (title.contains('BP604T')) return true;
    return false;
  }

  String _formatRelativeTime(int epochMs) {
    final diff = DateTime.now().millisecondsSinceEpoch - epochMs;
    if (diff < 60 * 1000) return 'Just now';
    if (diff < 60 * 60 * 1000) return '${(diff ~/ 60000)}m ago';
    if (diff < 24 * 60 * 60 * 1000) return '${(diff ~/ 3600000)}h ago';
    if (diff < 48 * 60 * 60 * 1000) return 'Yesterday';
    return 'Recent';
  }

  /// Automatically schedules randomized free-time B.Pharm & GPAT study alerts using Android AlarmManager.
  /// Fires reliably at varied times per user even when app is offline, closed, or force-stopped.
  Future<void> scheduleRecurringStudyNotifications() async {
    try {
      final enabled = await areNotificationsEnabled();
      if (!enabled) return;

      tz.initializeTimeZones();
      try {
        tz.setLocalLocation(tz.getLocation('Asia/Kolkata'));
      } catch (_) {}

      final prefs = await SharedPreferences.getInstance();
      final lastScheduledAt = prefs.getInt('last_free_time_schedule_at') ?? 0;
      final nowMs = DateTime.now().millisecondsSinceEpoch;

      // Re-schedule a fresh 3-day randomized batch once every 24 hours
      if (nowMs - lastScheduledAt < const Duration(hours: 20).inMilliseconds) {
        return;
      }

      const AndroidNotificationDetails studyDetails = AndroidNotificationDetails(
        channelId,
        channelName,
        channelDescription: _kChannelDesc,
        importance: Importance.max,
        priority: Priority.high,
        playSound: true,
        sound: RawResourceAndroidNotificationSound(soundResourceName),
        icon: '@mipmap/ic_notification',
        enableVibration: true,
        enableLights: true,
        visibility: NotificationVisibility.public,
      );

      final rng = Random();
      final pool = List<Map<String, String>>.from(_studyNotificationPool)..shuffle(rng);

      // Free-time windows (IST): Morning (08:15-09:15), Afternoon break (13:20-14:25),
      // Evening free (17:45-19:00), Night revision (21:00-22:15)
      const windows = [
        [8, 15, 60],
        [13, 20, 65],
        [17, 45, 75],
        [21, 0, 75],
      ];

      final nowTz = tz.TZDateTime.now(tz.local);
      final existingRaw = prefs.getString('scheduled_notification_records');
      final List<dynamic> records = existingRaw != null ? jsonDecode(existingRaw) : [];

      // Keep only already-fired records (last 14 days) so history stays clean
      records.removeWhere((r) {
        if (r is! Map) return true;
        final fireAt = (r['fireAtMs'] as num?)?.toInt() ?? 0;
        return fireAt > nowMs || (nowMs - fireAt) > const Duration(days: 14).inMilliseconds;
      });

      int scheduledCount = 0;
      for (int dayOffset = 0; dayOffset <= 2 && scheduledCount < 6; dayOffset++) {
        // Pick 2 distinct free-time windows per day
        final dayWindows = List<List<int>>.from(windows)..shuffle(rng);
        for (int w = 0; w < 2 && scheduledCount < 6; w++) {
          final win = dayWindows[w];
          final randomOffsetMins = rng.nextInt(win[2]);
          final candidate = tz.TZDateTime(
            tz.local,
            nowTz.year,
            nowTz.month,
            nowTz.day + dayOffset,
            win[0],
            win[1],
          ).add(Duration(minutes: randomOffsetMins));

          if (!candidate.isAfter(nowTz.add(const Duration(minutes: 15)))) {
            continue;
          }

          final item = pool[scheduledCount % pool.length];
          final notifId = 9101 + scheduledCount;
          final recordId = 'sched_${candidate.millisecondsSinceEpoch}_$notifId';

          await _notificationsPlugin.zonedSchedule(
            id: notifId,
            title: item['title']!,
            body: item['body']!,
            scheduledDate: candidate,
            notificationDetails: const NotificationDetails(android: studyDetails),
            payload: item['deepLink'],
            androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
          );

          records.add({
            'id': recordId,
            'title': item['title']!,
            'body': item['body']!,
            'deepLink': item['deepLink'],
            'fireAtMs': candidate.millisecondsSinceEpoch,
          });
          scheduledCount++;
        }
      }

      await prefs.setString('scheduled_notification_records', jsonEncode(records));
      await prefs.setInt('last_free_time_schedule_at', nowMs);
      debugPrint('[NotificationService] Scheduled $scheduledCount randomized free-time study alerts.');
    } catch (e) {
      debugPrint('Error scheduling study reminders: $e');
    }
  }

  void startPeriodicSync() {
    _pollingTimer?.cancel();
    // Poll every 5 minutes only while app is active in foreground (FCM handles instant pushes)
    _pollingTimer = Timer.periodic(const Duration(minutes: 5), (_) {
      syncRemoteNotifications();
    });
  }

  void stopPeriodicSync() {
    _pollingTimer?.cancel();
    _pollingTimer = null;
  }

  /// Syncs notifications broadcast from Admin Panel and records active user heartbeat
  Future<void> syncRemoteNotifications({bool force = false}) async {
    await ensureInitialized();
    final now = DateTime.now();
    if (!force &&
        _lastSyncAt != null &&
        now.difference(_lastSyncAt!) < const Duration(seconds: 90)) {
      return;
    }
    _lastSyncAt = now;

    try {
      final prefs = await SharedPreferences.getInstance();

      // 1. Send anonymous heartbeat for active users count (safely caught so timeout never crashes)
      try {
        var deviceId = prefs.getString('device_unique_id');
        if (deviceId == null) {
          deviceId = 'apk_${now.millisecondsSinceEpoch}_${(1000 + (now.microsecond % 9000))}';
          await prefs.setString('device_unique_id', deviceId);
        }

        final heartbeatUri = Uri.parse(ApiConstants.analyticsUrl);
        unawaited(
          http
              .post(
                heartbeatUri,
                headers: {'Content-Type': 'application/json'},
                body: jsonEncode({'platform': 'Android App', 'deviceId': deviceId}),
              )
              .timeout(const Duration(seconds: 4))
              .catchError((_) => http.Response('', 408)),
        );
      } catch (_) {}

      // 2. Fetch remote notifications feed from Admin Panel with cache-buster
      final feedUri = Uri.parse('${ApiConstants.notificationsUrl}?t=${now.millisecondsSinceEpoch}');
      final res = await http.get(feedUri).timeout(const Duration(seconds: 6));
      if (res.statusCode == 200) {
        final Map<String, dynamic> data = jsonDecode(utf8.decode(res.bodyBytes));
        final List<dynamic> remoteList = data['notifications'] ?? [];

        bool updated = false;
        final existingMap = {for (var n in _notificationsHistory) n.id: n};
        final enabled = prefs.getBool('pref_notifications') ?? true;
        final bool isFirstRunDone = prefs.getBool('notifications_first_run_completed') ?? false;

        for (final item in remoteList) {
          final id = item['id']?.toString() ?? '';
          final title = item['title']?.toString() ?? '';
          final body = item['body']?.toString() ?? '';
          final deepLink = item['deepLink']?.toString();
          final timestamp = item['timestamp']?.toString() ?? 'Recent';

          if (id.isEmpty || _isLegacyOrCorrupt(id, title)) continue;

          // ❌ If the user swiped away/deleted this notification, NEVER bring it back!
          if (_deletedNotifIds.contains(id)) continue;

          // ✅ BULLETPROOF: On app launch or initial sync, mark all existing historical
          // notifications as alerted quietly so that NO POPUPS/BANNERS occur when opening the app!
          if (!_hasInitialSynced || !isFirstRunDone) {
            _alertedNotifIds.add(id);
          } else {
            // Trigger local system banner & sound ONLY for genuine NEW broadcasts that arrive WHILE app is open/polling
            if (!_alertedNotifIds.contains(id)) {
              _alertedNotifIds.add(id);
              updated = true;

              if (enabled) {
                final notifId = (id.hashCode.abs()) % 2147483647;
                const AndroidNotificationDetails androidDetails = AndroidNotificationDetails(
                  channelId,
                  channelName,
                  channelDescription: _kChannelDesc,
                  importance: Importance.max,
                  priority: Priority.high,
                  showWhen: true,
                  playSound: true,
                  sound: RawResourceAndroidNotificationSound(soundResourceName),
                  icon: '@mipmap/ic_notification',
                  enableVibration: true,
                  enableLights: true,
                  visibility: NotificationVisibility.public,
                );

                await _notificationsPlugin.show(
                  id: notifId,
                  title: title,
                  body: body,
                  notificationDetails: const NotificationDetails(android: androidDetails),
                  payload: deepLink,
                );
              }
            }
          }

          // Check if already in history
          if (existingMap.containsKey(id)) {
            // If already in history, preserve read state! If user read it, ensure it stays read!
            final existing = existingMap[id]!;
            if (_readNotifIds.contains(id) && !existing.isRead) {
              existing.isRead = true;
              updated = true;
            }
          } else {
            // New notification from server
            final bool isRead = _readNotifIds.contains(id);
            final notifObj = AppNotification(
              id: id,
              title: title,
              body: body,
              timestamp: timestamp,
              deepLink: deepLink,
              isRead: isRead,
            );
            _notificationsHistory.insert(0, notifObj);
            existingMap[id] = notifObj;
            updated = true;
          }
        }

        _hasInitialSynced = true;
        await prefs.setBool('notifications_first_run_completed', true);
        await prefs.setStringList('alerted_notification_ids', _alertedNotifIds.toList());

        if (updated) {
          _notifyListeners();
          await _persistNotifications();
        }
      }
    } catch (e) {
      debugPrint('Remote notification sync note (offline or server unreachable): $e');
    }
  }

  Future<void> _initializeFirebaseMessaging() async {
    try {
      final messaging = FirebaseMessaging.instance;

      // Request permissions (alert, badge, sound)
      final settings = await messaging.requestPermission(
        alert: true,
        badge: true,
        sound: true,
        provisional: false,
      );
      debugPrint('FCM Authorization status: ${settings.authorizationStatus}');

      // Enable foreground notification presentation with sound
      await messaging.setForegroundNotificationPresentationOptions(
        alert: true,
        badge: true,
        sound: true,
      );

      // Subscribe to topics for broadcast alerts (delivers reliably when app is killed/closed)
      try {
        await Future.wait([
          messaging.subscribeToTopic('all_students'),
          messaging.subscribeToTopic('all'),
          messaging.subscribeToTopic('updates'),
          messaging.subscribeToTopic('general'),
          messaging.subscribeToTopic('announcements'),
        ]).timeout(const Duration(milliseconds: 1500));
      } catch (e) {
        debugPrint('FCM Topic subscribe skipped/offline: $e');
      }

      // Fetch FCM Token safely with timeout
      try {
        _fcmToken = await messaging.getToken().timeout(const Duration(milliseconds: 1500));
        debugPrint('FCM Device Registration Token: $_fcmToken');
      } catch (e) {
        debugPrint('FCM Token get skipped/offline: $e');
      }

      // Listen for token refreshes
      messaging.onTokenRefresh.listen((token) {
        _fcmToken = token;
        debugPrint('FCM Token Refreshed: $token');
      });

      // Foreground message listener: show custom local notification with custom sound
      FirebaseMessaging.onMessage.listen((RemoteMessage message) {
        debugPrint('FCM Foreground message: ${message.notification?.title ?? message.data["title"]}');
        final title = message.notification?.title ?? message.data['title'] ?? 'PharmaCode Update';
        final body = message.notification?.body ?? message.data['body'] ?? '';
        final payload = message.data['deepLink'] ?? message.data['route'];

        showNotification(
          title: title,
          body: body,
          payload: payload,
        );
      });

      // Background notification tap handler
      FirebaseMessaging.onMessageOpenedApp.listen((RemoteMessage message) {
        debugPrint('FCM message opened app: ${message.data}');
        dispatchDeepLink(
          message.data['deepLink']?.toString() ?? message.data['route']?.toString(),
        );
      });

      // Terminated / Killed app notification tap handler
      final initialMessage = await messaging.getInitialMessage();
      if (initialMessage != null) {
        debugPrint('FCM App opened from terminated state: ${initialMessage.data}');
        dispatchDeepLink(
          initialMessage.data['deepLink']?.toString() ?? initialMessage.data['route']?.toString(),
        );
      }
    } catch (e) {
      debugPrint('FCM Setup info (offline/unsupported platform): $e');
    }
  }

  Future<void> reloadNotifications() async {
    await _loadStoredNotifications();
  }

  Future<void> _loadStoredNotifications() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final alerted = prefs.getStringList('alerted_notification_ids');
      if (alerted != null) {
        _alertedNotifIds.addAll(alerted);
      }
      final readIds = prefs.getStringList('read_notification_ids');
      if (readIds != null) {
        _readNotifIds.addAll(readIds);
      }
      final deletedIds = prefs.getStringList('deleted_notification_ids');
      if (deletedIds != null) {
        _deletedNotifIds.addAll(deletedIds);
      }

      final storedJson = prefs.getString('saved_notifications');
      _notificationsHistory.clear();
      final existingIds = <String>{};
      if (storedJson != null) {
        final List<dynamic> list = jsonDecode(storedJson);
        for (final item in list) {
          final n = AppNotification.fromMap(item as Map<String, dynamic>);
          // Purge legacy/corrupt ?? notifications and user-deleted notifications
          if (_deletedNotifIds.contains(n.id) || _isLegacyOrCorrupt(n.id, n.title)) {
            continue;
          }
          // If user marked as read, guarantee isRead = true
          if (_readNotifIds.contains(n.id)) {
            n.isRead = true;
          }
          _notificationsHistory.add(n);
          existingIds.add(n.id);
        }
      }

      // Promote any scheduled offline notifications whose fire time has already passed
      final schedRaw = prefs.getString('scheduled_notification_records');
      if (schedRaw != null) {
        final nowMs = DateTime.now().millisecondsSinceEpoch;
        final List<dynamic> schedList = jsonDecode(schedRaw);
        bool promoted = false;
        for (final r in schedList) {
          if (r is! Map) continue;
          final id = r['id']?.toString() ?? '';
          final fireAtMs = (r['fireAtMs'] as num?)?.toInt() ?? 0;
          if (id.isEmpty || fireAtMs == 0 || fireAtMs > nowMs) continue;
          if (_deletedNotifIds.contains(id) || existingIds.contains(id)) continue;

          _notificationsHistory.insert(
            0,
            AppNotification(
              id: id,
              title: r['title']?.toString() ?? 'PharmaCode Study Alert',
              body: r['body']?.toString() ?? '',
              timestamp: _formatRelativeTime(fireAtMs),
              deepLink: r['deepLink']?.toString(),
              isRead: _readNotifIds.contains(id),
            ),
          );
          existingIds.add(id);
          promoted = true;
        }
        if (promoted) {
          await _persistNotifications();
        }
      }
    } catch (e) {
      debugPrint('Error loading saved notifications: $e');
    } finally {
      _notifyListeners();
    }
  }

  Future<void> _persistNotifications() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final jsonString = jsonEncode(
        _notificationsHistory.map((n) => n.toMap()).toList(),
      );
      await prefs.setString('saved_notifications', jsonString);
    } catch (e) {
      debugPrint('Error persisting notifications: $e');
    }
  }

  Future<void> setNotificationsEnabled(bool enabled) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('pref_notifications', enabled);

    try {
      final messaging = FirebaseMessaging.instance;
      const topics = ['all_students', 'all', 'updates', 'general', 'announcements'];
      if (enabled) {
        for (final topic in topics) {
          await messaging.subscribeToTopic(topic);
        }
      } else {
        for (final topic in topics) {
          await messaging.unsubscribeFromTopic(topic);
        }
        await _notificationsPlugin.cancelAll();
      }
    } catch (e) {
      debugPrint('Error updating FCM topic subscriptions: $e');
    }
  }

  static Future<bool> areNotificationsEnabled() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      return prefs.getBool('pref_notifications') ?? true;
    } catch (_) {
      return true;
    }
  }

  Future<void> markAllAsRead() async {
    await ensureInitialized();
    for (var n in _notificationsHistory) {
      n.isRead = true;
      _readNotifIds.add(n.id);
    }
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setStringList('read_notification_ids', _readNotifIds.toList());
    } catch (_) {}
    _notifyListeners();
    await _persistNotifications();
  }

  Future<void> markAsRead(String id) async {
    await ensureInitialized();
    final index = _notificationsHistory.indexWhere((n) => n.id == id);
    if (index != -1) {
      _notificationsHistory[index].isRead = true;
      _readNotifIds.add(id);
      try {
        final prefs = await SharedPreferences.getInstance();
        await prefs.setStringList('read_notification_ids', _readNotifIds.toList());
      } catch (_) {}
      _notifyListeners();
      await _persistNotifications();
    }
  }

  /// Deletes a notification (swipe-to-dismiss) and permanently records it so it never reappears
  Future<void> deleteNotification(String id) async {
    await ensureInitialized();
    _notificationsHistory.removeWhere((n) => n.id == id);
    _deletedNotifIds.add(id);
    _readNotifIds.remove(id);

    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setStringList('deleted_notification_ids', _deletedNotifIds.toList());
    } catch (_) {}
    _notifyListeners();
    await _persistNotifications();
  }

  /// Shows a local notification immediately AND adds it to in-app notification center.
  Future<void> showNotification({
    required String title,
    required String body,
    String? payload,
  }) async {
    final notif = AppNotification(
      id: 'notif-${DateTime.now().millisecondsSinceEpoch}',
      title: title,
      body: body,
      timestamp: 'Just now',
      deepLink: payload,
      isRead: false,
    );

    _notificationsHistory.insert(0, notif);
    _updateUnreadCount();
    await _persistNotifications();

    final enabled = await areNotificationsEnabled();
    if (!enabled) {
      debugPrint('Local notification sound/alert suppressed because user disabled notifications.');
      return;
    }

    // ✅ Unique ID using microseconds to prevent collision / suppression
    final notifId =
        (DateTime.now().microsecondsSinceEpoch ~/ 100) % 2147483647;

    const AndroidNotificationDetails androidDetails = AndroidNotificationDetails(
      channelId,
      channelName,
      channelDescription: _kChannelDesc,
      importance: Importance.max,
      priority: Priority.high,
      showWhen: true,
      playSound: true,
      sound: RawResourceAndroidNotificationSound(soundResourceName),
      icon: '@mipmap/ic_notification',
      enableVibration: true,
      enableLights: true,
      visibility: NotificationVisibility.public,
    );

    const NotificationDetails platformDetails = NotificationDetails(
      android: androidDetails,
    );

    try {
      await _notificationsPlugin.show(
        id: notifId,
        title: title,
        body: body,
        notificationDetails: platformDetails,
        payload: payload,
      );
    } catch (e) {
      debugPrint('Local notification display error: $e');
    }
  }

  /// Triggers an immediate test notification visible in Android notification panel.
  Future<void> triggerTestNotification() async {
    await showNotification(
      title: '🎉 PharmaCode Live Alert!',
      body: 'Realtime notifications are working! Custom chime sound active.',
      payload: '/notes',
    );
  }

  /// ✅ Schedules a notification using Android AlarmManager via zonedSchedule.
  /// Works even when app is completely closed / killed.
  /// [seconds] = delay before notification fires (e.g. 10 = 10 seconds from now)
  Future<void> scheduleDelayedTestNotification(int seconds, {
    String title = '🔔 PharmaCode Scheduled Alert!',
    String body = 'Yeh notification app band hone ke baad bhi aayi!',
    String? payload,
  }) async {
    try {
      // Ensure timezone is initialized
      tz.initializeTimeZones();
      final scheduledTime = tz.TZDateTime.now(tz.local).add(
        Duration(seconds: seconds),
      );

      final notifId =
          (DateTime.now().microsecondsSinceEpoch ~/ 100) % 2147483647;

      const AndroidNotificationDetails androidDetails =
          AndroidNotificationDetails(
        channelId,
        channelName,
        channelDescription: _kChannelDesc,
        importance: Importance.max,
        priority: Priority.high,
        playSound: true,
        sound: RawResourceAndroidNotificationSound(soundResourceName),
        icon: '@mipmap/ic_notification',
        enableVibration: true,
        enableLights: true,
        visibility: NotificationVisibility.public,
      );

      await _notificationsPlugin.zonedSchedule(
        id: notifId,
        title: title,
        body: body,
        scheduledDate: scheduledTime,
        notificationDetails: const NotificationDetails(android: androidDetails),
        payload: payload,
        androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
      );

      final notif = AppNotification(
        id: 'notif-${DateTime.now().millisecondsSinceEpoch}',
        title: title,
        body: body,
        timestamp: 'Just now',
        deepLink: payload,
        isRead: false,
      );
      _notificationsHistory.insert(0, notif);
      _updateUnreadCount();
      await _persistNotifications();

      debugPrint(
          'Notification scheduled at $scheduledTime (in $seconds seconds)');
    } catch (e) {
      debugPrint('Schedule notification error: $e');
    }
  }
}


// ─── TOP-LEVEL background tap callback ───────────────────────────────────────
/// Must be a top-level function annotated with @pragma for background isolate.
@pragma('vm:entry-point')
void _onBackgroundNotificationTapped(NotificationResponse details) {
  debugPrint('Background notification tapped: ${details.payload}');
}

