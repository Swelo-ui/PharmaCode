import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { absUrl, buildSocialMetadata } from '@/lib/site';
import Explorer from './Explorer';

const path = '/tools/periodic-table/';
const title = 'Interactive Periodic Table of All 118 Elements';
const description = 'Search by atomic number, name or symbol, filter by chemical family and compare neutral electron shells for two elements side by side.';
export const metadata: Metadata = {
  title, description, alternates: { canonical: absUrl(path) },
  ...buildSocialMetadata({ title, description, path, imageAlt: title }),
};

export default function Page() {
  return <div className="mx-auto max-w-7xl space-y-5 px-4 py-8 font-sans text-[#1A2B6B]">
    <JsonLd data={breadcrumbSchema([{name:'Home',href:'/'},{name:'Tools',href:'/tools/'},{name:'Periodic table',href:path}])} />
    <Link href="/tools/" className="inline-flex min-h-11 items-center underline">← Study tools</Link>
    <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Interactive periodic table</h1>
    <p>Select a symbol to inspect its shells. Choose Compare to keep that element while you explore another.</p>
    <Explorer />
    <h2 className="font-display text-2xl font-bold">How do you read the periodic table?</h2>
    <p className="answer-block max-w-prose">The periodic table orders elements by atomic number, the number of protons in each nucleus. Rows are periods and columns are groups. Elements in a group often have similar chemical properties. In each neutral atom diagram, count electrons from the innermost shell outwards.</p>
    <p className="max-w-prose">On narrow screens and in filtered results, tiles form a compact list rather than group columns. Lanthanides and actinides belong to periods 6 and 7. Family labels are teaching conventions; category boundaries vary. Rings show electron counts, not physical paths. Superheavy configurations are model predictions and may differ between references.</p>
    <h2 className="font-display text-2xl font-bold">Data references</h2>
    <ul className="space-y-2">
      <li><cite><a className="inline-flex min-h-11 items-center underline" href="https://iupac.org/what-we-do/periodic-table-of-elements/" rel="noopener noreferrer">IUPAC periodic table</a></cite> · Names, symbols and atomic numbers</li>
      <li><cite><a className="inline-flex min-h-11 items-center underline" href="https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html" rel="noopener noreferrer">NIST Atomic Spectra Database</a></cite> · Ground-state configurations where available</li>
    </ul>
    <p className="text-sm">PharmaCode editorial team · Published and updated <time dateTime="2027-01-01">1 January 2027</time></p>
  </div>;
}
