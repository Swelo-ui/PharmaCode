import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { absUrl, buildSocialMetadata } from '@/lib/site';
import { SEMESTERS } from '@/lib/syllabus';
import { pciSyllabusUrl } from '@/lib/semester-study-copy';
import { makeMap } from './map';
import Explorer from './Explorer';

const path = '/tools/knowledge-map/';
const title = 'B.Pharm Knowledge Map';
const description = 'Explore B.Pharm subjects by semester, open available notes and quizzes, and track the units you have reviewed in this browser.';
const crumbs = [{ name: 'Home', href: '/' }, { name: 'Tools', href: '/tools/' }, { name: title, href: path }];

export const metadata: Metadata = {
  title, description, alternates: { canonical: absUrl(path) },
  ...buildSocialMetadata({ title, description, path, imageAlt: title }),
};

export default function Page() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <Breadcrumb items={crumbs} />
      <div className="mx-auto max-w-5xl px-4 py-8 text-[#1A2B6B]">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{title}</h1>
        <h2 className="mb-1 mt-4 font-display text-lg font-bold">How do I use the map?</h2>
        <p className="answer-block max-w-3xl">Choose a semester and expand a subject to see its syllabus and units. Open unit notes or try a subject quiz where available. Tick each unit after you review it. The branches show how the syllabus is organised, not which topics you must study first.</p>
        <Explorer graph={makeMap(SEMESTERS)} />
        <footer className="mt-6 text-sm">
          <p>PharmaCode · Published and updated <time dateTime="2027-01-01">1 January 2027</time></p>
          <cite><a className="inline-flex min-h-[44px] items-center underline" href={pciSyllabusUrl} rel="noopener noreferrer">Pharmacy Council of India: B.Pharm syllabus (PDF)</a></cite>
        </footer>
      </div>
    </>
  );
}
