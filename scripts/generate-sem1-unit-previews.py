#!/usr/bin/env python3
"""
Render 5 crisp SEO-named WebP preview images per Sem 1 unit (cover p.1 + first 4
non-blank content pages) from public/pdfs/sem-1/*.pdf into
public/notes-preview/sem-1-units/<code>/ and write lib/sem1-unit-previews.json.
"""

import json
import os
import re
import pymupdf
from PIL import Image

DATA_JSON = r"h:\PharmaCode\lib\sem1-notes-data.json"
PUBLIC_ROOT = r"h:\PharmaCode\public"
OUT_BASE = os.path.join(PUBLIC_ROOT, "notes-preview", "sem-1-units")
OUT_JSON = r"h:\PharmaCode\lib\sem1-unit-previews.json"

TARGET_WIDTH = 760
WEBP_QUALITY = 84


def slugify(text: str, max_len: int = 44) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    s = re.sub(r"-+", "-", s)
    if len(s) > max_len:
        s = s[:max_len].rsplit("-", 1)[0]
    return s or "notes"


def main():
    with open(DATA_JSON, encoding="utf-8") as f:
        units = json.load(f)

    manifest = {}
    total_imgs = 0
    total_bytes = 0

    for u in units:
        code_slug = u["codeSlug"]
        unit_num = u["unitNum"]
        pdf_disk = os.path.join(PUBLIC_ROOT, u["pdfPath"].lstrip("/").replace("/", os.sep))
        out_dir = os.path.join(OUT_BASE, code_slug)
        os.makedirs(out_dir, exist_ok=True)

        doc = pymupdf.open(pdf_disk)
        # Pick p.1 (cover) + first 4 real section pages (fallback to sequential pages if needed)
        chosen = [1]
        for s in u["sections"]:
            pn = s["pageNum"]
            if pn not in chosen and 1 <= pn <= len(doc):
                chosen.append(pn)
            if len(chosen) >= 5:
                break
        if len(chosen) < 5:
            for pn in range(2, len(doc) + 1):
                if pn not in chosen:
                    chosen.append(pn)
                if len(chosen) >= 5:
                    break

        sec_by_page = {s["pageNum"]: s["heading"] for s in u["sections"]}
        entries = []
        for pn in chosen:
            page = doc[pn - 1]
            scale = TARGET_WIDTH / page.rect.width
            pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False)
            img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)

            topic = "Cover & Unit Guide" if pn == 1 else sec_by_page.get(pn, f"Page {pn}")
            topic_slug = slugify(topic, 40)
            fname = f"{code_slug}-unit-{unit_num}-p{pn}-{topic_slug}-bpharm-sem-1.webp"
            out_path = os.path.join(out_dir, fname)
            img.save(out_path, "WEBP", quality=WEBP_QUALITY, method=4)

            sz = os.path.getsize(out_path)
            total_bytes += sz
            total_imgs += 1
            entries.append({
                "src": f"/notes-preview/sem-1-units/{code_slug}/{fname}",
                "pageNumber": pn,
                "width": pix.width,
                "height": pix.height,
                "topic": topic,
                "title": f"{u['code']} Unit {unit_num} ({u['subjectShortName']}) — {topic}",
                "caption": f"B.Pharm Semester 1 {u['code']} Unit {unit_num} ({u['unitTitle']}) PDF preview page {pn}: {topic} — PharmaCode PCI NEP 2020 notes.",
                "alt": f"{u['code']} Unit {unit_num} {u['unitTitle']} notes preview page {pn}: {topic}",
            })

        key = f"{code_slug}/unit-{unit_num}"
        manifest[key] = entries
        print(f"OK {key}: {len(entries)} webps")

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, separators=(",", ":"))

    print(f"\nDONE! {total_imgs} WebP images generated | Total size: {total_bytes/1024/1024:.2f} MB")


if __name__ == "__main__":
    main()
