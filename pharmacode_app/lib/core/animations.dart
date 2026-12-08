import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Crisp native Android PhysicsWallah-style scroll physics across the entire app
const ScrollPhysics kSmoothScrollPhysics = ClampingScrollPhysics(
  parent: AlwaysScrollableScrollPhysics(),
);

const ScrollPhysics kSmoothInnerScrollPhysics = ClampingScrollPhysics();

/// Centralized Haptic Touch Feedback Manager (Synchronized with App Settings)
class AppHaptics {
  static bool isEnabled = true;

  static Future<void> init() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      isEnabled = prefs.getBool('pref_haptic') ?? true;
    } catch (_) {}
  }

  static void setEnabled(bool enabled) {
    isEnabled = enabled;
  }

  static void selectionClick() {
    if (isEnabled) {
      HapticFeedback.selectionClick();
    }
  }

  static void mediumImpact() {
    if (isEnabled) {
      HapticFeedback.mediumImpact();
    }
  }

  static void lightImpact() {
    if (isEnabled) {
      HapticFeedback.lightImpact();
    }
  }
}

/// ─────────────────────────────────────────────────────────────────────────────
/// BouncingCard / TouchScale
/// Inspired by tfaki/jump & SmartToolFactory Animation-Tutorials.
/// Gives physics-based interactive bounce feedback when tapped.
/// ─────────────────────────────────────────────────────────────────────────────
class BouncingCard extends StatefulWidget {
  final Widget child;
  final VoidCallback? onTap;
  final double scaleFactor;
  final Duration duration;
  final BorderRadius? borderRadius;

  const BouncingCard({
    super.key,
    required this.child,
    this.onTap,
    this.scaleFactor = 0.975,
    this.duration = const Duration(milliseconds: 80),
    this.borderRadius,
  });

  @override
  State<BouncingCard> createState() => _BouncingCardState();
}

class _BouncingCardState extends State<BouncingCard>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _scaleAnimation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: widget.duration,
      reverseDuration: widget.duration,
    );
    _scaleAnimation = Tween<double>(
      begin: 1.0,
      end: widget.scaleFactor,
    ).animate(CurvedAnimation(
      parent: _controller,
      curve: Curves.easeOutCubic,
      reverseCurve: Curves.easeOutCubic,
    ));
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _onTapDown(TapDownDetails details) {
    if (widget.onTap != null) {
      _controller.forward();
    }
  }

  void _onTapUp(TapUpDetails details) {
    if (widget.onTap != null) {
      _controller.reverse();
      AppHaptics.selectionClick();
      widget.onTap!();
    }
  }

  void _onTapCancel() {
    if (widget.onTap != null) {
      _controller.reverse();
    }
  }

  @override
  Widget build(BuildContext context) {
    if (widget.onTap == null) return widget.child;

    return RepaintBoundary(
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTapDown: _onTapDown,
        onTapUp: _onTapUp,
        onTapCancel: _onTapCancel,
        child: AnimatedBuilder(
          animation: _scaleAnimation,
          builder: (context, child) => Transform.scale(
            scale: _scaleAnimation.value,
            child: child,
          ),
          child: widget.child,
        ),
      ),
    );
  }
}

/// ─────────────────────────────────────────────────────────────────────────────
/// StaggeredSlideFade
/// Lightweight wrapper (zero per-item AnimationController overhead during scroll).
/// ─────────────────────────────────────────────────────────────────────────────
class StaggeredSlideFade extends StatelessWidget {
  final Widget child;
  final int index;
  final Duration duration;
  final double verticalOffset;

  const StaggeredSlideFade({
    super.key,
    required this.child,
    required this.index,
    this.duration = const Duration(milliseconds: 380),
    this.verticalOffset = 24.0,
  });

  @override
  Widget build(BuildContext context) => child;
}

/// ─────────────────────────────────────────────────────────────────────────────
/// PulsingLiveDot
/// Lightweight static live indicator dot (avoids continuous 60/120fps GPU repaints).
/// ─────────────────────────────────────────────────────────────────────────────
class PulsingLiveDot extends StatelessWidget {
  final Color color;
  final double size;

  const PulsingLiveDot({
    super.key,
    this.color = const Color(0xFF10B981),
    this.size = 7.0,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        color: color,
        shape: BoxShape.circle,
      ),
    );
  }
}

/// ─────────────────────────────────────────────────────────────────────────────
/// ReadingProgressBar
/// Inspired by XYZReader / Educational Material readers.
/// Displays an interactive reading completion progress bar as user scrolls.
/// ─────────────────────────────────────────────────────────────────────────────
class ReadingProgressBar extends StatelessWidget {
  final double progress; // 0.0 to 1.0
  final Color color;

  const ReadingProgressBar({
    super.key,
    required this.progress,
    this.color = const Color(0xFF4C6EF5),
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      height: 3,
      color: Colors.transparent,
      alignment: Alignment.centerLeft,
      child: FractionallySizedBox(
        widthFactor: progress.clamp(0.0, 1.0),
        child: Container(
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: [color, color.withValues(alpha: 0.7)],
            ),
            borderRadius: const BorderRadius.horizontal(right: Radius.circular(2)),
          ),
        ),
      ),
    );
  }
}
