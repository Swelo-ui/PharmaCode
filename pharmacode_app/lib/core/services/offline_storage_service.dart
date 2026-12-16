import 'dart:convert';
import 'dart:io';
import 'dart:isolate';
import 'dart:typed_data';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'package:path_provider/path_provider.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../../services/pdf_service.dart';
import '../security/secure_doc_resolver.dart';

/// Classplus-Style Secure Offline Storage Manager
/// - Files are stored encrypted in the app-private support directory
///   organized by Semester and Subject folders (`secure_docs/sem_1/BP101T/...`).
/// - Plain PDF files are NEVER stored on external storage or public galleries.
/// - When opened, files are decrypted into ephemeral sandbox memory and cleaned up on close.
class OfflineStorageService {
  static final OfflineStorageService _instance = OfflineStorageService._internal();
  factory OfflineStorageService() => _instance;
  OfflineStorageService._internal();

  static OfflineStorageService get instance => _instance;

  static const String _prefsKey = 'offline_saved_documents_registry';

  final ValueNotifier<int> offlineCountNotifier = ValueNotifier<int>(0);

  Future<void> init() async {
    final list = await getDownloadedPdfs();
    offlineCountNotifier.value = list.length;
    await _cleanupStaleTempFiles();
  }

  /// Cleans up orphan decrypted temp view files left behind if app was killed mid-read
  Future<void> _cleanupStaleTempFiles() async {
    try {
      final tempDir = await getTemporaryDirectory();
      await for (final entity in tempDir.list(followLinks: false)) {
        if (entity is File && entity.uri.pathSegments.last.startsWith('view_') && entity.path.endsWith('.pdf')) {
          await entity.delete();
        }
      }
      final secureDir = await _getSecureDirectory();
      await for (final entity in secureDir.list(followLinks: false)) {
        if (entity is File && entity.uri.pathSegments.last.startsWith('doc_') && entity.path.endsWith('.bin')) {
          await entity.delete();
        }
      }
    } catch (_) {}
  }

  /// Fast single-pass lookup returning all offline-downloaded document IDs
  Future<Set<String>> getDownloadedPdfIds() async {
    final list = await getDownloadedPdfs();
    return list.map((e) => e.id).toSet();
  }

  Future<Directory> _getSecureDirectory() async {
    final baseDir = await getApplicationSupportDirectory();
    final secureDir = Directory('${baseDir.path}/secure_docs');
    if (!await secureDir.exists()) {
      await secureDir.create(recursive: true);
    }
    return secureDir;
  }

  String _sanitizeSegment(String input) {
    final clean = input.trim().replaceAll(RegExp(r'[^a-zA-Z0-9_-]'), '_');
    return clean.isEmpty ? 'general' : clean;
  }

  String _getEncryptedFileName(String id) {
    return 'offline_${_sanitizeSegment(id)}.enc';
  }

  /// Organized folder path inside the private sandbox:
  /// - Academic Notes -> `secure_docs/sem_<N>/<SUBJECT_CODE>/offline_<id>.enc`
  /// - Career Guides/Kits -> `secure_docs/career_kits/offline_<id>.enc`
  Future<File> _getOrganizedEncryptedFile(AdminPdfItem item, {bool createDirs = false}) async {
    final secureDir = await _getSecureDirectory();
    final isSyllabusNote = item.isSyllabusNote;
    final folderPath = isSyllabusNote
        ? '${secureDir.path}/sem_${item.semester}/${_sanitizeSegment(item.subjectCode.toUpperCase())}'
        : '${secureDir.path}/career_kits';

    if (createDirs) {
      final dir = Directory(folderPath);
      if (!await dir.exists()) {
        await dir.create(recursive: true);
      }
    }
    return File('$folderPath/${_getEncryptedFileName(item.id)}');
  }

  /// Locates an existing encrypted file across organized folders or legacy flat root.
  Future<File?> _findExistingEncryptedFile(String pdfId, {AdminPdfItem? item}) async {
    if (item != null) {
      final organized = await _getOrganizedEncryptedFile(item);
      if (await organized.exists()) return organized;
    }

    final secureDir = await _getSecureDirectory();
    final targetName = _getEncryptedFileName(pdfId);
    final legacyFile = File('${secureDir.path}/$targetName');
    if (await legacyFile.exists()) return legacyFile;

    await for (final entity in secureDir.list(recursive: true, followLinks: false)) {
      if (entity is File && entity.uri.pathSegments.isNotEmpty && entity.uri.pathSegments.last == targetName) {
        return entity;
      }
    }
    return null;
  }

  /// Checks if a PDF document is currently saved offline and valid
  Future<bool> isPdfDownloaded(String pdfId, {AdminPdfItem? item}) async {
    try {
      final file = await _findExistingEncryptedFile(pdfId, item: item);
      if (file == null || !await file.exists()) return false;

      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getString(_prefsKey);
      if (raw == null) return false;

      final List<dynamic> list = jsonDecode(raw);
      return list.any((entry) => (entry is Map) && entry['id'] == pdfId);
    } catch (_) {
      return false;
    }
  }

  /// Fetches raw PDF bytes from the secure resolved URL with real streaming progress
  Future<Uint8List> fetchPdfBytes(
    AdminPdfItem item, {
    void Function(int receivedBytes, int? totalBytes)? onProgress,
  }) async {
    final url = SecureDocResolver.resolveSecureUrl(
      item.id,
      fallbackUrl: item.url.isNotEmpty
          ? item.url
          : PdfService.instance.getTrackedDownloadUrl(item.id),
    );

    final uri = Uri.parse(url);
    final first = await _streamGet(uri, onProgress: onProgress);
    if (_isPdfBytes(first.bytes)) {
      return first.bytes;
    }

    // Handle Google Drive large-file confirmation HTML page
    final effectiveUri = first.finalUri ?? uri;
    if (effectiveUri.host.contains('drive.google.com') || effectiveUri.host.contains('docs.google.com')) {
      final html = utf8.decode(first.bytes, allowMalformed: true);
      final retryUri = _extractDriveConfirmUri(html, effectiveUri);
      if (retryUri != null) {
        final confirmRes = await _streamGet(retryUri, onProgress: onProgress);
        if (_isPdfBytes(confirmRes.bytes)) {
          return confirmRes.bytes;
        }
      }
    }

    throw Exception('Invalid PDF payload received from server.');
  }

  Future<({Uint8List bytes, Uri? finalUri})> _streamGet(
    Uri uri, {
    void Function(int receivedBytes, int? totalBytes)? onProgress,
  }) async {
    final client = http.Client();
    try {
      final request = http.Request('GET', uri);
      final response = await client.send(request).timeout(const Duration(seconds: 90));
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw Exception('Server returned status code: ${response.statusCode}');
      }

      final total = (response.contentLength != null && response.contentLength! > 0)
          ? response.contentLength
          : null;
      final builder = BytesBuilder(copy: false);
      int received = 0;

      await for (final chunk in response.stream.timeout(const Duration(seconds: 90))) {
        builder.add(chunk);
        received += chunk.length;
        onProgress?.call(received, total);
      }

      return (bytes: builder.takeBytes(), finalUri: response.request?.url);
    } finally {
      client.close();
    }
  }

  bool _isPdfBytes(Uint8List bytes) {
    if (bytes.length < 5) return false;
    // "%PDF-"
    return bytes[0] == 0x25 && bytes[1] == 0x50 && bytes[2] == 0x44 && bytes[3] == 0x46 && bytes[4] == 0x2D;
  }

  Uri? _extractDriveConfirmUri(String html, Uri originalUri) {
    final id = originalUri.queryParameters['id'];
    if (id == null || id.isEmpty) return null;

    final uuidMatch = RegExp(r'name="uuid"\s+value="([^"]+)"').firstMatch(html);
    final confirmMatch = RegExp(r'name="confirm"\s+value="([^"]+)"').firstMatch(html);
    final actionMatch = RegExp(r'action="([^"]+)"').firstMatch(html);

    final params = <String, String>{
      'id': id,
      'export': 'download',
      'confirm': confirmMatch?.group(1) ?? 't',
    };
    if (uuidMatch != null && (uuidMatch.group(1)?.isNotEmpty ?? false)) {
      params['uuid'] = uuidMatch.group(1)!;
    }

    if (actionMatch != null && (actionMatch.group(1)?.startsWith('https://') ?? false)) {
      return Uri.parse(actionMatch.group(1)!).replace(queryParameters: params);
    }
    return Uri.https('drive.usercontent.google.com', '/download', params);
  }

  /// Downloads a PDF securely and saves it encrypted into its Semester/Subject folder
  Future<bool> downloadAndSavePdfOffline(AdminPdfItem item) async {
    final bytes = await fetchPdfBytes(item);
    return savePdfOffline(item, bytes);
  }

  /// Saves raw PDF bytes encrypted in the private app sandbox
  Future<bool> savePdfOffline(AdminPdfItem item, Uint8List rawBytes) async {
    try {
      final file = await _getOrganizedEncryptedFile(item, createDirs: true);

      // 1. Scramble/encrypt bytes in a background isolate so UI stays 120fps smooth
      final encryptedBytes = await Isolate.run(() => SecureDocResolver.transformBytes(rawBytes));
      await file.writeAsBytes(encryptedBytes, flush: true);

      // Clean up legacy flat copy if migrating to organized folder
      final secureDir = await _getSecureDirectory();
      final legacyFile = File('${secureDir.path}/${_getEncryptedFileName(item.id)}');
      if (legacyFile.path != file.path && await legacyFile.exists()) {
        await legacyFile.delete();
      }

      // 2. Update metadata registry in SharedPreferences
      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getString(_prefsKey);
      final List<dynamic> list = raw != null ? jsonDecode(raw) : [];

      list.removeWhere((elem) => (elem is Map) && elem['id'] == item.id);

      final docData = item.toJson();
      docData['savedAt'] = DateTime.now().toIso8601String();
      docData['rawSizeInBytes'] = rawBytes.length;
      docData['folderPath'] = item.isSyllabusNote
          ? 'sem_${item.semester}/${_sanitizeSegment(item.subjectCode.toUpperCase())}'
          : 'career_kits';
      list.add(docData);

      await prefs.setString(_prefsKey, jsonEncode(list));
      offlineCountNotifier.value = list.length;

      return true;
    } catch (e) {
      debugPrint('Error saving PDF offline: $e');
      return false;
    }
  }

  /// Decrypts the offline document into a temporary sandbox cache for viewing.
  /// Caller must delete the returned temp file when done.
  Future<File?> getDecryptedOfflineFile(String pdfId, {AdminPdfItem? item}) async {
    try {
      final encFile = await _findExistingEncryptedFile(pdfId, item: item);
      if (encFile == null || !await encFile.exists()) return null;

      final encryptedBytes = await encFile.readAsBytes();
      final decryptedBytes = await Isolate.run(() => SecureDocResolver.transformBytes(encryptedBytes));

      final tempDir = await getTemporaryDirectory();
      final cleanId = _sanitizeSegment(pdfId);
      final tempFile = File('${tempDir.path}/view_${cleanId}_${DateTime.now().millisecondsSinceEpoch}.pdf');
      await tempFile.writeAsBytes(decryptedBytes, flush: true);

      return tempFile;
    } catch (e) {
      debugPrint('Error decrypting offline PDF: $e');
      return null;
    }
  }

  /// Removes an offline PDF from storage and registry
  Future<bool> removeOfflinePdf(String pdfId) async {
    try {
      final file = await _findExistingEncryptedFile(pdfId);
      if (file != null && await file.exists()) {
        await file.delete();
      }

      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getString(_prefsKey);
      if (raw != null) {
        final List<dynamic> list = jsonDecode(raw);
        list.removeWhere((elem) => (elem is Map) && elem['id'] == pdfId);
        await prefs.setString(_prefsKey, jsonEncode(list));
        offlineCountNotifier.value = list.length;
      }
      return true;
    } catch (e) {
      debugPrint('Error removing offline PDF: $e');
      return false;
    }
  }

  /// Removes all offline PDFs inside a Semester -> Subject folder
  Future<void> removeOfflineSubject(int semester, String subjectCode) async {
    final items = await getDownloadedPdfs();
    final targetCode = subjectCode.toUpperCase().trim();
    for (final item in items) {
      if (item.isSyllabusNote && item.semester == semester && item.subjectCode.toUpperCase().trim() == targetCode) {
        await removeOfflinePdf(item.id);
      }
    }
  }

  /// Retrieves list of all offline saved documents
  Future<List<AdminPdfItem>> getDownloadedPdfs() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getString(_prefsKey);
      if (raw == null) return [];

      final List<dynamic> list = jsonDecode(raw);
      final List<AdminPdfItem> result = [];
      for (final rawItem in list) {
        if (rawItem is Map<String, dynamic>) {
          final parsed = AdminPdfItem.fromJson(rawItem);
          final file = await _findExistingEncryptedFile(parsed.id, item: parsed);
          if (file != null && await file.exists()) {
            result.add(parsed);
          }
        }
      }
      offlineCountNotifier.value = result.length;
      return result;
    } catch (_) {
      return [];
    }
  }

  /// Returns exact stored encrypted file size in bytes for a given offline document
  Future<int> getOfflineItemSizeBytes(AdminPdfItem item) async {
    try {
      final file = await _findExistingEncryptedFile(item.id, item: item);
      if (file != null && await file.exists()) {
        return await file.length();
      }
    } catch (_) {}
    return 0;
  }

  String formatBytes(int totalBytes) {
    if (totalBytes < 1024 * 1024) {
      return '${(totalBytes / 1024).toStringAsFixed(1)} KB';
    }
    return '${(totalBytes / (1024 * 1024)).toStringAsFixed(1)} MB';
  }

  /// Calculates total size of all offline files combined across all Semester & Subject folders
  Future<String> getTotalOfflineSizeFormatted() async {
    try {
      final secureDir = await _getSecureDirectory();
      int totalBytes = 0;
      await for (final f in secureDir.list(recursive: true, followLinks: false)) {
        if (f is File && f.path.endsWith('.enc')) {
          totalBytes += await f.length();
        }
      }
      return formatBytes(totalBytes);
    } catch (_) {
      return '0.0 MB';
    }
  }
}
