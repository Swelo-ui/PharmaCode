import { Resource, metadataFor } from "@/components/tools/Resource";
import { MolarityCalculator } from "@/components/tools/LabCalculators";

export const metadata = metadataFor("molarity");

export default function Page() {
  return (
    <Resource id="molarity">
      <MolarityCalculator />
    </Resource>
  );
}
