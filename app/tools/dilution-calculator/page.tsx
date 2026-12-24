import { Resource, metadataFor } from "@/components/tools/Resource";
import { DilutionCalculator } from "@/components/tools/LabCalculators";

export const metadata = metadataFor("dilution");

export default function Page() {
  return (
    <Resource id="dilution">
      <DilutionCalculator />
    </Resource>
  );
}
