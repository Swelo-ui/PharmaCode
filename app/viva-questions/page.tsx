import { Resource, metadataFor } from "@/components/tools/Resource";
import { Viva } from "@/components/tools/Study";
import { SEMESTERS } from "@/lib/syllabus";
import { prompts } from "@/lib/tools/study";
const cards = SEMESTERS.flatMap((s) =>
  s.subjects.flatMap((subject) =>
    prompts
      .filter(([code]) => code === subject.code)
      .map(([code, q, a, url]) => ({
        sem: "Semester " + s.num,
        subject: code + " · " + subject.name,
        q,
        a,
        url,
      })),
  ),
);
export const metadata = metadataFor("viva");
export default function Page() {
  return (
    <Resource id="viva">
      <Viva cards={cards} />
    </Resource>
  );
}
