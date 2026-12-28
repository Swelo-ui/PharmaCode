import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, ChevronLeft, ExternalLink, FlaskConical, Search } from 'lucide-react'
import './handbook.css'
import HandbookDiagram from './HandbookDiagrams'
import Handbook3D, { has3DDiagram } from './Handbook3D'

type Lesson = {
  id: string
  title: string
  part: 'home' | 'solvents' | 'pump' | 'sampler' | 'column' | 'detector' | 'waste'
  steps: [string, string][]
  question: string
  choices: string[]
  correct: number
  why: string
}

// English | Roman-script Hinglish. Shared technical labels use a single string.
const lessons: Lesson[] = [
  {
    id: 'principle', title: 'How HPLC separates|HPLC kaise alag karta hai', part: 'home',
    steps: [
      ['Follow one drop|Ek boond ka raasta', 'High-performance liquid chromatography (HPLC) separates a mixture before measuring it. Trace the liquid path: reservoir → pump → injector → column → detector → waste. The pump moves solvent; the injector adds a small plug of sample.|HPLC mixture ke components ko naapne se pehle alag karta hai. Liquid ka raasta dekho: reservoir → pump → injector → column → detector → waste. Pump solvent bhejta hai aur injector usmein thoda sample daalta hai.'],
      ['Why peaks appear|Peaks kyun bante hain?', 'The moving solvent is the mobile phase. The packing inside the column holds the stationary phase. Molecules repeatedly move between the two. Those spending more time on the packing arrive later, even though they entered together.|Solvent mobile phase hai aur column ki packing par stationary phase hota hai. Molecules baar-baar dono phases ke beech aate-jaate hain. Jo packing par zyada der rukte hain, woh detector tak baad mein pahunchte hain.'],
      ['Read the trace|Trace samjho', 'Time runs left to right; the vertical axis shows detector response. The peak apex gives retention time. Compare with a standard under identical conditions. Two compounds can arrive together, so one peak does not prove purity.|Horizontal axis par time aur vertical par detector signal hai. Peak ke top ka time retention time hai. Same method ke standard se compare karo. Do compounds saath nikal sakte hain, isliye ek peak se purity prove nahi hoti.'],
    ],
    question: 'Two molecules enter together. Which arrives later?|Do molecules saath aaye. Baad mein kaun niklega?',
    choices: ['The one that absorbs more UV|Jo zyada UV absorb kare', 'The one retained longer by the packing|Jo packing par zyada der ruke'], correct: 1,
    why: 'Retention sets the arrival time. UV absorption affects the signal size.|Retention se time badalta hai. UV absorption se signal ki height badalti hai.',
  },
  {
    id: 'startup', title: 'Startup & reservoirs|Startup aur bottles', part: 'solvents',
    steps: [
      ['Before power-up|Power se pehle', 'On real equipment, follow the instrument manual and lab SOP. Review solvent safety data, wear suitable PPE and use approved ventilation. Check for leaks, damaged tubing and sufficient compatible waste capacity. Never touch a suspected pressurized leak.|Real instrument par manual aur lab SOP follow karo. Solvent ki safety sheet padho, sahi PPE aur ventilation use karo. Leak, damaged tube aur waste ki khaali jagah check karo. Pressure wale leak ko haath mat lagao.'],
      ['Match A and B|A aur B milao', 'Power on in the simulator. Check the method before connecting the bottles: A is water here; B is acetonitrile (ACN) or methanol (MeOH). Use labeled, fresh HPLC-grade solvents. Keep inlet filters submerged. Click bottle A and then bottle B separately on the 3D tray. Confirm both lines are connected and degassed.|Simulator mein power on karo. Method dekho: yahan A water hai aur B acetonitrile (ACN) ya methanol (MeOH). Fresh HPLC-grade solvent par label lagao. Inlet filters solvent mein doobe rakho. 3D tray mein pehle bottle A aur phir B par alag-alag click karo. Dono lines connected aur degassed honi chahiye.'],
      ['Plan the volume|Kitna solvent lagega?', 'At 1 mL/min for 20 min, a constant 30% B uses 20 mL total: 6 mL B and 14 mL A. Multiply by the injection count and allow extra for priming, equilibration and rinsing. Include those volumes in the waste estimate.|1 mL/min par 20 min mein 20 mL lagega. Agar B constant 30% hai toh B 6 mL aur A 14 mL. Injections ki ginti se multiply karo. Priming, equilibration aur rinse ka extra solvent aur waste bhi jodo.'],
    ],
    question: 'Four such injections need how much B before extras?|Aise chaar injections ke liye extra ke bina kitna B chahiye?', choices: ['24 mL', '80 mL', '56 mL'], correct: 0,
    why: '4 × 6 mL = 24 mL of B. The 80 mL total includes A.|4 × 6 mL = 24 mL B. 80 mL total mein A bhi hai.',
  },
  {
    id: 'prime', title: 'Prime the pump|Pump prime karo', part: 'pump',
    steps: [
      ['Degassing vs priming|Dono mein farq', 'Degassing removes dissolved gas. Priming fills the lines and pump head with liquid and expels trapped air. A bubble compresses during the piston stroke, so less liquid reaches the column and pressure may pulse.|Degassing dissolved gas hataati hai. Priming se lines aur pump head liquid se bharte hain aur phansi hawa nikalti hai. Piston bubble ko daba deta hai, isliye flow kam aur pressure uneven ho sakta hai.'],
      ['Use the bypass|Purge ka raasta', 'With flow stopped and pressure at zero, confirm the waste line is secured. In Binary pump, open the purge valve, then select Prime lines. The purge path bypasses the analytical column. Real pumps have model-specific purge procedures.|Flow band aur pressure zero par waste line check karo. Binary pump mein purge valve kholo, phir Prime lines dabao. Is raaste se solvent column ko bypass karta hai. Real pump ke liye uska manual dekho.'],
      ['Return to the column|Column ka raasta kholo', 'After priming, confirm continuous bubble-free delivery to waste and close the purge valve. Fit the column before starting analytical flow. If pressure still oscillates, check the inlet level and line connections before suspecting a check valve.|Priming ke baad waste par bina bubbles ka steady flow dekho aur purge valve band karo. Analytical flow se pehle column lagao. Pressure phir bhi hile toh check valve se pehle bottle level aur inlet line dekho.'],
    ],
    question: 'Priming is complete. What restores the analytical path?|Priming ho gayi. Analytical path kaise restore hoga?', choices: ['Increase flow|Flow badhao', 'Close the purge valve|Purge valve band karo'], correct: 1,
    why: 'An open bypass sends liquid to waste instead of through the column.|Purge khula raha toh solvent column ki jagah waste mein jayega.',
  },
  {
    id: 'column', title: 'Fittings & RP columns|Fittings aur RP column', part: 'column',
    steps: [
      ['Fit without a gap|Gap ke bina fitting', 'Stop the pump and confirm zero pressure before opening any fitting. Open the oven. Match the column arrow to flow from injector to detector. Use compatible tubing, nuts and ferrules. Seat the tube fully and tighten only as specified by the manufacturer.|Pump band karo aur fitting kholne se pehle zero pressure confirm karo. Oven kholo. Column ka arrow injector se detector ki taraf rakho. Matching tube, nut aur ferrule lagao. Tube poori seat karo aur manual ke hisaab se hi kaso.'],
      ['Secure both ends in 3D|3D mein dono ends lagao', 'Click the oven cradle to seat the column. Click the blue IN fitting on the injector side, then the OUT fitting on the detector side. Each connection locks independently. Check both before closing the oven.|Column bithane ke liye oven cradle par click karo. Injector side par blue IN fitting aur phir detector side par OUT fitting click karo. Dono alag lock hote hain. Oven band karne se pehle dono check karo.'],
      ['Choose the chemistry|Kaunsi chemistry?', 'Reversed-phase (RP) columns such as C18 have a hydrophobic surface. Among similar neutral analytes, more hydrophobic molecules usually elute later. Ionization can reverse this trend. Keep pH and temperature inside the column limits.|C18 jaise reversed-phase (RP) column ki surface hydrophobic hai. Milte-julte neutral analytes mein zyada hydrophobic molecule aksar baad mein aata hai. Ionization se order badal sakta hai. pH aur temperature limits mein rakho.'],
      ['Condition the bed|Column stable karo', 'Close the oven and start flow at the method conditions in the simulator. Check for a stable pressure and temperature. A gap at the fitting spreads the sample band and broadens peaks. Compare a standard with the last good run before accepting data.|Oven band karke simulator mein method ka flow start karo. Pressure aur temperature stable hone do. Fitting ka gap sample band ko faila deta hai. Data accept karne se pehle standard ko pichhli achhi run se compare karo.'],
    ],
    question: 'A fitting looks wet at 90 bar. First action?|90 bar par fitting geeli dikhi. Pehla step?', choices: ['Stop flow and wait for zero pressure|Flow roko aur zero pressure ka wait karo', 'Tighten it immediately|Turant kaso'], correct: 0,
    why: 'A pressurized jet can injure you. Never tighten or loosen a live connection.|Pressure ki jet se chot lag sakti hai. Live fitting kabhi mat kaso ya kholo.',
  },
  {
    id: 'sampler', title: 'Load vials by hand|Vials khud lagao', part: 'sampler',
    steps: [
      ['Prepare a standard|Standard banao', 'In Sequence, choose Standard. Enter stock 100 mg/L, aliquot 2.5 mL and final volume 10 mL. C₂ = C₁ × V₁ / V₂ = 25 mg/L. Dilute to 10 mL total, not with another 10 mL. Label and cap each vial.|Sequence mein Standard chuno. Stock 100 mg/L, aliquot 2.5 mL aur final volume 10 mL daalo. C₂ = 100 × 2.5 / 10 = 25 mg/L. Total 10 mL tak bharo, alag se 10 mL mat daalo. Label aur cap lagao.'],
      ['Assign vial IDs|Vial ID chuno', 'In Sequence, choose a different unused vial ID for the blank, each standard and the unknown. Choose an existing ID to schedule a repeat injection. A prepared vial ID is not a rack position: vial V2 can sit in slot 7.|Sequence mein blank, har standard aur unknown ke liye alag unused vial ID chuno. Repeat injection ke liye wahi ID dobara chuno. Prepared vial ID rack position nahi hai: V2 ko slot 7 mein bhi rakh sakte ho.'],
      ['Load the 3D rack|3D rack mein rakho', 'With the sampler idle, open the door. Drag a vial from the 3D SAMPLE TRAY and drop it into an empty rack slot. Or tap Pick up in Manual loading, then tap an empty slot. Place each scheduled vial once. To move one, tap its occupied position and then a free slot.|Sampler idle ho toh door kholo. 3D SAMPLE TRAY se vial drag karke khaali rack slot mein drop karo. Ya Manual loading mein Pick up tap karo, phir khaali slot tap karo. Har scheduled vial ek baar rakho. Jagah badalne ke liye bhara slot aur phir khaali slot tap karo.'],
      ['Check injection order|Order check karo', 'Review the queue: blank → standards from low to high → blank after the highest standard → unknown. Confirm vial IDs, rack positions and injection counts, then close the door. Start only when ready. Never reach into a moving sampler.|Queue dekho: blank → low se high standards → high ke baad blank → unknown. Vial IDs, rack positions aur injection count check karke door band karo. Ready hone par hi start karo. Moving sampler mein haath mat daalo.'],
    ],
    question: 'How do you schedule a second injection of the same standard?|Ussi standard ka doosra injection kaise schedule karoge?', choices: ['Choose a new vial ID|Nayi vial ID chuno', 'Repeat its existing ID in Sequence|Sequence mein wahi ID repeat karo'], correct: 1,
    why: 'Repeat injections test injection precision, not independent sample preparation.|Repeat injection se injection precision check hoti hai, alag preparation ki nahi.',
  },
  {
    id: 'gradient', title: 'Gradients & timing|Gradient aur timing', part: 'column',
    steps: [
      ['Choose an elution mode|Mode chuno', 'Equal start and end % B give an isocratic run. For a wide retention range, try a rising organic gradient in RP. A weaker start can retain early peaks while stronger solvent elutes late ones. Compare one change at a time.|Start aur end % B barabar rakho toh isocratic run hai. RP mein peaks door-door hain toh organic gradient badha kar dekho. Kam B se early peaks ruk sakte hain, zyada B late peaks ko jaldi nikaalta hai. Ek baar mein ek change karo.'],
      ['Calculate the slope|Slope nikalo', 'A linear ramp from 15% to 75% B over 10 min rises by 6 percentage points/min. At 4 min the pump delivers 39% B. A real 0.8 mL dwell volume at 1 mL/min delays that composition at the column by about 0.8 min.|10 min mein 15% se 75% B ka slope 6 percentage points/min hai. 4 min par pump 39% B deta hai. Real system mein 0.8 mL dwell volume aur 1 mL/min flow se yeh mix column tak lagbhag 0.8 min baad aata hai.'],
      ['Reset before repeating|Repeat se pehle', 'Return to the initial mixture and re-equilibrate. The simulator uses three hold-up volumes: at 1.5 mL each and 1 mL/min, allow 4.5 min. On a real system, confirm stable baseline and repeatable retention using the approved method.|Initial mix par lautkar re-equilibrate karo. Simulator mein teen hold-up volumes lagte hain: 1.5 mL har volume aur 1 mL/min par 4.5 min. Real system mein approved method se baseline aur repeat retention check karo.'],
    ],
    question: 'Halfway through this ramp, what is the pump composition?|Is ramp ke beech mein pump ka mix kya hai?', choices: ['45% B', '30% B', '60% B'], correct: 0,
    why: '15 + (6 × 5) = 45% B. Include the starting composition.|15 + (6 × 5) = 45% B. Starting % B bhi jodo.',
  },
  {
    id: 'uv', title: 'UV / PDA detection|UV / PDA signal', part: 'detector',
    steps: [
      ['Choose a wavelength|Wavelength chuno', 'A UV detector compares light transmitted through the flow cell with a reference. Choose a wavelength where the analyte absorbs but the mobile phase contributes little signal. Check the solvent UV cutoff and run a blank.|UV detector flow cell se guzri light ko reference se compare karta hai. Aisi wavelength chuno jahan analyte absorb kare aur solvent ka signal kam ho. Solvent ka UV cutoff check karke blank chalao.'],
      ['Understand response|Response samjho', 'Beer–Lambert law: A = ε × b × c. At fixed wavelength and path length, doubling concentration ideally doubles absorbance in the linear range. A flat-topped peak may indicate saturation. Check a dilution before trusting its area.|Beer–Lambert law: A = ε × b × c. Same wavelength aur path length par linear range mein concentration double karne se absorbance bhi double hoti hai. Flat top saturation ho sakta hai. Area use karne se pehle dilution check karo.'],
      ['Use a spectral check|Spectrum dekho', 'Switch on the lamp and allow warm-up before measuring. A photodiode array (PDA) can record many wavelengths together. Compare spectra across a peak for signs of overlap. Similar spectra cannot rule out co-elution.|Lamp on karke warm-up hone do. Photodiode array (PDA) ek saath kai wavelengths record kar sakta hai. Peak ke start, top aur end ke spectra compare karo. Same spectra se co-elution rule out nahi hoti.'],
    ],
    question: 'The baseline drifts right after lamp startup. What first?|Lamp on karte hi baseline drift hai. Pehle kya karo?', choices: ['Integrate immediately|Turant integrate karo', 'Allow warm-up and verify a blank|Warm-up ke baad blank check karo'], correct: 1,
    why: 'A changing background biases peak area. Check stability before injection.|Badalta background area ko galat kar sakta hai. Pehle stability dekho.',
  },
  {
    id: 'pressure', title: 'Predict pressure|Pressure ka andaaza', part: 'pump',
    steps: [
      ['Read the trend|Trend padho', 'Backpressure reflects resistance to flow. Compare at the same flow, solvent mixture, temperature and column geometry. A gradient can change pressure smoothly because mixture viscosity changes. An abrupt rise needs investigation.|Backpressure flow resistance dikhata hai. Same flow, solvent mix, temperature aur column par compare karo. Gradient mein viscosity badalne se pressure dheere badal sakta hai. Achanak rise ho toh jaanch karo.'],
      ['Estimate before changing|Change se pehle hisaab', 'For a similar packed bed, pressure drop scales roughly with viscosity × length × flow / (internal diameter² × particle size²). At fixed conditions, changing 5 µm to 2.5 µm particles could turn 100 bar into roughly 400 bar.|Similar packing ke liye pressure drop lagbhag viscosity × length × flow / (internal diameter² × particle size²) ke proportional hai. Baaki sab same ho toh 5 µm se 2.5 µm par 100 bar lagbhag 400 bar ho sakta hai.'],
      ['Respect the lowest limit|Sabse kam limit dekho', 'Check the ratings of the pump, column and fittings. Stay below the lowest applicable limit. Stop flow on an unexplained pressure spike. Never raise an alarm limit to force a run through.|Pump, column aur fittings ki ratings dekho. Sabse kam applicable limit se neeche raho. Bina wajah spike aaye toh flow roko. Run chalane ke liye alarm limit mat badhao.'],
    ],
    question: 'At 100 bar, doubling only flow predicts roughly what pressure?|100 bar par sirf flow double karo toh pressure lagbhag kitna?', choices: ['50 bar', '400 bar', '200 bar'], correct: 2,
    why: 'Pressure is approximately proportional to flow at constant viscosity and geometry.|Same viscosity aur geometry par pressure flow ke lagbhag proportional hai.',
  },
  {
    id: 'peaks', title: 'Peak analysis|Peaks ka analysis', part: 'detector',
    steps: [
      ['Check the integration|Integration dekho', 'Overlay the blank and standard. Inspect the integration baseline, start and end of each peak and any shoulder. Area is the integral of signal above that baseline. Apply consistent boundaries and document changes; do not trim to a target result.|Blank aur standard overlay karo. Har peak ki baseline, start, end aur shoulder dekho. Baseline ke upar signal ka integral area hai. Same rules lagao aur edits record karo. Target result ke liye peak mat kaato.'],
      ['Retention factor • k', 'In an isocratic run, an unretained marker arrives at t₀ = 1 min and the analyte at tR = 4 min. k = (tR − t₀) / t₀ = 3. A marker measures transit time without retention.|Isocratic run mein unretained marker t₀ = 1 min aur analyte tR = 4 min par aata hai. k = (tR − t₀) / t₀ = 3. Marker bina retention ka travel time batata hai.'],
      ['Resolution • Rs', 'For two peaks at 4.0 and 4.6 min with baseline widths of 0.4 min each, Rs = 2 × (4.6 − 4.0) / (0.4 + 0.4) = 1.5. Use baseline widths here, not half-height widths. Check the method’s suitability limit for the critical pair.|4.0 aur 4.6 min ke peaks ki baseline widths 0.4 min hain. Rs = 2 × (4.6 − 4.0) / (0.4 + 0.4) = 1.5. Yahan half-height widths mat lo. Critical pair ko method ki suitability limit se compare karo.'],
    ],
    question: 'Both widths double with unchanged retention. What happens to Rs?|Dono widths double, retention same. Naya Rs?', choices: ['0.75', '1.5', '3.0'], correct: 0,
    why: 'Doubling the denominator halves resolution.|Denominator double hua toh resolution aadha ho gaya.',
  },
  {
    id: 'calibration', title: 'Calibration & QC|Calibration aur QC', part: 'sampler',
    steps: [
      ['Fit a response|Curve banao', 'Use several known concentrations that bracket the unknown. Keep the method, peak identity and injection volume fixed. Fit peak area y against concentration x. Check the blank separately; do not force the line through zero without justification.|Unknown ki expected range ke dono taraf standards lo. Method, peak aur injection volume same rakho. Concentration x ke against area y fit karo. Blank alag check karo. Bina wajah line ko zero se mat guzaro.'],
      ['Work backwards|Unknown nikalo', 'Example: for 10–75 mg/L, y = 200x + 50. An unknown area of 6,050 gives x = (6,050 − 50) / 200 = 30 mg/L in the vial. If 2 mL was diluted to 10 mL, multiply by 5: the original was 150 mg/L.|Example: 10–75 mg/L mein y = 200x + 50. Area 6,050 ho toh vial mein x = (6,050 − 50) / 200 = 30 mg/L. Agar 2 mL ko total 10 mL tak dilute kiya tha toh 5 se multiply karo: original 150 mg/L.'],
      ['Challenge the fit|Fit ko check karo', 'Plot residuals (observed minus predicted area). A curve in them suggests model bias even with high R². Check an independent quality-control sample and replicate precision: %RSD = 100 × sample SD / mean. Follow method criteria; dilute and rerun above-range samples.|Residuals (observed area minus predicted area) dekho. Pattern ho toh high R² ke saath bhi bias ho sakta hai. Independent QC aur repeats ka %RSD = 100 × sample SD / mean check karo. Method criteria follow karo. Range ke upar ho toh dilute karke repeat karo.'],
    ],
    question: 'The fit covers 10–75 mg/L. The vial calculates to 96 mg/L. Next?|Fit 10–75 mg/L ka hai, vial 96 mg/L aayi. Ab?', choices: ['Report 96 mg/L|96 mg/L report karo', 'Dilute into range and repeat|Dilute karke range mein repeat karo'], correct: 1,
    why: 'Extrapolation is unverified. Record the dilution factor for the original result.|Range ke bahar fit verified nahi hai. Original result ke liye dilution factor likho.',
  },
  {
    id: 'faults', title: 'Troubleshooting|Fault kaise dhoondhein', part: 'home',
    steps: [
      ['Pressure pulses • air or check valve|Pressure hilta hai • air ya check valve', 'Stop flow and let pressure fall to zero. Check inlet levels, degas and reprime to waste. If ripple persists, request check-valve service. Verify steady pressure and repeat standard retention.|Flow roko aur zero pressure ka wait karo. Inlet level dekho, degas aur waste mein reprime karo. Ripple rahe toh check valve service karao. Stable pressure aur standard ka retention verify karo.'],
      ['Low pressure • wet fitting|Kam pressure • geeli fitting', 'Suspect a leak. Stop flow, keep clear and follow spill procedures. After depressurization, have the fitting inspected and reseated or replaced. Verify a dry connection and normal pressure under the approved leak test.|Leak ho sakta hai. Flow roko, door raho aur spill SOP follow karo. Zero pressure ke baad fitting inspect aur reseat ya replace karao. Approved leak test mein dry joint aur normal pressure dekho.'],
      ['High pressure • blockage|High pressure • blockage', 'Check method settings against the last good run. A blocked guard or frit may restrict flow. Stop and depressurize before qualified staff isolate the restriction. Confirm normal pressure and system suitability after replacement.|Last good run se settings milao. Guard ya frit block ho sakta hai. Flow rok kar zero pressure par trained staff se restriction check karao. Replacement ke baad pressure aur suitability verify karo.'],
      ['Blank peak • carryover|Blank mein peak • carryover', 'A peak after a strong standard may come from the needle or a contaminated blank. Wash the needle and inject a fresh blank. Compare the residual response with the method limit before running another unknown.|High standard ke baad peak aaye toh needle ya blank contaminated ho sakta hai. Needle wash karke fresh blank chalao. Agle unknown se pehle residual signal ko method limit se milao.'],
      ['Drift or weak signal|Drift ya kam signal', 'Check temperature, mobile phase, wavelength and lamp warm-up. Run a blank, then a known standard. Persistent low response may require lamp service by trained staff. Confirm both baseline stability and standard response.|Temperature, mobile phase, wavelength aur lamp warm-up dekho. Blank aur phir standard chalao. Signal kam rahe toh trained staff se lamp service karao. Baseline aur standard response dono verify karo.'],
      ['Broad peaks • loss of resolution|Chaude peaks • separation kam', 'Compare an earlier standard at the same load. Check for overload, a fitting gap or a worn column. Stop flow and depressurize before hardware work. After correction, equilibrate and compare width and resolution again.|Same load par purana standard dekho. Overload, fitting gap ya worn column check karo. Hardware chhoone se pehle flow band aur pressure zero karo. Correction ke baad equilibrate karke width aur resolution compare karo.'],
    ],
    question: 'How do you check a needle wash worked?|Needle wash kaise verify karoge?', choices: ['Increase injection volume|Injection volume badhao', 'Check pressure alone|Sirf pressure dekho', 'Inject a fresh blank|Fresh blank chalao'], correct: 2,
    why: 'A fresh blank checks for residual analyte at the target retention time.|Fresh blank mein target retention time par bacha hua analyte dikhega.',
  },
  {
    id: 'shutdown', title: 'Shutdown & waste|Shutdown aur waste', part: 'waste',
    steps: [
      ['Save the run|Run save karo', 'Finish the sequence and review warnings. Save raw traces, method, vial order and processing changes. Label aborted runs as incomplete. Record abnormal pressure or leaks for the next operator.|Sequence finish karke warnings dekho. Raw traces, method, vial order aur processing edits save karo. Aborted runs ko incomplete mark karo. Agle operator ke liye abnormal pressure ya leak likho.'],
      ['Rinse and store|Rinse aur storage', 'The simulator rinse is for its buffer-free method. On real systems, remove salts with a compatible aqueous rinse before high organic solvent to avoid precipitation. Follow the column’s storage instructions. Do not assume a single rinse works for every column.|Simulator ka rinse buffer-free method ke liye hai. Real system mein high organic se pehle compatible aqueous rinse se salts hatao, warna woh jam sakte hain. Column ki storage instructions dekho. Har column ka rinse same nahi hota.'],
      ['Make the bench safe|Bench safe chhodo', 'After rinsing, stop the pump, confirm zero pressure, turn off the lamp and power down as instructed. Keep compatible waste in an approved, labeled container for hazardous-waste collection. Never pour solvent down a drain.|Rinse ke baad pump roko, zero pressure confirm karo, lamp off karo aur instructions ke mutabik power down karo. Compatible waste ko approved labeled container mein collection ke liye rakho. Solvent drain mein kabhi mat daalo.'],
    ],
    question: 'Why remove buffer salts before a strong organic rinse?|High organic rinse se pehle salts kyun hataate hain?', choices: ['They can precipitate and block flow|Woh jam kar flow rok sakte hain', 'They turn the lamp off|Woh lamp band karte hain'], correct: 0,
    why: 'Some salts have low solubility in organic-rich mixtures.|High organic mix mein kuch salts kam dissolve hote hain.',
  },
]

const glossary = [
  ['ACN / MeOH', 'Acetonitrile / methanol, common organic modifiers.|Acetonitrile aur methanol, do common organic solvents.'],
  ['Blank', 'Diluent without the analyte, used to check background.|Analyte ke bina diluent, background check karne ke liye.'],
  ['Dwell volume', 'Volume from mixing point to column inlet.|Mixing point se column inlet tak ka volume.'],
  ['Elution', 'Transport of a component out of the column.|Component ka column se baahar aana.'],
  ['Ferrule', 'A fitting component that seals around tubing.|Tubing ke aas-paas seal banane wala part.'],
  ['Hold-up time • t₀', 'Transit time of an unretained marker.|Bina retain hue marker ka travel time.'],
  ['Isocratic', 'Mobile phase composition stays constant.|Mobile phase ka mix constant rehta hai.'],
  ['mAU', 'Milli-absorbance unit; 1,000 mAU = 1 AU.|Absorbance ki unit; 1,000 mAU = 1 AU.'],
  ['PDA', 'Photodiode array, a detector for multiple wavelengths.|Photodiode array, kai wavelengths ka detector.'],
  ['QC', 'Quality control: an independent check on performance.|Quality control: performance ka independent check.'],
  ['Retention time • tR', 'Time from injection to the peak apex.|Injection se peak ke top tak ka time.'],
  ['Selectivity • α', 'For two retained isocratic peaks, k₂ / k₁ with k₂ ≥ k₁.|Do retained isocratic peaks ke k ka ratio, k₂ / k₁ jahan k₂ ≥ k₁.'],
  ['SOP', 'Standard operating procedure approved by the laboratory.|Lab ki approved standard operating procedure.'],
]
const reference = 'Glossary & sources|Glossary aur sources'
const pages = [...lessons, { id: 'glossary', title: reference, steps: glossary }]
const key = 'chromatosim.handbook.v1'
function restore() {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? '{}')
    return { page: pages.findIndex(p => p.id === data.id), hindi: data.hindi === true,
      passed: lessons.filter(l => Array.isArray(data.passed) && data.passed.includes(l.id)).map(l => l.id) }
  } catch { return { page: 0, hindi: false, passed: [] as string[] } }
}

export default function Handbook({ onPractice, onLanguage }: { onPractice: (part: string) => void; onLanguage: (hindi:boolean)=>void }) {
  const [saved] = useState(restore)
  const [page, setPage] = useState(Math.max(0, saved.page))
  const [hindi, setHindi] = useState(saved.hindi)
  const [passed, setPassed] = useState(saved.passed)
  const [query, setQuery] = useState('')
  const [answer, setAnswer] = useState<number>()
  const heading = useRef<HTMLHeadingElement>(null)
  const current = pages[page]
  const lesson = lessons[page]
  const t = (s: string) => s.split('|')[hindi ? 1 : 0] ?? s
  const words = query.toLowerCase().trim().split(/\s+/)
  const matches = pages.filter(p => {
    const text = JSON.stringify(p).toLowerCase()
    return words.every(word => text.includes(word))
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify({ id: current.id, hindi, passed })) }
    catch { /* Progress is still available in this open reader. */ }
  }, [current.id, hindi, passed])
  function open(index: number) {
    setPage(index)
    setAnswer(undefined)
    setQuery('')
    requestAnimationFrame(() => {
      const dialog = heading.current?.closest('dialog')
      if (dialog) dialog.scrollTo({ top: 0, behavior: 'smooth' })
      heading.current?.focus({ preventScroll: true })
    })
  }
  const level = page < 5 ? 'Beginner|Shuruaat' : page < 8 ? 'Intermediate|Agla level' : 'Advanced|Advanced'
  return <div className="hb" lang={hindi ? 'hi-Latn' : 'en'}>
    <div className="hb-tools">
      <label><Search size={16}/><input type="search" placeholder={t('Search lessons and terms|Lesson ya term dhoondho')} aria-label={t('Search handbook|Handbook mein dhoondho')} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <div className="hb-lang">{['English', 'Hinglish'].map((label, i) => <button key={label} aria-pressed={hindi === !!i} onClick={() => {setHindi(!!i);onLanguage(!!i)}}>{label}</button>)}</div>
    </div>
    <div className="hb-grid">
      <aside>
        <div className="hb-progress"><strong>{passed.length} / {lessons.length} {t('checks passed|checks sahi')}</strong><progress aria-label={t('Checks passed|Sahi jawaab')} max={lessons.length} value={passed.length}/></div>
        <select
          className="hb-mobile-select"
          aria-label={t('Select lesson|Lesson chuno')}
          value={page}
          onChange={(e) => open(Number(e.target.value))}
        >
          {matches.map((p) => {
            const index = pages.indexOf(p)
            const num = index === lessons.length ? 'A–Z' : String(index + 1).padStart(2, '0')
            return (
              <option key={p.id} value={index}>
                {num} · {t(p.title)}
              </option>
            )
          })}
          {!matches.length && <option value={page}>{t('No matches|Kuch nahi mila')}</option>}
        </select>
        <nav aria-label={t('Chapters|Lessons')}>
          {matches.map(p => {
            const index = pages.indexOf(p)
            return <button key={p.id} aria-current={page === index ? 'page' : undefined} onClick={() => open(index)}>
              <span>{passed.includes(p.id) ? <CheckCircle2 size={15} aria-label={t('Passed|Sahi')}/> : index === lessons.length ? 'A–Z' : String(index + 1).padStart(2, '0')}</span>{t(p.title)}
            </button>
          })}
          {!matches.length && <p role="status">{t('No matches.|Kuch nahi mila.')} <button onClick={() => setQuery('')}>{t('Clear search|Search hatao')}</button></p>}
        </nav>
      </aside>
      <article>
        <div className="hb-kicker">{lesson ? `${t(level)} · ${t('Lesson')} ${page + 1}` : t('Reference|Reference')}</div>
        <h2 ref={heading} tabIndex={-1}>{t(current.title)}</h2>
        {lesson && (has3DDiagram(lesson.id) ? <Handbook3D key={lesson.id} id={lesson.id} hindi={hindi} /> : <HandbookDiagram id={lesson.id} hindi={hindi} />)}
        {current.steps.map(([title, body]) => <section key={title}><h3>{t(title)}</h3><p>{t(body)}</p></section>)}
        {lesson ? <>
          <button className="hb-practice" onClick={() => onPractice(lesson.part)}><FlaskConical size={16}/>{t('Practice in the lab|Lab mein practice karo')}<ArrowRight size={15}/></button>
          <div className="hb-quiz">
            <div className="hb-kicker">{t('Quick check|Khud check karo')}</div>
            <strong>{t(lesson.question)}</strong>
            {lesson.choices.map((choice, i) => <button key={choice} aria-pressed={answer === i} onClick={() => {
              setAnswer(i)
              if (i === lesson.correct && !passed.includes(lesson.id)) setPassed([...passed, lesson.id])
            }}>{t(choice)}</button>)}
            <p role="status">{answer !== undefined && <><b>{answer === lesson.correct ? t('Correct. |Sahi. ') : t('Try again. |Phir try karo. ')}</b>{t(lesson.why)}</>}</p>
          </div>
        </> : <section className="hb-sources"><h3>{t('Further reading|Aur padho')}</h3>
          <a href="https://www.waters.com/waters/en_US/beginner%27s-guide-to-high-performance-liquid-chromatography-%28hplc%29/navigational-aid?cid=134735942" target="_blank" rel="noreferrer">Waters · Beginner’s guide to HPLC <ExternalLink size={14}/></a>
          <a href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q2r2-validation-analytical-procedures" target="_blank" rel="noreferrer">FDA / ICH · Q2(R2) Validation of Analytical Procedures <ExternalLink size={14}/></a>
        </section>}
        <div className="hb-turn">
          <button disabled={!page} onClick={() => open(page - 1)}><ChevronLeft size={15}/>{t('Previous|Pichhla')}</button>
          <button onClick={() => open((page + 1) % pages.length)}>{page === lessons.length ? t('First lesson|Pehla lesson') : page === lessons.length - 1 ? t(reference) : t('Next lesson|Agla lesson')}<ArrowRight size={15}/></button>
        </div>
      </article>
    </div>
  </div>
}
