// Editorial introductions keyed by the course code and unit number in the notes.
const introductions: Record<string, [question: string, answer: string]> = {
    "BP101T-1": [
        "Why does the data type of a Python variable matter?",
        "A value’s data type determines which operations Python can perform on it. Adding two integers produces a sum, while adding two strings joins their characters. A concentration entered as text must therefore be converted to a number before it can be averaged with other readings.",
    ],
    "BP101T-2": [
        "How do conditions, loops and functions work together in Python?",
        "A condition decides which instructions run, a loop repeats instructions and a function groups a task under a reusable name. For example, a loop can pass each laboratory reading to a function that uses an if statement to flag missing values before analysis.",
    ],
    "BP101T-3": [
        "When should you use a list, tuple or dictionary in Python?",
        "Use a list for an ordered collection that may change, such as readings imported from a file. A tuple keeps a fixed sequence of items, such as column names. A dictionary links keys to values so you can retrieve a result by sample identifier.",
    ],
    "BP101T-4": [
        "How does a pandas DataFrame organise pharmaceutical data?",
        "A pandas DataFrame stores data in labelled rows and columns. In a concentration study, each row might represent one sample, with columns for time and concentration. Selecting one column returns a Series, which you can inspect for missing values before calculating a summary.",
    ],
    "BP101T-5": [
        "Which Matplotlib plot best shows a concentration profile?",
        "A line plot connects measurements in time order to show how concentration changes after administration. Label both axes with units and use a legend to distinguish different profiles. A histogram answers a different question: how often measurements fall within each concentration range.",
    ],
    "BP102T-1": [
        "How do community, hospital and industrial pharmacy differ?",
        "Community pharmacists dispense medicines and explain their use to patients. Hospital pharmacists work with clinical teams and manage medicine supply within hospitals. Industrial pharmacists focus on developing, manufacturing and testing pharmaceutical products. Each setting requires accurate records and professional accountability for medicine quality and safety.",
    ],
    "BP102T-2": [
        "How do percentage strength and dilution relate?",
        "Percentage weight in volume expresses grams of solute per 100 millilitres of solution. Diluting a solution with solvent increases its volume without changing the amount of solute. If the final volume doubles, the concentration halves, provided no solute is lost during preparation.",
    ],
    "BP102T-3": [
        "What is the difference between tablet disintegration and dissolution?",
        "Disintegration breaks a tablet into smaller fragments in fluid. Dissolution occurs when drug molecules leave the solid particles and enter solution. A tablet may break apart quickly yet release a poorly soluble drug slowly, so the two tests measure different properties of a formulation.",
    ],
    "BP102T-4": [
        "How do solutions, suspensions and emulsions differ?",
        "A solution has one uniform phase because the solute dissolves in the solvent. A suspension contains solid particles dispersed in a liquid, whereas an emulsion contains droplets of one liquid dispersed in another immiscible liquid. These differences explain why settling and creaming require separate stability checks.",
    ],
    "BP102T-5": [
        "Why does the base matter in a semisolid formulation?",
        "The base gives a semisolid its consistency and influences how readily the drug leaves the formulation. A greasy ointment base can limit water loss from skin, while a water-washable cream is easier to remove. Drug solubility in the base also affects release.",
    ],
    "BP103T-1": [
        "How does the biopsychosocial model explain health behaviour?",
        "The biopsychosocial model considers biological processes alongside thoughts, emotions and social circumstances. For example, a patient’s experience of illness may reflect physical symptoms, fear of side effects and limited family support. Asking about these factors can reveal concerns that a biomedical description alone misses.",
    ],
    "BP103T-2": [
        "How do Piaget’s and Erikson’s developmental theories differ?",
        "Piaget described how children’s thinking develops, including the shift from reasoning about concrete objects to considering abstract possibilities. Erikson focused on psychosocial challenges across the lifespan, such as developing autonomy or identity. The distinction helps explain why understanding information and acting independently are different abilities.",
    ],
    "BP103T-3": [
        "Why is feedback essential in health communication?",
        "Feedback lets the sender check how the listener interpreted a message. A patient may nod politely without understanding an unfamiliar term. Asking the patient to explain the information in their own words reveals misunderstandings and gives the pharmacist a chance to clarify them.",
    ],
    "BP103T-4": [
        "How does SBAR structure a clinical handoff?",
        "SBAR organises a handoff into Situation, Background, Assessment and Recommendation. The speaker states the immediate concern, provides relevant history, explains their assessment and requests a specific next step. In closed-loop communication, the receiver repeats the message and the sender confirms or corrects it.",
    ],
    "BP103T-5": [
        "What influences behaviour in the Health Belief Model?",
        "The Health Belief Model links action to perceived susceptibility, the seriousness of a condition and whether expected benefits outweigh perceived barriers. A reminder can act as a cue to action. Self-efficacy describes how confident someone feels about carrying out the behaviour successfully.",
    ],
    "BP104T-1": [
        "How can loss of cellular homeostasis lead to injury?",
        "Cells maintain internal conditions by regulating ion concentrations, water balance and energy supply. When oxygen deprivation reduces ATP production, membrane pumps can fail and water may enter the cell. Early swelling can be reversible, but prolonged disruption can damage membranes and lead to cell death.",
    ],
    "BP104T-2": [
        "How do skeletal muscles and bones produce movement?",
        "Skeletal muscles generate tension and transmit it through tendons to bones, which act as levers around joints. Muscles pull rather than push. At the elbow, contraction of the biceps helps bend the joint, while contraction of the triceps helps straighten it.",
    ],
    "BP104T-3": [
        "Why does inflamed tissue swell?",
        "Inflammatory mediators increase the permeability of small blood vessels, allowing fluid and plasma proteins to enter surrounding tissue. Lymphatic vessels normally return excess tissue fluid to the circulation. Swelling develops when fluid enters the tissue faster than the lymphatic system can drain it.",
    ],
    "BP104T-4": [
        "How do sensory and motor nerves differ?",
        "Sensory fibres carry signals from receptors towards the brain and spinal cord. Motor fibres carry commands away from the central nervous system to muscles or glands. A mixed spinal nerve contains both kinds of fibres, even though their signals travel in opposite directions.",
    ],
    "BP104T-5": [
        "How does blood move through the heart and lungs?",
        "The right atrium receives blood returning from the body. The right ventricle pumps it through the pulmonary arteries to the lungs for gas exchange. Oxygenated blood returns through the pulmonary veins to the left atrium, then passes into the left ventricle for distribution through the aorta.",
    ],
    "BP105T-1": [
        "What does pharmacognosy study?",
        "Pharmacognosy studies medicinal materials from natural sources, including plants, animals, microorganisms and marine organisms. Identifying a crude drug involves establishing its biological source and the part used. Bark and leaves from the same species can differ in chemical composition and must be distinguished during evaluation.",
    ],
    "BP105T-2": [
        "How do harvesting and storage affect medicinal plant quality?",
        "The amount of a plant constituent can vary with growing conditions, season and stage of development. After collection, unsuitable drying or storage can promote microbial growth or chemical degradation. Good agricultural and collection practices address these risks from cultivation through handling of the harvested material.",
    ],
    "BP105T-3": [
        "How can pharmacognostic evaluation reveal adulteration?",
        "Macroscopic examination compares a crude drug’s colour, shape and surface with authentic material. Microscopy can reveal characteristic tissues or foreign fragments even after grinding. Chemical tests provide additional evidence because a substitute may resemble the genuine plant while lacking its expected constituents.",
    ],
    "BP105T-4": [
        "How do primary and secondary plant metabolites differ?",
        "Primary metabolites such as carbohydrates, proteins and lipids support basic processes including growth and energy storage. Secondary metabolites such as alkaloids often help plants interact with their environment or defend against predators. Their distribution can vary considerably between species and even between plant organs.",
    ],
    "BP105T-5": [
        "How are plant-derived agents grouped by biological activity?",
        "Plant-derived agents can be grouped by the activity under study. For example, garlic and arjuna appear in discussions of cardiovascular effects, while Gymnema appears in studies of glucose metabolism. These categories describe research interests and traditional uses, not proof that a preparation is clinically effective.",
    ],
    "BP106T-1": [
        "How do primary and secondary standards differ in pharmaceutical analysis?",
        "A primary standard is sufficiently pure and stable to prepare a solution of accurately known concentration by weighing and dilution. A secondary standard solution requires comparison with an established standard. This standardisation step determines its actual concentration before it is used in an assay.",
    ],
    "BP106T-2": [
        "How does a buffer resist changes in pH?",
        "A weak acid and its conjugate base form a buffer. The base reacts with added hydrogen ions, while the weak acid neutralises added hydroxide ions. The ratio of the two components largely determines pH, whereas their total concentration affects how much added acid or base the buffer can absorb.",
    ],
    "BP106T-3": [
        "How does titrimetric analysis differ from gravimetry?",
        "Titrimetry determines the amount of an analyte from the volume of a standard solution needed to react with it. Precipitation gravimetry instead measures the mass of an isolated compound of known composition. Both methods use the balanced chemical reaction to calculate the original analyte quantity.",
    ],
    "BP106T-4": [
        "How do antacids neutralise gastric acid?",
        "Antacids are basic substances that react with hydrochloric acid in the stomach. Sodium bicarbonate produces sodium chloride, water and carbon dioxide during neutralisation. Aluminium hydroxide reacts with hydrochloric acid to form aluminium chloride and water without producing carbon dioxide in that reaction.",
    ],
    "BP106T-5": [
        "What distinguishes expectorants from emetics in inorganic pharmacy?",
        "Expectorants are classified by their role in helping clear respiratory secretions, whereas emetics induce vomiting. Older pharmacy texts discuss ammonium chloride as an expectorant and copper sulphate as an emetic. Copper sulphate is toxic, and its historical classification is not a recommendation for use.",
    ],
    "BP201T-1": [
        "When is the median more informative than the mean?",
        "The median describes the middle of an ordered dataset and is less sensitive to extreme values than the arithmetic mean. For example, a few unusually long hospital stays can raise the mean substantially while leaving the median close to a typical patient’s length of stay.",
    ],
    "BP201T-2": [
        "Why does disease prevalence matter when interpreting a positive test?",
        "Bayes’ theorem combines the probability of disease before testing with the test’s sensitivity and specificity. When a disease is rare, the number of people without it is large. Even a small false positive rate can then produce more false positives than true positives.",
    ],
    "BP201T-3": [
        "How does sampling error differ from sampling bias?",
        "Sampling error is the random difference between a sample estimate and the corresponding population value. Sampling bias arises when the selection process systematically favours some members of the population. A larger random sample generally reduces sampling error, but increasing sample size alone cannot correct biased selection.",
    ],
    "BP201T-4": [
        "How does correlation differ from linear regression?",
        "Pearson’s correlation coefficient describes the strength and direction of a linear association between two variables. Simple linear regression fits a line to estimate the average outcome for a given predictor value. Swapping the variables leaves correlation unchanged but generally changes the fitted regression equation.",
    ],
    "BP201T-5": [
        "How do pandas and SciPy work together in statistical analysis?",
        "Use pandas to load a dataset, check data types and identify missing observations. Once the groups are correctly defined, SciPy can calculate descriptive statistics and perform statistical tests. The test choice depends on the study design, including whether observations are independent or paired.",
    ],
    "BP202T-1": [
        "What do Km and Vmax describe in enzyme kinetics?",
        "In Michaelis–Menten kinetics, Vmax is the limiting reaction rate approached as substrate concentration increases at a fixed enzyme concentration. Km is the substrate concentration at which the initial rate equals half of Vmax. These quantities help compare how enzymes respond to increasing substrate availability.",
    ],
    "BP202T-2": [
        "What happens to glucose during glycolysis?",
        "Glycolysis converts one glucose molecule into two pyruvate molecules in the cytosol. The pathway consumes two ATP molecules in its early reactions and produces four later, giving a net gain of two ATP. It also transfers electrons to NAD⁺, forming two NADH molecules.",
    ],
    "BP202T-3": [
        "How does beta-oxidation release energy from fatty acids?",
        "During mitochondrial beta-oxidation, each cycle shortens a saturated fatty acyl chain by two carbon atoms and releases acetyl-CoA. The cycle also produces NADH and FADH₂, which supply electrons to the respiratory chain. Acetyl-CoA can enter the citric acid cycle for further oxidation.",
    ],
    "BP202T-4": [
        "What happens to nitrogen when amino acids are broken down?",
        "Transamination transfers amino groups from many amino acids to a common acceptor, often forming glutamate. Glutamate can release ammonia through oxidative deamination. The liver incorporates nitrogen from ammonia and aspartate into urea, which travels through the blood to the kidneys for excretion.",
    ],
    "BP202T-5": [
        "How is purine breakdown related to gout?",
        "In humans, breakdown of purine nucleotides produces uric acid, which circulates mainly as urate. Urate levels can rise when production exceeds elimination. Monosodium urate crystals may then accumulate in joints and trigger inflammation, although elevated blood urate alone does not establish a diagnosis of gout.",
    ],
    "BP203T-1": [
        "How does a neuron generate an action potential?",
        "When membrane depolarisation reaches threshold, voltage-gated sodium channels open and sodium enters the neuron. The membrane potential rises rapidly. Sodium channels then inactivate and potassium leaves through open potassium channels, bringing the potential back towards its resting level before the next impulse.",
    ],
    "BP203T-2": [
        "How do hydrochloric acid and pepsin work together in the stomach?",
        "Parietal cells secrete hydrochloric acid, which creates an acidic environment and helps unfold dietary proteins. Chief cells release pepsinogen, an inactive precursor that becomes pepsin under acidic conditions. Pepsin then breaks peptide bonds, producing shorter chains for further digestion in the small intestine.",
    ],
    "BP203T-3": [
        "How do the lungs and kidneys regulate blood pH?",
        "The lungs regulate carbon dioxide removal through ventilation, changing the amount of carbonic acid in blood. The kidneys reclaim filtered bicarbonate and excrete acid in urine. Respiratory adjustments occur relatively quickly, while renal adjustments take longer and help maintain acid–base balance over time.",
    ],
    "BP203T-4": [
        "How does negative feedback control thyroid hormone secretion?",
        "The hypothalamus releases a signal that stimulates the anterior pituitary to secrete thyroid-stimulating hormone. This hormone stimulates the thyroid gland to produce thyroid hormones. As circulating thyroid hormone levels rise, they suppress signals from both the hypothalamus and pituitary, reducing further stimulation.",
    ],
    "BP203T-5": [
        "How do spermatogenesis and oogenesis differ?",
        "Spermatogenesis begins at puberty and typically produces four spermatids from each primary spermatocyte. Oogenesis begins before birth and includes long pauses in meiosis. Unequal division preserves most of the cytoplasm in one cell, and the second meiotic division normally finishes only after fertilisation.",
    ],
    "BP204T-1": [
        "Why is cyclopropane more strained than cyclohexane?",
        "Cyclopropane forces its carbon atoms into a triangular ring with bond angles near 60 degrees, far from the preferred tetrahedral angle of about 109.5 degrees. Its neighbouring carbon–hydrogen bonds also eclipse each other. Chair cyclohexane has nearly tetrahedral angles and staggered bonds, reducing both strains.",
    ],
    "BP204T-2": [
        "Why can conjugated dienes give two different addition products?",
        "Electrophilic addition to a conjugated diene can form an allylic carbocation in which positive charge is distributed over two carbon atoms. A nucleophile can attack either position. In a four-carbon conjugated system, these alternatives give the products known as 1,2-addition and 1,4-addition.",
    ],
    "BP204T-3": [
        "How do SN1 and SN2 substitution mechanisms differ?",
        "An SN1 reaction proceeds through a carbocation, and its rate depends on the concentration of the alkyl halide. An SN2 reaction occurs in one step as the nucleophile attacks and the leaving group departs. Its rate depends on both reactants, and backside attack inverts configuration.",
    ],
    "BP204T-4": [
        "Why does benzene favour substitution over addition?",
        "Benzene gains stability from six delocalised pi electrons in a continuous ring. During electrophilic aromatic substitution, the ring temporarily loses aromaticity when it bonds to an electrophile. Loss of a proton restores aromaticity, whereas simple addition would leave the conjugated ring system disrupted.",
    ],
    "BP204T-5": [
        "Why are aldehydes generally more reactive than ketones towards nucleophiles?",
        "The polar carbonyl bond leaves carbon partially positive and open to nucleophilic attack. Compared with a similar ketone, an aldehyde has fewer carbon substituents crowding the carbonyl carbon. It also receives less electron donation from alkyl groups, making that carbon more electrophilic.",
    ],
    "BP205T-1": [
        "How does the shikimate pathway connect primary and secondary metabolism?",
        "The shikimate pathway uses intermediates from glycolysis and the pentose phosphate pathway to form chorismate. Plants use chorismate to produce aromatic amino acids, including phenylalanine, tyrosine and tryptophan. These amino acids supply building blocks for specialised compounds such as phenylpropanoids and certain alkaloids.",
    ],
    "BP205T-2": [
        "How do acacia and tragacanth behave in water?",
        "Acacia dissolves in water to form a colloidal solution and can help stabilise emulsions. Tragacanth contains a soluble fraction and another fraction that swells in water to form a viscous gel. This difference helps explain why tragacanth is useful as a suspending agent.",
    ],
    "BP205T-3": [
        "How do alkaloids differ from volatile oils in crude drugs?",
        "Alkaloids are nitrogen-containing natural compounds, many of which have basic properties. Rauwolfia and Vinca are examples of alkaloid sources. Volatile oils are mixtures of aromatic, readily evaporating constituents that give materials such as clove and lemongrass much of their characteristic odour.",
    ],
    "BP205T-4": [
        "What is the difference between maceration and percolation?",
        "Maceration involves soaking plant material in a solvent so that soluble constituents diffuse into the surrounding liquid. In percolation, solvent moves through a packed bed of plant material. Fresh solvent entering the bed helps maintain a concentration difference that favours continued extraction.",
    ],
    "BP205T-5": [
        "How is the Rf value calculated in thin-layer chromatography?",
        "Divide the distance from the origin to the centre of the sample spot by the distance from the origin to the solvent front. Both distances must come from the same plate. Comparing the result with a reference under matching conditions supports identification but cannot prove identity alone.",
    ],
    "BP206T-1": [
        "How does solubility differ from the partition coefficient?",
        "Solubility describes how much of a substance dissolves in a solvent at equilibrium under specified conditions. A partition coefficient compares the equilibrium concentrations of the same molecular species in two immiscible liquids, such as octanol and water. It describes relative preference for one phase over the other.",
    ],
    "BP206T-2": [
        "How do surfactants lower interfacial tension?",
        "Surfactants accumulate at the boundary between oil and water. Their hydrophilic groups face the water while their lipophilic groups associate with the oil. This arrangement lowers interfacial tension, reducing the work needed to create new surface area when one liquid disperses into droplets within the other.",
    ],
    "BP206T-3": [
        "Why can a flocculated suspension be easier to redisperse?",
        "Particles in a flocculated suspension form loose clusters that settle relatively quickly but leave a porous sediment. Gentle agitation can separate these clusters again. In a deflocculated suspension, individual particles may settle more slowly yet pack tightly over time, forming a cake that resists redispersion.",
    ],
    "BP206T-4": [
        "What distinguishes Newtonian flow from pseudoplastic flow?",
        "A Newtonian liquid has constant viscosity at a fixed temperature and pressure, so shear stress increases in direct proportion to shear rate. A pseudoplastic material becomes less viscous as shear rate increases. This behaviour helps explain why some thick formulations spread more easily when rubbed.",
    ],
    "BP206T-5": [
        "What do bulk and tapped density reveal about powder flow?",
        "Bulk density uses the initial volume of a loosely filled powder, while tapped density uses its volume after standardised tapping. A large increase in density indicates considerable rearrangement of particles. Carr’s index and the Hausner ratio use these measurements to estimate powder flow behaviour indirectly.",
    ],
};

export function getUnitAnswer(code: string, unitNumber: number) {
    const entry = introductions[`${code}-${unitNumber}`];
    if (!entry) throw new Error(`Missing introduction for ${code} Unit ${unitNumber}`);
    const [question, answer] = entry;
    return { question, answer };
}

// Short search labels only. Keep the complete PDF title in the H1 and description.
const searchLabels: Record<string, string> = {
    "BP102T-1": "Pharmacy as a Profession",
    "BP102T-2": "Pharmacy Calculations & Dosage Forms",
    "BP103T-1": "Healthcare Psychology Basics",
    "BP103T-2": "Development & Behaviour",
    "BP103T-4": "Healthcare Communication",
    "BP103T-5": "Health Psychology & Behaviour",
    "BP104T-1": "Human Body & Cell Injury",
    "BP104T-2": "Skin, Bones & Muscles",
    "BP104T-3": "Blood, Lymph & Inflammation",
    "BP104T-4": "Peripheral Nerves & Special Senses",
    "BP104T-5": "Cardiovascular System & Disorders",
    "BP105T-2": "Cultivation & Storage of Crude Drugs",
    "BP105T-3": "Quality Control of Natural Drugs",
    "BP105T-4": "Plant Metabolites & Traditional Care",
    "BP106T-1": "Pharmaceutical Analysis",
    "BP106T-2": "Acids, Bases, Buffers & Electrolytes",
    "BP106T-4": "GI Agents & Radiopharmaceuticals",
    "BP201T-2": "Probability & Distributions",
    "BP202T-2": "Carbohydrate Metabolism",
    "BP202T-5": "Nucleic Acid Metabolism",
    "BP204T-3": "Alkyl Halides: SN1, SN2, E1 & E2",
    "BP204T-5": "Aldehydes & Ketones",
    "BP205T-4": "Medicinal Plant Extraction",
    "BP205T-5": "Isolation & Quality Control",
    "BP206T-1": "Solubility, Partition & Buffers",
};

export function unitSearchTitle(unit: { code: string; unitNum: number; unitTitle: string }) {
    const topic = searchLabels[`${unit.code}-${unit.unitNum}`] ?? unit.unitTitle;
    return `${unit.code} Unit ${unit.unitNum} Notes PDF: ${topic}`;
}
