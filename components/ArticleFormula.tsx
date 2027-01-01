import Link from 'next/link';
import { FormulaSlider } from './FormulaSlider';

const lessons = {
    molarity: {
        title: 'How does solution volume affect molarity?',
        text: 'Molarity is the amount of solute in moles divided by the final solution volume in litres. For a stock solution containing 0.100 mol, convert 250 mL to 0.250 L before dividing. Doubling the volume without adding solute halves the molarity.',
        formula: 'M = n/V = 0.100 mol ÷ 0.250 L = 0.400 mol/L',
        href: '/tools/molarity-calculator/', link: 'Open molarity calculator',
    },
    dilution: {
        title: 'How do you dilute a stock standard?',
        text: 'Dilution keeps the amount of solute constant. Start with 10 mL of a 1.00 mol/L stock and bring the total volume to 100 mL. The final volume includes the stock, so adding 100 mL of solvent would give a different concentration.',
        formula: 'C₂ = C₁V₁/V₂ = 1.00 × 10/100 = 0.100 mol/L',
        href: '/tools/dilution-calculator/', link: 'Open dilution calculator',
    },
    beer: {
        title: 'How does concentration change absorbance?',
        text: 'Within the linear range of the Beer–Lambert law, doubling concentration doubles absorbance at a fixed wavelength and path length. Assume a 1 cm cell and a molar absorptivity of 10,000 L mol⁻¹ cm⁻¹. Convert micromoles per litre to moles per litre before multiplying.',
        formula: 'A = εlc = 10,000 × 1 × 0.000050 = 0.500',
        href: '/tools/beer-lambert-law-calculator/', link: 'Open Beer–Lambert calculator',
    },
    stats: {
        title: 'How does an outlier affect the mean and spread?',
        text: 'Keep the first four readings at 10, 11, 12 and 12 µg/mL. Raise the fifth from 12 to 45 and watch the mean and sample standard deviation rise. The median stays at 12 because the middle reading never changes. All results are in µg/mL.',
        formula: 'Mean = Σx/n · Sample SD = √[Σ(x − mean)²/(n − 1)]',
        href: '#python', link: 'Try the Python examples',
    },
};

export function ArticleFormula({ kind }: { kind: keyof typeof lessons }) {
    const lesson = lessons[kind];
    return (
        <section className="my-6 rounded-2xl border border-[#DDE6FF] bg-[#F0F4FF] p-4 sm:p-6 text-[#1A2B6B]">
            <h2 className="font-display text-xl font-black">{lesson.title}</h2>
            <p className="answer-block my-3 leading-relaxed">{lesson.text}</p>
            <p className="font-mono text-sm break-words">{lesson.formula}</p>
            <FormulaSlider kind={kind} />
            <Link href={lesson.href} className="mt-2 inline-flex min-h-11 items-center font-bold underline underline-offset-4">{lesson.link}</Link>
        </section>
    );
}
