import { SEMESTERS } from "@/lib/syllabus";
import { Grades } from "./Grades";
export function GradePage({
  cumulative = false,
  defaultPreset = "custom",
}: {
  cumulative?: boolean;
  defaultPreset?: "custom" | "rgpv" | "aktu";
}) {
  return (
    <Grades
      cumulative={cumulative}
      defaultPreset={defaultPreset}
      templates={
        cumulative
          ? [
              {
                name: "NEP 2020 · All semesters",
                subjects: SEMESTERS.map((s) => [
                  "Semester " + s.num,
                  String(s.credits),
                ]),
              },
            ]
          : SEMESTERS.map((s) => ({
              name: "NEP 2020 · Semester " + s.num,
              subjects: s.subjects
                .filter((sub) => sub.credits > 0)
                .map((sub) => [sub.code + " " + sub.name, String(sub.credits)]),
            }))
      }
    />
  );
}
