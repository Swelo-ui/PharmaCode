export const examples = {
    molarity: {
        label: 'Solution volume', unit: 'mL', min: 100, max: 1000, step: 50, initial: 250,
        solve: (ml: number) => `${(0.1 / (ml / 1000)).toFixed(3)} mol/L`,
    },
    dilution: {
        label: 'Final volume', unit: 'mL', min: 10, max: 250, step: 10, initial: 100,
        solve: (ml: number) => `${(1 * 10 / ml).toFixed(3)} mol/L`,
    },
    beer: {
        label: 'Concentration', unit: 'µmol/L', min: 0, max: 100, step: 5, initial: 50,
        solve: (microM: number) => (10000 * 1 * microM / 1e6).toFixed(3),
    },
    stats: {
        label: 'Fifth reading', unit: 'µg/mL', min: 12, max: 60, step: 1, initial: 45,
        solve: (last: number) => {
            // Slider starts at 12, so these observations remain sorted.
            const readings = [10, 11, 12, 12, last];
            const mean = readings.reduce((sum, x) => sum + x, 0) / readings.length;
            const squares = readings.reduce((sum, x) => sum + (x - mean) ** 2, 0);
            const sd = Math.sqrt(squares / (readings.length - 1));
            return `Mean ${mean.toFixed(2)} · Median ${readings[2]} · Sample SD ${sd.toFixed(2)}`;
        },
    },
};
