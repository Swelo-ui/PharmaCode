import type { GpatQuestion } from "./types";

export const ALLIED_QUESTIONS: GpatQuestion[] = [
    {
        id: 184,
        subject: "allied",
        topic: "Pharmaceutical Jurisprudence",
        year: 2024,
        question: "Under the Drugs and Cosmetics Rules, 1945, 'Schedule H' lists:",
        options: [
            "Biological and special products (e.g., vaccines, sera)",
            "Prescription drugs to be sold only on the prescription of a Registered Medical Practitioner",
            "Standards for cosmetics",
            "Good Manufacturing Practices (GMP) requirements"
        ],
        correctIndex: 1,
        explanation: "Schedule H contains prescription drugs requiring a Registered Medical Practitioner's prescription. Schedule M covers GMP, Schedule C/C1 covers biologicals, and Schedule S covers cosmetics."
    },
    {
        id: 185,
        subject: "allied",
        topic: "Pharmaceutical Jurisprudence",
        year: 2023,
        question: "Which schedule of the Drugs and Cosmetics Rules, 1945 specifies Good Manufacturing Practices (GMP) and requirements of factory premises for pharmaceuticals?",
        options: ["Schedule G", "Schedule M", "Schedule X", "Schedule Y"],
        correctIndex: 1,
        explanation: "Schedule M (Revised Schedule M) prescribes GMP and premises/equipment requirements in India. Schedule Y (now New Drugs & Clinical Trials Rules, 2019) governed clinical trials."
    },
    {
        id: 186,
        subject: "allied",
        topic: "Pharmaceutical Jurisprudence",
        year: 2022,
        question: "The Pharmacy Act was enacted in India in which year?",
        options: ["1940", "1948", "1954", "1985"],
        correctIndex: 1,
        explanation: "The Pharmacy Act was enacted in 1948 (constituting the Pharmacy Council of India). The Drugs & Cosmetics Act was enacted in 1940, and the NDPS Act in 1985."
    },
    {
        id: 187,
        subject: "allied",
        topic: "Pharmaceutical Jurisprudence",
        year: 2021,
        question: "Under the Drugs and Cosmetics Rules, 'Schedule X' drugs require:",
        options: [
            "Over-the-counter sale without prescription",
            "Prescription in duplicate, with the pharmacist retaining one copy for 2 years",
            "Storage only in cold chain below 0 °C",
            "Exemption from labeling rules"
        ],
        correctIndex: 1,
        explanation: "Schedule X lists habit-forming psychotropic/narcotic drugs; prescriptions must be in duplicate and the retailer must preserve a copy for 2 years."
    },
    {
        id: 188,
        subject: "allied",
        topic: "Pharmaceutical Jurisprudence",
        year: 2023,
        question: "The Drugs and Magic Remedies (Objectionable Advertisements) Act was passed in:",
        options: ["1948", "1954", "1961", "1970"],
        correctIndex: 1,
        explanation: "The Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 prohibits misleading advertisements claiming magical cures for specified diseases."
    },
    {
        id: 189,
        subject: "allied",
        topic: "Pharmaceutical Microbiology",
        year: 2024,
        question: "In Gram staining, Gram-positive bacteria retain the crystal violet-iodine complex and appear:",
        options: ["Pink/Red", "Purple/Violet", "Colorless", "Green"],
        correctIndex: 1,
        explanation: "Gram-positive bacteria have a thick peptidoglycan cell wall that retains the crystal violet-iodine complex after alcohol decolorization, appearing purple/violet."
    },
    {
        id: 190,
        subject: "allied",
        topic: "Pharmaceutical Microbiology",
        year: 2022,
        question: "Which biological indicator is recommended by IP/USP for validating moist heat sterilization (autoclaving at 121 °C)?",
        options: [
            "Bacillus atrophaeus",
            "Geobacillus stearothermophilus",
            "Bacillus pumilus",
            "Clostridium sporogenes"
        ],
        correctIndex: 1,
        explanation: "Geobacillus stearothermophilus spores are used for steam sterilization; Bacillus atrophaeus is used for dry heat and ethylene oxide; Bacillus pumilus is used for radiation sterilization."
    },
    {
        id: 191,
        subject: "allied",
        topic: "Pharmaceutical Microbiology",
        year: 2023,
        question: "The Limulus Amebocyte Lysate (LAL) test is used to detect:",
        options: [
            "Live aerobic bacteria",
            "Bacterial endotoxins (lipopolysaccharide from Gram-negative bacteria)",
            "Fungal spores",
            "Mycoplasma contamination"
        ],
        correctIndex: 1,
        explanation: "The LAL (or BET — Bacterial Endotoxin Test) uses blood lysate from the horseshoe crab (Limulus polyphemus) to detect Gram-negative bacterial endotoxins."
    },
    {
        id: 192,
        subject: "allied",
        topic: "Pharmaceutical Microbiology",
        year: 2021,
        question: "The Rideal-Walker test is used to determine the:",
        options: [
            "Sterility of parenterals",
            "Phenol coefficient of a disinfectant",
            "Minimum Inhibitory Concentration (MIC) of antibiotics",
            "Pyrogenicity in rabbits"
        ],
        correctIndex: 1,
        explanation: "The Rideal-Walker test compares the bactericidal efficacy of a disinfectant against Salmonella typhi relative to phenol (phenol coefficient)."
    },
    {
        id: 193,
        subject: "allied",
        topic: "Biochemistry",
        year: 2024,
        question: "In the Lineweaver-Burk plot (1/V vs 1/[S]), a competitive enzyme inhibitor:",
        options: [
            "Increases Km and leaves Vmax unchanged",
            "Decreases Vmax and leaves Km unchanged",
            "Decreases both Km and Vmax",
            "Increases both Km and Vmax"
        ],
        correctIndex: 0,
        explanation: "Competitive inhibition can be overcome at high substrate concentration, so Vmax remains unchanged while apparent Km increases (lines intersect on the y-axis)."
    },
    {
        id: 194,
        subject: "allied",
        topic: "Biochemistry",
        year: 2022,
        question: "Which enzyme is the rate-limiting step of glycolysis?",
        options: ["Hexokinase", "Phosphofructokinase-1 (PFK-1)", "Pyruvate kinase", "Aldolase"],
        correctIndex: 1,
        explanation: "Phosphofructokinase-1 (PFK-1), converting fructose-6-phosphate to fructose-1,6-bisphosphate, is the primary rate-limiting and committed step of glycolysis."
    },
    {
        id: 195,
        subject: "allied",
        topic: "Biochemistry",
        year: 2023,
        question: "Which amino acid lacks a chiral α-carbon and is optically inactive?",
        options: ["Alanine", "Glycine", "Serine", "Proline"],
        correctIndex: 1,
        explanation: "Glycine has two hydrogen atoms attached to its α-carbon, making it achiral and optically inactive."
    },
    {
        id: 196,
        subject: "allied",
        topic: "Biotechnology",
        year: 2024,
        question: "Polymerase Chain Reaction (PCR) uses Taq polymerase, a thermostable DNA polymerase isolated from:",
        options: ["Escherichia coli", "Thermus aquaticus", "Bacillus subtilis", "Streptomyces griseus"],
        correctIndex: 1,
        explanation: "Taq polymerase is isolated from the thermophilic bacterium Thermus aquaticus, allowing it to withstand the 94–95 °C DNA denaturation step in PCR."
    },
    {
        id: 197,
        subject: "allied",
        topic: "Biotechnology",
        year: 2022,
        question: "Hybridoma technology, developed by Köhler and Milstein, is used for the production of:",
        options: ["Recombinant insulin", "Monoclonal antibodies (mAbs)", "Penicillin G", "Hepatitis B vaccine"],
        correctIndex: 1,
        explanation: "Hybridoma technology fuses antibody-producing B-lymphocytes with immortal myeloma cells to produce identical, monospecific monoclonal antibodies."
    },
    {
        id: 198,
        subject: "allied",
        topic: "Biostatistics",
        year: 2023,
        question: "In a normal (Gaussian) distribution, approximately what percentage of observations fall within Mean ± 2 Standard Deviations (μ ± 2σ)?",
        options: ["68.26%", "95.44%", "99.73%", "50.00%"],
        correctIndex: 1,
        explanation: "In a normal distribution: μ ± 1σ covers 68.26%, μ ± 2σ covers 95.44% (~95%), and μ ± 3σ covers 99.73% of data."
    },
    {
        id: 199,
        subject: "allied",
        topic: "Hospital & Clinical Pharmacy",
        year: 2021,
        question: "In inventory control of hospital pharmacies, 'VED analysis' classifies drugs based on:",
        options: [
            "Annual consumption value",
            "Criticality to patient care (Vital, Essential, Desirable)",
            "Shelf-life duration",
            "Manufacturer location"
        ],
        correctIndex: 1,
        explanation: "VED stands for Vital, Essential, and Desirable—classifying medicines by clinical criticality, whereas ABC analysis classifies by annual consumption cost."
    },
    {
        id: 200,
        subject: "allied",
        topic: "Pharmaceutical Jurisprudence",
        year: 2024,
        question: "Which organization is the statutory body responsible for regulating pharmacy education (B.Pharm, Pharm.D, D.Pharm) in India?",
        options: ["AICTE", "Pharmacy Council of India (PCI)", "CDSCO", "NBEMS"],
        correctIndex: 1,
        explanation: "Under the Pharmacy Act, 1948 and Supreme Court rulings, the Pharmacy Council of India (PCI) is the sole statutory regulator for pharmacy education and registration in India."
    }
];
