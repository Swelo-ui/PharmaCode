import type { GpatQuestion } from "./types";

export const PHARMACEUTICS_QUESTIONS: GpatQuestion[] = [
    {
        id: 61,
        subject: "pharmaceutics",
        topic: "Tablets — Defects",
        year: 2024,
        question: "Partial or complete separation of the top or bottom crown of a tablet from the main body is called:",
        options: ["Lamination", "Capping", "Mottling", "Sticking"],
        correctIndex: 1,
        explanation: "Capping is the partial or complete separation of the top or bottom crown of a tablet. Lamination is separation into two or more distinct horizontal layers."
    },
    {
        id: 62,
        subject: "pharmaceutics",
        topic: "Tablets — Excipients",
        year: 2023,
        question: "Which of the following is a widely used 'superdisintegrant' in immediate-release tablets?",
        options: ["Magnesium stearate", "Croscarmellose sodium", "Talc", "Polyethylene glycol 4000"],
        correctIndex: 1,
        explanation: "Croscarmellose sodium, sodium starch glycolate, and crospovidone are superdisintegrants effective at low concentrations (2–5%). Magnesium stearate and talc are lubricants/glidants."
    },
    {
        id: 63,
        subject: "pharmaceutics",
        topic: "Tablets — Coating",
        year: 2022,
        question: "Cellulose Acetate Phthalate (CAP) is used in tablet coating primarily as an:",
        options: ["Enteric coating polymer", "Film-former for immediate release", "Sugar-coating subcoat", "Anti-tacking agent"],
        correctIndex: 0,
        explanation: "CAP is an enteric polymer insoluble in gastric acid (pH < 5) that dissolves in the small intestine (pH > 6), protecting acid-labile drugs or preventing gastric irritation."
    },
    {
        id: 64,
        subject: "pharmaceutics",
        topic: "Tablets — Quality Control",
        year: 2024,
        question: "According to IP/USP friability test for uncoated tablets, the maximum acceptable weight loss after 100 revolutions (25 rpm for 4 min) is:",
        options: ["0.1%", "1.0%", "2.5%", "5.0%"],
        correctIndex: 1,
        explanation: "In the Roche friabilator test (100 revolutions at 25 rpm), tablets pass if the percentage weight loss is not more than 1.0%."
    },
    {
        id: 65,
        subject: "pharmaceutics",
        topic: "Capsules",
        year: 2023,
        question: "Which hard gelatin capsule size has the LARGEST fill capacity for human oral use?",
        options: ["Size 5", "Size 0", "Size 000", "Size 2"],
        correctIndex: 2,
        explanation: "Capsule sizes run from 000 (largest, ~1.37 mL) through 00, 0, 1, 2, 3, 4, down to 5 (smallest, ~0.13 mL)."
    },
    {
        id: 66,
        subject: "pharmaceutics",
        topic: "Capsules — Soft Gelatin",
        year: 2021,
        question: "In soft gelatin capsule shells, which plasticizer is commonly added to impart elasticity and flexibility?",
        options: ["Talc", "Glycerin or Sorbitol", "Titanium dioxide", "Sodium lauryl sulfate"],
        correctIndex: 1,
        explanation: "Soft gelatin capsules use polyhydric alcohols like glycerin or sorbitol (typically 20–30% of shell weight) as plasticizers to keep the shell pliable."
    },
    {
        id: 67,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — HLB System",
        year: 2024,
        question: "According to Griffin's HLB scale, surfactants with an HLB value between 8 and 16 are primarily used as:",
        options: [
            "Antifoaming agents",
            "W/O emulsifying agents",
            "O/W emulsifying agents",
            "Solubilizing agents only"
        ],
        correctIndex: 2,
        explanation: "On Griffin's HLB scale: 1–3 = antifoaming, 3–6 = W/O emulsifiers, 7–9 = wetting agents, 8–16 = O/W emulsifiers, 13–15 = detergents, 15–18 = solubilizers."
    },
    {
        id: 68,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — Rheology",
        year: 2023,
        question: "A non-Newtonian fluid whose viscosity DECREASES as shear rate increases (e.g., tragacanth mucilage) exhibits:",
        options: ["Dilatant flow", "Pseudoplastic (shear-thinning) flow", "Plastic (Bingham) flow", "Newtonian flow"],
        correctIndex: 1,
        explanation: "Pseudoplastic materials (polymer solutions like tragacanth, sodium alginate, methylcellulose) show shear-thinning behavior without a yield value."
    },
    {
        id: 69,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — Rheology",
        year: 2022,
        question: "The isothermal, reversible sol-gel transformation observed in bentonite magma upon standing and shaking is known as:",
        options: ["Rheopexy", "Thixotropy", "Dilatancy", "Syneresis"],
        correctIndex: 1,
        explanation: "Thixotropy is an isothermal, slow, reversible gel-to-sol-to-gel recovery upon shearing and standing, desirable in pharmaceutical suspensions."
    },
    {
        id: 70,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — Micromeritics",
        year: 2024,
        question: "A powder with a Hausner ratio less than 1.18 and Carr's compressibility index below 15% indicates:",
        options: ["Very poor flow", "Good to excellent flowability", "Extreme cohesiveness", "High moisture content"],
        correctIndex: 1,
        explanation: "Carr's Index < 15% and Hausner Ratio < 1.18 correspond to good/excellent powder flowability; values > 25% or > 1.35 indicate poor flow."
    },
    {
        id: 71,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — Micromeritics",
        year: 2021,
        question: "In the Andreasen pipette method for particle size analysis, particle size is determined based on:",
        options: ["Coulter principle", "Stokes' law of sedimentation", "BET gas adsorption", "Laser diffraction"],
        correctIndex: 1,
        explanation: "The Andreasen pipette measures particle size distribution by sedimentation under gravity using Stokes' equation."
    },
    {
        id: 72,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — Solubility",
        year: 2023,
        question: "According to the Noyes-Whitney equation, the rate of drug dissolution (dC/dt) is directly proportional to:",
        options: [
            "Thickness of the stagnant diffusion layer (h)",
            "Surface area of the drug particle (A) and concentration gradient (Cs - C)",
            "Viscosity of the dissolution medium",
            "Tablet hardness"
        ],
        correctIndex: 1,
        explanation: "Noyes-Whitney equation: dM/dt = [D·A·(Cs - C)] / h. Increasing surface area (micronization) or solubility (Cs) increases dissolution rate."
    },
    {
        id: 73,
        subject: "pharmaceutics",
        topic: "Biopharmaceutics — BCS",
        year: 2024,
        question: "According to the Biopharmaceutics Classification System (BCS), Class II drugs have:",
        options: [
            "High solubility, high permeability",
            "Low solubility, high permeability",
            "High solubility, low permeability",
            "Low solubility, low permeability"
        ],
        correctIndex: 1,
        explanation: "BCS Class I: High S / High P; Class II: Low S / High P (dissolution-rate limited); Class III: High S / Low P (permeability limited); Class IV: Low S / Low P."
    },
    {
        id: 74,
        subject: "pharmaceutics",
        topic: "Biopharmaceutics — Pharmacokinetics",
        year: 2023,
        question: "For a drug following first-order elimination kinetics, the biological half-life (t₁/₂) is given by:",
        options: ["0.693 / k", "C₀ / 2k", "k / 0.693", "Vd × Cl"],
        correctIndex: 0,
        explanation: "In first-order kinetics, t₁/₂ = ln(2)/k = 0.693/k (independent of initial dose/concentration). In zero-order kinetics, t₁/₂ = C₀/(2k₀)."
    },
    {
        id: 75,
        subject: "pharmaceutics",
        topic: "Biopharmaceutics — Bioavailability",
        year: 2022,
        question: "Absolute bioavailability (F) of an oral drug is calculated by comparing its AUC with:",
        options: [
            "An oral suspension of the same drug",
            "An intravenous (IV) bolus dose of the same drug",
            "Urinary excretion of a metabolite",
            "A different drug in the same therapeutic class"
        ],
        correctIndex: 1,
        explanation: "Absolute bioavailability F = (AUC_oral / Dose_oral) / (AUC_IV / Dose_IV), because IV administration has 100% (F = 1) bioavailability."
    },
    {
        id: 76,
        subject: "pharmaceutics",
        topic: "Parenterals — Cleanroom",
        year: 2024,
        question: "HEPA (High-Efficiency Particulate Air) filters used in laminar airflow hoods remove at least 99.97% of airborne particles of size:",
        options: ["5.0 µm", "0.3 µm", "10.0 µm", "0.01 µm"],
        correctIndex: 1,
        explanation: "Standard HEPA filters are rated to trap ≥99.97% of particles ≥0.3 µm (the most penetrating particle size)."
    },
    {
        id: 77,
        subject: "pharmaceutics",
        topic: "Parenterals — Containers",
        year: 2023,
        question: "Which USP/IP type of glass is borosilicate glass, preferred for parenteral packaging of sensitive products?",
        options: ["Type I", "Type II", "Type III", "Type NP"],
        correctIndex: 0,
        explanation: "Type I is highly resistant borosilicate glass; Type II is treated soda-lime glass; Type III is regular soda-lime glass; Type NP is general-purpose non-parenteral."
    },
    {
        id: 78,
        subject: "pharmaceutics",
        topic: "Parenterals — Tonicity",
        year: 2022,
        question: "What concentration of aqueous sodium chloride (NaCl) is isotonic with human blood plasma and tear fluid?",
        options: ["0.45% w/v", "0.9% w/v", "1.8% w/v", "5.0% w/v"],
        correctIndex: 1,
        explanation: "0.9% w/v NaCl (normal saline) has a freezing point depression of −0.52 °C, making it isotonic with blood plasma and lacrimal fluid."
    },
    {
        id: 79,
        subject: "pharmaceutics",
        topic: "Ophthalmics",
        year: 2021,
        question: "Which preservative is most commonly used in multi-dose ophthalmic eye drops at 0.01% w/v?",
        options: ["Phenol", "Benzalkonium chloride (BAK)", "Formaldehyde", "Sodium benzoate"],
        correctIndex: 1,
        explanation: "Benzalkonium chloride (0.01–0.02% w/v) is a quaternary ammonium antimicrobial widely used in ophthalmic solutions (often combined with EDTA for Pseudomonas coverage)."
    },
    {
        id: 80,
        subject: "pharmaceutics",
        topic: "Suspensions",
        year: 2023,
        question: "In a flocculated suspension, the sediment is:",
        options: [
            "Hard, compact, and forms a non-redispersible cake",
            "Loose, porous, and easily redispersed upon gentle shaking",
            "Completely invisible",
            "Always floating at the top"
        ],
        correctIndex: 1,
        explanation: "Flocculated suspensions settle rapidly to form a high-volume, loose, porous sediment that does not cake and is easily redispersed."
    },
    {
        id: 81,
        subject: "pharmaceutics",
        topic: "Emulsions — Instability",
        year: 2024,
        question: "The irreversible separation of an emulsion into two distinct bulk liquid layers (oil and water) is called:",
        options: ["Creaming", "Flocculation", "Coalescence / Cracking (Breaking)", "Phase inversion"],
        correctIndex: 2,
        explanation: "Creaming and flocculation are reversible upon shaking, whereas coalescence/cracking is the irreversible fusion of globules into separate oil and water layers."
    },
    {
        id: 82,
        subject: "pharmaceutics",
        topic: "Suppositories",
        year: 2022,
        question: "Theobroma oil (cocoa butter) exhibits polymorphism. Which crystal form has the desired melting point (~34–35 °C) for suppositories?",
        options: ["α-form", "β-form (stable)", "γ-form", "δ-form"],
        correctIndex: 1,
        explanation: "Overheating cocoa butter converts it to metastable γ (mp ~18 °C) or α (mp ~22 °C) forms that fail to solidify at room temperature; the stable β-form melts at 34–35 °C."
    },
    {
        id: 83,
        subject: "pharmaceutics",
        topic: "Aerosols",
        year: 2021,
        question: "In Metered Dose Inhalers (MDIs), chlorofluorocarbon (CFC) propellants have been replaced by ozone-friendly:",
        options: [
            "Hydrofluoroalkanes (HFA-134a and HFA-227)",
            "Carbon tetrachloride",
            "Methyl bromide",
            "Chloroform"
        ],
        correctIndex: 0,
        explanation: "Under the Montreal Protocol, CFCs were phased out and replaced by Hydrofluoroalkanes (HFA-134a / HFA-227ea) in pharmaceutical MDIs."
    },
    {
        id: 84,
        subject: "pharmaceutics",
        topic: "Semisolids — Ointment Bases",
        year: 2023,
        question: "Polyethylene glycol (PEG / Carbowax) ointment base is classified as a:",
        options: [
            "Oleaginous (hydrocarbon) base",
            "Absorption base",
            "Water-soluble (greaseless) base",
            "W/O emulsion base"
        ],
        correctIndex: 2,
        explanation: "PEG ointment (e.g., PEG 400 + PEG 3350/4000) is a water-soluble, washable, greaseless base."
    },
    {
        id: 85,
        subject: "pharmaceutics",
        topic: "Stability Testing — ICH",
        year: 2024,
        question: "According to ICH Q1A(R2) guidelines, accelerated stability testing for Zone IVb (India) is conducted at:",
        options: [
            "25 °C ± 2 °C / 60% RH",
            "30 °C ± 2 °C / 65% RH",
            "40 °C ± 2 °C / 75% RH",
            "5 °C ± 3 °C"
        ],
        correctIndex: 2,
        explanation: "Accelerated stability testing is performed at 40 °C ± 2 °C / 75% RH ± 5% RH for 6 months. Long-term testing for Zone IVb (hot & humid, India) is 30 °C / 75% RH."
    },
    {
        id: 86,
        subject: "pharmaceutics",
        topic: "Chemical Kinetics",
        year: 2022,
        question: "The Arrhenius equation (k = A · e^(-Ea/RT)) is used in pharmaceutics to predict:",
        options: [
            "Particle size distribution",
            "Drug shelf-life (t90) at room temperature from accelerated high-temperature studies",
            "Bioequivalence between two brands",
            "Tablet disintegration time"
        ],
        correctIndex: 1,
        explanation: "Arrhenius plots (log k vs 1/T) extrapolate degradation rate constants from elevated temperatures to room temperature (25 °C) to estimate shelf-life."
    },
    {
        id: 87,
        subject: "pharmaceutics",
        topic: "Size Reduction",
        year: 2021,
        question: "Which size-reduction mill works on the combined principles of impact and attrition and is ideal for brittle/fibrous materials?",
        options: ["Roller mill", "Ball mill", "Colloid mill", "Cutter mill"],
        correctIndex: 1,
        explanation: "A ball mill operates by impact (falling balls) and attrition (balls rubbing against each other) at optimal critical speed (~65–75% of critical speed)."
    },
    {
        id: 88,
        subject: "pharmaceutics",
        topic: "Drying",
        year: 2023,
        question: "Lyophilization (freeze-drying) removes moisture from heat-labile biologicals by:",
        options: [
            "Evaporation at 100 °C",
            "Sublimation of ice directly from solid to vapor under high vacuum",
            "Spray atomization in hot air",
            "Centrifugal dewatering"
        ],
        correctIndex: 1,
        explanation: "Freeze-drying freezes the product below its eutectic/collapse temperature and removes water by sublimation under vacuum, preserving thermolabile proteins/vaccines."
    },
    {
        id: 89,
        subject: "pharmaceutics",
        topic: "Filtration",
        year: 2020,
        question: "In sterile filtration of parenteral solutions, the standard membrane filter pore size required to retain Brevundimonas diminuta is:",
        options: ["0.45 µm", "0.22 µm", "1.2 µm", "5.0 µm"],
        correctIndex: 1,
        explanation: "Sterilizing-grade membrane filters have a nominal pore size of 0.22 µm (or 0.2 µm), validated using Brevundimonas diminuta."
    },
    {
        id: 90,
        subject: "pharmaceutics",
        topic: "Novel Drug Delivery — Liposomes",
        year: 2024,
        question: "Liposomes are spherical vesicles composed of:",
        options: [
            "Non-ionic surfactants only (niosomes)",
            "Concentric phospholipid bilayers enclosing an aqueous core",
            "Cross-linked gelatin nanoparticles",
            "Polymeric micelles"
        ],
        correctIndex: 1,
        explanation: "Liposomes consist of amphiphilic phospholipids (e.g., phosphatidylcholine) + cholesterol forming lipid bilayers around an aqueous compartment, capable of carrying both hydrophilic and lipophilic drugs."
    },
    {
        id: 91,
        subject: "pharmaceutics",
        topic: "Transdermal Drug Delivery",
        year: 2023,
        question: "The primary rate-limiting barrier to percutaneous drug absorption across intact human skin is the:",
        options: ["Dermis", "Stratum corneum", "Subcutaneous adipose tissue", "Stratum basale"],
        correctIndex: 1,
        explanation: "The outermost dead keratinized layer, the stratum corneum ('brick and mortar' lipid-corneocyte matrix), is the main barrier to transdermal permeation."
    },
    {
        id: 92,
        subject: "pharmaceutics",
        topic: "Sustained Release",
        year: 2022,
        question: "In an Elementary Osmotic Pump (OROS) tablet, drug release is driven by:",
        options: [
            "Polymer erosion only",
            "Osmotic pressure gradient across a semipermeable membrane through a laser-drilled orifice",
            "Fickian diffusion through wax",
            "pH-dependent swelling"
        ],
        correctIndex: 1,
        explanation: "OROS systems draw GI water across a semipermeable cellulose acetate membrane, creating osmotic pressure that pumps drug solution out of a laser-drilled orifice at zero-order rate."
    },
    {
        id: 93,
        subject: "pharmaceutics",
        topic: "Cosmetics",
        year: 2021,
        question: "SPF (Sun Protection Factor) primarily measures protection against which UV radiation responsible for sunburn?",
        options: ["UVA (320–400 nm)", "UVB (290–320 nm)", "UVC (100–280 nm)", "Infrared radiation"],
        correctIndex: 1,
        explanation: "SPF is defined as the ratio of Minimal Erythema Dose (MED) on protected vs unprotected skin, primarily reflecting UVB (290–320 nm) protection."
    },
    {
        id: 94,
        subject: "pharmaceutics",
        topic: "Incompatibilities",
        year: 2022,
        question: "When camphor and menthol are triturated together at room temperature, they form a liquid mixture due to:",
        options: ["Hydrolysis", "Eutectic mixture formation (melting point depression)", "Oxidation", "Polymerization"],
        correctIndex: 1,
        explanation: "Camphor, menthol, thymol, and salol form eutectic mixtures whose melting point falls below room temperature when mixed."
    },
    {
        id: 95,
        subject: "pharmaceutics",
        topic: "Calculations — Posology",
        year: 2023,
        question: "Young's rule for calculating a child's dose from the adult dose is:",
        options: [
            "Child dose = [Age / (Age + 12)] × Adult dose",
            "Child dose = (Age / 20) × Adult dose",
            "Child dose = (Weight in lb / 150) × Adult dose",
            "Child dose = (BSA / 1.73) × Adult dose"
        ],
        correctIndex: 0,
        explanation: "Young's rule = [Age (years) / (Age + 12)] × Adult dose. Clark's rule uses weight (lb/150), and Dilling's rule uses Age/20."
    },
    {
        id: 96,
        subject: "pharmaceutics",
        topic: "Calculations — Proof Spirit",
        year: 2020,
        question: "In India/UK, 100% Proof Spirit corresponds to approximately what percentage v/v of ethyl alcohol?",
        options: ["50.0% v/v", "57.1% v/v", "70.0% v/v", "95.0% v/v"],
        correctIndex: 1,
        explanation: "British/Indian 100° proof spirit contains 57.1% v/v ethanol (49.28% w/w). Thus, % proof = (% v/v × 1.753) − 100."
    },
    {
        id: 97,
        subject: "pharmaceutics",
        topic: "Dissolution Apparatus",
        year: 2024,
        question: "According to USP/IP, Dissolution Apparatus Type I and Type II are respectively:",
        options: [
            "Paddle and Basket",
            "Rotating Basket and Paddle",
            "Reciprocating Cylinder and Flow-Through Cell",
            "Paddle over Disk and Rotating Cylinder"
        ],
        correctIndex: 1,
        explanation: "USP Apparatus 1 is Rotating Basket; Apparatus 2 is Paddle; Apparatus 3 is Reciprocating Cylinder; Apparatus 4 is Flow-Through Cell."
    },
    {
        id: 98,
        subject: "pharmaceutics",
        topic: "Sterilization",
        year: 2023,
        question: "The 'D-value' (Decimal Reduction Time) in sterilization kinetics is the time required at a given temperature to:",
        options: [
            "Kill 50% of the microbial population",
            "Reduce the viable microbial population by 90% (one log cycle)",
            "Achieve complete sterility of 1000 vials",
            "Increase temperature by 10 °C"
        ],
        correctIndex: 1,
        explanation: "D-value is the time (or radiation dose) required to reduce microbial survivors by 90% (1 log₁₀ reduction). Z-value is the temperature change needed for a 10-fold change in D-value."
    },
    {
        id: 99,
        subject: "pharmaceutics",
        topic: "Sterilization",
        year: 2021,
        question: "Standard IP/USP moist heat autoclaving conditions for thermostable parenteral solutions are:",
        options: [
            "100 °C for 15 minutes",
            "121 °C at 15 psi for 15–20 minutes",
            "160 °C for 2 hours",
            "80 °C for 30 minutes"
        ],
        correctIndex: 1,
        explanation: "Moist heat sterilization in an autoclave is routinely run at 121 °C (15 lb/in² gauge pressure) for 15–20 minutes; 160 °C for 2 hours is dry heat."
    },
    {
        id: 100,
        subject: "pharmaceutics",
        topic: "Biopharmaceutics — Clearance",
        year: 2024,
        question: "If a drug has an elimination rate constant (k) of 0.1 hr⁻¹ and an apparent volume of distribution (Vd) of 40 L, its total body clearance (Cl) is:",
        options: ["0.4 L/hr", "4.0 L/hr", "400 L/hr", "2.5 L/hr"],
        correctIndex: 1,
        explanation: "Total clearance Cl = k × Vd = 0.1 hr⁻¹ × 40 L = 4.0 L/hr."
    },
    {
        id: 101,
        subject: "pharmaceutics",
        topic: "Biopharmaceutics — Loading Dose",
        year: 2022,
        question: "The loading dose (DL) of a drug is primarily determined by its target plasma concentration (Css) and:",
        options: ["Elimination half-life (t₁/₂)", "Volume of distribution (Vd)", "Renal clearance", "Hepatic blood flow"],
        correctIndex: 1,
        explanation: "Loading Dose DL = (Css × Vd) / F. Maintenance dose depends on clearance (MD = Css × Cl × τ / F)."
    },
    {
        id: 102,
        subject: "pharmaceutics",
        topic: "Tablets — Weight Variation",
        year: 2023,
        question: "According to IP, for uncoated tablets with an average weight of 250 mg or more, the allowed percentage deviation in weight variation is:",
        options: ["±10%", "±7.5%", "±5.0%", "±2.0%"],
        correctIndex: 2,
        explanation: "IP weight variation limits: ≤80 mg (±10%), >80 to <250 mg (±7.5%), ≥250 mg (±5.0%). Not more than 2 tablets may deviate by this limit, and none by double."
    },
    {
        id: 103,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — Buffers",
        year: 2021,
        question: "Buffer capacity (β) of a weak acid-salt buffer is MAXIMUM when:",
        options: ["pH = pKa", "pH = pKa + 2", "pH = 7.0 always", "pH = 1.0"],
        correctIndex: 0,
        explanation: "According to the Van Slyke equation, buffer capacity β reaches its maximum when [HA] = [A⁻], i.e., when pH = pKa."
    },
    {
        id: 104,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — Surface Tension",
        year: 2022,
        question: "The Critical Micelle Concentration (CMC) is the surfactant concentration above which:",
        options: [
            "Surface tension rises sharply",
            "Surfactant monomers self-assemble into micelles and surface tension plateaus",
            "The solution freezes",
            "All drug precipitates out"
        ],
        correctIndex: 1,
        explanation: "Below CMC, surfactants adsorb at the interface lowering surface tension; above CMC, excess monomers form micelles and surface tension remains nearly constant."
    },
    {
        id: 105,
        subject: "pharmaceutics",
        topic: "Granulation",
        year: 2024,
        question: "Roller compaction (chilsonation) and slugging are methods of:",
        options: ["Wet granulation", "Dry granulation", "Direct compression", "Fluidized-bed coating"],
        correctIndex: 1,
        explanation: "Dry granulation aggregates powders without liquid solvents using either slugging (heavy-duty tablet press) or roller compaction (chilsonator), ideal for moisture/heat-sensitive drugs like aspirin."
    },
    {
        id: 106,
        subject: "pharmaceutics",
        topic: "Packaging",
        year: 2021,
        question: "Which plastic polymer is most commonly used for transparent pharmaceutical blister packs due to its moisture barrier and thermoforming properties?",
        options: ["PVC (Polyvinyl chloride) / PVDC", "Polystyrene", "Bakelite", "Nylon"],
        correctIndex: 0,
        explanation: "PVC (often coated with PVDC or laminated with Aclar/Alu-Alu for high moisture barrier) is the standard thermoformable blister packaging film."
    },
    {
        id: 107,
        subject: "pharmaceutics",
        topic: "Biopharmaceutics — IVIVC",
        year: 2023,
        question: "Which level of In Vitro–In Vivo Correlation (IVIVC) represents a point-to-point relationship between in vitro dissolution and in vivo input rate?",
        options: ["Level A", "Level B", "Level C", "Multiple Level C"],
        correctIndex: 0,
        explanation: "Level A IVIVC is the highest and most informative category—a point-to-point correlation between in vitro dissolution curve and in vivo absorption/input curve."
    },
    {
        id: 108,
        subject: "pharmaceutics",
        topic: "Microencapsulation",
        year: 2022,
        question: "Coacervation-phase separation is a widely used technique for:",
        options: ["Tablet compression", "Microencapsulation", "Dry powder inhalation", "Parenteral pyrogen testing"],
        correctIndex: 1,
        explanation: "Coacervation-phase separation (simple or complex, e.g., gelatin-acacia) deposits a polymer coat around core drug droplets/particles to form microcapsules."
    },
    {
        id: 109,
        subject: "pharmaceutics",
        topic: "Centrifugation & Mixing",
        year: 2020,
        question: "A V-cone blender (twin-shell blender) is best suited for mixing:",
        options: [
            "Viscous ointments",
            "Free-flowing dry powders and granules",
            "Immiscible liquids",
            "Heavy pastes"
        ],
        correctIndex: 1,
        explanation: "Tumbling mixers like V-blenders and double-cone blenders mix dry, free-flowing powders and tablet granules gently with minimal attrition."
    },
    {
        id: 110,
        subject: "pharmaceutics",
        topic: "Biopharmaceutics — Protein Binding",
        year: 2024,
        question: "Acidic drugs (e.g., warfarin, phenytoin, NSAIDs) bind predominantly to which plasma protein?",
        options: ["α₁-Acid glycoprotein", "Human serum albumin (HSA)", "Hemoglobin", "γ-Globulins"],
        correctIndex: 1,
        explanation: "Acidic drugs bind primarily to albumin (Sites I and II), whereas basic drugs (e.g., propranolol, lidocaine) bind largely to α₁-acid glycoprotein."
    },
    {
        id: 111,
        subject: "pharmaceutics",
        topic: "Biopharmaceutics — Absorption",
        year: 2023,
        question: "According to the pH-partition hypothesis, a weakly acidic drug (pKa = 3.5) is predominantly unionized and best absorbed from:",
        options: ["Stomach (pH 1.5–2.0)", "Colon (pH 7.5)", "Distal ileum (pH 7.4)", "Oral cavity only"],
        correctIndex: 0,
        explanation: "When pH < pKa, weak acids exist mostly in their unionized, lipid-soluble form, favoring passive diffusion across gastric membranes (though large intestinal surface area also contributes)."
    },
    {
        id: 112,
        subject: "pharmaceutics",
        topic: "Dispersed Systems — Zeta Potential",
        year: 2022,
        question: "In DLVO theory of colloidal stability, a suspension or colloid is maximally stable against aggregation when:",
        options: [
            "Zeta potential is 0 mV",
            "Magnitude of zeta potential is high (typically > ±30 mV)",
            "Particle size exceeds 500 µm",
            "Electrolyte concentration is extremely high"
        ],
        correctIndex: 1,
        explanation: "High zeta potential (> +30 mV or < −30 mV) provides strong electrostatic repulsion between particles, preventing aggregation."
    },
    {
        id: 113,
        subject: "pharmaceutics",
        topic: "Tablets — Lubricants",
        year: 2021,
        question: "Over-blending of magnesium stearate during tablet manufacturing can cause:",
        options: [
            "Increased tablet hardness and faster disintegration",
            "Reduced tablet hardness and delayed disintegration/dissolution due to hydrophobic film formation",
            "Mottling of the tablet surface",
            "Increased capping only"
        ],
        correctIndex: 1,
        explanation: "Magnesium stearate is hydrophobic; excessive mixing coats granules with a water-repellent film, lowering interparticulate bonding (hardness) and slowing dissolution."
    },
    {
        id: 114,
        subject: "pharmaceutics",
        topic: "Parenterals — Pyrogens",
        year: 2024,
        question: "Depyrogenation of glass vials in parenteral manufacturing is typically achieved by dry heat at:",
        options: ["121 °C for 15 min", "250 °C for 30–60 min", "100 °C for 30 min", "60 °C for 2 hours"],
        correctIndex: 1,
        explanation: "Bacterial endotoxins (lipopolysaccharides) are thermostable and survive autoclaving; dry heat at 250 °C for 30–60 min (achieving ≥3-log endotoxin reduction) is required to destroy them."
    },
    {
        id: 115,
        subject: "pharmaceutics",
        topic: "Quality by Design (QbD)",
        year: 2023,
        question: "Under ICH Q8(R2), the multidimensional combination and interaction of input variables and process parameters that provide assurance of quality is called:",
        options: ["Control Strategy", "Design Space", "Critical Quality Attribute (CQA)", "Process Capability Index"],
        correctIndex: 1,
        explanation: "Design Space is the validated multidimensional range of material attributes and process parameters within which product quality is assured."
    },
    {
        id: 116,
        subject: "pharmaceutics",
        topic: "Biopharmaceutics — Bioequivalence",
        year: 2024,
        question: "Standard regulatory acceptance criteria for bioequivalence (90% confidence interval of Test/Reference geometric mean ratio for AUC and Cmax) is:",
        options: ["90.00% – 110.00%", "80.00% – 125.00%", "70.00% – 130.00%", "95.00% – 105.00%"],
        correctIndex: 1,
        explanation: "FDA, EMA, and CDSCO require the 90% CI of the Test/Reference ratio for log-transformed Cmax and AUC to fall within 80.00%–125.00%."
    },
    {
        id: 117,
        subject: "pharmaceutics",
        topic: "Extraction",
        year: 2021,
        question: "Soxhlet extraction is a continuous hot percolation technique best suited for:",
        options: [
            "Thermolabile enzymes",
            "Thermostable phytoconstituents using volatile organic solvents",
            "Volatile essential oils",
            "Aqueous decoctions"
        ],
        correctIndex: 1,
        explanation: "Soxhlet apparatus continuously cycles fresh condensed solvent through the drug thimble, ideal for thermostable compounds."
    },
    {
        id: 118,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — Polymorphism",
        year: 2022,
        question: "Compared to the stable crystalline polymorph of a drug, a metastable polymorph or amorphous form generally exhibits:",
        options: [
            "Higher melting point and lower solubility",
            "Higher apparent solubility and faster dissolution rate",
            "Identical X-ray diffraction pattern",
            "Lower Gibbs free energy"
        ],
        correctIndex: 1,
        explanation: "Metastable polymorphs and amorphous solids have higher free energy and weaker crystal lattice forces, resulting in higher solubility and dissolution rate (e.g., chloramphenicol palmitate Form B)."
    },
    {
        id: 119,
        subject: "pharmaceutics",
        topic: "Parenterals — WFI",
        year: 2023,
        question: "According to IP/USP, Water for Injection (WFI) is prepared by:",
        options: [
            "Simple sand filtration",
            "Distillation or Reverse Osmosis (plus ultrafiltration/EDI)",
            "Boiling tap water for 5 minutes",
            "Ion-exchange alone"
        ],
        correctIndex: 1,
        explanation: "IP/USP/EP specify distillation or validated reverse osmosis (with ultrafiltration) for WFI to ensure < 0.25 EU/mL endotoxin and low conductivity."
    },
    {
        id: 120,
        subject: "pharmaceutics",
        topic: "Physical Pharmacy — Diffusion",
        year: 2020,
        question: "Higuchi's equation (Q = √[D·ε/τ · (2A - εCs)·Cs·t]) describes drug release from:",
        options: [
            "IV bolus injection",
            "Insoluble matrix tablets where release is proportional to √t",
            "Immediate-release capsules",
            "Osmotic pumps"
        ],
        correctIndex: 1,
        explanation: "The Higuchi model describes diffusion-controlled release from a homogeneous/porous matrix system, where cumulative drug released Q is linear with the square root of time (√t)."
    }
];
