import { ReadingTracker } from '@/components/ReadingHistory';
import ReadingTools from '@/components/ReadingTools';

export default function NotesLayout({ children }: { children: React.ReactNode }) {
  return <><ReadingTools /><ReadingTracker />{children}</>;
}
