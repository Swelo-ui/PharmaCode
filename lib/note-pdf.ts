/** Only mirror the two public note collections, never arbitrary external URLs. */
export function localNotePdf(url: string): string | null {
    const match = /^https:\/\/cdn\.pharmacode\.in(\/pdfs\/sem-[12]\/[a-z0-9-]+\.pdf)$/.exec(url);
    return match?.[1] ?? null;
}
