// Neutral shell populations by principal quantum number, not ionic valences.
// Identities from RDKit's periodic table. Sources and prediction caveats in page.tsx.
const records: [string, string, number[]][] = [
  ["H", "Hydrogen", [1]],
  ["He", "Helium", [2]],
  ["Li", "Lithium", [2, 1]],
  ["Be", "Beryllium", [2, 2]],
  ["B", "Boron", [2, 3]],
  ["C", "Carbon", [2, 4]],
  ["N", "Nitrogen", [2, 5]],
  ["O", "Oxygen", [2, 6]],
  ["F", "Fluorine", [2, 7]],
  ["Ne", "Neon", [2, 8]],
  ["Na", "Sodium", [2, 8, 1]],
  ["Mg", "Magnesium", [2, 8, 2]],
  ["Al", "Aluminium", [2, 8, 3]],
  ["Si", "Silicon", [2, 8, 4]],
  ["P", "Phosphorus", [2, 8, 5]],
  ["S", "Sulfur", [2, 8, 6]],
  ["Cl", "Chlorine", [2, 8, 7]],
  ["Ar", "Argon", [2, 8, 8]],
  ["K", "Potassium", [2, 8, 8, 1]],
  ["Ca", "Calcium", [2, 8, 8, 2]],
  ["Sc", "Scandium", [2, 8, 9, 2]],
  ["Ti", "Titanium", [2, 8, 10, 2]],
  ["V", "Vanadium", [2, 8, 11, 2]],
  ["Cr", "Chromium", [2, 8, 13, 1]],
  ["Mn", "Manganese", [2, 8, 13, 2]],
  ["Fe", "Iron", [2, 8, 14, 2]],
  ["Co", "Cobalt", [2, 8, 15, 2]],
  ["Ni", "Nickel", [2, 8, 16, 2]],
  ["Cu", "Copper", [2, 8, 18, 1]],
  ["Zn", "Zinc", [2, 8, 18, 2]],
  ["Ga", "Gallium", [2, 8, 18, 3]],
  ["Ge", "Germanium", [2, 8, 18, 4]],
  ["As", "Arsenic", [2, 8, 18, 5]],
  ["Se", "Selenium", [2, 8, 18, 6]],
  ["Br", "Bromine", [2, 8, 18, 7]],
  ["Kr", "Krypton", [2, 8, 18, 8]],
  ["Rb", "Rubidium", [2, 8, 18, 8, 1]],
  ["Sr", "Strontium", [2, 8, 18, 8, 2]],
  ["Y", "Yttrium", [2, 8, 18, 9, 2]],
  ["Zr", "Zirconium", [2, 8, 18, 10, 2]],
  ["Nb", "Niobium", [2, 8, 18, 12, 1]],
  ["Mo", "Molybdenum", [2, 8, 18, 13, 1]],
  ["Tc", "Technetium", [2, 8, 18, 13, 2]],
  ["Ru", "Ruthenium", [2, 8, 18, 15, 1]],
  ["Rh", "Rhodium", [2, 8, 18, 16, 1]],
  ["Pd", "Palladium", [2, 8, 18, 18]],
  ["Ag", "Silver", [2, 8, 18, 18, 1]],
  ["Cd", "Cadmium", [2, 8, 18, 18, 2]],
  ["In", "Indium", [2, 8, 18, 18, 3]],
  ["Sn", "Tin", [2, 8, 18, 18, 4]],
  ["Sb", "Antimony", [2, 8, 18, 18, 5]],
  ["Te", "Tellurium", [2, 8, 18, 18, 6]],
  ["I", "Iodine", [2, 8, 18, 18, 7]],
  ["Xe", "Xenon", [2, 8, 18, 18, 8]],
  ["Cs", "Caesium", [2, 8, 18, 18, 8, 1]],
  ["Ba", "Barium", [2, 8, 18, 18, 8, 2]],
  ["La", "Lanthanum", [2, 8, 18, 18, 9, 2]],
  ["Ce", "Cerium", [2, 8, 18, 19, 9, 2]],
  ["Pr", "Praseodymium", [2, 8, 18, 21, 8, 2]],
  ["Nd", "Neodymium", [2, 8, 18, 22, 8, 2]],
  ["Pm", "Promethium", [2, 8, 18, 23, 8, 2]],
  ["Sm", "Samarium", [2, 8, 18, 24, 8, 2]],
  ["Eu", "Europium", [2, 8, 18, 25, 8, 2]],
  ["Gd", "Gadolinium", [2, 8, 18, 25, 9, 2]],
  ["Tb", "Terbium", [2, 8, 18, 27, 8, 2]],
  ["Dy", "Dysprosium", [2, 8, 18, 28, 8, 2]],
  ["Ho", "Holmium", [2, 8, 18, 29, 8, 2]],
  ["Er", "Erbium", [2, 8, 18, 30, 8, 2]],
  ["Tm", "Thulium", [2, 8, 18, 31, 8, 2]],
  ["Yb", "Ytterbium", [2, 8, 18, 32, 8, 2]],
  ["Lu", "Lutetium", [2, 8, 18, 32, 9, 2]],
  ["Hf", "Hafnium", [2, 8, 18, 32, 10, 2]],
  ["Ta", "Tantalum", [2, 8, 18, 32, 11, 2]],
  ["W", "Tungsten", [2, 8, 18, 32, 12, 2]],
  ["Re", "Rhenium", [2, 8, 18, 32, 13, 2]],
  ["Os", "Osmium", [2, 8, 18, 32, 14, 2]],
  ["Ir", "Iridium", [2, 8, 18, 32, 15, 2]],
  ["Pt", "Platinum", [2, 8, 18, 32, 17, 1]],
  ["Au", "Gold", [2, 8, 18, 32, 18, 1]],
  ["Hg", "Mercury", [2, 8, 18, 32, 18, 2]],
  ["Tl", "Thallium", [2, 8, 18, 32, 18, 3]],
  ["Pb", "Lead", [2, 8, 18, 32, 18, 4]],
  ["Bi", "Bismuth", [2, 8, 18, 32, 18, 5]],
  ["Po", "Polonium", [2, 8, 18, 32, 18, 6]],
  ["At", "Astatine", [2, 8, 18, 32, 18, 7]],
  ["Rn", "Radon", [2, 8, 18, 32, 18, 8]],
  ["Fr", "Francium", [2, 8, 18, 32, 18, 8, 1]],
  ["Ra", "Radium", [2, 8, 18, 32, 18, 8, 2]],
  ["Ac", "Actinium", [2, 8, 18, 32, 18, 9, 2]],
  ["Th", "Thorium", [2, 8, 18, 32, 18, 10, 2]],
  ["Pa", "Protactinium", [2, 8, 18, 32, 20, 9, 2]],
  ["U", "Uranium", [2, 8, 18, 32, 21, 9, 2]],
  ["Np", "Neptunium", [2, 8, 18, 32, 22, 9, 2]],
  ["Pu", "Plutonium", [2, 8, 18, 32, 24, 8, 2]],
  ["Am", "Americium", [2, 8, 18, 32, 25, 8, 2]],
  ["Cm", "Curium", [2, 8, 18, 32, 25, 9, 2]],
  ["Bk", "Berkelium", [2, 8, 18, 32, 27, 8, 2]],
  ["Cf", "Californium", [2, 8, 18, 32, 28, 8, 2]],
  ["Es", "Einsteinium", [2, 8, 18, 32, 29, 8, 2]],
  ["Fm", "Fermium", [2, 8, 18, 32, 30, 8, 2]],
  ["Md", "Mendelevium", [2, 8, 18, 32, 31, 8, 2]],
  ["No", "Nobelium", [2, 8, 18, 32, 32, 8, 2]],
  ["Lr", "Lawrencium", [2, 8, 18, 32, 32, 8, 3]],
  ["Rf", "Rutherfordium", [2, 8, 18, 32, 32, 10, 2]],
  ["Db", "Dubnium", [2, 8, 18, 32, 32, 11, 2]],
  ["Sg", "Seaborgium", [2, 8, 18, 32, 32, 12, 2]],
  ["Bh", "Bohrium", [2, 8, 18, 32, 32, 13, 2]],
  ["Hs", "Hassium", [2, 8, 18, 32, 32, 14, 2]],
  ["Mt", "Meitnerium", [2, 8, 18, 32, 32, 15, 2]],
  ["Ds", "Darmstadtium", [2, 8, 18, 32, 32, 16, 2]],
  ["Rg", "Roentgenium", [2, 8, 18, 32, 32, 17, 2]],
  ["Cn", "Copernicium", [2, 8, 18, 32, 32, 18, 2]],
  ["Nh", "Nihonium", [2, 8, 18, 32, 32, 18, 3]],
  ["Fl", "Flerovium", [2, 8, 18, 32, 32, 18, 4]],
  ["Mc", "Moscovium", [2, 8, 18, 32, 32, 18, 5]],
  ["Lv", "Livermorium", [2, 8, 18, 32, 32, 18, 6]],
  ["Ts", "Tennessine", [2, 8, 18, 32, 32, 18, 7]],
  ["Og", "Oganesson", [2, 8, 18, 32, 32, 18, 8]],
];

function family(z: number, group: number | null, period: number) {
  if (!group) return period === 6 ? 'Lanthanide' : 'Actinide';
  if (group === 18) return 'Noble gas';
  if (group === 17) return 'Halogen';
  if ([1,6,7,8,15,16,34].includes(z)) return 'Other nonmetal';
  if ([5,14,32,33,51,52].includes(z)) return 'Metalloid';
  if (group === 1) return 'Alkali metal';
  if (group === 2) return 'Alkaline earth metal';
  return group <= 12 ? 'd-block metal' : 'Other metal';
}

export const elements = records.map(([symbol,name,shells], index) => {
  const number = index + 1;
  const end = [2,10,18,36,54,86,118].find(n => n >= number)!;
  const period = [2,10,18,36,54,86,118].indexOf(end) + 1;
  const offset = number - [0,2,10,18,36,54,86][period-1];
  const detached = period >= 6 && offset >= 3 && offset <= 17;
  const column = offset <= 2 && number !== 2 ? offset : detached ? offset : 18 + number - end;
  const group = detached ? null : column;
  return { number, symbol, name, shells, group, period, column, row: detached ? period+2 : period,
    category: family(number,group,period) };
});

export function search(text: string, category: string) {
  const query = text.trim().toLowerCase().replace('aluminum','aluminium').replace('cesium','caesium').replace('sulph','sulf');
  const exact = (e: typeof elements[number]) => e.symbol.toLowerCase() === query;
  return elements.filter(e => (!category || e.category === category) &&
    (String(e.number) === query || e.name.toLowerCase().includes(query) || e.symbol.toLowerCase().startsWith(query)))
    .sort((a,b) => Number(exact(b))-Number(exact(a)));
}
