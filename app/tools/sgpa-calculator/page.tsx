import { Resource, metadataFor } from "@/components/tools/Resource";
import { GradePage } from "@/components/tools/GradePage";

export const metadata = metadataFor("sgpa");
export default function Page() {
  return (
    <Resource id="sgpa">
      <GradePage />
    </Resource>
  );
}
