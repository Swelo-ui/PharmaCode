import 'dart:async';
import 'dart:convert';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:http/http.dart' as http;
import 'package:in_app_purchase/in_app_purchase.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../constants/api_constants.dart';
import '../../services/app_comments_service.dart';
import '../../services/auth_service.dart';

/// Predefined Google Play One-Time Product IDs for PharmaCode Pre-Booking & VIP Access
class PlayProducts {
  /// Primary One-Time Product ID to create in Google Play Console (₹499)
  static const String vipPreBook499 = 'pharmacode_prebook_vip_499';
  static const String vipPreBook499Alias = 'vip_prebook_499';

  /// Compatible Aliases (supports ₹199 legacy and all previous iterations)
  static const String vipPreBook = 'pharmacode_prebook_vip_199';
  static const String vipPreBookAlias = 'vip_prebook_199';
  static const String vipLegacy = 'pdf_vip_all_access';

  /// Premium Individual Guides
  static const String guidePvInterview = 'guide_pv_interview_49';
  static const String guideRaDossier = 'guide_ra_dossier_99';
  static const String guidePharmaInterview = 'guide_pharma_interview_149';
  static const String guidePharmaInterviewAlias = 'pharma_interview_prep_149';
  static const String guideCdmManual = 'guide_cdm_manual_149';
  static const String guideCdmManualAlias = 'cdm_training_manual_149';
  static const String guideQaQmsMastery = 'guide_qa_qms_199';
  static const String guideQaQmsMasteryAlias = 'qa_qms_mastery_199';
  static const String guideUvSpectroscopy89 = 'guide_uv_spectroscopy_89';
  static const String guideUvSpectroscopy89Alias = 'uv_spectroscopy_manual_89';

  /// Review-Unlocked Community Guide (not a Play IAP SKU)
  static const String guideGpatPharmacologyReview = 'guide_gpat_pharmacology_review';

  static const Set<String> defaultProducts = {
    vipPreBook499,
    vipPreBook499Alias,
    vipPreBook,
    vipPreBookAlias,
    vipLegacy,
    guidePvInterview,
    guideRaDossier,
    guidePharmaInterview,
    guidePharmaInterviewAlias,
    guideCdmManual,
    guideCdmManualAlias,
    guideQaQmsMastery,
    guideQaQmsMasteryAlias,
    guideUvSpectroscopy89,
    guideUvSpectroscopy89Alias,
  };
}

/// Feature details for the ₹499 Pre-Booking study pass
class PreBookPlanInfo {
  final String id;
  final String title;
  final String subtitle;
  final String defaultPrice;
  final String originalPrice;
  final String discountTag;
  final List<String> bulletPoints;

  const PreBookPlanInfo({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.defaultPrice,
    required this.originalPrice,
    required this.discountTag,
    required this.bulletPoints,
  });
}

class InAppPurchaseService {
  static final InAppPurchaseService _instance = InAppPurchaseService._internal();
  factory InAppPurchaseService() => _instance;
  static InAppPurchaseService get instance => _instance;

  InAppPurchaseService._internal();

  static String _userPrefKey(String userId) => 'pref_unlocked_products_$userId';
  static const FlutterSecureStorage _secureStorage = FlutterSecureStorage();

  final InAppPurchase _iap = InAppPurchase.instance;
  StreamSubscription<List<PurchaseDetails>>? _subscription;
  StreamSubscription<User?>? _authSubscription;

  bool _isAvailable = false;
  bool get isAvailable => _isAvailable;
  Future<void>? _initFuture;
  int _activeStreamVerifications = 0;
  bool _sawStreamPurchaseInRestore = false;

  final Map<String, ProductDetails> _products = {};
  Map<String, ProductDetails> get products => _products;

  final Set<String> _dynamicProductIds = {};

  final ValueNotifier<Set<String>> unlockedNotifier = ValueNotifier<Set<String>>({});
  final ValueNotifier<bool> isPurchasingNotifier = ValueNotifier<bool>(false);
  final ValueNotifier<String?> purchaseStatusMessage = ValueNotifier<String?>(null);

  Set<String> get unlockedProducts => unlockedNotifier.value;

  /// Called on user sign out to ensure zero cross-account entitlement leakage (Classplus / PW standard)
  void onUserLoggedOut() {
    unlockedNotifier.value = {};
    debugPrint('[InAppPurchaseService] onUserLoggedOut: Entitlements wiped from memory.');
  }

  /// Check whether the user has unlocked the VIP Pre-Booking Study Pass (All Access)
  bool get isVipUnlocked {
    return unlockedProducts.contains(PlayProducts.vipPreBook499) ||
        unlockedProducts.contains(PlayProducts.vipPreBook499Alias) ||
        unlockedProducts.contains(PlayProducts.vipPreBook) ||
        unlockedProducts.contains(PlayProducts.vipPreBookAlias) ||
        unlockedProducts.contains(PlayProducts.vipLegacy);
  }

  /// Official Pre-Booking Plan details
  static const PreBookPlanInfo preBookPlan = PreBookPlanInfo(
    id: PlayProducts.vipPreBook499,
    title: 'PharmaCode VIP Study Pass',
    subtitle: '100% Ad-Free learning + All present & future semester notes + Real-time WhatsApp & Email support',
    defaultPrice: '₹499',
    originalPrice: '₹1,999',
    discountTag: '75% OFF · Lifetime Pass',
    bulletPoints: [
      '100% Ad-Free Experience (Zero Banners, Popups, or Interruptions across Entire App)',
      'Automatically Unlocks PV Guide (₹49), RA Guide (₹99), Interview Prep Kit (₹149), CDM Manual (₹149) & QA & QMS Kit (₹199) FREE',
      'All Future Semester Notes & PDFs Free (Zero extra charges forever)',
      'Unit-Wise PCI NEP 2020 Study Guides & Rapid Revision Flowcharts',
      'Real-Time 1-on-1 Student Doubt Support on WhatsApp & Email',
      'GPAT & NIPER Formula Kits & Solved Previous Years Questions',
      'Offline High-Resolution In-App PDF Reader Access',
      'Lifetime Google Play Activation on all your Android devices',
    ],
  );

  /// Register custom product IDs (e.g. from remote PDF items)
  void registerProductIds(Iterable<String> ids) {
    for (final id in ids) {
      if (id.trim().isNotEmpty) {
        _dynamicProductIds.add(id.trim());
      }
    }
  }

  /// Initialize the Billing client and listen for purchase stream events
  Future<void> init() {
    return _initFuture ??= _performInit();
  }

  Future<void> _performInit() async {
    await _loadPersistedPurchases();
    await AppCommentsService.instance.loadReviewUnlockStatus();

    // Isolated per-user entitlement lifecycle (PhysicsWallah / Classplus multi-account standard)
    _authSubscription?.cancel();
    _authSubscription = FirebaseAuth.instance.authStateChanges().listen((User? user) async {
      if (user == null) {
        // User logged out: immediately wipe all in-memory entitlements
        unlockedNotifier.value = {};
        debugPrint('[InAppPurchaseService] User logged out -> Entitlements cleared.');
      } else {
        // User logged in: load user's isolated local cache & sync from backend
        await _loadUserPurchases(user.uid);
        unawaited(syncUserEntitlements(user.uid, email: user.email));
        debugPrint('[InAppPurchaseService] User logged in (${user.uid}) -> Entitlements loaded.');
      }
    });

    try {
      _isAvailable = await _iap.isAvailable();
    } catch (e) {
      debugPrint('[InAppPurchaseService] Billing availability check failed: $e');
      _isAvailable = false;
    }

    _subscription?.cancel();
    _subscription = _iap.purchaseStream.listen(
      _onPurchaseUpdate,
      onDone: () => _subscription?.cancel(),
      onError: (error) {
        debugPrint('[InAppPurchaseService] PurchaseStream error: $error');
        purchaseStatusMessage.value = 'Billing Error: $error';
        isPurchasingNotifier.value = false;
      },
    );

    if (_isAvailable) {
      await loadProducts();
    }

    // Auto-sync with cloud if user is logged in
    final currentUser = AuthService().currentUser;
    if (currentUser != null) {
      unawaited(syncUserEntitlements(currentUser.uid, email: currentUser.email));
    }
  }

  /// Query product details from Google Play Console
  Future<void> loadProducts() async {
    try {
      final Set<String> allQueryIds = {
        ...PlayProducts.defaultProducts,
        ..._dynamicProductIds,
      };

      final ProductDetailsResponse response = await _iap.queryProductDetails(allQueryIds);
      if (response.error != null) {
        debugPrint('[InAppPurchaseService] queryProductDetails error: ${response.error!.message}');
      }
      for (final product in response.productDetails) {
        _products[product.id] = product;
      }
      debugPrint('[InAppPurchaseService] Loaded ${_products.length} products from Google Play.');
    } catch (e) {
      debugPrint('[InAppPurchaseService] Failed to load products: $e');
    }
  }

  static const Map<String, Set<String>> _productAliases = {
    PlayProducts.guidePharmaInterview: {
      PlayProducts.guidePharmaInterview,
      PlayProducts.guidePharmaInterviewAlias,
    },
    PlayProducts.guidePharmaInterviewAlias: {
      PlayProducts.guidePharmaInterview,
      PlayProducts.guidePharmaInterviewAlias,
    },
    PlayProducts.guideCdmManual: {
      PlayProducts.guideCdmManual,
      PlayProducts.guideCdmManualAlias,
    },
    PlayProducts.guideCdmManualAlias: {
      PlayProducts.guideCdmManual,
      PlayProducts.guideCdmManualAlias,
    },
    PlayProducts.guideQaQmsMastery: {
      PlayProducts.guideQaQmsMastery,
      PlayProducts.guideQaQmsMasteryAlias,
    },
    PlayProducts.guideQaQmsMasteryAlias: {
      PlayProducts.guideQaQmsMastery,
      PlayProducts.guideQaQmsMasteryAlias,
    },
    PlayProducts.guideUvSpectroscopy89: {
      PlayProducts.guideUvSpectroscopy89,
      PlayProducts.guideUvSpectroscopy89Alias,
    },
    PlayProducts.guideUvSpectroscopy89Alias: {
      PlayProducts.guideUvSpectroscopy89,
      PlayProducts.guideUvSpectroscopy89Alias,
    },
  };

  /// Check whether a given product or guide is unlocked (resolving aliases)
  bool isUnlocked(String? productId) {
    if (isVipUnlocked) return true;
    if (productId == null || productId.trim().isEmpty) return false;
    final cleanId = productId.trim();
    if (cleanId == PlayProducts.guideGpatPharmacologyReview ||
        cleanId == 'pdf-gpat-pharmacology-kit') {
      return AppCommentsService.instance.hasSubmittedReview ||
          unlockedProducts.contains(cleanId);
    }
    if (unlockedProducts.contains(cleanId)) return true;
    final aliases = _productAliases[cleanId];
    if (aliases != null && aliases.any(unlockedProducts.contains)) {
      return true;
    }
    return false;
  }

  /// Fetch localized price string (e.g. "₹499.00" or fallback)
  String getProductPrice(String productId, {String? fallback}) {
    final product = _products[productId];
    if (product != null && product.price.isNotEmpty) {
      return product.price;
    }
    if (fallback != null) return fallback;
    if (productId == PlayProducts.guidePvInterview) return '₹49';
    if (productId == PlayProducts.guideRaDossier) return '₹99';
    if (productId == PlayProducts.guidePharmaInterview || productId == PlayProducts.guidePharmaInterviewAlias) return '₹149';
    if (productId == PlayProducts.guideCdmManual || productId == PlayProducts.guideCdmManualAlias) return '₹149';
    if (productId == PlayProducts.guideQaQmsMastery || productId == PlayProducts.guideQaQmsMasteryAlias) return '₹199';
    if (productId == PlayProducts.guideUvSpectroscopy89 || productId == PlayProducts.guideUvSpectroscopy89Alias) return '₹89';
    if (productId == PlayProducts.guideGpatPharmacologyReview) return 'FREE (Review)';
    return '₹499';
  }

  /// Launch Google Play purchase flow for Pre-Booking VIP Pass
  Future<bool> buyPreBookVipPass() async {
    if (_products.containsKey(PlayProducts.vipPreBook499)) {
      return buyProductById(PlayProducts.vipPreBook499);
    }
    return buyProductById(PlayProducts.vipPreBook);
  }

  /// Launch purchase flow by product ID
  Future<bool> buyProductById(String productId) async {
    isPurchasingNotifier.value = true;
    purchaseStatusMessage.value = 'Connecting to Google Play...';

    ProductDetails? target = _products[productId];

    if (target == null) {
      registerProductIds([productId]);
      await loadProducts();
      target = _products[productId];
    }

    if (target == null) {
      isPurchasingNotifier.value = false;
      purchaseStatusMessage.value =
          'Google Play product ($productId) is syncing. Please ensure your Play Store account is active.';
      return false;
    }

    try {
      final PurchaseParam purchaseParam = PurchaseParam(productDetails: target);
      final started = await _iap.buyNonConsumable(purchaseParam: purchaseParam);
      if (!started) {
        isPurchasingNotifier.value = false;
      }
      return started;
    } catch (e) {
      isPurchasingNotifier.value = false;
      purchaseStatusMessage.value = 'Failed to initiate Google Play checkout: $e';
      return false;
    }
  }

  /// Restore previous purchases (Google Play policy requirement)
  Future<void> restorePurchases() async {
    final beforeCount = unlockedNotifier.value.length;
    _sawStreamPurchaseInRestore = false;
    try {
      isPurchasingNotifier.value = true;
      purchaseStatusMessage.value = 'Restoring previous purchases from Google Play...';
      await _iap.restorePurchases();

      final currentUser = AuthService().currentUser;
      if (currentUser != null) {
        await syncUserEntitlements(currentUser.uid, email: currentUser.email);
      }

      if (_activeStreamVerifications == 0) {
        isPurchasingNotifier.value = false;
        if (!_sawStreamPurchaseInRestore) {
          purchaseStatusMessage.value = unlockedNotifier.value.length > beforeCount
              ? 'Purchases restored from your account!'
              : 'No active purchases found on this Google Play account. Please check that Play Store is signed in with the purchasing Gmail.';
        }
      }
    } catch (e) {
      isPurchasingNotifier.value = false;
      purchaseStatusMessage.value = 'Failed to restore purchases: $e';
    }
  }

  String _formatBillingError(IAPError? error) {
    final raw = (error?.message ?? '').toLowerCase();
    if (raw.contains('itemalreadyowned') || raw.contains('already owned')) {
      return 'You already own this item on Google Play! Tap "Restore Purchases" to unlock it.';
    }
    if (raw.contains('usercanceled') || raw.contains('cancel')) {
      return 'Payment cancelled.';
    }
    if (raw.contains('developererror')) {
      return 'Google Play Billing is unavailable for this app build. Please install or update from Google Play Store.';
    }
    if (raw.contains('serviceunavailable') || raw.contains('network')) {
      return 'Google Play Store is temporarily unavailable. Please check your internet and try again.';
    }
    if (raw.contains('itemunavailable')) {
      return 'This item is currently unavailable on Google Play Store.';
    }
    if (error?.message != null && error!.message.trim().isNotEmpty && !raw.startsWith('billingresponse.')) {
      return error.message;
    }
    return 'Payment could not be completed. Please try again.';
  }

  /// Handle incoming purchase stream updates
  Future<void> _onPurchaseUpdate(List<PurchaseDetails> purchaseDetailsList) async {
    if (purchaseDetailsList.isNotEmpty) {
      _sawStreamPurchaseInRestore = true;
    }
    for (final purchase in purchaseDetailsList) {
      debugPrint('[InAppPurchaseService] Purchase update: ${purchase.productID} -> ${purchase.status}');

      switch (purchase.status) {
        case PurchaseStatus.pending:
          isPurchasingNotifier.value = true;
          purchaseStatusMessage.value = 'Processing payment with Google Play...';
          break;

        case PurchaseStatus.purchased:
        case PurchaseStatus.restored:
          _activeStreamVerifications++;
          isPurchasingNotifier.value = true;
          purchaseStatusMessage.value = 'Verifying purchase security with server...';
          try {
            final verified = await _verifyPurchaseWithBackend(purchase);
            if (verified) {
              await _deliverProduct(purchase.productID);
              purchaseStatusMessage.value = purchase.status == PurchaseStatus.restored
                  ? 'VIP Purchase restored & verified successfully!'
                  : 'Payment verified! Premium access unlocked!';
              if (purchase.pendingCompletePurchase) {
                await _iap.completePurchase(purchase);
              }
            } else {
              // Anti-Theft & Refund Protection:
              // DO NOT deliver or acknowledge on Google Play when verification fails.
              debugPrint('[InAppPurchaseService] Purchase delivery BLOCKED: verification failed or token claimed by another account.');
            }
          } finally {
            _activeStreamVerifications--;
            if (_activeStreamVerifications == 0) {
              isPurchasingNotifier.value = false;
            }
          }
          break;

        case PurchaseStatus.error:
          isPurchasingNotifier.value = false;
          purchaseStatusMessage.value = _formatBillingError(purchase.error);
          if (purchase.pendingCompletePurchase) {
            await _iap.completePurchase(purchase);
          }
          break;

        case PurchaseStatus.canceled:
          isPurchasingNotifier.value = false;
          purchaseStatusMessage.value = 'Payment cancelled.';
          if (purchase.pendingCompletePurchase) {
            await _iap.completePurchase(purchase);
          }
          break;
      }
    }
  }

  /// Cryptographic Server-Side Verification (Zero-Trust) with resilient retry
  Future<bool> _verifyPurchaseWithBackend(PurchaseDetails purchase) async {
    final user = AuthService().currentUser;
    final userId = user?.uid ?? '';
    final userEmail = user?.email ?? '';

    if (userId.isEmpty) {
      purchaseStatusMessage.value = 'Please sign in to PharmaCode to link and activate your purchase.';
      return false;
    }

    int attempts = 0;
    while (attempts < 3) {
      attempts++;
      try {
        final uri = Uri.parse(ApiConstants.purchaseVerifyUrl);
        final res = await http
            .post(
              uri,
              headers: {'Content-Type': 'application/json'},
              body: jsonEncode({
                'userId': userId,
                'email': userEmail,
                'productId': purchase.productID,
                'purchaseToken': purchase.verificationData.serverVerificationData,
                'orderId': purchase.purchaseID,
                'packageName': 'com.pharmacode.bpharm',
                'deviceInfo': 'Android ${userEmail.isNotEmpty ? userEmail : userId}',
              }),
            )
            .timeout(const Duration(seconds: 10));

        if (res.statusCode == 200) {
          final data = jsonDecode(res.body);
          if (data['success'] == true) {
            return true;
          } else {
            purchaseStatusMessage.value = data['error'] ?? 'Purchase verification failed.';
            return false;
          }
        } else {
          try {
            final data = jsonDecode(res.body);
            purchaseStatusMessage.value = data['error'] ?? 'Verification rejected by server.';
          } catch (_) {
            purchaseStatusMessage.value = 'Server error verifying purchase.';
          }
          return false;
        }
      } catch (e) {
        debugPrint('[InAppPurchaseService] Verification attempt $attempts failed: $e');
        if (attempts < 3) {
          await Future.delayed(Duration(milliseconds: attempts * 800));
        }
      }
    }

    // If all network attempts fail, fallback ONLY to previously verified secure cache for this exact user
    try {
      final cached = await _secureStorage.read(key: 'entitlement_${userId}_${purchase.productID}');
      return cached != null;
    } catch (_) {
      return false;
    }
  }

  /// Sync user entitlements from backend database
  Future<void> syncUserEntitlements(String userId, {String? email}) async {
    if (userId.trim().isEmpty) return;
    try {
      final user = AuthService().currentUser;
      final targetEmail = email ?? user?.email;
      final emailParam = (targetEmail != null && targetEmail.isNotEmpty)
          ? '&email=${Uri.encodeComponent(targetEmail)}'
          : '';
      final uri = Uri.parse(
          '${ApiConstants.purchaseEntitlementsUrl}?userId=${Uri.encodeComponent(userId)}$emailParam');
      final res = await http.get(uri).timeout(const Duration(seconds: 8));
      if (res.statusCode == 200) {
        final data = jsonDecode(res.body);
        if (data['success'] == true && data['productIds'] is List) {
          final List<dynamic> ids = data['productIds'];
          final updated = Set<String>.from(unlockedNotifier.value);
          for (final id in ids) {
            updated.add(id.toString());
          }
          unlockedNotifier.value = updated;

          final prefs = await SharedPreferences.getInstance();
          await prefs.setStringList(_userPrefKey(userId), updated.toList());
          try {
            await _secureStorage.write(key: 'user_entitlements_$userId', value: jsonEncode(ids));
          } catch (_) {}
        }
      }

      // Secondary Realtime Cloud Sync via Firebase RTDB (Zero-latency fallback)
      if (user != null) {
        try {
          final idToken = await user.getIdToken();
          final rtdbUri = Uri.parse(
              'https://pharmacode-f95c9-default-rtdb.asia-southeast1.firebasedatabase.app/users/${user.uid}/entitlements.json?auth=$idToken');
          final rtdbRes = await http.get(rtdbUri).timeout(const Duration(seconds: 4));
          if (rtdbRes.statusCode == 200 && rtdbRes.body != 'null') {
            final dynamic rtdbData = jsonDecode(rtdbRes.body);
            if (rtdbData is List) {
              final updated = Set<String>.from(unlockedNotifier.value);
              for (final id in rtdbData) {
                updated.add(id.toString());
              }
              unlockedNotifier.value = updated;
              final prefs = await SharedPreferences.getInstance();
              await prefs.setStringList(_userPrefKey(userId), updated.toList());
            }
          }
        } catch (_) {}
      }
    } catch (e) {
      debugPrint('[InAppPurchaseService] Error syncing entitlements: $e');
    }
  }

  /// Mark product as unlocked in persistent state and notify UI
  Future<void> _deliverProduct(String productId, {String? userId}) async {
    final user = AuthService().currentUser;
    final targetUserId = userId ?? user?.uid;

    final updated = Set<String>.from(unlockedNotifier.value)..add(productId);
    unlockedNotifier.value = updated;

    if (targetUserId != null && targetUserId.isNotEmpty) {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setStringList(_userPrefKey(targetUserId), updated.toList());
      try {
        await _secureStorage.write(
          key: 'entitlement_${targetUserId}_$productId',
          value: DateTime.now().toIso8601String(),
        );
      } catch (_) {}

      // Persist to user's private Firebase RTDB node
      if (user != null && user.uid == targetUserId) {
        try {
          final idToken = await user.getIdToken();
          final rtdbUri = Uri.parse(
              'https://pharmacode-f95c9-default-rtdb.asia-southeast1.firebasedatabase.app/users/${user.uid}/entitlements.json?auth=$idToken');
          await http.put(
            rtdbUri,
            headers: {'Content-Type': 'application/json'},
            body: jsonEncode(updated.toList()),
          ).timeout(const Duration(seconds: 4));
        } catch (_) {}
      }
    }
  }

  /// Instant developer simulation for testing without Google Play Console wait (Debug Only)
  Future<void> simulateUnlockForTesting([String? productId]) async {
    if (!kDebugMode) return;
    final id = productId ?? PlayProducts.vipPreBook;
    await _deliverProduct(id);
    purchaseStatusMessage.value = 'Test Simulation: Product ($id) unlocked!';
  }

  /// Developer Test Toggle: Quickly test VIP unlock/lock on device without Google Play billing (Debug Only)
  Future<bool> toggleVipForTesting() async {
    if (!kDebugMode) return isVipUnlocked;
    String userId = 'test_user';
    try {
      final user = AuthService().currentUser;
      if (user != null && user.uid.isNotEmpty) {
        userId = user.uid;
      }
    } catch (_) {}

    final isCurrentlyVip = isVipUnlocked;

    if (isCurrentlyVip) {
      // Lock VIP
      final updated = Set<String>.from(unlockedNotifier.value)
        ..remove(PlayProducts.vipPreBook499)
        ..remove(PlayProducts.vipPreBook499Alias)
        ..remove(PlayProducts.vipPreBook)
        ..remove(PlayProducts.vipPreBookAlias)
        ..remove(PlayProducts.vipLegacy);
      unlockedNotifier.value = updated;
      try {
        final prefs = await SharedPreferences.getInstance();
        await prefs.setStringList(_userPrefKey(userId), updated.toList());
      } catch (_) {}
      debugPrint('[InAppPurchaseService] Dev Test: VIP Locked');
      return false;
    } else {
      // Unlock VIP
      final updated = Set<String>.from(unlockedNotifier.value)
        ..add(PlayProducts.vipPreBook499)
        ..add(PlayProducts.vipPreBook);
      unlockedNotifier.value = updated;
      try {
        final prefs = await SharedPreferences.getInstance();
        await prefs.setStringList(_userPrefKey(userId), updated.toList());
      } catch (_) {}
      debugPrint('[InAppPurchaseService] Dev Test: VIP Unlocked');
      return true;
    }
  }

  /// Load persisted purchases from SharedPreferences and Secure Storage
  Future<void> _loadPersistedPurchases() async {
    try {
      final user = AuthService().currentUser;
      if (user != null) {
        await _loadUserPurchases(user.uid);
      } else {
        unlockedNotifier.value = {};
      }
    } catch (e) {
      debugPrint('[InAppPurchaseService] Error loading persisted purchases: $e');
    }
  }

  Future<void> _loadUserPurchases(String userId) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final list = prefs.getStringList(_userPrefKey(userId)) ?? [];
      unlockedNotifier.value = list.toSet();
    } catch (e) {
      debugPrint('[InAppPurchaseService] Error loading purchases for user $userId: $e');
    }
  }

  /// Dispose stream when terminating
  void dispose() {
    _subscription?.cancel();
    _authSubscription?.cancel();
    unlockedNotifier.dispose();
    isPurchasingNotifier.dispose();
    purchaseStatusMessage.dispose();
  }
}
