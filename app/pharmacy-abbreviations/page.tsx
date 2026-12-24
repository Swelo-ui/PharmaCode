import { Resource, metadataFor } from "@/components/tools/Resource";
import { Dictionary } from "@/components/tools/Study";

export const metadata = metadataFor("dictionary");
export default function Page() {
  return (
    <Resource id="dictionary">
      <Dictionary />
    </Resource>
  );
}
