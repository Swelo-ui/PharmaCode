import type { Graph } from './map';

export function readProgress(raw: string | null, graph: Graph): string[] {
  if (!raw) return [];
  try {
    const saved: unknown = JSON.parse(raw);
    if (!Array.isArray(saved)) return [];
    const ids = new Set(saved);
    return graph.flatMap(sem => sem.subjects.flatMap(subject =>
      subject.units.map(unit => unit.id).filter(id => ids.has(id))));
  } catch {
    return [];
  }
}
