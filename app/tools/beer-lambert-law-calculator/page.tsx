import { Resource, metadataFor } from "@/components/tools/Resource";
import { Science } from "@/components/tools/Science";

export const metadata = metadataFor("beer");
export default function Page() {
  return (
    <Resource id="beer">
      <Science beer />
    </Resource>
  );
}
