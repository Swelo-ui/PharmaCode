"use client";

import { useId, useState } from 'react';
import { examples } from './formulaExamples';

export function FormulaSlider({ kind }: { kind: keyof typeof examples }) {
    const id = useId();
    const { label, unit, min, max, step, initial, solve } = examples[kind];
    const [value, setValue] = useState(initial);
    return (
        <div className="mt-3">
            <label htmlFor={id} className="font-bold">{label}: {value} {unit}</label>
            <input id={id} type="range" min={min} max={max} step={step} value={value}
                aria-valuetext={`${value} ${unit}`} onChange={event => setValue(event.currentTarget.valueAsNumber)}
                className="block w-full h-11 accent-[#1A2B6B] focus-visible:outline focus-visible:outline-2" />
            <output htmlFor={id} className="block font-mono text-sm font-bold" aria-atomic="true">
                {kind === 'stats' ? '' : kind === 'beer' ? 'Absorbance: ' : 'Concentration: '}{solve(value)}
            </output>
        </div>
    );
}
