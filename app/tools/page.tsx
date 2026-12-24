import { Resource, metadataFor } from "@/components/tools/Resource";
import { Hub } from "@/components/tools/Study";

export const metadata = metadataFor("hub");
export default function Page() {
  return (
    <Resource id="hub">
      <Hub />
    </Resource>
  );
}
