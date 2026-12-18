import type { GpatQuestion } from "./types";

export const CHEMISTRY_QUESTIONS: GpatQuestion[] = [
    {
        id: 1,
        subject: "pharmaceutical-chemistry",
        topic: "UV-Visible Spectroscopy",
        year: 2024,
        question: "According to Woodward-Fieser rules, the base value for a homoannular conjugated diene is:",
        options: ["214 nm", "217 nm", "253 nm", "273 nm"],
        correctIndex: 2,
        explanation: "Per Woodward-Fieser rules (Pavia), a homoannular conjugated diene (both double bonds in the same ring) has a base λmax of 253 nm, whereas a heteroannular diene has a base value of 214 nm."
    },
    {
        id: 2,
        subject: "pharmaceutical-chemistry",
        topic: "IR Spectroscopy",
        year: 2023,
        question: "Which of the following functional groups shows a sharp, strong absorption band around 1715 cm⁻¹ in IR spectroscopy?",
        options: ["Aliphatic ketone (C=O)", "Aliphatic amine (N-H)", "Aliphatic ether (C-O-C)", "Terminal alkyne (C≡C)"],
        correctIndex: 0,
        explanation: "Saturated aliphatic ketones exhibit a characteristic strong C=O stretching absorption near 1715 cm⁻¹. Conjugation lowers this frequency by 20–30 cm⁻¹."
    },
    {
        id: 3,
        subject: "pharmaceutical-chemistry",
        topic: "NMR Spectroscopy",
        year: 2024,
        question: "Tetramethylsilane (TMS) is used as an internal standard in ¹H-NMR spectroscopy because:",
        options: [
            "It has 12 equivalent protons giving a single sharp peak at δ 0 ppm",
            "It is highly reactive and forms stable complexes with analytes",
            "It absorbs downfield at δ 10 ppm away from organic protons",
            "It is non-volatile and has a high boiling point above 200 °C"
        ],
        correctIndex: 0,
        explanation: "TMS has 12 chemically and magnetically equivalent protons shielded by silicon, producing a single sharp reference peak at δ 0.0 ppm, upfield from almost all organic protons."
    },
    {
        id: 4,
        subject: "pharmaceutical-chemistry",
        topic: "Mass Spectrometry",
        year: 2022,
        question: "According to the Nitrogen Rule in mass spectrometry, a neutral organic molecule containing an odd number of nitrogen atoms will have:",
        options: [
            "An even nominal molecular mass",
            "An odd nominal molecular mass",
            "No molecular ion peak (M⁺)",
            "An M+2 peak equal in intensity to M⁺"
        ],
        correctIndex: 1,
        explanation: "The Nitrogen Rule states that organic compounds with an odd number of nitrogen atoms have an odd nominal molecular weight, whereas compounds with zero or an even number of nitrogens have an even molecular weight."
    },
    {
        id: 5,
        subject: "pharmaceutical-chemistry",
        topic: "Titrimetric Analysis",
        year: 2023,
        question: "In Karl Fischer titration for moisture determination, which reagent is NOT part of the classic Karl Fischer reagent?",
        options: ["Iodine (I₂)", "Sulfur dioxide (SO₂)", "Pyridine or Imidazole", "Potassium permanganate (KMnO₄)"],
        correctIndex: 3,
        explanation: "Classic Karl Fischer reagent consists of iodine, sulfur dioxide, a base (pyridine or imidazole), and methanol. KMnO₄ is not used in Karl Fischer titration."
    },
    {
        id: 6,
        subject: "pharmaceutical-chemistry",
        topic: "Chromatography",
        year: 2024,
        question: "In reversed-phase HPLC (RP-HPLC), the stationary phase and mobile phase are respectively:",
        options: [
            "Polar stationary phase and non-polar mobile phase",
            "Non-polar stationary phase (e.g., C18) and polar mobile phase",
            "Ion-exchange resin and pure hexane",
            "Silica gel and 100% chloroform"
        ],
        correctIndex: 1,
        explanation: "Reversed-phase HPLC uses a hydrophobic/non-polar stationary phase (such as octadecylsilane, C18) and a polar mobile phase (water, methanol, acetonitrile)."
    },
    {
        id: 7,
        subject: "pharmaceutical-chemistry",
        topic: "Chromatography",
        year: 2021,
        question: "In the Van Deemter equation (H = A + B/u + C·u), the term 'A' represents:",
        options: [
            "Longitudinal diffusion",
            "Eddy diffusion (multiple path effect)",
            "Resistance to mass transfer",
            "Column dead volume"
        ],
        correctIndex: 1,
        explanation: "In the Van Deemter equation, A represents Eddy diffusion (multipath dispersion through packed particles), B/u represents longitudinal diffusion, and C·u represents mass transfer resistance."
    },
    {
        id: 8,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Beta-Lactams",
        year: 2023,
        question: "Which structural feature in Penicillin G makes it acid-labile and unsuitable for oral administration?",
        options: [
            "Absence of an electron-withdrawing group on the α-carbon of the acyl side chain",
            "Presence of a 7-methoxy group",
            "Presence of a cephalosporin dihydrothiazine ring",
            "Presence of a bulky isoxazolyl ring"
        ],
        correctIndex: 0,
        explanation: "Penicillin G lacks an electron-withdrawing group (like -NH₂ in ampicillin or phenoxy in penicillin V) on the α-carbon of the side chain, allowing carbonyl oxygen attack on the β-lactam ring in gastric acid."
    },
    {
        id: 9,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Sulfonamides",
        year: 2022,
        question: "Sulfonamides act as competitive inhibitors of which bacterial enzyme?",
        options: ["Dihydrofolate reductase", "Dihydropteroate synthase", "DNA gyrase", "Transpeptidase"],
        correctIndex: 1,
        explanation: "Sulfonamides are structural analogues of p-aminobenzoic acid (PABA) and competitively inhibit dihydropteroate synthase, blocking folic acid synthesis."
    },
    {
        id: 10,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Benzodiazepines",
        year: 2024,
        question: "In the SAR of 1,4-benzodiazepines, an electron-withdrawing substituent (such as -Cl or -NO₂) at position 7:",
        options: [
            "Abolishes all CNS activity",
            "Is essential for high anxiolytic/sedative activity",
            "Converts the drug into an inverse agonist",
            "Causes rapid renal elimination without metabolism"
        ],
        correctIndex: 1,
        explanation: "Per Wilson & Gisvold, an electron-withdrawing group (-Cl, -Br, -NO₂, -CF₃) at C-7 of the A-ring markedly enhances 1,4-benzodiazepine receptor binding and activity."
    },
    {
        id: 11,
        subject: "pharmaceutical-chemistry",
        topic: "Stereochemistry",
        year: 2023,
        question: "A pair of stereoisomers that are non-superimposable mirror images of each other are called:",
        options: ["Diastereomers", "Enantiomers", "Epimers", "Anomers"],
        correctIndex: 1,
        explanation: "Enantiomers are stereoisomers that are non-superimposable mirror images of each other and rotate plane-polarized light equally in opposite directions."
    },
    {
        id: 12,
        subject: "pharmaceutical-chemistry",
        topic: "Stereochemistry",
        year: 2021,
        question: "According to Cahn-Ingold-Prelog (CIP) priority rules, which group has the HIGHEST priority?",
        options: ["-CH₂OH", "-CHO", "-COOH", "-CH₃"],
        correctIndex: 2,
        explanation: "Under CIP rules, -COOH (carbon bonded to three oxygens: =O and -OH) outranks -CHO (bonded to two oxygens), -CH₂OH (one oxygen), and -CH₃."
    },
    {
        id: 13,
        subject: "pharmaceutical-chemistry",
        topic: "Organic Chemistry — Aromaticity",
        year: 2022,
        question: "According to Hückel's rule, a planar, cyclic, fully conjugated system is aromatic if it contains:",
        options: ["4n π electrons", "(4n + 2) π electrons", "2n π electrons", "(4n + 1) π electrons"],
        correctIndex: 1,
        explanation: "Hückel's rule states that a cyclic, planar, fully conjugated molecule is aromatic when it has (4n + 2) π electrons (e.g., 2, 6, 10, 14)."
    },
    {
        id: 14,
        subject: "pharmaceutical-chemistry",
        topic: "Organic Chemistry — Heterocycles",
        year: 2024,
        question: "Which of the following five-membered heterocycles is the MOST aromatic (highest resonance energy)?",
        options: ["Furan", "Pyrrole", "Thiophene", "Cyclopentadiene"],
        correctIndex: 2,
        explanation: "Among 5-membered heterocycles, aromaticity order is Thiophene > Pyrrole > Furan, because sulfur's lower electronegativity allows better delocalization of the lone pair."
    },
    {
        id: 15,
        subject: "pharmaceutical-chemistry",
        topic: "Organic Chemistry — Named Reactions",
        year: 2023,
        question: "The Hofmann bromamide degradation reaction converts a primary amide into a:",
        options: [
            "Primary amine with one less carbon atom",
            "Secondary amine with one more carbon atom",
            "Carboxylic acid with the same carbon count",
            "Nitrile with one less carbon atom"
        ],
        correctIndex: 0,
        explanation: "Hofmann bromamide reaction (RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O) yields a primary amine containing one carbon fewer than the starting amide."
    },
    {
        id: 16,
        subject: "pharmaceutical-chemistry",
        topic: "Organic Chemistry — Named Reactions",
        year: 2020,
        question: "Which reagent is used in the Wolff-Kishner reduction to convert a carbonyl group (>C=O) into a methylene group (-CH₂-)?",
        options: [
            "Zn-Hg / conc. HCl",
            "Hydrazine (NH₂NH₂) and strong base (KOH) with heating",
            "LiAlH₄ in dry ether",
            "NaBH₄ in methanol"
        ],
        correctIndex: 1,
        explanation: "Wolff-Kishner reduction uses hydrazine and a strong base (KOH/ethylene glycol) under heat. Zn-Hg/HCl is the Clemmensen reduction."
    },
    {
        id: 17,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Local Anesthetics",
        year: 2022,
        question: "Lidocaine is classified chemically as an:",
        options: ["Ester local anesthetic", "Amide (anilide) local anesthetic", "Piperidine local anesthetic", "Quinoline local anesthetic"],
        correctIndex: 1,
        explanation: "Lidocaine (lignocaine) contains an amide linkage (-NHCO-) between the xylidine aromatic ring and the tertiary amine side chain, making it more stable to hydrolysis than ester local anesthetics like procaine."
    },
    {
        id: 18,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Cholinergics",
        year: 2021,
        question: "According to the 'Rule of Five' by Ing for muscarinic agonists, maximal activity requires how many atoms between the quaternary nitrogen and the terminal hydrogen/methyl?",
        options: ["3 atoms", "5 atoms", "7 atoms", "9 atoms"],
        correctIndex: 1,
        explanation: "Ing's Rule of Five states that for optimal muscarinic potency, there should be a chain of 5 atoms between the quaternary ammonium nitrogen and the terminal methyl group (e.g., acetylcholine)."
    },
    {
        id: 19,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Adrenergics",
        year: 2023,
        question: "In catecholamines, replacing the N-methyl group of epinephrine with an N-isopropyl group (as in isoproterenol) results in:",
        options: [
            "Selective α₁-adrenergic agonism",
            "Increased β-adrenergic selectivity and loss of α-activity",
            "Complete adrenergic antagonism",
            "Inhibition of COMT metabolism"
        ],
        correctIndex: 1,
        explanation: "Increasing the size of the alkyl substituent on the amino nitrogen of catecholamines shifts selectivity toward β-receptors (e.g., isoproterenol is a non-selective β-agonist)."
    },
    {
        id: 20,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Opioids",
        year: 2024,
        question: "Replacing the N-methyl group of morphine with an N-allyl group produces which opioid antagonist?",
        options: ["Codeine", "Nalorphine / Naloxone-type antagonist", "Heroin", "Meperidine"],
        correctIndex: 1,
        explanation: "N-allyl substitution on morphine yields nalorphine (mixed agonist-antagonist); similar N-allyl substitution on oxymorphone yields the pure opioid antagonist naloxone."
    },
    {
        id: 21,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — NSAIDs",
        year: 2022,
        question: "Indomethacin belongs to which chemical class of NSAIDs?",
        options: ["Salicylates", "Indole acetic acid derivatives", "Oxicams", "Pyrazolone derivatives"],
        correctIndex: 1,
        explanation: "Indomethacin is an indole-3-acetic acid derivative (1-(4-chlorobenzoyl)-5-methoxy-2-methyl-1H-indole-3-acetic acid)."
    },
    {
        id: 22,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — ACE Inhibitors",
        year: 2023,
        question: "Which of the following ACE inhibitors is NOT a prodrug and is active directly without hepatic ester hydrolysis?",
        options: ["Enalapril", "Ramipril", "Lisinopril", "Perindopril"],
        correctIndex: 2,
        explanation: "Captopril and lisinopril are active drugs as administered, whereas enalapril, ramipril, and perindopril are ethyl ester prodrugs converted to active diacids in the liver."
    },
    {
        id: 23,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Statins",
        year: 2024,
        question: "The pharmacophore essential for HMG-CoA reductase inhibition by statins is:",
        options: [
            "3,5-Dihydroxyheptanoic acid (or its lactone prodrug)",
            "1,4-Dihydropyridine ring",
            "Imidazole-5-carboxylic acid",
            "Phenoxyisobutyric acid"
        ],
        correctIndex: 0,
        explanation: "All statins mimic the endogenous substrate HMG-CoA via a 3,5-dihydroxyheptanoic acid moiety (simvastatin and lovastatin are administered as lactone prodrugs)."
    },
    {
        id: 24,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Antineoplastics",
        year: 2021,
        question: "Cisplatin exerts its anticancer cytotoxicity primarily by:",
        options: [
            "Inhibiting dihydrofolate reductase",
            "Forming intrastrand DNA cross-links at N7 of guanine",
            "Stabilizing microtubules during mitosis",
            "Inhibiting topoisomerase I"
        ],
        correctIndex: 1,
        explanation: "Cisplatin undergoes aquation intracellularly and binds predominantly to the N7 position of adjacent guanine bases on DNA, forming 1,2-intrastrand cross-links."
    },
    {
        id: 25,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Antimalarials",
        year: 2022,
        question: "Artemisinin contains which unusual functional group essential for its antimalarial activity?",
        options: ["Endoperoxide bridge (-O-O-)", "Aziridine ring", "Beta-lactam ring", "Sulfonylurea moiety"],
        correctIndex: 0,
        explanation: "Artemisinin is a sesquiterpene lactone containing an endoperoxide bridge (1,2,4-trioxane ring) that is cleaved by heme iron in Plasmodium to generate cytotoxic free radicals."
    },
    {
        id: 26,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Antivirals",
        year: 2023,
        question: "Acyclovir is an acyclic nucleoside analogue of which purine base?",
        options: ["Adenine", "Guanine", "Cytosine", "Thymine"],
        correctIndex: 1,
        explanation: "Acyclovir (9-[(2-hydroxyethoxy)methyl]guanine) is an acyclic guanosine analogue selectively phosphorylated by viral thymidine kinase."
    },
    {
        id: 27,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — H2 Antagonists",
        year: 2020,
        question: "Why was cimetidine's thiourea group (in metiamide) replaced with a cyanoguanidine group?",
        options: [
            "To increase blood-brain barrier penetration",
            "To eliminate agranulocytosis and nephrotoxicity associated with thiourea",
            "To convert it into a proton pump inhibitor",
            "To make it water-insoluble"
        ],
        correctIndex: 1,
        explanation: "Metiamide caused agranulocytosis due to its thiourea moiety. Bioisosteric replacement with cyanoguanidine yielded cimetidine without that hematologic toxicity."
    },
    {
        id: 28,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — PPIs",
        year: 2024,
        question: "Omeprazole is a prodrug that is activated in the acidic parietal cell canaliculi to form a:",
        options: ["Sulfenic acid / cyclic sulfenamide", "Quaternary ammonium salt", "Epoxide intermediate", "Free radical"],
        correctIndex: 0,
        explanation: "Proton pump inhibitors (omeprazole) undergo acid-catalyzed rearrangement to a tetracyclic sulfenamide that covalently binds Cys813 on H⁺/K⁺-ATPase."
    },
    {
        id: 29,
        subject: "pharmaceutical-chemistry",
        topic: "Pharmaceutical Analysis — Limit Tests",
        year: 2023,
        question: "In the IP limit test for iron, the purple color is formed due to the reaction of ferrous ions with:",
        options: ["Potassium ferrocyanide", "Thioglycolic acid in ammoniacal medium", "Barium chloride", "Silver nitrate"],
        correctIndex: 1,
        explanation: "In the Indian Pharmacopoeia limit test for iron, thioglycolic acid reduces Fe³⁺ to Fe²⁺ and forms a purple-colored ferrous thioglycolate complex in alkaline (ammoniacal) medium."
    },
    {
        id: 30,
        subject: "pharmaceutical-chemistry",
        topic: "Pharmaceutical Analysis — Limit Tests",
        year: 2022,
        question: "In the Gutzeit test for arsenic (IP), arsine gas (AsH₃) reacts with which paper to produce a yellow-brown stain?",
        options: ["Lead acetate paper", "Mercuric chloride paper", "Starch iodide paper", "Litmus paper"],
        correctIndex: 1,
        explanation: "In the IP arsenic limit test, AsH₃ gas passes through lead acetate cotton wool (to trap H₂S) and reacts with mercuric chloride paper to form a yellow-brown stain."
    },
    {
        id: 31,
        subject: "pharmaceutical-chemistry",
        topic: "Complexometric Titration",
        year: 2021,
        question: "Eriochrome Black T (EBT) indicator is used in EDTA titrations at what optimal pH range?",
        options: ["pH 1–2", "pH 4–5", "pH 10 (ammonia buffer)", "pH 13–14"],
        correctIndex: 2,
        explanation: "EBT works best at pH ~10 (NH₄Cl/NH₄OH buffer), where the free indicator is blue and the metal-EBT complex is wine-red."
    },
    {
        id: 32,
        subject: "pharmaceutical-chemistry",
        topic: "Non-Aqueous Titration",
        year: 2024,
        question: "Which titrant is most commonly used in the non-aqueous titration of weakly basic drugs (such as ephedrine or caffeine)?",
        options: [
            "Sodium methoxide in methanol",
            "Perchloric acid (HClO₄) in glacial acetic acid",
            "Tetrabutylammonium hydroxide",
            "Aqueous NaOH"
        ],
        correctIndex: 1,
        explanation: "Weak bases are titrated in glacial acetic acid (a protogenic solvent that enhances basicity) using standard perchloric acid (HClO₄) as the titrant."
    },
    {
        id: 33,
        subject: "pharmaceutical-chemistry",
        topic: "Precipitation Titration",
        year: 2022,
        question: "Volhard's method for halide estimation uses which indicator to detect excess Ag⁺ back-titrated with thiocyanate?",
        options: ["Potassium chromate", "Ferric ammonium sulfate (Fe³⁺)", "Fluorescein", "Phenolphthalein"],
        correctIndex: 1,
        explanation: "Volhard's method uses ferric alum (Fe³⁺) in acidic medium; after all Ag⁺ precipitates as AgSCN, the first drop of excess SCN⁻ forms blood-red [Fe(SCN)]²⁺."
    },
    {
        id: 34,
        subject: "pharmaceutical-chemistry",
        topic: "Electrochemistry — Polarography",
        year: 2020,
        question: "In polarography, the Ilkovic equation relates the diffusion current (i_d) to concentration. Which electrode is traditionally used?",
        options: [
            "Dropping Mercury Electrode (DME)",
            "Glass membrane electrode",
            "Platinum wire electrode",
            "Graphite rod"
        ],
        correctIndex: 0,
        explanation: "Polarography uses a Dropping Mercury Electrode (DME) as the working microelectrode, and the Ilkovic equation describes the limiting diffusion current."
    },
    {
        id: 35,
        subject: "pharmaceutical-chemistry",
        topic: "Fluorimetry",
        year: 2023,
        question: "Which of the following factors typically INCREASES fluorescence intensity of a molecule?",
        options: [
            "Presence of heavy atoms (like I or Br)",
            "Molecular rigidity and planar conjugated structure",
            "Dissolved paramagnetic oxygen",
            "High temperature causing collisional quenching"
        ],
        correctIndex: 1,
        explanation: "Structural rigidity minimizes non-radiative vibrational relaxation, enhancing fluorescence quantum yield. Heavy atoms, O₂, and high temperatures quench fluorescence."
    },
    {
        id: 36,
        subject: "pharmaceutical-chemistry",
        topic: "IR Spectroscopy",
        year: 2021,
        question: "Why must solid samples for IR spectroscopy be ground with KBr rather than NaCl or glass cells?",
        options: [
            "KBr is transparent in the mid-IR region (4000–400 cm⁻¹) and forms a clear pellet under pressure",
            "KBr reacts chemically with alcohols to enhance peaks",
            "Glass is opaque only below 500 cm⁻¹",
            "KBr acts as a fluorescence sensitizer"
        ],
        correctIndex: 0,
        explanation: "Alkali halides like KBr do not absorb IR radiation in the 4000–400 cm⁻¹ range and undergo plastic flow under pressure to form transparent discs."
    },
    {
        id: 37,
        subject: "pharmaceutical-chemistry",
        topic: "AAS / Flame Photometry",
        year: 2022,
        question: "Atomic Absorption Spectroscopy (AAS) commonly uses which radiation source?",
        options: ["Deuterium lamp", "Hollow Cathode Lamp (HCL)", "Globar (SiC) source", "Nernst glower"],
        correctIndex: 1,
        explanation: "AAS uses a Hollow Cathode Lamp (HCL) made of the specific analyte metal to emit narrow-line atomic emission spectra matching the element being analyzed."
    },
    {
        id: 38,
        subject: "pharmaceutical-chemistry",
        topic: "Drug Metabolism",
        year: 2024,
        question: "Which of the following is a Phase II conjugation reaction?",
        options: [
            "Cytochrome P450-mediated aromatic hydroxylation",
            "Glucuronidation catalyzed by UDP-glucuronosyltransferase",
            "Oxidative N-dealkylation",
            "Ester hydrolysis by plasma esterases"
        ],
        correctIndex: 1,
        explanation: "Glucuronidation, sulfation, acetylation, methylation, and glutathione conjugation are Phase II synthetic/conjugation reactions; hydroxylation, dealkylation, and hydrolysis are Phase I."
    },
    {
        id: 39,
        subject: "pharmaceutical-chemistry",
        topic: "Prodrugs",
        year: 2023,
        question: "Chloramphenicol palmitate is formulated as a prodrug primarily to:",
        options: [
            "Increase water solubility for IV injection",
            "Mask the bitter taste of chloramphenicol in pediatric suspensions",
            "Increase CNS penetration across the blood-brain barrier",
            "Prevent hepatic glucuronidation"
        ],
        correctIndex: 1,
        explanation: "Chloramphenicol is extremely bitter; esterification to the insoluble palmitate ester masks the bitter taste in oral pediatric suspensions and is hydrolyzed in the GI tract."
    },
    {
        id: 40,
        subject: "pharmaceutical-chemistry",
        topic: "Inorganic Pharmaceuticals",
        year: 2021,
        question: "Barium sulfate (BaSO₄) is safely used as an oral radiopaque contrast medium despite barium's toxicity because:",
        options: [
            "It is rapidly detoxified by hepatic CYP450",
            "It is virtually insoluble in water and gastric acid, so Ba²⁺ is not absorbed",
            "It is chelated by gastric mucin",
            "It is excreted unchanged via sweat glands"
        ],
        correctIndex: 1,
        explanation: "BaSO₄ has an extremely low solubility product (Ksp ≈ 1.1 × 10⁻¹⁰), making it insoluble in GI fluids so toxic free Ba²⁺ ions are not absorbed."
    },
    {
        id: 41,
        subject: "pharmaceutical-chemistry",
        topic: "Inorganic Pharmaceuticals",
        year: 2022,
        question: "Which antacid combination pairs a fast-acting, constipation-causing agent with a slower, laxative-effect agent?",
        options: [
            "Sodium bicarbonate + Calcium carbonate",
            "Aluminum hydroxide + Magnesium hydroxide",
            "Bismuth subsalicylate + Simethicone",
            "Potassium citrate + Sodium citrate"
        ],
        correctIndex: 1,
        explanation: "Aluminum hydroxide causes constipation while magnesium hydroxide causes osmotic diarrhea; combining them balances bowel motility while providing sustained acid neutralization."
    },
    {
        id: 42,
        subject: "pharmaceutical-chemistry",
        topic: "Inorganic Pharmaceuticals",
        year: 2020,
        question: "In Lugol's solution (Strong Iodine Solution IP), potassium iodide (KI) is added to:",
        options: [
            "Act as a preservative",
            "Solubilize iodine by forming the water-soluble triiodide ion (I₃⁻)",
            "Neutralize acidic pH",
            "Prevent photodegradation"
        ],
        correctIndex: 1,
        explanation: "Elemental iodine is poorly soluble in water; KI reacts with I₂ to form the soluble triiodide complex (I⁻ + I₂ ⇌ I₃⁻)."
    },
    {
        id: 43,
        subject: "pharmaceutical-chemistry",
        topic: "Quantitative Structure-Activity Relationship (QSAR)",
        year: 2024,
        question: "In Hansch QSAR analysis, the parameter 'σ' (sigma) represents:",
        options: [
            "Lipophilicity (log P)",
            "Hammett electronic substituent constant",
            "Taft steric parameter (Es)",
            "Molar refractivity (MR)"
        ],
        correctIndex: 1,
        explanation: "In the Hansch equation, π or log P represents hydrophobicity, σ (Hammett constant) represents electronic effects, and Es (Taft) or MR represents steric effects."
    },
    {
        id: 44,
        subject: "pharmaceutical-chemistry",
        topic: "Lipinski's Rule of 5",
        year: 2023,
        question: "According to Lipinski's Rule of Five for oral drug-likeness, a compound is likely to have poor absorption if it has:",
        options: [
            "Molecular weight < 500 Da",
            "More than 5 hydrogen bond donors (HBD)",
            "Log P < 5",
            "Fewer than 10 hydrogen bond acceptors (HBA)"
        ],
        correctIndex: 1,
        explanation: "Lipinski's Rule of Five flags poor oral absorption/permeation when MW > 500, Log P > 5, H-bond donors > 5, or H-bond acceptors > 10."
    },
    {
        id: 45,
        subject: "pharmaceutical-chemistry",
        topic: "Organic Chemistry — Acidity & Basicity",
        year: 2022,
        question: "Which of the following nitrogen heterocycles is the STRONGEST base in aqueous solution?",
        options: ["Pyrrole", "Pyridine", "Piperidine", "Aniline"],
        correctIndex: 2,
        explanation: "Piperidine (pKa ≈ 11.1) is a saturated cyclic secondary amine with an sp³ nitrogen lone pair, making it far more basic than pyridine (sp², pKa ≈ 5.2), aniline (pKa ≈ 4.6), or pyrrole (lone pair in aromatic sextet)."
    },
    {
        id: 46,
        subject: "pharmaceutical-chemistry",
        topic: "Organic Chemistry — Reaction Mechanisms",
        year: 2021,
        question: "Which statement is TRUE regarding an SN2 nucleophilic substitution reaction?",
        options: [
            "It proceeds via a carbocation intermediate",
            "It follows first-order kinetics",
            "It proceeds with 100% inversion of configuration (Walden inversion)",
            "Tertiary alkyl halides react fastest"
        ],
        correctIndex: 2,
        explanation: "SN2 is a concerted bimolecular reaction (rate = k[RX][Nu]) with backside attack leading to complete inversion of stereochemical configuration; reactivity order is CH₃ > 1° > 2° > 3°."
    },
    {
        id: 47,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Diuretics",
        year: 2023,
        question: "Acetazolamide inhibits carbonic anhydrase and belongs to which chemical class?",
        options: ["Thiazides", "Thiadiazole sulfonamides", "Phenoxyacetic acid derivatives", "Pteridine derivatives"],
        correctIndex: 1,
        explanation: "Acetazolamide is a 1,3,4-thiadiazole-2-sulfonamide derivative. The unsubstituted sulfonamide (-SO₂NH₂) group is essential for carbonic anhydrase inhibition."
    },
    {
        id: 48,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Antidiabetics",
        year: 2024,
        question: "Metformin belongs to which chemical class of oral hypoglycemic agents?",
        options: ["Sulfonylureas", "Biguanides", "Thiazolidinediones", "Meglitinides"],
        correctIndex: 1,
        explanation: "Metformin (1,1-dimethylbiguanide) is a biguanide that decreases hepatic gluconeogenesis and improves insulin sensitivity."
    },
    {
        id: 49,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Steroids",
        year: 2022,
        question: "Introduction of a Δ¹ double bond in hydrocortisone yields prednisolone, which exhibits:",
        options: [
            "Increased glucocorticoid potency and reduced mineralocorticoid activity",
            "Complete loss of anti-inflammatory activity",
            "Pure mineralocorticoid activity",
            "Conversion into an estrogen"
        ],
        correctIndex: 0,
        explanation: "A C1=C2 double bond (as in prednisolone from hydrocortisone) increases glucocorticoid anti-inflammatory potency ~4-fold while decreasing sodium-retaining mineralocorticoid activity."
    },
    {
        id: 50,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Fluoroquinolones",
        year: 2023,
        question: "In the SAR of fluoroquinolones (e.g., ciprofloxacin), the fluorine atom at C-6 and piperazinyl group at C-7 respectively enhance:",
        options: [
            "DNA gyrase inhibition/cell penetration and Gram-negative spectrum",
            "Beta-lactamase resistance and oral taste",
            "Renal tubular secretion and GABA antagonism",
            "Acid stability and phototoxicity reduction"
        ],
        correctIndex: 0,
        explanation: "A C-6 fluorine dramatically increases DNA gyrase binding and bacterial cell penetration; a C-7 piperazine ring broadens activity against Gram-negative bacteria including Pseudomonas."
    },
    {
        id: 51,
        subject: "pharmaceutical-chemistry",
        topic: "Thermal Analysis",
        year: 2021,
        question: "Differential Scanning Calorimetry (DSC) measures:",
        options: [
            "Change in sample mass as a function of temperature",
            "Difference in heat flow into a sample and reference as a function of temperature",
            "Refractive index variation with wavelength",
            "Conductivity of a molten salt"
        ],
        correctIndex: 1,
        explanation: "DSC measures heat flow difference (ΔdH/dt) between sample and reference to detect melting points, glass transitions, polymorphism, and purity. Mass change is measured by TGA."
    },
    {
        id: 52,
        subject: "pharmaceutical-chemistry",
        topic: "X-Ray Diffraction",
        year: 2022,
        question: "Bragg's Law, used in Powder X-Ray Diffraction (PXRD) to characterize drug polymorphs, is expressed as:",
        options: ["nλ = 2d sinθ", "A = εbc", "E = hν", "PV = nRT"],
        correctIndex: 0,
        explanation: "Bragg's equation is nλ = 2d sinθ, where n is order of reflection, λ is X-ray wavelength, d is interplanar spacing, and θ is the diffraction angle."
    },
    {
        id: 53,
        subject: "pharmaceutical-chemistry",
        topic: "UV-Visible Spectroscopy",
        year: 2020,
        question: "A shift of absorption maximum (λmax) to a LONGER wavelength is termed:",
        options: ["Hypsochromic shift", "Bathochromic shift (red shift)", "Hypochromic effect", "Hyperchromic effect"],
        correctIndex: 1,
        explanation: "Bathochromic shift (red shift) moves λmax to a longer wavelength; hypsochromic (blue shift) moves λmax to a shorter wavelength."
    },
    {
        id: 54,
        subject: "pharmaceutical-chemistry",
        topic: "IR Spectroscopy",
        year: 2024,
        question: "In IR spectroscopy, the 'fingerprint region' lies between:",
        options: ["4000–2500 cm⁻¹", "2500–2000 cm⁻¹", "1500–400 cm⁻¹", "10,000–4000 cm⁻¹"],
        correctIndex: 2,
        explanation: "The 1500–400 cm⁻¹ (or 1400–600 cm⁻¹) region contains complex skeletal C-C, C-O, C-N stretching and bending vibrations unique to each molecule, known as the fingerprint region."
    },
    {
        id: 55,
        subject: "pharmaceutical-chemistry",
        topic: "NMR Spectroscopy",
        year: 2023,
        question: "In ¹H-NMR, a proton attached to a benzene ring typically resonates in which chemical shift (δ) region?",
        options: ["δ 0.8–1.5 ppm", "δ 2.0–2.5 ppm", "δ 6.5–8.5 ppm", "δ 9.5–10.5 ppm"],
        correctIndex: 2,
        explanation: "Aromatic protons are deshielded by the diamagnetic ring current and typically appear at δ 6.5–8.5 ppm."
    },
    {
        id: 56,
        subject: "pharmaceutical-chemistry",
        topic: "Redox Titrations",
        year: 2021,
        question: "Why is potassium permanganate (KMnO₄) called a 'self-indicator' in redox titrations?",
        options: [
            "It changes color from colorless to yellow at pH 7",
            "The intense purple MnO₄⁻ ion is reduced to nearly colorless Mn²⁺, and the first excess drop imparts a persistent pink color",
            "It precipitates as MnO₂ at the endpoint",
            "It requires starch as an internal indicator"
        ],
        correctIndex: 1,
        explanation: "KMnO₄ is intensely purple; in acidic medium it reduces to colorless Mn²⁺, so the first drop of excess KMnO₄ turns the solution pale pink, signaling the endpoint."
    },
    {
        id: 57,
        subject: "pharmaceutical-chemistry",
        topic: "Diazotization Titration",
        year: 2022,
        question: "Assay of primary aromatic amines like sulfamethoxazole or procaine by IP uses sodium nitrite (NaNO₂) titration in acidic medium, also known as:",
        options: ["Karl Fischer titration", "Diazotization titration", "Kjeldahl method", "Iodometry"],
        correctIndex: 1,
        explanation: "Primary aromatic amines react quantitatively with nitrous acid (NaNO₂ + HCl) at 0–5 °C to form diazonium salts; endpoint is detected with starch-iodide paper or dead-stop amperometry."
    },
    {
        id: 58,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Antidepressants",
        year: 2023,
        question: "Fluoxetine is a selective serotonin reuptake inhibitor (SSRI) containing which halogen-substituted aromatic ring?",
        options: ["p-Trifluoromethylphenoxy ring", "Dichlorophenyl ring", "Bromopyridine ring", "Iodobenzene ring"],
        correctIndex: 0,
        explanation: "Fluoxetine is N-methyl-3-phenyl-3-[4-(trifluoromethyl)phenoxy]propan-1-amine; the para-trifluoromethyl group is critical for SERT selectivity."
    },
    {
        id: 59,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Antihistamines",
        year: 2024,
        question: "Second-generation H₁-antihistamines (e.g., cetirizine, fexofenadine) cause minimal sedation because:",
        options: [
            "They are zwitterionic/polar at physiological pH and are substrates for P-glycoprotein, limiting BBB penetration",
            "They irreversibly block H₂ receptors in the stomach",
            "They are rapidly hydrolyzed in saliva",
            "They act as muscarinic agonists"
        ],
        correctIndex: 0,
        explanation: "Second-generation antihistamines carry polar/zwitterionic groups (e.g., carboxylic acid in cetirizine/fexofenadine) and are effluxed by P-gp at the blood-brain barrier."
    },
    {
        id: 60,
        subject: "pharmaceutical-chemistry",
        topic: "Medicinal Chemistry — Vitamins",
        year: 2022,
        question: "Which vitamin is chemically known as Cyanocobalamin and contains a central cobalt atom in a corrin ring?",
        options: ["Vitamin B₁", "Vitamin B₆", "Vitamin B₁₂", "Vitamin B₉ (Folic acid)"],
        correctIndex: 2,
        explanation: "Vitamin B₁₂ (cyanocobalamin) is a water-soluble vitamin featuring a cobalt(III) ion coordinated within a tetrapyrrole corrin ring."
    }
];
