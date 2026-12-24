import { Resource, metadataFor } from "@/components/tools/Resource";
import { Exam } from "@/components/tools/Exam";

export const metadata = metadataFor("exam");
export default function Page() {
  return (
    <Resource id="exam">
      <Exam />
    </Resource>
  );
}
