import { Resource, metadataFor } from "@/components/tools/Resource";
import { Hub } from "@/components/tools/Study";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { getBooksByCategories } from "@/lib/affiliate-books";

export const metadata = metadataFor("hub");
export default function Page() {
  return (
    <Resource id="hub">
      <Hub />
      <RecommendedBooks
        books={getBooksByCategories(["lab-essentials", "spectroscopy"])}
        title="Pharmacy Lab & Exam Essentials"
        subtitle="Recommended scientific calculators, lab coats, practical notebooks & analytical chemistry references."
      />
    </Resource>
  );
}
