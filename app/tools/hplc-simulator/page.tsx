import { Resource, metadataFor } from "@/components/tools/Resource";
import { HplcSimulator } from "@/components/tools/HplcSimulator";

export const metadata = metadataFor("hplc");

export default function Page() {
  return (
    <Resource id="hplc">
      <HplcSimulator />
    </Resource>
  );
}
