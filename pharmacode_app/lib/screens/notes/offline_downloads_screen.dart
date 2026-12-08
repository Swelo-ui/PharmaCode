import 'dart:io';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../core/animations.dart';
import '../../core/services/offline_storage_service.dart';
import '../../core/theme.dart';
import '../../services/pdf_service.dart';
import '../main_navigation_screen.dart';
import 'secure_pdf_reader_screen.dart';

/// Encrypted Offline Library with hierarchical folder organization:
/// - Academic Notes -> Semester Folder (e.g. Semester 1) -> Subject Folders (e.g. BP101T) -> Unit PDFs (sorted I..V)
/// - Career Guides & Paid Kits -> Dedicated Career Kits folder
/// Reads directly from encrypted sandbox storage with 0 internet dependency.
class OfflineDownloadsScreen extends StatefulWidget {
  final bool isOfflineLaunch;

  const OfflineDownloadsScreen({
    super.key,
    this.isOfflineLaunch = false,
  });

  @override
  State<OfflineDownloadsScreen> createState() => _OfflineDownloadsScreenState();
}

enum _FolderScope { root, semester, careerKits, subject }

class _OfflineDownloadsScreenState extends State<OfflineDownloadsScreen> {
  final OfflineStorageService _offlineService = OfflineStorageService.instance;
  List<AdminPdfItem> _downloadedItems = [];
  Map<String, int> _itemSizesBytes = {};
  String _totalSizeStr = '0.0 MB';
  bool _isLoading = true;
  bool _isCheckingConnection = false;

  // Folder navigation state
  _FolderScope _scope = _FolderScope.root;
  int? _selectedSemester;
  String? _selectedSubjectCode;
  String? _selectedSubjectName;

  @override
  void initState() {
    super.initState();
    _loadOfflineList();
  }

  Future<void> _loadOfflineList() async {
    setState(() => _isLoading = true);
    final items = await _offlineService.getDownloadedPdfs();
    final sizeStr = await _offlineService.getTotalOfflineSizeFormatted();
    final sizes = <String, int>{};
    for (final item in items) {
      sizes[item.id] = await _offlineService.getOfflineItemSizeBytes(item);
    }

    if (!mounted) return;
    setState(() {
      _downloadedItems = items;
      _itemSizesBytes = sizes;
      _totalSizeStr = sizeStr;
      _isLoading = false;
      _reconcileNavigationState();
    });
  }

  void _reconcileNavigationState() {
    if (_scope == _FolderScope.subject && _selectedSemester != null && _selectedSubjectCode != null) {
      final hasAny = _downloadedItems.any(
        (i) => i.isSyllabusNote && i.semester == _selectedSemester && i.subjectCode == _selectedSubjectCode,
      );
      if (!hasAny) {
        _scope = _FolderScope.semester;
        _selectedSubjectCode = null;
        _selectedSubjectName = null;
      }
    }
    if (_scope == _FolderScope.semester && _selectedSemester != null) {
      final hasAny = _downloadedItems.any((i) => i.isSyllabusNote && i.semester == _selectedSemester);
      if (!hasAny) {
        _scope = _FolderScope.root;
        _selectedSemester = null;
      }
    }
    if (_scope == _FolderScope.careerKits) {
      final hasAny = _downloadedItems.any((i) => !i.isSyllabusNote);
      if (!hasAny) {
        _scope = _FolderScope.root;
      }
    }
  }

  void _navigateUp() {
    AppHaptics.selectionClick();
    setState(() {
      if (_scope == _FolderScope.subject) {
        _scope = _FolderScope.semester;
        _selectedSubjectCode = null;
        _selectedSubjectName = null;
      } else if (_scope == _FolderScope.semester || _scope == _FolderScope.careerKits) {
        _scope = _FolderScope.root;
        _selectedSemester = null;
      }
    });
  }

  Future<void> _checkConnectivityAndPrompt() async {
    if (_isCheckingConnection) return;
    setState(() => _isCheckingConnection = true);

    bool isOnline = false;
    try {
      final lookup = await InternetAddress.lookup('dns.google').timeout(const Duration(seconds: 4));
      isOnline = lookup.isNotEmpty && lookup[0].rawAddress.isNotEmpty;
    } catch (_) {
      isOnline = false;
    }

    if (!mounted) return;
    setState(() => _isCheckingConnection = false);

    if (isOnline) {
      _showInternetRestoredDialog();
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Row(
            children: [
              const Icon(Icons.wifi_off_rounded, color: Colors.white, size: 18),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  'No internet detected. Connect to Wi-Fi or Mobile Data to open Home.',
                  style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, fontSize: 12.5),
                ),
              ),
            ],
          ),
          backgroundColor: const Color(0xFFDC2626),
          behavior: SnackBarBehavior.floating,
          duration: const Duration(seconds: 3),
        ),
      );
    }
  }

  void _showInternetRestoredDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                color: const Color(0xFFECFDF5),
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Icon(Icons.wifi_rounded, color: Color(0xFF059669), size: 22),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                'Internet Restored!',
                style: GoogleFonts.dmSans(
                  fontWeight: FontWeight.w900,
                  fontSize: 17,
                  color: AppTheme.primaryNavy,
                ),
              ),
            ),
          ],
        ),
        content: Text(
          'Your internet connection is back online. Would you like to enter PharmaCode Home now?',
          style: GoogleFonts.dmSans(
            color: const Color(0xFF475569),
            fontSize: 13,
            height: 1.4,
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: Text(
              'Stay in Offline Library',
              style: GoogleFonts.dmSans(
                fontWeight: FontWeight.w700,
                color: const Color(0xFF64748B),
              ),
            ),
          ),
          ElevatedButton(
            onPressed: () {
              Navigator.pop(ctx);
              Navigator.pushReplacement(
                context,
                MaterialPageRoute(builder: (_) => const MainNavigationScreen()),
              );
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF1E3A8A),
              foregroundColor: Colors.white,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
            ),
            child: Text(
              'Open Home',
              style: GoogleFonts.dmSans(fontWeight: FontWeight.w800),
            ),
          ),
        ],
      ),
    );
  }

  Future<void> _deleteOfflinePdf(AdminPdfItem item) async {
    final confirm = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: Text('Remove Offline Copy?', style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 16)),
        content: Text(
          'This will delete the local encrypted copy of "${item.title}". You can re-download it anytime when online.',
          style: GoogleFonts.dmSans(fontSize: 13, color: const Color(0xFF475569)),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: Text('Keep', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, color: const Color(0xFF64748B))),
          ),
          ElevatedButton(
            onPressed: () => Navigator.pop(ctx, true),
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFFDC2626),
              foregroundColor: Colors.white,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
            ),
            child: Text('Delete', style: GoogleFonts.dmSans(fontWeight: FontWeight.w800)),
          ),
        ],
      ),
    );

    if (confirm == true) {
      await _offlineService.removeOfflinePdf(item.id);
      await _loadOfflineList();
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Offline copy removed from private encrypted storage.'),
            backgroundColor: Color(0xFF334155),
            duration: Duration(seconds: 2),
          ),
        );
      }
    }
  }

  Future<void> _deleteSubjectFolder(int semester, String subjectCode, String subjectName) async {
    final confirm = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: Text('Clear $subjectCode Folder?', style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 16)),
        content: Text(
          'Remove all saved offline unit PDFs for $subjectCode ($subjectName)?',
          style: GoogleFonts.dmSans(fontSize: 13, color: const Color(0xFF475569)),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: Text('Cancel', style: GoogleFonts.dmSans(fontWeight: FontWeight.w700, color: const Color(0xFF64748B))),
          ),
          ElevatedButton(
            onPressed: () => Navigator.pop(ctx, true),
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFFDC2626),
              foregroundColor: Colors.white,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
            ),
            child: Text('Delete All', style: GoogleFonts.dmSans(fontWeight: FontWeight.w800)),
          ),
        ],
      ),
    );

    if (confirm == true) {
      await _offlineService.removeOfflineSubject(semester, subjectCode);
      await _loadOfflineList();
    }
  }

  void _openReader(AdminPdfItem item) {
    AppHaptics.selectionClick();
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => SecurePdfReaderScreen(pdfItem: item),
      ),
    ).then((_) => _loadOfflineList());
  }

  String _sumSizeFormatted(List<AdminPdfItem> items) {
    final total = items.fold<int>(0, (sum, i) => sum + (_itemSizesBytes[i.id] ?? 0));
    if (total <= 0) return '';
    return _offlineService.formatBytes(total);
  }

  @override
  Widget build(BuildContext context) {
    final canGoUp = _scope != _FolderScope.root;

    return PopScope(
      canPop: !canGoUp,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop && canGoUp) {
          _navigateUp();
        }
      },
      child: Scaffold(
        backgroundColor: AppTheme.background,
        appBar: AppBar(
          titleSpacing: 0,
          leading: canGoUp
              ? IconButton(
                  icon: const Icon(Icons.arrow_back_rounded),
                  onPressed: _navigateUp,
                  tooltip: 'Back to Parent Folder',
                )
              : (Navigator.canPop(context)
                  ? IconButton(
                      icon: const Icon(Icons.arrow_back_rounded),
                      onPressed: () => Navigator.pop(context),
                      tooltip: 'Back',
                    )
                  : const Padding(
                      padding: EdgeInsets.only(left: 16),
                      child: Icon(Icons.folder_special_rounded, color: Color(0xFF1E3A8A), size: 22),
                    )),
          title: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                _getAppBarTitle(),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: GoogleFonts.dmSans(
                  color: AppTheme.primaryNavy,
                  fontWeight: FontWeight.w900,
                  fontSize: 18,
                ),
              ),
              Text(
                !_isLoading && _downloadedItems.isNotEmpty
                    ? '${_downloadedItems.length} Encrypted File${_downloadedItems.length > 1 ? 's' : ''} • $_totalSizeStr'
                    : 'Secure Encrypted Offline Vault',
                style: GoogleFonts.dmSans(
                  color: AppTheme.brandBlue,
                  fontWeight: FontWeight.w700,
                  fontSize: 11,
                ),
              ),
            ],
          ),
          actions: [
            IconButton(
              icon: _isCheckingConnection
                  ? const SizedBox(
                      width: 16,
                      height: 16,
                      child: CircularProgressIndicator(strokeWidth: 2, color: AppTheme.primaryNavy),
                    )
                  : const Icon(Icons.refresh_rounded, size: 20),
              onPressed: () {
                _loadOfflineList();
                if (widget.isOfflineLaunch) {
                  _checkConnectivityAndPrompt();
                }
              },
              tooltip: widget.isOfflineLaunch ? 'Check Connection' : 'Refresh',
            ),
          ],
        ),
        body: _isLoading
            ? const Center(child: CircularProgressIndicator())
            : Column(
                children: [
                  if (widget.isOfflineLaunch)
                    Container(
                      width: double.infinity,
                      margin: const EdgeInsets.fromLTRB(16, 12, 16, 4),
                      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                      decoration: BoxDecoration(
                        color: const Color(0xFFF1F5F9),
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: const Color(0xFFE2E8F0)),
                      ),
                      child: Row(
                        children: [
                          const Icon(Icons.offline_pin_rounded, color: Color(0xFF059669), size: 18),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Text(
                              'Encrypted Offline Storage: Saved notes & guides remain accessible offline without internet.',
                              style: GoogleFonts.dmSans(
                                fontSize: 11.5,
                                color: const Color(0xFF334155),
                                fontWeight: FontWeight.w600,
                                height: 1.35,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  if (_scope != _FolderScope.root && _downloadedItems.isNotEmpty) _buildBreadcrumbBar(),
                  Expanded(
                    child: RefreshIndicator(
                      onRefresh: _loadOfflineList,
                      child: _downloadedItems.isEmpty ? _buildEmptyState() : _buildFolderBody(),
                    ),
                  ),
                ],
              ),
      ),
    );
  }

  String _getAppBarTitle() {
    switch (_scope) {
      case _FolderScope.root:
        return 'Offline Library';
      case _FolderScope.semester:
        return 'Semester ${_selectedSemester ?? 1}';
      case _FolderScope.careerKits:
        return 'Career Guides & Kits';
      case _FolderScope.subject:
        return _selectedSubjectCode ?? 'Subject Notes';
    }
  }

  Widget _buildBreadcrumbBar() {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.fromLTRB(16, 10, 16, 0),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppTheme.borderSoft),
      ),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          children: [
            InkWell(
              onTap: () {
                setState(() {
                  _scope = _FolderScope.root;
                  _selectedSemester = null;
                  _selectedSubjectCode = null;
                  _selectedSubjectName = null;
                });
              },
              child: Row(
                children: [
                  const Icon(Icons.home_filled, size: 14, color: AppTheme.brandBlue),
                  const SizedBox(width: 4),
                  Text(
                    'Offline Vault',
                    style: GoogleFonts.dmSans(
                      fontSize: 12,
                      fontWeight: FontWeight.w800,
                      color: AppTheme.brandBlue,
                    ),
                  ),
                ],
              ),
            ),
            if (_scope == _FolderScope.careerKits) ...[
              const Icon(Icons.chevron_right_rounded, size: 16, color: AppTheme.textMuted),
              Text(
                'Career Guides & Kits',
                style: GoogleFonts.dmSans(
                  fontSize: 12,
                  fontWeight: FontWeight.w800,
                  color: AppTheme.primaryNavy,
                ),
              ),
            ],
            if (_selectedSemester != null) ...[
              const Icon(Icons.chevron_right_rounded, size: 16, color: AppTheme.textMuted),
              InkWell(
                onTap: _scope == _FolderScope.subject
                    ? () {
                        setState(() {
                          _scope = _FolderScope.semester;
                          _selectedSubjectCode = null;
                          _selectedSubjectName = null;
                        });
                      }
                    : null,
                child: Text(
                  'Sem $_selectedSemester',
                  style: GoogleFonts.dmSans(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    color: _scope == _FolderScope.subject ? AppTheme.brandBlue : AppTheme.primaryNavy,
                  ),
                ),
              ),
            ],
            if (_scope == _FolderScope.subject && _selectedSubjectCode != null) ...[
              const Icon(Icons.chevron_right_rounded, size: 16, color: AppTheme.textMuted),
              Text(
                _selectedSubjectCode!,
                style: const TextStyle(
                  fontFamily: 'JetBrains Mono',
                  fontSize: 11.5,
                  fontWeight: FontWeight.w800,
                  color: Color(0xFF1E3A8A),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  Widget _buildEmptyState() {
    return ListView(
      physics: const AlwaysScrollableScrollPhysics(),
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 40),
      children: [
        Center(
          child: Container(
            width: 80,
            height: 80,
            decoration: BoxDecoration(
              color: const Color(0xFFEEF2FF),
              shape: BoxShape.circle,
              border: Border.all(color: const Color(0xFFC7D2FE), width: 2),
            ),
            child: const Icon(
              Icons.download_for_offline_outlined,
              size: 42,
              color: Color(0xFF3B5BDB),
            ),
          ),
        ),
        const SizedBox(height: 20),
        Text(
          'No Offline Documents Saved',
          textAlign: TextAlign.center,
          style: GoogleFonts.dmSans(
            color: AppTheme.primaryNavy,
            fontWeight: FontWeight.w900,
            fontSize: 19,
          ),
        ),
        const SizedBox(height: 8),
        Text(
          'Download unit-wise B.Pharm notes or unlocked career kits to automatically arrange them into Semester & Subject folders for secure offline reading.',
          textAlign: TextAlign.center,
          style: GoogleFonts.dmSans(
            color: const Color(0xFF64748B),
            fontSize: 13,
            height: 1.45,
          ),
        ),
        const SizedBox(height: 24),
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: const Color(0xFFECFDF5),
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: const Color(0xFFA7F3D0)),
          ),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Icon(Icons.lock_rounded, color: Color(0xFF059669), size: 18),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  'Encrypted In-App Vault: All downloaded PDFs are stored encrypted inside private app storage (Sem → Subject → Units) and open only in the Secure Reader.',
                  style: GoogleFonts.dmSans(
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                    color: const Color(0xFF065F46),
                    height: 1.35,
                  ),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 30),
        if (widget.isOfflineLaunch) ...[
          ElevatedButton.icon(
            onPressed: _checkConnectivityAndPrompt,
            icon: _isCheckingConnection
                ? const SizedBox(
                    width: 16,
                    height: 16,
                    child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white),
                  )
                : const Icon(Icons.wifi_rounded, size: 18),
            label: Text(
              _isCheckingConnection ? 'Checking Connection...' : 'Check Connection to Open Home',
              style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 14),
            ),
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF1E3A8A),
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 14),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              elevation: 2,
            ),
          ),
        ] else ...[
          ElevatedButton.icon(
            onPressed: () => Navigator.pop(context),
            icon: const Icon(Icons.arrow_back_rounded, size: 18),
            label: Text(
              'Back to Study Notes',
              style: GoogleFonts.dmSans(fontWeight: FontWeight.w800, fontSize: 14),
            ),
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF1E3A8A),
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 14),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              elevation: 2,
            ),
          ),
        ],
      ],
    );
  }

  Widget _buildFolderBody() {
    switch (_scope) {
      case _FolderScope.root:
        return _buildRootFoldersView();
      case _FolderScope.semester:
        return _buildSemesterSubjectsView(_selectedSemester ?? 1);
      case _FolderScope.careerKits:
        return _buildCareerKitsView();
      case _FolderScope.subject:
        return _buildSubjectUnitsView(_selectedSemester ?? 1, _selectedSubjectCode ?? '');
    }
  }

  Widget _buildSecurityBanner() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFF0F172A), Color(0xFF1E293B)],
        ),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Row(
        children: [
          const Icon(Icons.security_rounded, color: Color(0xFF10B981), size: 18),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Encrypted Offline Vault',
                  style: GoogleFonts.dmSans(
                    color: Colors.white,
                    fontWeight: FontWeight.w800,
                    fontSize: 12,
                  ),
                ),
                Text(
                  'Protected against file-manager extraction & screenshots.',
                  style: GoogleFonts.dmSans(
                    color: const Color(0xFF94A3B8),
                    fontSize: 11,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildRootFoldersView() {
    final notesItems = _downloadedItems.where((i) => i.isSyllabusNote).toList();
    final careerItems = _downloadedItems.where((i) => !i.isSyllabusNote).toList();

    final Map<int, List<AdminPdfItem>> bySemester = {};
    for (final item in notesItems) {
      bySemester.putIfAbsent(item.semester, () => []).add(item);
    }
    final sortedSemesters = bySemester.keys.toList()..sort();

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        _buildSecurityBanner(),
        const SizedBox(height: 16),
        if (sortedSemesters.isNotEmpty) ...[
          Text(
            'Semester Folders',
            style: GoogleFonts.dmSans(
              color: AppTheme.primaryNavy,
              fontSize: 14.5,
              fontWeight: FontWeight.w900,
            ),
          ),
          const SizedBox(height: 10),
          ...sortedSemesters.map((semNum) {
            final semItems = bySemester[semNum]!;
            final subjectCount = semItems.map((e) => e.subjectCode).toSet().length;
            final semColor = AppTheme.getSemesterColor(semNum);
            final sizeLabel = _sumSizeFormatted(semItems);

            return _buildFolderTile(
              icon: Icons.folder_rounded,
              accentColor: semColor,
              title: 'Semester $semNum',
              subtitle: '$subjectCount Subject${subjectCount > 1 ? 's' : ''} • ${semItems.length} Unit PDF${semItems.length > 1 ? 's' : ''}${sizeLabel.isNotEmpty ? ' • $sizeLabel' : ''}',
              badgeText: 'SEM $semNum',
              onTap: () {
                AppHaptics.selectionClick();
                setState(() {
                  _selectedSemester = semNum;
                  _scope = _FolderScope.semester;
                });
              },
            );
          }),
        ],
        if (careerItems.isNotEmpty) ...[
          if (sortedSemesters.isNotEmpty) const SizedBox(height: 10),
          Text(
            'Career Guides & Paid Kits',
            style: GoogleFonts.dmSans(
              color: AppTheme.primaryNavy,
              fontSize: 14.5,
              fontWeight: FontWeight.w900,
            ),
          ),
          const SizedBox(height: 10),
          _buildFolderTile(
            icon: Icons.workspace_premium_rounded,
            accentColor: const Color(0xFFD97706),
            title: 'Career Guides & Kits',
            subtitle: '${careerItems.length} Saved Kit${careerItems.length > 1 ? 's' : ''}${_sumSizeFormatted(careerItems).isNotEmpty ? ' • ${_sumSizeFormatted(careerItems)}' : ''}',
            badgeText: 'VIP',
            onTap: () {
              AppHaptics.selectionClick();
              setState(() {
                _scope = _FolderScope.careerKits;
              });
            },
          ),
        ],
      ],
    );
  }

  Widget _buildSemesterSubjectsView(int semNum) {
    final semItems = _downloadedItems.where((i) => i.isSyllabusNote && i.semester == semNum).toList();
    final Map<String, List<AdminPdfItem>> bySubject = {};
    for (final item in semItems) {
      bySubject.putIfAbsent(item.subjectCode, () => []).add(item);
    }
    final sortedCodes = bySubject.keys.toList()..sort();
    final semColor = AppTheme.getSemesterColor(semNum);

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        Text(
          'Subjects in Semester $semNum',
          style: GoogleFonts.dmSans(
            color: AppTheme.primaryNavy,
            fontSize: 14.5,
            fontWeight: FontWeight.w900,
          ),
        ),
        const SizedBox(height: 10),
        ...sortedCodes.map((code) {
          final subItems = bySubject[code]!;
          subItems.sort((a, b) => a.unitOrder.compareTo(b.unitOrder));
          final subName = subItems.first.subjectName;
          final sizeLabel = _sumSizeFormatted(subItems);

          return _buildFolderTile(
            icon: Icons.folder_copy_rounded,
            accentColor: semColor,
            title: subName.isNotEmpty ? subName : code,
            subtitle: '${subItems.length} Unit PDF${subItems.length > 1 ? 's' : ''} arranged${sizeLabel.isNotEmpty ? ' • $sizeLabel' : ''}',
            badgeText: code,
            onDeleteFolder: () => _deleteSubjectFolder(semNum, code, subName),
            onTap: () {
              AppHaptics.selectionClick();
              setState(() {
                _selectedSubjectCode = code;
                _selectedSubjectName = subName;
                _scope = _FolderScope.subject;
              });
            },
          );
        }),
      ],
    );
  }

  Widget _buildSubjectUnitsView(int semNum, String subjectCode) {
    final unitItems = _downloadedItems
        .where((i) => i.isSyllabusNote && i.semester == semNum && i.subjectCode == subjectCode)
        .toList()
      ..sort((a, b) => a.unitOrder.compareTo(b.unitOrder));

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        if ((_selectedSubjectName ?? '').isNotEmpty) ...[
          Text(
            _selectedSubjectName!,
            style: GoogleFonts.dmSans(
              color: AppTheme.primaryNavy,
              fontSize: 15,
              fontWeight: FontWeight.w900,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            'Semester $semNum · ${unitItems.length} Unit PDF${unitItems.length > 1 ? 's' : ''} saved securely',
            style: GoogleFonts.dmSans(
              color: AppTheme.textMuted,
              fontSize: 12,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 14),
        ],
        ...unitItems.map((item) => _buildOfflineCard(item)),
      ],
    );
  }

  Widget _buildCareerKitsView() {
    final careerItems = _downloadedItems.where((i) => !i.isSyllabusNote).toList();
    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        ...careerItems.map((item) => _buildOfflineCard(item)),
      ],
    );
  }

  Widget _buildFolderTile({
    required IconData icon,
    required Color accentColor,
    required String title,
    required String subtitle,
    required String badgeText,
    required VoidCallback onTap,
    VoidCallback? onDeleteFolder,
  }) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppTheme.borderSoft, width: 1.5),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.03),
            blurRadius: 8,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Material(
        color: Colors.transparent,
        borderRadius: BorderRadius.circular(16),
        child: InkWell(
          borderRadius: BorderRadius.circular(16),
          onTap: onTap,
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Row(
              children: [
                Container(
                  width: 48,
                  height: 48,
                  decoration: BoxDecoration(
                    color: accentColor.withValues(alpha: 0.12),
                    borderRadius: BorderRadius.circular(14),
                  ),
                  child: Icon(icon, color: accentColor, size: 26),
                ),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                        decoration: BoxDecoration(
                          color: accentColor.withValues(alpha: 0.1),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Text(
                          badgeText,
                          style: const TextStyle(
                            fontFamily: 'JetBrains Mono',
                            fontSize: 10,
                            fontWeight: FontWeight.w800,
                            color: Color(0xFF1E3A8A),
                          ),
                        ),
                      ),
                      const SizedBox(height: 5),
                      Text(
                        title,
                        style: GoogleFonts.dmSans(
                          color: AppTheme.textDark,
                          fontWeight: FontWeight.w800,
                          fontSize: 14,
                          height: 1.25,
                        ),
                      ),
                      const SizedBox(height: 3),
                      Text(
                        subtitle,
                        style: GoogleFonts.dmSans(
                          color: AppTheme.textMuted,
                          fontSize: 11.5,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ),
                if (onDeleteFolder != null)
                  IconButton(
                    icon: const Icon(Icons.delete_outline_rounded, color: Color(0xFFEF4444), size: 20),
                    onPressed: onDeleteFolder,
                    tooltip: 'Clear Subject Folder',
                  ),
                const Icon(Icons.chevron_right_rounded, color: AppTheme.textMuted, size: 22),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildOfflineCard(AdminPdfItem item) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: const Color(0xFFA7F3D0), width: 1.5),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.04),
            blurRadius: 8,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: const Color(0xFFECFDF5),
                    borderRadius: BorderRadius.circular(6),
                    border: Border.all(color: const Color(0xFF10B981).withValues(alpha: 0.3)),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(Icons.check_circle_rounded, color: Color(0xFF059669), size: 12),
                      const SizedBox(width: 4),
                      Text(
                        'SAVED OFFLINE',
                        style: GoogleFonts.dmSans(
                          color: const Color(0xFF059669),
                          fontWeight: FontWeight.w900,
                          fontSize: 10,
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                  decoration: BoxDecoration(
                    color: const Color(0xFFEEF2FF),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Text(
                    item.unit.isNotEmpty ? item.unit : item.subjectCode,
                    style: const TextStyle(
                      fontFamily: 'JetBrains Mono',
                      fontSize: 10,
                      fontWeight: FontWeight.bold,
                      color: Color(0xFF3730A3),
                    ),
                  ),
                ),
                const Spacer(),
                IconButton(
                  icon: const Icon(Icons.delete_outline_rounded, color: Color(0xFFEF4444), size: 20),
                  padding: EdgeInsets.zero,
                  constraints: const BoxConstraints(minWidth: 36, minHeight: 36),
                  onPressed: () => _deleteOfflinePdf(item),
                  tooltip: 'Delete Offline Copy',
                ),
              ],
            ),
            const SizedBox(height: 10),
            Text(
              item.title,
              style: GoogleFonts.dmSans(
                color: AppTheme.textDark,
                fontWeight: FontWeight.w800,
                fontSize: 14.5,
                height: 1.3,
              ),
            ),
            const SizedBox(height: 6),
            Text(
              '${item.pages} Pages • ${item.fileSize} • Sem ${item.semester} • ${item.subjectCode}',
              style: GoogleFonts.dmSans(
                color: const Color(0xFF64748B),
                fontSize: 12,
                fontWeight: FontWeight.w500,
              ),
            ),
            const SizedBox(height: 14),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton.icon(
                onPressed: () => _openReader(item),
                icon: const Icon(Icons.menu_book_rounded, size: 16),
                label: Text(
                  'Open in Secure Reader',
                  style: GoogleFonts.dmSans(
                    fontWeight: FontWeight.w800,
                    fontSize: 13,
                  ),
                ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF1E3A8A),
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 11),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                  elevation: 1,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
