import ReadingTools from '@/components/ReadingTools';

export default function NotesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}<ReadingTools /></>;
}
