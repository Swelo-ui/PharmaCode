import { Resource, metadataFor } from "@/components/tools/Resource";
import { Science } from "@/components/tools/Science";

export const metadata = metadataFor("spectro");

export default function Page() {
  return (
    <Resource id="spectro">
      <Science />
    </Resource>
  );
}
