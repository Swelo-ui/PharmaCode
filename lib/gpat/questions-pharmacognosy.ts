import type { GpatQuestion } from "./types";

export const PHARMACOGNOSY_QUESTIONS: GpatQuestion[] = [
    {
        id: 166,
        subject: "pharmacognosy",
        topic: "Alkaloids — Chemical Tests",
        year: 2024,
        question: "Dragendorff's reagent, used for the detection of alkaloids, consists of:",
        options: [
            "Potassium mercuric iodide",
            "Potassium bismuth iodide",
            "Iodine in potassium iodide",
            "Saturated picric acid solution"
        ],
        correctIndex: 1,
        explanation: "Dragendorff's reagent is potassium bismuth iodide (gives orange/reddish-brown precipitate); Mayer's is potassium mercuric iodide, Wagner's is I₂/KI, and Hager's is saturated picric acid."
    },
    {
        id: 167,
        subject: "pharmacognosy",
        topic: "Alkaloids — Tropane",
        year: 2023,
        question: "Which chemical test is specific for tropane alkaloids (e.g., atropine, hyoscyamine)?",
        options: ["Vitali-Morin test", "Murexide test", "Thalleioquin test", "Keller-Kiliani test"],
        correctIndex: 0,
        explanation: "Vitali-Morin test (fuming HNO₃ + alcoholic KOH → violet color) is specific for tropane alkaloids. Murexide is for purines, Thalleioquin for quinine, and Keller-Kiliani for cardiac glycosides."
    },
    {
        id: 168,
        subject: "pharmacognosy",
        topic: "Glycosides — Cardiac",
        year: 2024,
        question: "The Keller-Kiliani test detects which sugar moiety present in Digitalis cardiac glycosides?",
        options: ["Glucose", "Digitoxose (2-deoxy sugar)", "Rhamnose", "Fructose"],
        correctIndex: 1,
        explanation: "Keller-Kiliani test (glacial acetic acid + FeCl₃ + conc. H₂SO₄) gives a reddish-brown ring turning bluish-green in the upper layer, specific for 2-deoxy sugars like digitoxose."
    },
    {
        id: 169,
        subject: "pharmacognosy",
        topic: "Glycosides — Anthraquinone",
        year: 2022,
        question: "Borntrager's test is used to identify which class of phytoconstituents?",
        options: ["Saponin glycosides", "Anthraquinone glycosides (e.g., Senna, Rhubarb)", "Cyanogenetic glycosides", "Tannins"],
        correctIndex: 1,
        explanation: "Borntrager's test (dilute H₂SO₄ hydrolysis + benzene/ether extraction + NH₃ → pink/red aqueous layer) identifies free anthraquinones (O-glycosides like Senna)."
    },
    {
        id: 170,
        subject: "pharmacognosy",
        topic: "Vinca Alkaloids",
        year: 2023,
        question: "Vincristine and vinblastine are indole alkaloids obtained from Catharanthus roseus (family Apocynaceae) that act as anticancer agents by:",
        options: [
            "Inhibiting topoisomerase II",
            "Binding to β-tubulin and inhibiting microtubule polymerization (M-phase arrest)",
            "Alkylating DNA purines",
            "Inhibiting dihydrofolate reductase"
        ],
        correctIndex: 1,
        explanation: "Vinca alkaloids bind tubulin dimers and prevent microtubule assembly, arresting mitosis in metaphase."
    },
    {
        id: 171,
        subject: "pharmacognosy",
        topic: "Cinchona Alkaloids",
        year: 2021,
        question: "Quinine and quinidine obtained from Cinchona bark (Rubiaceae) are:",
        options: [
            "Isoquinoline alkaloids",
            "Quinoline alkaloids (diastereomers)",
            "Indole alkaloids",
            "Purine alkaloids"
        ],
        correctIndex: 1,
        explanation: "Quinine (levorotatory, antimalarial) and quinidine (dextrorotatory, Class IA antiarrhythmic) are quinoline alkaloids and diastereomers."
    },
    {
        id: 172,
        subject: "pharmacognosy",
        topic: "Morphological & Microscopic Evaluation",
        year: 2022,
        question: "In leaf microscopy, 'Stomatal Index' (SI) is defined as:",
        options: [
            "SI = [S / (E + S)] × 100",
            "SI = (S / E) × 100",
            "SI = (E / S) × 100",
            "SI = (Palisade cells / Epidermal cells)"
        ],
        correctIndex: 0,
        explanation: "Stomatal Index (SI) = [S / (E + S)] × 100, where S is the number of stomata per unit area and E is the number of epidermal cells in the same unit area."
    },
    {
        id: 173,
        subject: "pharmacognosy",
        topic: "Volatile Oils",
        year: 2023,
        question: "Eugenol is the chief active constituent of:",
        options: ["Cinnamon oil", "Clove oil (Syzygium aromaticum)", "Peppermint oil", "Eucalyptus oil"],
        correctIndex: 1,
        explanation: "Clove buds (Syzygium aromaticum, Myrtaceae) contain 15–20% volatile oil, of which 70–90% is eugenol (a phenylpropanoid)."
    },
    {
        id: 174,
        subject: "pharmacognosy",
        topic: "Tannins",
        year: 2020,
        question: "Goldbeater's skin test is a characteristic identification test for:",
        options: ["Alkaloids", "Tannins", "Resins", "Steroids"],
        correctIndex: 1,
        explanation: "Goldbeater's skin (ox intestine membrane) soaked in HCl, treated with tannin extract, and washed with FeSO₄ turns brown/black, confirming true tannins."
    },
    {
        id: 175,
        subject: "pharmacognosy",
        topic: "Taxol (Paclitaxel)",
        year: 2024,
        question: "Paclitaxel (Taxol), a diterpenoid anticancer drug, was originally isolated from the bark of:",
        options: ["Taxus brevifolia (Pacific yew)", "Podophyllum peltatum", "Camptotheca acuminata", "Rauwolfia serpentina"],
        correctIndex: 0,
        explanation: "Paclitaxel is a pseudoalkaloid/diterpene isolated from Taxus brevifolia (Taxaceae) that stabilizes microtubules and prevents depolymerization."
    },
    {
        id: 176,
        subject: "pharmacognosy",
        topic: "Ergot Alkaloids",
        year: 2022,
        question: "Ergot is the dried sclerotium of the fungus Claviceps purpurea developed on the ovary of:",
        options: ["Wheat", "Rye (Secale cereale)", "Barley", "Maize"],
        correctIndex: 1,
        explanation: "Ergot is the dried sclerotium of Claviceps purpurea (Clavicipitaceae) grown on rye (Secale cereale). It gives a blue color with Van Urk's reagent (p-DMAB)."
    },
    {
        id: 177,
        subject: "pharmacognosy",
        topic: "Rauwolfia",
        year: 2021,
        question: "Reserpine, the antihypertensive indole alkaloid from Rauwolfia serpentina, acts by:",
        options: [
            "Blocking α₁ receptors",
            "Irreversibly inhibiting VMAT2, depleting catecholamines and serotonin",
            "Inhibiting ACE",
            "Activating β₂ receptors"
        ],
        correctIndex: 1,
        explanation: "Reserpine inhibits vesicular monoamine transporter 2 (VMAT2), preventing storage of norepinephrine, dopamine, and 5-HT in presynaptic vesicles."
    },
    {
        id: 178,
        subject: "pharmacognosy",
        topic: "Saponins",
        year: 2023,
        question: "Diosgenin, a steroidal sapogenin used as a precursor for steroid hormone synthesis, is obtained from:",
        options: ["Glycyrrhiza glabra", "Dioscorea villosa / Dioscorea deltoidea", "Digitalis purpurea", "Panax ginseng"],
        correctIndex: 1,
        explanation: "Dioscorea tubers (yam) are rich in dioscin, which hydrolyzes to diosgenin—the key industrial starting material for progesterone and corticosteroids."
    },
    {
        id: 179,
        subject: "pharmacognosy",
        topic: "Flavonoids",
        year: 2022,
        question: "Shinoda test (magnesium turnings + conc. HCl → pink/magenta/red color) is used to detect:",
        options: ["Alkaloids", "Flavonoids", "Saponins", "Gums"],
        correctIndex: 1,
        explanation: "The Shinoda test (Mg + conc. HCl) reduces flavonoids to anthocyanidins, producing a characteristic pink, crimson, or magenta color."
    },
    {
        id: 180,
        subject: "pharmacognosy",
        topic: "Biosynthetic Pathways",
        year: 2024,
        question: "Terpenoids (monoterpenes, sesquiterpenes, diterpenes) are biosynthesized primarily via which pathway?",
        options: [
            "Shikimic acid pathway",
            "Mevalonic acid (MVA) / MEP pathway via IPP and DMAPP",
            "Acetate-malonate pathway",
            "Kreb's cycle"
        ],
        correctIndex: 1,
        explanation: "All terpenoids derive from 5-carbon isoprene units—isopentenyl pyrophosphate (IPP) and dimethylallyl pyrophosphate (DMAPP)—formed via the mevalonate or MEP pathway."
    },
    {
        id: 181,
        subject: "pharmacognosy",
        topic: "Crude Drug Adulteration",
        year: 2021,
        question: "Which type of trichome is characteristic of Senna (Cassia angustifolia) leaves?",
        options: [
            "Warty, non-glandular unicellular trichomes",
            "Candelabra trichomes",
            "Stellate trichomes",
            "T-shaped trichomes"
        ],
        correctIndex: 0,
        explanation: "Senna leaves show unicellular, conical, thick-walled warty trichomes and paracytic (rubiaceous) stomata."
    },
    {
        id: 182,
        subject: "pharmacognosy",
        topic: "Opium Alkaloids",
        year: 2023,
        question: "Papaverine, an opium alkaloid used as a smooth muscle relaxant/vasodilator, belongs to which structural class?",
        options: ["Phenanthrene alkaloid", "Benzylisoquinoline alkaloid", "Tropane alkaloid", "Indole alkaloid"],
        correctIndex: 1,
        explanation: "Opium contains phenanthrene alkaloids (morphine, codeine, thebaine) and benzylisoquinoline alkaloids (papaverine, noscapine)."
    },
    {
        id: 183,
        subject: "pharmacognosy",
        topic: "Fixed Oils & Waxes",
        year: 2020,
        question: "Castor oil (Ricinus communis) is unique among fixed oils because it is soluble in alcohol due to the high content of:",
        options: ["Oleic acid", "Ricinoleic acid (12-hydroxy-9-octadecenoic acid)", "Palmitic acid", "Stearic acid"],
        correctIndex: 1,
        explanation: "Castor oil contains ~85–90% ricinoleic acid, whose C-12 hydroxyl (-OH) group allows hydrogen bonding and solubility in 95% ethanol."
    }
];
