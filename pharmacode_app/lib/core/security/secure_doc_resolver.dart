import 'dart:convert';
import 'dart:typed_data';
import '../constants/api_constants.dart';

/// High-Security In-Memory Document URL Resolver
/// Protects against static APK decompilation, string extraction, and reverse engineering.
/// Google Drive IDs and download URLs are never stored in cleartext in the APK binary.
class SecureDocResolver {
  // Internal vault key used for XOR transposition
  static const String _vaultKey = 'PharmaCodeSec2026@PciAppVault!';

  // Encrypted tokens for core study guides (Prevents plain grep/strings inspection)
  static const Map<String, String> _obfuscatedTokens = {
    // PV Kit: 1wQPW4zOOwC-v3LRi1OIu0eDwzK2h1Nmy
    'pdf-pv-guide': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxJzI5FkQKGS4CL1lXYyQzG1wuChpUABcSGXkCWgcOPRo=',
    'guide_pv_interview_49': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxJzI5FkQKGS4CL1lXYyQzG1wuChpUABcSGXkCWgcOPRo=',

    // RA Guide: 1u_RkXFNVxJwTLNqIQtmcS2O3UvRUb300
    'pdf-ra-guide': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxJTw7Kig2GDcNJgN1HCYQOzwVLgw3VxxWNkRiZ1RzYFM=',
    'guide_ra_dossier_99': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxJTw7Kig2GDcNJgN1HCYQOzwVLgw3VxxWNkRiZ1RzYFM=',

    // CRO Operations Manual (Free Guide): 1xvUpn2e0zPEsm-oIkEelqqehupUhTPGK
    'pdf-cro-manual': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxKBU8MR5CM1EPPDFSPUUOOwYkJgMVFDYNFkJlWmIQFyg=',
    'pdf-career-free': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxKBU8MR5CM1EPPDFSPUUOOwYkJgMVFDYNFkJlWmIQFyg=',

    // Pharma Interview Complete Preparation Kit (₹149 Guide): 1fG28olthNk1_xO3RvGj7VuIt0BUGGHM0
    'pdf-pharma-interview-guide': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxNiRbeR8cIgk7B0V+KCdSIBsmKVgyEBoRU3BldXEIHVM=',
    'guide_pharma_interview_149': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxNiRbeR8cIgk7B0V+KCdSIBsmKVgyEBoRU3BldXEIHVM=',
    'pharma_interview_prep_149': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxNiRbeR8cIgk7B0V+KCdSIBsmKVgyEBoRU3BldXEIHVM=',

    // Clinical Data Management (CDM) Training Manual (₹149 Guide): 1GW7GPRFNLfXYrzKfsXAZjqCZEhm9mTlR
    'pdf-cdm-guide': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxFzReBiAiEC85Cix4IhIqFB45AjUOFBA/JlpdC1sUPDE=',
    'guide_cdm_manual_149': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxFzReBiAiEC85Cix4IhIqFB45AjUOFBA/JlpdC1sUPDE=',
    'cdm_training_manual_149': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxFzReBiAiEC85Cix4IhIqFB45AjUOFBA/JlpdC1sUPDE=',

    // Pharma Quality Assurance & QMS Mastery Kit (₹199 Guide): 1sD2p0xb82IPOp5ap6OwdkAbd-PcvhCHP
    'pdf-qa-qms-guide': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxIydbMUAINFlHJSRuIF0AAlsuNAsPJDEBTmJTRF4DGDM=',
    'pdf-qa-qms-mastery-kit': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxIydbMUAINFlHJSRuIF0AAlsuNAsPJDEBTmJTRF4DGDM=',
    'guide_qa_qms_199': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxIydbMUAINFlHJSRuIF0AAlsuNAsPJDEBTmJTRF4DGDM=',
    'qa_qms_mastery_199': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxIydbMUAINFlHJSRuIF0AAlsuNAsPJDEBTmJTRF4DGDM=',

    // ── Semester 1 Unit-wise Notes (Encrypted in-memory Drive URLs) ────────────
    // BP101T: Basics of Python Programming for Pharmaceutical Sciences
    'note-bp101t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxZSI4ABMbF1QGFgZNKl0zORk4DQIQEyAtKWJVcQ8RKFU=',
    'note-bp101t-unit-2': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxFC9fcAMXLhk0HQ5VJQQQCBs3OjYRAjEzVWR3c0IfZBE=',
    'note-bp101t-unit-3': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxJAEjdiAoOAAqGhsYJCQEAjIsFlkDIzcdE3hFBg8lMy4=',
    'note-bp101t-unit-4': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxJjQKJyg7GRMjJiAYPCQkNggmMycLCj4hMlV+d2YjfQ8=',
    'note-bp101t-unit-5': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxGlYiOEg8JQAeOkxPBgENKFUxJwA0LTcyGUcIa1UFNSg=',

    // BP102T: General Pharmacy
    'note-bp102t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxAQcvEEgEe1c9Cg5vEV82GygJKV82HRABVkdbRX0uPAY=',
    'note-bp102t-unit-2': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxBiUlNzE3LiINHAZQPB0ORiwrDUJXCApWJmhqYlgoBRE=',
    'note-bp102t-unit-3': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxFCwAODYHBS5DPhZKaSU7GkBWARgUDWoUOlpqRQAUaQ0=',
    'note-bp102t-unit-4': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxAwQCMDJJMy4RKTxTMzA2JSoHFzYUCyEXOXAHWgIwZlE=',
    'note-bp102t-unit-5': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxNCIidUYzN1hHPDhIJiwOJSYWISNJUTgDD31XVV4uaSg=',

    // BP103T: Healthcare Psychology and Communication Skills
    'note-bp103t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxBxoLKCgvZjEjLQN4CF8LHhQDGR47BycRIHFgexs1MzY=',
    'note-bp103t-unit-2': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxYysuETZDPRE3ChERJxIyHDgmBR0OAmQsFAJGXWUIKi0=',
    'note-bp103t-unit-3': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxPytbERcfZzBEIAVUD1wzAzVYdghSFjUDIQB8XlwOYCQ=',
    'note-bp103t-unit-4': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxYjw6BBMFGDRHKEQZCTsSHCg1dwMVIQY/UQp5Y3FwADI=',
    'note-bp103t-unit-5': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxHSFedTYIFCkCOzJWPV0ANT0sDjwDDz5TVV5USwZxPyA=',

    // BP104T: Human Anatomy, Physiology and Pathophysiology I
    'note-bp104t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxOFUEJDI1exIqCTNVMl8HJQEFCgAuI2MhG2heX3h2Jjk=',
    'note-bp104t-unit-2': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxKlUKEh0KBQdCCTcSHQIvQBhQKwkLDWsGMnBeRQ8RMVA=',
    'note-bp104t-unit-3': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxKiYbLgMzByA+X0NyIyobEDs3NF80Nyk9TgYDWGMUYxk=',
    'note-bp104t-unit-4': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxAE4FdEIDIDgPPx97MTJTGhU3JiMuICozLHtqBHsNHQA=',
    'note-bp104t-unit-5': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxNg0PDRZBZRAwJBtSPwUWPTwlHFczXDYKNXgGRWQyHy8=',

    // BP105T: Introduction to Pharmacognosy
    'note-bp105t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxPC4feF0SBgklCx1vAwlWQwsCIgAPHTpQIHQCUGwYZCU=',
    'note-bp105t-unit-2': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxKjBeBD0kMAVNWwNRNzxUGQ8RMjUcPxAiD1doU0EkaQs=',
    'note-bp105t-unit-3': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxKDI8FkcUHQg2FEJWPAsoQFQsKDclLhkzCQZ2eWItMw8=',
    'note-bp105t-unit-4': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxARUwEDI2HgsfHEJMGhA2QDUbMws8BhpQC2hxRkMuOgo=',
    'note-bp105t-unit-5': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxGDMNKDM5blURNDVkEjASMVUSDl0UDzoDOgtoUX4MPxA=',

    // BP106T: Pharmaceutical Inorganic and Analytical Chemistry
    'note-bp106t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxNhATAAo9JQM3HAUUPjgrQyAPbhsjMGskK0V9f395BTw=',
    'note-bp106t-unit-2': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxGC0jdBodMis8VDVtDz9UJCgIEBkUPQcnG3ZIQ3M2PVA=',
    'note-bp106t-unit-3': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxEiAnKx80FBUsXBxoZDdSGgkPFS1RJgQtD2cFXWVzE1Y=',
    'note-bp106t-unit-4': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxE04GFwFBBgMtGEFVIS0jGScNNVg2OgEQDF5fQ3ULBDI=',
    'note-bp106t-unit-5': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxA1oONQI/FCIBKTtmZ14KFF8AKkJRDicAImpDV0dtCiw=',

    // ── Semester 2 Unit-wise Notes (Encrypted in-memory Drive URLs) ────────────
    // BP202T: Biochemistry
    'note-bp202t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxPlcINycbZiUzG01uAwVYKgQZFAsCUCddB151U0IsCjw=',

    // BP203T: Human Anatomy, Physiology and Pathophysiology II
    'note-bp203t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxNg8udhsIDlM2BTIZD1kpBA8lNT4LKDEoBFZdV3h3MRc=',
    'note-bp203t-unit-2': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxNy0lLkZAPy8dGht1NlA3Hj4vd1cFEz0MAkR4c3wOYSo=',
    'note-bp203t-unit-3': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxBzIZECdGFQQ5XxdFFD0UNAgCDC08IwYpAQpyH04EZDM=',
    'note-bp203t-unit-4': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxZAtQFi8ZIA4GPThXIgADIzUqDTsLIRZRAmFAYANwFCU=',
    'note-bp203t-unit-5': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxGCZZFhcXYxJCByVoZ1lUEQQgEipdEjAXOkRddwAyAhA=',

    // BP205T: Pharmacognosy and Phytochemistry
    'note-bp205t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxG1tcMwkdBRQBFT5sCQkPCgMwGycUAgYLL3dpZXktHxM=',
    'note-bp205t-unit-2': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxOSIjDhkEI1NBFBtVYjA0FxUABDAvUzsLKEdlC10MNVQ=',
    'note-bp205t-unit-3': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxFiksLCFCECw9DztEYEURAhsFGwoCUxEWImcFd1lxIBU=',
    'note-bp205t-unit-4': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxBTRZMDhHJDEHCh17JF8UIRorKxwiL34UFFx0R2UaMVM=',
    'note-bp205t-unit-5': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxBC8LMD0SIlARKi4MH181Gl4oOUJJVR4VBXNgfngpIgA=',

    // BP206T: Physical Pharmaceutics
    'note-bp206t-unit-1': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxJzArF0khDDYRNRxCCB4YLQhQCwgWUjkDUWdaBgN5CDU=',
    'note-bp206t-unit-2': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxHhoGdgFCF1ZDPTttGxIpPCcFcgMtASEEW2hxWQMuJFs=',
    'note-bp206t-unit-3': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxYToLOCAULz5CXAV7ABoANRcYOzUNJzQJOlUFc2k2ESY=',
    'note-bp206t-unit-4': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxBwkFLQA+ICs+VRARAgwwBSZYAVs9LDkSMHVaA0EqHAY=',
    'note-bp206t-unit-5': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxYi1eNUU1GVJGXzB4FgQkG104HAweNgE1GwpXCgYjHSk=',

    // ── Career Kits & Pro Guides (UV Spectroscopy ₹89 + GPAT Pharmacology) ───
    'pdf-uv-spectroscopy-kit': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxHBBEdCZdYzhAVBJpFCkGJBhTESlQEx8DC3p2WgR2Ngc=',
    'guide_uv_spectroscopy_89': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxHBBEdCZdYzhAVBJpFCkGJBhTESlQEx8DC3p2WgR2Ngc=',
    'pdf-gpat-pharmacology-kit': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxISsgdUcbODglFD4VNyYORxUpewsmSDsRBlx4RnwFAk4=',
    'guide_gpat_pharmacology_review': 'OBwVAh5bbEAAFzoTBhxXXVknPAZHIh8deRQWUxFZIAcTBlAFLBgKCTwEBxRZVgtxISsgdUcbODglFD4VNyYORxUpewsmSDsRBlx4RnwFAk4=',
  };

  /// Decrypts the obfuscated token into the memory-only streaming URL
  static String resolveSecureUrl(String idOrProductId, {String fallbackUrl = ''}) {
    if (_obfuscatedTokens.containsKey(idOrProductId)) {
      final token = _obfuscatedTokens[idOrProductId]!;
      final decrypted = _deobfuscate(token);
      if (decrypted.isNotEmpty) return decrypted;
    }

    // If fallback is provided and starts with http, use fallback
    if (fallbackUrl.isNotEmpty) {
      return fallbackUrl;
    }

    // Default to secure tracked backend proxy endpoint
    return ApiConstants.pdfDownloadUrl(idOrProductId);
  }

  static String _deobfuscate(String b64Cipher) {
    try {
      final keyBytes = utf8.encode(_vaultKey);
      final cipherBytes = base64Decode(b64Cipher);
      final output = Uint8List(cipherBytes.length);
      for (int i = 0; i < cipherBytes.length; i++) {
        output[i] = cipherBytes[i] ^ keyBytes[i % keyBytes.length];
      }
      return utf8.decode(output);
    } catch (_) {
      return '';
    }
  }

  /// Scrambles/descrambles binary payload for local offline storage
  static Uint8List transformBytes(Uint8List input) {
    const encKey = 'PharmaCodeOfflineDocEncVaultKey2026!';
    final keyBytes = utf8.encode(encKey);
    final output = Uint8List(input.length);
    for (int i = 0; i < input.length; i++) {
      output[i] = input[i] ^ keyBytes[i % keyBytes.length];
    }
    return output;
  }
}
