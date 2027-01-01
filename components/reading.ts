export function readingRoute(path: string) {
  return /^\/(blog\/[^/]+|notes\/semester-\d+\/[^/]+\/(?!mcq\/?$)[^/]+)\/?$/.test(path);
}

export function anchor(title: string, used: Set<string>) {
  const base = title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section';
  let id = base;
  for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
  used.add(id);
  return id;
}

export function minutes(text: string) {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}

export function progress(top: number, height: number, viewport: number) {
  if (height <= viewport) return top + height <= viewport ? 100 : 0;
  return Math.round(100 * Math.min(1, Math.max(0, -top / (height - viewport))));
}
