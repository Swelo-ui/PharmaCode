import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../core/in_app_browser.dart';
import '../core/theme.dart';

class OfficialSourceEntry {
  final String title;
  final String subtitle;
  final String url;

  const OfficialSourceEntry({
    required this.title,
    required this.subtitle,
    required this.url,
  });
}

const List<OfficialSourceEntry> kOfficialGovSources = [
  OfficialSourceEntry(
    title: 'Pharmacy Council of India (PCI)',
    subtitle: 'B.Pharm syllabus & regulations · pci.gov.in',
    url: 'https://pci.gov.in/',
  ),
  OfficialSourceEntry(
    title: 'Ministry of Education (NEP 2020)',
    subtitle: 'National Education Policy framework · education.gov.in',
    url: 'https://www.education.gov.in/',
  ),
  OfficialSourceEntry(
    title: 'Department of Pharmaceuticals',
    subtitle: 'Ministry of Chemicals & Fertilizers · pharma-dept.gov.in',
    url: 'https://www.pharma-dept.gov.in/',
  ),
  OfficialSourceEntry(
    title: 'NIPER Official Portal',
    subtitle: 'National Institutes of Pharmaceutical Education · niper.gov.in',
    url: 'https://niper.gov.in/',
  ),
];

/// Opens a modal bottom sheet displaying the non-government disclaimer and
/// clickable links to official `.gov.in` sources.
void showOfficialSourcesSheet(BuildContext context) {
  final isDark = Theme.of(context).brightness == Brightness.dark;
  final sheetBg = isDark ? AppTheme.darkCard : Colors.white;
  final titleColor = isDark ? Colors.white : AppTheme.primaryNavy;
  final bodyColor = isDark ? Colors.white70 : AppTheme.textBody;
  final mutedColor = isDark ? Colors.white54 : AppTheme.textMuted;

  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    backgroundColor: sheetBg,
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
    ),
    builder: (sheetCtx) {
      return SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 14, 20, 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 40,
                  height: 4,
                  decoration: BoxDecoration(
                    color: mutedColor.withValues(alpha: 0.35),
                    borderRadius: BorderRadius.circular(4),
                  ),
                ),
              ),
              const SizedBox(height: 16),
              Row(
                children: [
                  Container(
                    width: 40,
                    height: 40,
                    decoration: BoxDecoration(
                      color: AppTheme.brandBlue.withValues(alpha: 0.12),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    alignment: Alignment.center,
                    child: const Icon(
                      Icons.account_balance_rounded,
                      color: AppTheme.brandBlue,
                      size: 20,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      'Official Sources & Disclaimer',
                      style: GoogleFonts.dmSans(
                        color: titleColor,
                        fontSize: 17,
                        fontWeight: FontWeight.w900,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: isDark ? AppTheme.darkSurface : AppTheme.surface,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(
                    color: isDark ? AppTheme.darkBorderSoft : AppTheme.borderSoft,
                  ),
                ),
                child: Text(
                  'PharmaCode is an independent educational study app. This app does not represent a government entity and is not affiliated with, endorsed by, or authorized by the Pharmacy Council of India (PCI), any government body, or any university. Always verify curriculum details on official portals.',
                  style: GoogleFonts.dmSans(
                    color: bodyColor,
                    fontSize: 12.5,
                    height: 1.45,
                  ),
                ),
              ),
              const SizedBox(height: 14),
              Text(
                'Public Official Government Sources:',
                style: GoogleFonts.dmSans(
                  color: titleColor,
                  fontSize: 13,
                  fontWeight: FontWeight.w800,
                ),
              ),
              const SizedBox(height: 8),
              ...kOfficialGovSources.map((source) {
                return Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: Material(
                    color: isDark ? AppTheme.darkSurface : const Color(0xFFF8FAFF),
                    borderRadius: BorderRadius.circular(12),
                    child: InkWell(
                      borderRadius: BorderRadius.circular(12),
                      onTap: () {
                        Navigator.pop(sheetCtx);
                        openInAppUrl(context, source.url);
                      },
                      child: Container(
                        constraints: const BoxConstraints(minHeight: 48),
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(
                            color: isDark ? AppTheme.darkBorderSoft : AppTheme.borderSoft,
                          ),
                        ),
                        child: Row(
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    source.title,
                                    style: GoogleFonts.dmSans(
                                      color: titleColor,
                                      fontSize: 13,
                                      fontWeight: FontWeight.w800,
                                    ),
                                  ),
                                  Text(
                                    source.subtitle,
                                    style: GoogleFonts.dmSans(
                                      color: AppTheme.brandBlue,
                                      fontSize: 11.5,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            const Icon(
                              Icons.open_in_new_rounded,
                              size: 16,
                              color: AppTheme.brandBlue,
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                );
              }),
            ],
          ),
        ),
      );
    },
  );
}

/// Compact inline card used on syllabus screens showing the non-government
/// disclaimer and direct clickable link to `https://pci.gov.in/`.
class OfficialSourcesBanner extends StatelessWidget {
  const OfficialSourcesBanner({super.key});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final cardBg = isDark ? AppTheme.darkSurface : const Color(0xFFF8FAFF);
    final borderColor = isDark ? AppTheme.darkBorderSoft : AppTheme.borderSoft;
    final titleColor = isDark ? Colors.white : AppTheme.primaryNavy;
    final bodyColor = isDark ? Colors.white70 : AppTheme.textMuted;

    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: cardBg,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: borderColor),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Icon(Icons.info_outline_rounded, size: 16, color: AppTheme.brandBlue),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  'Source & Independent Educational Disclaimer',
                  style: GoogleFonts.dmSans(
                    color: titleColor,
                    fontSize: 12.5,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            'PharmaCode is an independent study aid and does not represent a government entity. Curriculum outlines are referenced from public Pharmacy Council of India (PCI) documents.',
            style: GoogleFonts.dmSans(
              color: bodyColor,
              fontSize: 11.5,
              height: 1.4,
            ),
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              OutlinedButton.icon(
                onPressed: () => openInAppUrl(context, 'https://pci.gov.in/'),
                icon: const Icon(Icons.open_in_new_rounded, size: 14),
                label: Text(
                  'Official Source: pci.gov.in',
                  style: GoogleFonts.dmSans(fontSize: 11.5, fontWeight: FontWeight.w700),
                ),
                style: OutlinedButton.styleFrom(
                  foregroundColor: AppTheme.brandBlue,
                  side: const BorderSide(color: AppTheme.borderStrong),
                  minimumSize: const Size(0, 44),
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                ),
              ),
              TextButton(
                onPressed: () => showOfficialSourcesSheet(context),
                style: TextButton.styleFrom(
                  foregroundColor: titleColor,
                  minimumSize: const Size(0, 44),
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                ),
                child: Text(
                  'View All Gov Sources',
                  style: GoogleFonts.dmSans(fontSize: 11.5, fontWeight: FontWeight.w700),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
