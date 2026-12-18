import type { GpatQuestion } from "./types";

export const PHARMACOLOGY_QUESTIONS: GpatQuestion[] = [
    {
        id: 121,
        subject: "pharmacology",
        topic: "General Pharmacology — Pharmacokinetics",
        year: 2024,
        question: "Which of the following drugs follows zero-order (saturation) elimination kinetics at therapeutic doses?",
        options: ["Amoxicillin", "Phenytoin", "Gentamicin", "Atenolol"],
        correctIndex: 1,
        explanation: "Phenytoin, ethanol, and high-dose salicylates saturate metabolizing enzymes at therapeutic concentrations, exhibiting zero-order (capacity-limited) kinetics."
    },
    {
        id: 122,
        subject: "pharmacology",
        topic: "General Pharmacology — Receptors",
        year: 2023,
        question: "A drug that binds to the same receptor site as an agonist and produces an opposite pharmacological effect (reducing constitutive activity) is called an:",
        options: ["Partial agonist", "Inverse agonist", "Allosteric modulator", "Physiological antagonist"],
        correctIndex: 1,
        explanation: "An inverse agonist stabilizes the inactive receptor conformation, reducing basal/constitutive receptor signaling (e.g., β-carbolines at GABA_A benzodiazepine site)."
    },
    {
        id: 123,
        subject: "pharmacology",
        topic: "Autonomic Pharmacology — Cholinergics",
        year: 2024,
        question: "Which drug is the specific antidote for organophosphate (e.g., malathion, parathion) poisoning to reactivate acetylcholinesterase?",
        options: ["Atropine alone", "Pralidoxime (2-PAM)", "Physostigmine", "Naloxone"],
        correctIndex: 1,
        explanation: "Atropine blocks muscarinic symptoms, while Pralidoxime (2-PAM) cleaves the phosphate-ester bond to regenerate acetylcholinesterase before 'aging' occurs."
    },
    {
        id: 124,
        subject: "pharmacology",
        topic: "Autonomic Pharmacology — Anticholinergics",
        year: 2022,
        question: "Tiotropium and ipratropium are preferred over atropine in COPD/asthma because:",
        options: [
            "They are quaternary ammonium compounds with poor systemic/CNS absorption and minimal mucociliary inhibition",
            "They stimulate β₂-receptors directly",
            "They inhibit leukotriene synthesis",
            "They cross the blood-brain barrier rapidly"
        ],
        correctIndex: 0,
        explanation: "Ipratropium and tiotropium are permanently charged quaternary muscarinic antagonists; when inhaled, they act locally in bronchi with minimal systemic or CNS side effects."
    },
    {
        id: 125,
        subject: "pharmacology",
        topic: "Autonomic Pharmacology — Adrenergics",
        year: 2023,
        question: "Prazosin is a selective α₁-adrenergic blocker known to cause which characteristic initial adverse effect?",
        options: [
            "Severe hypertension",
            "First-dose postural (orthostatic) hypotension",
            "Hyperkalemia",
            "Bronchospasm"
        ],
        correctIndex: 1,
        explanation: "Prazosin can cause marked venodilation and first-dose syncope/orthostatic hypotension; starting with a low bedtime dose minimizes this risk."
    },
    {
        id: 126,
        subject: "pharmacology",
        topic: "Autonomic Pharmacology — Beta Blockers",
        year: 2024,
        question: "Which β-blocker also possesses α₁-blocking activity and is used safely in hypertensive emergencies and pregnancy-induced hypertension?",
        options: ["Propranolol", "Atenolol", "Labetalol", "Esmolol"],
        correctIndex: 2,
        explanation: "Labetalol (and carvedilol) blocks both α₁ and β receptors. Labetalol IV/oral is a first-line choice in hypertensive emergencies and pre-eclampsia."
    },
    {
        id: 127,
        subject: "pharmacology",
        topic: "Cardiovascular — Antihypertensives",
        year: 2023,
        question: "Dry hacking cough and angioedema associated with ACE inhibitors (e.g., enalapril) are due to accumulation of:",
        options: ["Angiotensin II", "Bradykinin", "Aldosterone", "Renin"],
        correctIndex: 1,
        explanation: "ACE (kininase II) normally degrades bradykinin; ACE inhibition raises bradykinin levels in airways, causing dry cough and rare angioedema. ARBs lack this effect."
    },
    {
        id: 128,
        subject: "pharmacology",
        topic: "Cardiovascular — Heart Failure",
        year: 2022,
        question: "Digoxin increases cardiac contractility (positive inotropy) by:",
        options: [
            "Activating cardiac β₁-receptors",
            "Inhibiting sarcolemmal Na⁺/K⁺-ATPase, increasing intracellular Ca²⁺ via Na⁺/Ca²⁺ exchange",
            "Blocking L-type calcium channels",
            "Inhibiting phosphodiesterase-5"
        ],
        correctIndex: 1,
        explanation: "Digoxin inhibits Na⁺/K⁺-ATPase, raising intracellular Na⁺, which reduces Ca²⁺ extrusion via the Na⁺/Ca²⁺ exchanger and boosts sarcoplasmic reticulum Ca²⁺ release."
    },
    {
        id: 129,
        subject: "pharmacology",
        topic: "Cardiovascular — Antiarrhythmics",
        year: 2021,
        question: "Amiodarone (Class III antiarrhythmic) prolongs action potential duration primarily by:",
        options: [
            "Blocking K⁺ efflux channels (IKr)",
            "Opening K⁺ channels",
            "Stimulating Na⁺ influx",
            "Inhibiting muscarinic receptors only"
        ],
        correctIndex: 0,
        explanation: "Class III antiarrhythmics (amiodarone, sotalol, dofetilide) block delayed rectifier K⁺ channels, prolonging repolarization (QT interval) and effective refractory period."
    },
    {
        id: 130,
        subject: "pharmacology",
        topic: "Renal — Diuretics",
        year: 2024,
        question: "Furosemide acts on which segment of the nephron by inhibiting the Na⁺-K⁺-2Cl⁻ cotransporter?",
        options: [
            "Proximal convoluted tubule",
            "Thick ascending limb of the Loop of Henle",
            "Distal convoluted tubule",
            "Collecting duct"
        ],
        correctIndex: 1,
        explanation: "Loop diuretics (furosemide, torsemide, bumetanide) inhibit NKCC2 in the thick ascending limb of the Loop of Henle, producing high-ceiling diuresis."
    },
    {
        id: 131,
        subject: "pharmacology",
        topic: "Renal — Diuretics",
        year: 2023,
        question: "Which diuretic is a competitive aldosterone receptor antagonist that causes potassium retention (hyperkalemia)?",
        options: ["Hydrochlorothiazide", "Spironolactone", "Acetazolamide", "Mannitol"],
        correctIndex: 1,
        explanation: "Spironolactone (and eplerenone) antagonizes mineralocorticoid/aldosterone receptors in the late distal tubule/collecting duct, sparing K⁺."
    },
    {
        id: 132,
        subject: "pharmacology",
        topic: "CNS — Antiepileptics",
        year: 2024,
        question: "Which drug is the drug of choice for Absence (petit mal) seizures and acts by inhibiting T-type Ca²⁺ channels in thalamic neurons?",
        options: ["Carbamazepine", "Ethosuximide", "Phenytoin", "Phenobarbital"],
        correctIndex: 1,
        explanation: "Ethosuximide selectively blocks thalamic T-type calcium channels and is first-line for absence seizures (valproate is an alternative; carbamazepine/phenytoin worsen absence seizures)."
    },
    {
        id: 133,
        subject: "pharmacology",
        topic: "CNS — Parkinsonism",
        year: 2023,
        question: "Carbidopa is combined with Levodopa in Parkinson's disease because carbidopa:",
        options: [
            "Crosses the BBB to stimulate D₂ receptors",
            "Inhibits peripheral DOPA decarboxylase without crossing the BBB, increasing CNS availability of levodopa",
            "Inhibits MAO-B in the striatum",
            "Blocks muscarinic receptors"
        ],
        correctIndex: 1,
        explanation: "Carbidopa inhibits peripheral aromatic L-amino acid decarboxylase, preventing premature conversion of levodopa to dopamine in blood/gut and reducing peripheral nausea/arrhythmias."
    },
    {
        id: 134,
        subject: "pharmacology",
        topic: "CNS — Antipsychotics",
        year: 2022,
        question: "Which atypical antipsychotic carries a high risk of agranulocytosis, requiring regular WBC/ANC monitoring?",
        options: ["Risperidone", "Clozapine", "Haloperidol", "Aripiprazole"],
        correctIndex: 1,
        explanation: "Clozapine is reserved for treatment-resistant schizophrenia due to a ~1% risk of potentially fatal agranulocytosis, requiring mandatory blood count monitoring."
    },
    {
        id: 135,
        subject: "pharmacology",
        topic: "CNS — Local & General Anesthetics",
        year: 2021,
        question: "Malignant hyperthermia triggered by halothane and succinylcholine is treated specifically with:",
        options: ["Neostigmine", "Dantrolene", "Flumazenil", "Atropine"],
        correctIndex: 1,
        explanation: "Dantrolene blocks ryanodine receptor (RyR1) Ca²⁺ release from skeletal muscle sarcoplasmic reticulum, rapidly reversing malignant hyperthermia."
    },
    {
        id: 136,
        subject: "pharmacology",
        topic: "CNS — Opioids",
        year: 2024,
        question: "Which opioid agonist has long half-life and is used in maintenance therapy for opioid dependence as well as neuropathic pain?",
        options: ["Morphine", "Methadone", "Fentanyl", "Pentazocine"],
        correctIndex: 1,
        explanation: "Methadone is a long-acting μ-opioid agonist (plus NMDA antagonism) used for opioid substitution therapy and chronic pain."
    },
    {
        id: 137,
        subject: "pharmacology",
        topic: "Autacoids — NSAIDs",
        year: 2023,
        question: "Low-dose aspirin (75–150 mg/day) exerts its antiplatelet effect by:",
        options: [
            "Reversibly inhibiting platelet COX-2",
            "Irreversibly acetylating platelet COX-1, blocking thromboxane A₂ (TXA₂) synthesis for the platelet's lifespan",
            "Blocking P2Y₁₂ ADP receptors",
            "Activating plasminogen"
        ],
        correctIndex: 1,
        explanation: "Platelets lack nuclei and cannot synthesize new COX-1; irreversible acetylation of Ser530 by aspirin blocks TXA₂-mediated aggregation for 7–10 days."
    },
    {
        id: 138,
        subject: "pharmacology",
        topic: "Autacoids — Gout",
        year: 2022,
        question: "Allopurinol treats chronic gout by inhibiting which enzyme?",
        options: ["Cyclooxygenase", "Xanthine oxidase", "Uricase", "DHFR"],
        correctIndex: 1,
        explanation: "Allopurinol (and its active metabolite oxypurinol) inhibits xanthine oxidase, reducing conversion of hypoxanthine and xanthine to uric acid."
    },
    {
        id: 139,
        subject: "pharmacology",
        topic: "Respiratory — Asthma",
        year: 2024,
        question: "Montelukast prevents exercise-induced and aspirin-exacerbated asthma by:",
        options: [
            "Blocking CysLT₁ leukotriene receptors",
            "Inhibiting 5-lipoxygenase",
            "Activating β₂-adrenoceptors",
            "Stabilizing mast cell membranes only"
        ],
        correctIndex: 0,
        explanation: "Montelukast and zafirlukast are competitive cysteinyl leukotriene-1 (CysLT₁) receptor antagonists; zileuton inhibits 5-lipoxygenase."
    },
    {
        id: 140,
        subject: "pharmacology",
        topic: "GIT — Peptic Ulcer",
        year: 2023,
        question: "Sucralfate protects gastric ulcers by:",
        options: [
            "Neutralizing gastric HCl like an antacid",
            "Polymerizing in acidic pH (<4) to form a viscous protective barrier over the ulcer crater",
            "Blocking H₂ receptors",
            "Inhibiting H⁺/K⁺-ATPase"
        ],
        correctIndex: 1,
        explanation: "Sucralfate (aluminum sucrose octasulfate) forms a sticky gel in acid that binds positively charged proteins on ulcer bases; it should not be taken simultaneously with antacids or PPIs."
    },
    {
        id: 141,
        subject: "pharmacology",
        topic: "GIT — Antiemetics",
        year: 2022,
        question: "Ondansetron prevents chemotherapy-induced nausea and vomiting (CINV) by blocking:",
        options: ["D₂ receptors", "5-HT₃ receptors in the CTZ and vagal afferents", "H₁ receptors", "NK₁ receptors"],
        correctIndex: 1,
        explanation: "Ondansetron and granisetron are selective 5-HT₃ serotonin receptor antagonists effective against acute CINV and postoperative nausea."
    },
    {
        id: 142,
        subject: "pharmacology",
        topic: "Endocrine — Diabetes",
        year: 2024,
        question: "Empagliflozin lowers blood glucose in Type 2 diabetes by:",
        options: [
            "Stimulating pancreatic β-cell insulin release",
            "Inhibiting SGLT2 in the proximal renal tubule, promoting glucosuria",
            "Inhibiting α-glucosidase in the intestine",
            "Activating PPAR-γ"
        ],
        correctIndex: 1,
        explanation: "SGLT2 inhibitors (empagliflozin, dapagliflozin, canagliflozin) block renal glucose reabsorption in the S1/S2 proximal tubule and also confer cardiorenal protection."
    },
    {
        id: 143,
        subject: "pharmacology",
        topic: "Endocrine — Thyroid",
        year: 2021,
        question: "Propylthiouracil (PTU) is preferred over methimazole in thyroid storm because PTU additionally inhibits:",
        options: [
            "TSH secretion from pituitary",
            "Peripheral conversion of T₄ to active T₃ (5'-deiodinase)",
            "Iodide trapping by NIS",
            "Thyroglobulin proteolysis"
        ],
        correctIndex: 1,
        explanation: "Both PTU and methimazole inhibit thyroid peroxidase, but PTU also blocks peripheral 5'-deiodinase conversion of T₄ to T₃."
    },
    {
        id: 144,
        subject: "pharmacology",
        topic: "Endocrine — Bone Metabolism",
        year: 2023,
        question: "Alendronate (a bisphosphonate) treats osteoporosis by:",
        options: [
            "Stimulating osteoblast PTH receptors",
            "Inhibiting osteoclast-mediated bone resorption (inducing osteoclast apoptosis)",
            "Increasing intestinal calcium excretion",
            "Blocking vitamin D activation"
        ],
        correctIndex: 1,
        explanation: "Nitrogen-containing bisphosphonates (alendronate, zoledronate) inhibit farnesyl pyrophosphate synthase in osteoclasts, suppressing bone resorption."
    },
    {
        id: 145,
        subject: "pharmacology",
        topic: "Hematology — Anticoagulants",
        year: 2024,
        question: "The specific antidote used to reverse heparin overdose is:",
        options: ["Vitamin K₁ (Phytomenadione)", "Protamine sulfate", "Idarucizumab", "Tranexamic acid"],
        correctIndex: 1,
        explanation: "Positively charged protamine sulfate binds negatively charged unfractionated heparin in a 1:1 ratio to neutralize its anticoagulant effect."
    },
    {
        id: 146,
        subject: "pharmacology",
        topic: "Hematology — Anticoagulants",
        year: 2023,
        question: "Warfarin exerts its anticoagulant effect by inhibiting:",
        options: [
            "Thrombin directly",
            "Vitamin K epoxide reductase (VKORC1), impairing γ-carboxylation of Factors II, VII, IX, X",
            "Factor Xa directly",
            "Plasminogen activation"
        ],
        correctIndex: 1,
        explanation: "Warfarin blocks VKORC1, preventing regeneration of reduced vitamin K needed for γ-carboxylation of clotting factors II, VII, IX, X and proteins C & S."
    },
    {
        id: 147,
        subject: "pharmacology",
        topic: "Chemotherapy — Cell Wall Inhibitors",
        year: 2022,
        question: "Vancomycin inhibits bacterial cell wall synthesis by:",
        options: [
            "Inhibiting transpeptidase (PBP) directly",
            "Binding to the D-Ala-D-Ala terminus of peptidoglycan precursor pentapeptides",
            "Blocking 30S ribosomal subunit",
            "Inhibiting mycolic acid synthesis"
        ],
        correctIndex: 1,
        explanation: "Vancomycin is a glycopeptide that binds D-Ala-D-Ala, sterically preventing transglycosylation and transpeptidation; resistance in VRE occurs via D-Ala-D-Lac mutation."
    },
    {
        id: 148,
        subject: "pharmacology",
        topic: "Chemotherapy — Protein Synthesis",
        year: 2024,
        question: "Which antibiotic class binds to the 30S ribosomal subunit, is bactericidal, and causes concentration-dependent killing plus ototoxicity/nephrotoxicity?",
        options: ["Macrolides", "Aminoglycosides (e.g., Gentamicin, Amikacin)", "Tetracyclines", "Lincosamides"],
        correctIndex: 1,
        explanation: "Aminoglycosides are the only bactericidal 30S protein synthesis inhibitors, exhibiting concentration-dependent killing, post-antibiotic effect, and oto/nephrotoxicity."
    },
    {
        id: 149,
        subject: "pharmacology",
        topic: "Chemotherapy — Protein Synthesis",
        year: 2021,
        question: "'Gray baby syndrome' in neonates is a classic toxicity of:",
        options: ["Tetracycline", "Chloramphenicol", "Ciprofloxacin", "Erythromycin"],
        correctIndex: 1,
        explanation: "Neonates have immature hepatic UDP-glucuronosyltransferase and reduced renal clearance, causing chloramphenicol accumulation, mitochondrial toxicity, cyanosis, and circulatory collapse."
    },
    {
        id: 150,
        subject: "pharmacology",
        topic: "Chemotherapy — Tuberculosis",
        year: 2023,
        question: "To prevent peripheral neuropathy caused by Isoniazid (INH), which vitamin is co-administered?",
        options: ["Vitamin B₁ (Thiamine)", "Vitamin B₆ (Pyridoxine)", "Vitamin B₁₂", "Vitamin C"],
        correctIndex: 1,
        explanation: "Isoniazid forms hydrazones with pyridoxal phosphate, depleting Vitamin B₆; prophylactic pyridoxine (10–25 mg/day) prevents peripheral neuropathy."
    },
    {
        id: 151,
        subject: "pharmacology",
        topic: "Chemotherapy — Tuberculosis",
        year: 2022,
        question: "Which first-line antitubercular drug causes red-orange discoloration of urine/tears and potent CYP450 enzyme induction?",
        options: ["Pyrazinamide", "Ethambutol", "Rifampicin", "Streptomycin"],
        correctIndex: 2,
        explanation: "Rifampicin inhibits bacterial DNA-dependent RNA polymerase, turns body secretions orange-red, and strongly induces hepatic CYP3A4/CYP2C9."
    },
    {
        id: 152,
        subject: "pharmacology",
        topic: "Chemotherapy — Tuberculosis",
        year: 2024,
        question: "Retrobulbar optic neuritis (loss of red-green color vision) is a dose-dependent adverse effect of:",
        options: ["Isoniazid", "Ethambutol", "Rifampicin", "Pyrazinamide"],
        correctIndex: 1,
        explanation: "Ethambutol inhibits arabinosyl transferase in mycobacterial cell walls and can cause reversible optic neuritis (red-green color blindness)."
    },
    {
        id: 153,
        subject: "pharmacology",
        topic: "Chemotherapy — Antifungals",
        year: 2023,
        question: "Amphotericin B acts on fungal cells by:",
        options: [
            "Inhibiting lanosterol 14α-demethylase",
            "Binding to ergosterol in the fungal cell membrane to form transmembrane pores",
            "Inhibiting β-1,3-glucan synthase",
            "Inhibiting squalene epoxidase"
        ],
        correctIndex: 1,
        explanation: "Polyene antifungals (amphotericin B, nystatin) bind ergosterol and create ion-leaking pores. Azoles inhibit 14α-demethylase; echinocandins inhibit β-1,3-glucan synthase."
    },
    {
        id: 154,
        subject: "pharmacology",
        topic: "Chemotherapy — Antivirals",
        year: 2021,
        question: "Oseltamivir treats Influenza A and B infections by inhibiting:",
        options: ["Viral reverse transcriptase", "Neuraminidase", "Viral protease", "RNA-dependent RNA polymerase"],
        correctIndex: 1,
        explanation: "Oseltamivir and zanamivir are neuraminidase inhibitors that block cleavage of sialic acid residues, preventing release of progeny influenza virions."
    },
    {
        id: 155,
        subject: "pharmacology",
        topic: "Chemotherapy — Anticancer",
        year: 2024,
        question: "Mesna (sodium 2-mercaptoethanesulfonate) is co-administered with cyclophosphamide/ifosfamide to prevent:",
        options: ["Cardiotoxicity", "Hemorrhagic cystitis", "Pulmonary fibrosis", "Ototoxicity"],
        correctIndex: 1,
        explanation: "Acrolein, a metabolite of cyclophosphamide/ifosfamide, causes hemorrhagic cystitis; Mesna binds and detoxifies acrolein in the urinary bladder."
    },
    {
        id: 156,
        subject: "pharmacology",
        topic: "Chemotherapy — Anticancer",
        year: 2022,
        question: "Dexrazoxane is used as a cardioprotectant against the cumulative dilated cardiomyopathy caused by:",
        options: ["Bleomycin", "Doxorubicin (Anthracyclines)", "Cisplatin", "Methotrexate"],
        correctIndex: 1,
        explanation: "Doxorubicin generates iron-dependent free radicals causing cardiotoxicity; dexrazoxane chelates intracellular iron to protect myocardium."
    },
    {
        id: 157,
        subject: "pharmacology",
        topic: "Immunopharmacology",
        year: 2023,
        question: "Cyclosporine prevents organ transplant rejection by:",
        options: [
            "Blocking IL-2 receptor directly",
            "Binding cyclophilin and inhibiting calcineurin, blocking NFAT-mediated IL-2 transcription",
            "Inhibiting mTOR kinase",
            "Depleting B-cells via CD20"
        ],
        correctIndex: 1,
        explanation: "Cyclosporine binds cyclophilin (tacrolimus binds FKBP12) to inhibit calcineurin phosphatase, preventing T-cell IL-2 gene transcription."
    },
    {
        id: 158,
        subject: "pharmacology",
        topic: "Toxicology — Antidotes",
        year: 2024,
        question: "N-Acetylcysteine (NAC) is the specific antidote for paracetamol (acetaminophen) overdose because it:",
        options: [
            "Chelates paracetamol in the gut",
            "Replenishes hepatic glutathione (GSH) to detoxify NAPQI",
            "Inhibits renal excretion",
            "Activates CYP2E1"
        ],
        correctIndex: 1,
        explanation: "NAC provides cysteine to restore hepatic glutathione stores, which conjugate and detoxify the hepatotoxic metabolite NAPQI."
    },
    {
        id: 159,
        subject: "pharmacology",
        topic: "Toxicology — Antidotes",
        year: 2022,
        question: "Flumazenil is a competitive antagonist used to reverse overdose of:",
        options: ["Opioids", "Benzodiazepines", "Tricyclic antidepressants", "Organophosphates"],
        correctIndex: 1,
        explanation: "Flumazenil competitively antagonizes the benzodiazepine binding site on GABA_A receptors."
    },
    {
        id: 160,
        subject: "pharmacology",
        topic: "General Pharmacology — Clinical Trials",
        year: 2023,
        question: "Post-marketing surveillance to detect rare adverse drug reactions (ADRs) in a large real-world population is:",
        options: ["Phase I", "Phase II", "Phase III", "Phase IV"],
        correctIndex: 3,
        explanation: "Phase IV (post-marketing surveillance / pharmacovigilance) monitors long-term safety and rare ADRs after regulatory approval."
    },
    {
        id: 161,
        subject: "pharmacology",
        topic: "General Pharmacology — Therapeutic Index",
        year: 2021,
        question: "The Therapeutic Index (TI) of a drug in preclinical studies is calculated as:",
        options: ["ED₅₀ / LD₅₀", "LD₅₀ / ED₅₀", "TD₅₀ × ED₅₀", "Cmax / Cmin"],
        correctIndex: 1,
        explanation: "Therapeutic Index = LD₅₀ / ED₅₀ (or TD₅₀ / ED₅₀ in humans); a wider TI indicates a greater margin of safety."
    },
    {
        id: 162,
        subject: "pharmacology",
        topic: "Cardiovascular — Antianginals",
        year: 2024,
        question: "Organic nitrates (e.g., nitroglycerin) relieve angina pectoris primarily by:",
        options: [
            "Increasing heart rate and contractility",
            "Releasing nitric oxide (NO), activating guanylyl cyclase (cGMP), and causing predominant venodilation (reducing preload)",
            "Blocking β₁ receptors",
            "Inhibiting platelet aggregation via ADP"
        ],
        correctIndex: 1,
        explanation: "Nitroglycerin releases NO, increasing cGMP in vascular smooth muscle, causing venodilation that lowers venous return (preload) and myocardial oxygen demand."
    },
    {
        id: 163,
        subject: "pharmacology",
        topic: "CNS — Benzodiazepines",
        year: 2022,
        question: "Benzodiazepines enhance GABAergic inhibition by:",
        options: [
            "Increasing the frequency of GABA-gated Cl⁻ channel opening",
            "Increasing the duration of Cl⁻ channel opening (like barbiturates)",
            "Directly opening Cl⁻ channels at high doses without GABA",
            "Blocking glutamate NMDA receptors"
        ],
        correctIndex: 0,
        explanation: "Benzodiazepines increase the frequency of Cl⁻ channel opening in the presence of GABA, whereas barbiturates increase the duration of channel opening."
    },
    {
        id: 164,
        subject: "pharmacology",
        topic: "Chemotherapy — Antiprotozoals",
        year: 2023,
        question: "Metronidazole produces a disulfiram-like reaction when taken with alcohol because it inhibits:",
        options: ["Alcohol dehydrogenase", "Aldehyde dehydrogenase", "CYP3A4", "Monoamine oxidase"],
        correctIndex: 1,
        explanation: "Metronidazole inhibits aldehyde dehydrogenase, causing acetaldehyde accumulation (flushing, nausea, tachycardia) if alcohol is consumed."
    },
    {
        id: 165,
        subject: "pharmacology",
        topic: "Toxicology — Heavy Metals",
        year: 2020,
        question: "Deferoxamine is the specific chelating antidote for acute poisoning by:",
        options: ["Lead", "Iron", "Mercury", "Arsenic"],
        correctIndex: 1,
        explanation: "Deferoxamine binds free ferric iron (Fe³⁺) to form water-soluble ferrioxamine excreted by kidneys. Dimercaprol/succimer are used for arsenic/mercury/lead."
    }
];
