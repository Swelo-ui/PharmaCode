import { ArrowLeft, BookOpen, GraduationCap, MessagesSquare, Search, Wrench } from 'lucide-react';
import { WrongDoseBottle } from '@/components/WrongDoseBottle';
import styles from '@/components/WrongDose.module.css';

const suggestions = [
  ['Syllabus', '/syllabus/', GraduationCap],
  ['Study notes', '/notes/', BookOpen],
  ['Viva questions', '/viva-questions/', MessagesSquare],
  ['Study tools', '/tools/', Wrench],
] as const;

export default function NotFound() {
  return (
    <section className={`${styles.page} font-sans`} aria-labelledby="missing-title">
      <header className={styles.intro}>
        <p className="font-mono text-xs font-bold tracking-widest text-[#3453C1]">404 / WRONG DOSE</p>
        <h1 id="missing-title" className="font-display font-black">Page not found</h1>
        <p className="text-center sm:text-left">This link may have moved or expired. Search for a subject or pick a study page below.</p>
      </header>
      <WrongDoseBottle />
      <div className={styles.recovery}>
        <form action="/search/" method="get" role="search" className={styles.search}>
          <label htmlFor="recovery-query" className="sr-only">Search by subject, code or topic</label>
          <input id="recovery-query" name="q" type="search" required placeholder="Subject, code or topic" />
          <button type="submit" aria-label="Search"><Search size={19} aria-hidden="true" /><span>Search</span></button>
        </form>
        <nav aria-label="Suggested study pages" className={`${styles.links} font-display`}>
          {suggestions.map(([label, href, Icon]) => (
            <a key={href} href={href}><Icon size={19} aria-hidden="true" />{label}</a>
          ))}
        </nav>
        <a href="/" className={styles.home}><ArrowLeft size={17} aria-hidden="true" />Back to home</a>
      </div>
    </section>
  );
}
