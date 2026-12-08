import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:pharmacode_app/screens/home/home_screen.dart';
import 'package:pharmacode_app/screens/syllabus/subject_detail_screen.dart';
import 'package:pharmacode_app/services/syllabus_service.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  testWidgets('Home Screen Sem 1 Marquee, Sem 1 Spotlight, and Career Kits showcase work cleanly', (tester) async {
    SharedPreferences.setMockInitialValues({});
    await tester.runAsync(() => SyllabusService().initialize());
    tester.view.physicalSize = const Size(1080, 2400);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(() {
      tester.view.resetPhysicalSize();
      tester.view.resetDevicePixelRatio();
    });

    bool blogsNavigated = false;

    await tester.pumpWidget(
      ProviderScope(
        child: MaterialApp(
          home: Scaffold(
            body: HomeScreen(
              onNavigateToSemester: (_) {},
              onNavigateToNotes: () {},
              onNavigateToBlogs: () {
                blogsNavigated = true;
              },
            ),
          ),
        ),
      ),
    );

    await tester.pump(const Duration(milliseconds: 300));
    await tester.pump(const Duration(milliseconds: 300));

    // Verify Sem 1 free limited-time marquee is present and detailed Sem 1 spotlight was removed
    expect(find.text('SEM 1 FREE'), findsOneWidget);
    expect(find.text('Sem 1 Notes · Free Now'), findsNothing);

    // Verify header and burger motivational tagline
    expect(find.text('Career Kits & Pro Guides'), findsOneWidget);
    expect(find.text('At the price of a burger, grow your knowledge & career'), findsOneWidget);
    expect(find.text('See all'), findsOneWidget);

    // Verify initial active guide showcase (PV Master Kit)
    expect(find.text('Pharmacovigilance (PV) Master Kit'), findsOneWidget);
    expect(find.text('PV & DRUG SAFETY'), findsOneWidget);
    expect(find.text('Explore'), findsOneWidget);

    // Advance timer past 4.2 seconds to verify auto-rotation to next guide
    await tester.pump(const Duration(milliseconds: 4100));
    await tester.pump(const Duration(milliseconds: 500));

    // Verify auto-transition to item 1 (RA eCTD Dossier)
    expect(find.text('RA eCTD Dossier & Filing Guide'), findsOneWidget);
    expect(find.text('REGULATORY AFFAIRS'), findsOneWidget);

    // Verify "See all" navigation callback
    await tester.tap(find.text('See all'));
    await tester.pump();
    expect(blogsNavigated, isTrue);
  });

  testWidgets('SubjectDetailScreen hides direct unit download icon and uses Read Unit PDF + AI Tutor', (tester) async {
    SharedPreferences.setMockInitialValues({});
    await tester.runAsync(() => SyllabusService().initialize());
    final bp101t = SyllabusService().getSubjectByCode('BP101T')!;

    await tester.pumpWidget(
      ProviderScope(
        child: MaterialApp(
          home: SubjectDetailScreen(subject: bp101t),
        ),
      ),
    );
    await tester.pump(const Duration(milliseconds: 200));

    expect(find.text('Offline Vault'), findsOneWidget);
    expect(find.text('Read Unit PDF'), findsWidgets);
    expect(find.text('AI Tutor'), findsWidgets);
    expect(find.byIcon(Icons.download_for_offline_outlined), findsNothing);
    expect(find.byIcon(Icons.download_rounded), findsNothing);
  });
}
