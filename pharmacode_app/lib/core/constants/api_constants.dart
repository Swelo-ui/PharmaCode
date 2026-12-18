/// Centralized API & Web Endpoint Constants for PharmaCode
class ApiConstants {
  ApiConstants._();

  static const String domain = 'pharmacode.in';
  static const String baseUrl = 'https://pharmacode.in';

  static const String analyticsUrl = '$baseUrl/api/admin/analytics/';
  static const String notificationsUrl = '$baseUrl/api/notifications/';
  static const String pdfsUrl = '$baseUrl/api/pdfs/';
  static const String purchaseVerifyUrl = '$baseUrl/api/purchase/verify/';
  static const String purchaseEntitlementsUrl = '$baseUrl/api/purchase/entitlements/';
  static const String websiteConfigUrl = '$baseUrl/api/website/config/';

  static String pdfDownloadUrl(String id) =>
      '$baseUrl/api/pdfs/download/?id=${Uri.encodeComponent(id)}';
}
