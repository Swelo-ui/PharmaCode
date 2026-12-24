import { Resource, metadataFor } from "@/components/tools/Resource";
import { GradePage } from "@/components/tools/GradePage";

export const metadata = metadataFor("cgpa");
export default function Page() {
  return (
    <Resource id="cgpa">
      <GradePage cumulative />
    </Resource>
  );
}
