import { ReadingTracker } from '@/components/ReadingHistory';
import ReadingTools from '@/components/ReadingTools';

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <><ReadingTools /><ReadingTracker />{children}</>;
}
