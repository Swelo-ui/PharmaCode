import { Resource, metadataFor } from "@/components/tools/Resource";
import { DilutionCalculator } from "@/components/tools/LabCalculators";

export const metadata = metadataFor("serialDilution");

export default function Page() {
  return (
    <Resource id="serialDilution">
      <DilutionCalculator defaultMode="Serial dilution" />
    </Resource>
  );
}
