import { Resource, metadataFor } from "@/components/tools/Resource";
import { TitrationSimulator } from "@/components/tools/TitrationSimulator";

export const metadata = metadataFor("titration");

export default function Page() {
  return (
    <Resource id="titration">
      <TitrationSimulator />
    </Resource>
  );
}
