import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:url_launcher/url_launcher.dart';
import '../services/remote_config_service.dart';
import '../theme.dart';

class AppUpdateDialog extends StatelessWidget {
  final AppRemoteConfig config;

  const AppUpdateDialog({
    super.key,
    required this.config,
  });

  static Future<void> showIfAvailable(BuildContext context) async {
    final service = AppRemoteConfigService.instance;
    final shouldShow = await service.shouldPromptUpdate();
    if (!shouldShow || !context.mounted) return;

    final cfg = service.config;
    await showDialog<void>(
      context: context,
      barrierDismissible: !cfg.isMandatoryUpdate,
      builder: (ctx) => AppUpdateDialog(config: cfg),
    );
  }

  Future<void> _openPlayStore(BuildContext context) async {
    final marketUri = Uri.parse('market://details?id=com.pharmacode.bpharm');
    final webUri = Uri.parse(config.playStoreUrl);
    try {
      if (await canLaunchUrl(marketUri)) {
        await launchUrl(marketUri, mode: LaunchMode.externalApplication);
        return;
      }
    } catch (_) {}

    try {
      await launchUrl(webUri, mode: LaunchMode.externalApplication);
    } catch (_) {
      if (context.mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Could not open Google Play Store. Please search "PharmaCode" in Play Store.'),
          ),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final isMandatory = config.isMandatoryUpdate;
    final maxHeight = MediaQuery.of(context).size.height * 0.84;

    return PopScope(
      canPop: !isMandatory,
      child: Dialog(
        backgroundColor: Colors.white,
        surfaceTintColor: Colors.white,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(26)),
        insetPadding: const EdgeInsets.symmetric(horizontal: 22, vertical: 24),
        child: ConstrainedBox(
          constraints: BoxConstraints(maxHeight: maxHeight, maxWidth: 400),
          child: SingleChildScrollView(
            padding: const EdgeInsets.fromLTRB(22, 22, 22, 16),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Header: Real PharmaCode APK Icon + Version Badge + Title
                Row(
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    Container(
                      width: 54,
                      height: 54,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(15),
                        border: Border.all(color: AppTheme.borderStrong, width: 1),
                        boxShadow: [
                          BoxShadow(
                            color: AppTheme.primaryNavy.withValues(alpha: 0.12),
                            blurRadius: 12,
                            offset: const Offset(0, 4),
                          ),
                        ],
                      ),
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(14),
                        child: Image.asset(
                          'assets/images/apk_icon_android.png',
                          fit: BoxFit.cover,
                          errorBuilder: (_, _, _) => Container(
                            color: AppTheme.primaryNavy,
                            child: const Icon(Icons.school_rounded, color: Colors.white, size: 28),
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3.5),
                            decoration: BoxDecoration(
                              color: isMandatory
                                  ? const Color(0xFFFEF2F2)
                                  : const Color(0xFFEEF2FF),
                              borderRadius: BorderRadius.circular(20),
                              border: Border.all(
                                color: isMandatory
                                    ? const Color(0xFFFECACA)
                                    : const Color(0xFFDDE6FF),
                              ),
                            ),
                            child: Text(
                              isMandatory
                                  ? 'REQUIRED UPDATE • v${config.latestVersionName}'
                                  : 'NEW UPDATE • v${config.latestVersionName}',
                              style: GoogleFonts.jetBrainsMono(
                                fontSize: 10,
                                fontWeight: FontWeight.w700,
                                color: isMandatory
                                    ? const Color(0xFFDC2626)
                                    : AppTheme.brandBlue,
                              ),
                            ),
                          ),
                          const SizedBox(height: 6),
                          Text(
                            config.updateTitle,
                            style: GoogleFonts.nunito(
                              fontSize: 18.5,
                              fontWeight: FontWeight.w900,
                              color: AppTheme.primaryNavy,
                              height: 1.2,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),

                const SizedBox(height: 14),

                // Concise description
                Text(
                  config.updateMessage,
                  style: GoogleFonts.dmSans(
                    fontSize: 13.5,
                    height: 1.48,
                    color: const Color(0xFF475569),
                    fontWeight: FontWeight.w500,
                  ),
                ),

                if (config.releaseHighlights.isNotEmpty) ...[
                  const SizedBox(height: 14),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: AppTheme.surface,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: AppTheme.borderSoft),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          "WHAT'S NEW IN v${config.latestVersionName}",
                          style: GoogleFonts.dmSans(
                            fontSize: 10.5,
                            fontWeight: FontWeight.w800,
                            letterSpacing: 0.7,
                            color: AppTheme.textMuted,
                          ),
                        ),
                        const SizedBox(height: 10),
                        for (int i = 0; i < config.releaseHighlights.length; i++)
                          Padding(
                            padding: EdgeInsets.only(
                              bottom: i == config.releaseHighlights.length - 1 ? 0 : 8,
                            ),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Padding(
                                  padding: EdgeInsets.only(top: 2),
                                  child: Icon(
                                    Icons.check_circle_rounded,
                                    size: 16,
                                    color: AppTheme.brandGreen,
                                  ),
                                ),
                                const SizedBox(width: 9),
                                Expanded(
                                  child: Text(
                                    config.releaseHighlights[i],
                                    style: GoogleFonts.dmSans(
                                      fontSize: 13,
                                      height: 1.38,
                                      fontWeight: FontWeight.w600,
                                      color: const Color(0xFF1E293B),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                      ],
                    ),
                  ),
                ],

                const SizedBox(height: 18),

                // Primary CTA with Google Play Store Logo
                SizedBox(
                  width: double.infinity,
                  height: 50,
                  child: ElevatedButton(
                    onPressed: () => _openPlayStore(context),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppTheme.primaryNavy,
                      foregroundColor: Colors.white,
                      elevation: 0,
                      padding: const EdgeInsets.symmetric(horizontal: 16),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(14),
                      ),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Container(
                          width: 26,
                          height: 26,
                          decoration: BoxDecoration(
                            color: Colors.white,
                            borderRadius: BorderRadius.circular(7),
                          ),
                          alignment: Alignment.center,
                          child: const CustomPaint(
                            size: Size(15, 16),
                            painter: _PlayStoreLogoPainter(),
                          ),
                        ),
                        const SizedBox(width: 10),
                        Text(
                          'Update on Google Play',
                          style: GoogleFonts.dmSans(
                            fontSize: 14.5,
                            fontWeight: FontWeight.w800,
                            letterSpacing: 0.1,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),

                if (!isMandatory) ...[
                  const SizedBox(height: 6),
                  SizedBox(
                    width: double.infinity,
                    height: 42,
                    child: TextButton(
                      onPressed: () async {
                        await AppRemoteConfigService.instance
                            .snoozeUpdate(config.latestVersionCode);
                        if (context.mounted) Navigator.of(context).pop();
                      },
                      style: TextButton.styleFrom(
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                      ),
                      child: Text(
                        'Remind Me Later',
                        style: GoogleFonts.dmSans(
                          fontSize: 13.5,
                          fontWeight: FontWeight.w700,
                          color: AppTheme.textMuted,
                        ),
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Crisp multi-color Google Play Store triangle icon
class _PlayStoreLogoPainter extends CustomPainter {
  const _PlayStoreLogoPainter();

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    final center = Offset(w * 0.56, h * 0.5);

    // Left blue/cyan triangle
    final bluePath = Path()
      ..moveTo(0, h * 0.06)
      ..lineTo(center.dx, center.dy)
      ..lineTo(0, h * 0.94)
      ..close();
    canvas.drawPath(bluePath, Paint()..color = const Color(0xFF00C6FF));

    // Top green triangle
    final greenPath = Path()
      ..moveTo(0, h * 0.06)
      ..lineTo(w * 0.78, h * 0.36)
      ..lineTo(center.dx, center.dy)
      ..close();
    canvas.drawPath(greenPath, Paint()..color = const Color(0xFF00E676));

    // Bottom red triangle
    final redPath = Path()
      ..moveTo(0, h * 0.94)
      ..lineTo(center.dx, center.dy)
      ..lineTo(w * 0.78, h * 0.64)
      ..close();
    canvas.drawPath(redPath, Paint()..color = const Color(0xFFFF3D57));

    // Right yellow tip
    final yellowPath = Path()
      ..moveTo(w * 0.78, h * 0.36)
      ..lineTo(w, h * 0.5)
      ..lineTo(w * 0.78, h * 0.64)
      ..lineTo(center.dx, center.dy)
      ..close();
    canvas.drawPath(yellowPath, Paint()..color = const Color(0xFFFFC400));
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
