#!/usr/bin/env python3
"""
Copy PharmaCode Semester 1 PDFs into public/pdfs/sem-1/ with SEO-friendly filenames
and extract clean, structured HTML-ready study notes into lib/sem1-notes-data.json.
"""

import glob
import json
import os
import re
import shutil
import pymupdf
from note_headings import normalize_heading

SRC_ROOT = os.path.expanduser(r"~/Documents/pharmacode notes/Semester 1/Website Sem 1")
DEST_PDF_DIR = r"h:\PharmaCode\public\pdfs\sem-1"
OUT_JSON = r"h:\PharmaCode\lib\sem1-notes-data.json"

ROMAN = {1: "I", 2: "II", 3: "III", 4: "IV", 5: "V"}

SUBJECT_META = {
    "BP101T": {
        "name": "Basics of Python Programming for Pharmaceutical Sciences",
        "shortName": "Python Programming",
        "syllabusSlug": "bp101t-basics-of-python-programming-for-pharmaceutical-sciences",
        "credits": 2,
        "practicalCode": None,
        "practicalHref": None,
    },
    "BP102T": {
        "name": "General Pharmacy",
        "shortName": "General Pharmacy",
        "syllabusSlug": "bp102t-general-pharmacy",
        "credits": 3,
        "practicalCode": "BP107P",
        "practicalHref": "/blog/bp107p-general-pharmacy-practical-file-pdf/",
    },
    "BP103T": {
        "name": "Healthcare Psychology and Communication Skills",
        "shortName": "Healthcare Psychology",
        "syllabusSlug": "bp103t-healthcare-psychology-and-communication-skills",
        "credits": 2,
        "practicalCode": "BP108P",
        "practicalHref": "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/",
    },
    "BP104T": {
        "name": "Human Anatomy, Physiology and Pathophysiology I",
        "shortName": "Human Anatomy & Physiology I",
        "syllabusSlug": "bp104t-human-anatomy-physiology-and-pathophysiology-i",
        "credits": 4,
        "practicalCode": "BP109P",
        "practicalHref": "/blog/bp109p-happ-1-practical-file-pdf/",
    },
    "BP105T": {
        "name": "Introduction to Pharmacognosy",
        "shortName": "Pharmacognosy",
        "syllabusSlug": "bp105t-introduction-to-pharmacognosy",
        "credits": 3,
        "practicalCode": "BP110P",
        "practicalHref": "/blog/bp110p-pharmacognosy-practical-file-pdf/",
    },
    "BP106T": {
        "name": "Pharmaceutical Inorganic and Analytical Chemistry",
        "shortName": "Inorganic & Analytical Chemistry",
        "syllabusSlug": "bp106t-pharmaceutical-inorganic-and-analytical-chemistry",
        "credits": 3,
        "practicalCode": "BP111P",
        "practicalHref": "/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/",
    },
}

NOISE_SUBSTRINGS = (
    "pharmacode.in",
    "download our app from playstore",
    "pharmacode • code · cure · care",
    "code · cure · care",
    "unit guide · tap a topic to open",
    "tap a question to open the related theory",
)


def slugify(text: str) -> str:
    s = text.lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    s = re.sub(r"-+", "-", s).strip("-")
    return s


def fmt_size(num_bytes: int) -> str:
    if num_bytes >= 1024 * 1024:
        return f"{num_bytes / (1024 * 1024):.1f} MB"
    return f"{max(1, round(num_bytes / 1024))} KB"


def is_noise_line(line: str) -> bool:
    low = line.strip().lower()
    if not low:
        return True
    # Watermark fragments like "pharmacode", "armacode.in", "p", "n", etc.
    if len(low) <= 2 and low.isalpha() and low not in ("p", "i", "a"):
        return True
    if low in ("p", "n", "pharmacode", "pharmacod", "armacode.in", "rmacode.in", "macode.in", "acode.in", "code.in", "ode.in", "de.in", "e.in", ".in", "pharma", "pharmaco", "pharmac"):
        return True
    if re.fullmatch(r"p\.\s*\d+", low):
        return True
    if re.fullmatch(r"\d+\s*/\s*\d+", low):
        return True
    for ns in NOISE_SUBSTRINGS:
        if ns in low:
            return True
    if re.search(r"bp10\dt\s*·\s*unit\s*\d+\s*·\s*page", low):
        return True
    return False


def clean_line(text: str) -> str:
    text = text.replace("\xa0", " ").replace("\u200b", "")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def extract_toc_from_page1(page) -> list:
    toc = []
    txt = page.get_text("text")
    for line in txt.splitlines():
        l = clean_line(line)
        m = re.match(r"^(0[1-9]|1[0-9])\s+(.+)$", l)
        if m:
            title = clean_line(m.group(2))
            if title and not is_noise_line(title):
                toc.append(title)
    return toc


def is_all_caps_heading(line: str) -> bool:
    letters = [c for c in line if c.isalpha()]
    if len(letters) < 6 or len(line) > 85:
        return False
    upper_ratio = sum(1 for c in letters if c.isupper()) / len(letters)
    return upper_ratio >= 0.88


def parse_exam_practice(lines: list) -> dict:
    result = {"twoMarks": [], "fiveMarks": [], "tenMarks": []}
    current = None
    buf = []

    def flush():
        nonlocal buf
        if current and buf:
            q = clean_line(" ".join(buf))
            if q:
                result[current].append(q)
        buf = []

    for raw in lines:
        l = clean_line(raw)
        if is_noise_line(l):
            continue
        low = l.lower()
        if "important questions" in low or low == "exam practice":
            continue
        if re.fullmatch(r"2\s*marks?\s*(each)?", low):
            flush()
            current = "twoMarks"
            continue
        if re.fullmatch(r"5\s*marks?\s*(each)?", low):
            flush()
            current = "fiveMarks"
            continue
        if re.fullmatch(r"10\s*marks?\s*(each)?", low):
            flush()
            current = "tenMarks"
            continue
        if not current:
            continue
        if re.match(r"^\d+\.\s+", l):
            flush()
            buf = [re.sub(r"^\d+\.\s+", "", l)]
        elif buf:
            buf.append(l)

    flush()
    return result


def extract_page_blocks(page, page_idx: int):
    """Extract tables, heading, paragraphs, and bullets cleanly from a PDF page
    using ONLY horizontal text spans (abs(dir_y) <= 0.15) to eliminate diagonal
    watermark leakage in table cells and prose."""
    d = page.get_text("dict")
    horiz_spans = []
    horiz_lines = []
    for b in d.get("blocks", []):
        if b.get("type") != 0:
            continue
        for line in b.get("lines", []):
            dir_x, dir_y = line.get("dir", (1.0, 0.0))
            if abs(dir_y) > 0.15:  # skip rotated/diagonal watermark lines
                continue
            lb = pymupdf.Rect(line["bbox"])
            if lb.y0 > page.rect.height - 46:
                continue
            txt = clean_line("".join(sp.get("text", "") for sp in line.get("spans", [])))
            if not txt:
                continue
            max_size = max((sp.get("size", 0) for sp in line.get("spans", [])), default=0)
            is_bold = any(
                "bold" in sp.get("font", "").lower() or (sp.get("flags", 0) & 16)
                for sp in line.get("spans", [])
            )
            # Always keep horizontal spans inside tables (so IP, BP, mg, pH, IV, etc. are NEVER dropped!)
            for sp in line.get("spans", []):
                stxt = sp.get("text", "")
                if not stxt.strip():
                    continue
                sb = pymupdf.Rect(sp["bbox"])
                if sb.y0 > page.rect.height - 46:
                    continue
                horiz_spans.append((sb, stxt))
            # Only apply watermark noise filter to free prose lines
            if is_noise_line(txt):
                continue
            horiz_lines.append((lb, txt, max_size, is_bold))

    def cell_text_clean(cell_bbox) -> str:
        if cell_bbox is None:
            return ""
        cr = pymupdf.Rect(cell_bbox)
        matched = []
        for sb, stxt in horiz_spans:
            cx = (sb.x0 + sb.x1) / 2.0
            cy = (sb.y0 + sb.y1) / 2.0
            if cr.x0 - 1.5 <= cx <= cr.x1 + 1.5 and cr.y0 - 1.5 <= cy <= cr.y1 + 1.5:
                matched.append((round(sb.y0, 1), round(sb.x0, 1), stxt))
        if not matched:
            return ""
        matched.sort(key=lambda x: (x[0], x[1]))
        out = clean_line(" ".join(m[2] for m in matched))
        out = re.sub(r"([a-z])-\s+([a-z])", r"\1\2", out)
        return out

    raw_tables = []
    table_rects = []
    try:
        finder = page.find_tables()
        for t in finder.tables:
            if not t.rows or len(t.rows) < 2:
                continue
            col_count = max(len(r.cells) for r in t.rows)
            if col_count < 2:
                continue
            cleaned_rows = []
            for row in t.rows:
                cr = [cell_text_clean(cb) for cb in row.cells]
                if any(cr):
                    joined = " ".join(cr).lower()
                    if "pharmacode.in" in joined and len(joined) < 40:
                        continue
                    cleaned_rows.append(cr)
            if len(cleaned_rows) >= 2:
                raw_tables.append((t.bbox[1], cleaned_rows))
                table_rects.append(pymupdf.Rect(t.bbox))
    except Exception:
        pass

    # Get text lines outside table rects, preserving vertical order
    items = []  # (y0, kind, payload)
    for y0, rows in raw_tables:
        items.append((y0, "table", rows))

    text_lines = []
    for lb, txt, max_size, is_bold in horiz_lines:
        in_table = False
        for tr in table_rects:
            inter = lb & tr
            if not inter.is_empty and inter.get_area() > 0.45 * lb.get_area():
                in_table = True
                break
        if in_table:
            continue
        text_lines.append((lb.y0, lb.x0, txt, max_size, is_bold))

    text_lines.sort(key=lambda x: (round(x[0], 1), round(x[1], 1)))

    # Group consecutive text lines into paragraphs / bullets / headings
    heading = None
    grouped = []
    cur_kind = None
    cur_y = 0
    cur_parts = []

    def flush_cur():
        nonlocal cur_kind, cur_parts
        if cur_kind and cur_parts:
            text = clean_line(" ".join(cur_parts))
            # Fix hyphenated word breaks like "30- 31" or "communi- cation"
            text = re.sub(r"([a-z])-\s+([a-z])", r"\1\2", text)
            if text and not is_noise_line(text):
                grouped.append((cur_y, cur_kind, text))
        cur_kind = None
        cur_parts = []

    last_y = None
    for y0, x0, txt, sz, bold in text_lines:
        if is_all_caps_heading(txt) and not heading:
            flush_cur()
            heading = txt.title() if len(txt) > 3 else txt
            # Keep common acronyms uppercase
            for acr in ("IP", "BP", "USP", "API", "APIS", "PK", "PD", "ADR", "ADRS", "CNS", "PNS", "ANS", "CVS", "ECG", "WHO", "PCI", "IPC", "CDSCO", "HPLC", "UV", "IR", "IDE", "IDES", "CSV", "QC", "QA", "GMP", "DNA", "RNA", "ATP", "BMI", "NFI", "EDTA", "TLC", "HPTLC", "GI"):
                heading = re.sub(rf"\b{acr.title()}\b", acr, heading)
            heading = normalize_heading(heading)
            last_y = y0
            continue

        # Detect bullet start
        if txt in ("•", "-", "▪", "▸"):
            flush_cur()
            cur_kind = "li"
            cur_y = y0
            last_y = y0
            continue
        if re.match(r"^[•▪▸]\s+", txt):
            flush_cur()
            cur_kind = "li"
            cur_y = y0
            cur_parts = [re.sub(r"^[•▪▸]\s+", "", txt)]
            last_y = y0
            continue

        gap = (y0 - last_y) if last_y is not None else 0
        # New block on large vertical gap or font jump
        if cur_kind == "li":
            if gap > 18 or (bold and gap > 10 and len(txt) < 60):
                flush_cur()
            else:
                cur_parts.append(txt)
                last_y = y0
                continue

        if bold and sz >= 10.5 and len(txt) <= 75 and not txt.endswith(".") and (gap > 8 or last_y is None):
            flush_cur()
            grouped.append((y0, "subh", txt))
            last_y = y0
            continue

        if cur_kind == "p" and gap <= 15:
            cur_parts.append(txt)
        else:
            flush_cur()
            cur_kind = "p"
            cur_y = y0
            cur_parts = [txt]
        last_y = y0

    flush_cur()

    # Merge text blocks and tables by y position
    all_items = grouped + items
    all_items.sort(key=lambda x: x[0])

    # Collapse consecutive "li" into a single "ul"
    final_blocks = []
    for _, kind, payload in all_items:
        if kind == "li":
            if final_blocks and final_blocks[-1]["type"] == "ul":
                final_blocks[-1]["items"].append(payload)
            else:
                final_blocks.append({"type": "ul", "items": [payload]})
        elif kind == "p":
            if len(payload) < 3:
                continue
            final_blocks.append({"type": "p", "text": payload})
        elif kind == "subh":
            final_blocks.append({"type": "h3", "text": payload})
        elif kind == "table":
            final_blocks.append({"type": "table", "headers": payload[0], "rows": payload[1:]})

    return heading, final_blocks


def main():
    os.makedirs(DEST_PDF_DIR, exist_ok=True)
    pdfs = sorted(glob.glob(os.path.join(SRC_ROOT, "**", "*.pdf"), recursive=True))
    print(f"Found {len(pdfs)} PDFs in {SRC_ROOT}")

    units = []
    total_words = 0

    for src in pdfs:
        base = os.path.basename(src)
        # Parse: BP102T - General Pharmacy - Unit 01 - Introduction to the Profession of Pharmacy.pdf
        m = re.match(r"^(BP10\dT)\s*-\s*.+?\s*-\s*Unit\s*0?(\d+)\s*-\s*(.+)\.pdf$", base, re.I)
        if not m:
            print("SKIP (unrecognized name):", base)
            continue
        code = m.group(1).upper()
        unit_num = int(m.group(2))
        unit_title = clean_line(m.group(3))
        # Normalize dashes in extracted filename title
        unit_title = re.sub(r"\s*-\s*", " – ", unit_title) if " – " not in unit_title and re.search(r"[a-z]-\s+[A-Z]", unit_title) else unit_title
        unit_title_slug = slugify(unit_title)
        seo_filename = f"{code.lower()}-unit-{unit_num}-{unit_title_slug}.pdf"
        dest_pdf = os.path.join(DEST_PDF_DIR, seo_filename)
        shutil.copy2(src, dest_pdf)

        size_bytes = os.path.getsize(dest_pdf)
        doc = pymupdf.open(dest_pdf)
        page_count = len(doc)
        toc = extract_toc_from_page1(doc[0]) if page_count > 0 else []

        sections = []
        exam_practice = {"twoMarks": [], "fiveMarks": [], "tenMarks": []}
        unit_words = 0

        for idx in range(1, page_count):
            page = doc[idx]
            raw_txt = page.get_text("text")
            # Skip blank / watermark-only divider pages
            non_noise = [clean_line(l) for l in raw_txt.splitlines() if not is_noise_line(l)]
            if len(" ".join(non_noise)) < 60:
                continue

            joined_low = " ".join(non_noise).lower()
            if ("2 marks each" in joined_low or "5 marks each" in joined_low or "important questions" in joined_low) and ("10 marks each" in joined_low or "exam practice" in joined_low):
                ep = parse_exam_practice(raw_txt.splitlines())
                for k in ("twoMarks", "fiveMarks", "tenMarks"):
                    exam_practice[k].extend(ep[k])
                    unit_words += sum(len(q.split()) for q in ep[k])
                continue

            heading, blocks = extract_page_blocks(page, idx + 1)
            if not blocks:
                continue
            # Count words
            bw = 0
            for b in blocks:
                if b["type"] in ("p", "h3"):
                    bw += len(b["text"].split())
                elif b["type"] == "ul":
                    bw += sum(len(it.split()) for it in b["items"])
                elif b["type"] == "table":
                    bw += sum(len(c.split()) for c in b["headers"])
                    bw += sum(len(c.split()) for r in b["rows"] for c in r)
            unit_words += bw
            sections.append({
                "pageNum": idx + 1,
                "heading": heading or f"Topic {len(sections) + 1}",
                "blocks": blocks,
            })

        total_words += unit_words
        meta = SUBJECT_META[code]
        units.append({
            "code": code,
            "codeSlug": code.lower(),
            "subjectName": meta["name"],
            "subjectShortName": meta["shortName"],
            "syllabusSlug": meta["syllabusSlug"],
            "credits": meta["credits"],
            "practicalCode": meta["practicalCode"],
            "practicalHref": meta["practicalHref"],
            "unitNum": unit_num,
            "unitRoman": ROMAN.get(unit_num, str(unit_num)),
            "unitSlug": f"unit-{unit_num}",
            "unitTitle": unit_title,
            "pdfPath": f"/pdfs/sem-1/{seo_filename}",
            "fileSize": fmt_size(size_bytes),
            "fileSizeBytes": size_bytes,
            "pageCount": page_count,
            "wordCount": unit_words,
            "toc": toc,
            "sections": sections,
            "examPractice": exam_practice,
        })
        print(f"OK {code} Unit {unit_num}: {page_count}p | {fmt_size(size_bytes)} | {len(sections)} sections | {unit_words} words | Q: {len(exam_practice['twoMarks'])}/{len(exam_practice['fiveMarks'])}/{len(exam_practice['tenMarks'])}")

    # Apply exact title punctuation cleanup for units with comma/ampersand titles
    TITLE_FIXES = {
        ("BP104T", 2): "Integumentary, Skeletal and Muscular Systems",
        ("BP104T", 3): "Body Fluids, Blood, Lymph and Inflammation",
        ("BP105T", 2): "Cultivation, Collection, Processing and Storage",
        ("BP105T", 4): "Metabolites of Plant Origin & Traditional Systems",
        ("BP106T", 2): "Acid-Base Chemistry, Buffers and Electrolytes",
    }
    for u in units:
        k = (u["code"], u["unitNum"])
        if k in TITLE_FIXES:
            u["unitTitle"] = TITLE_FIXES[k]

    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(units, f, ensure_ascii=False, separators=(",", ":"))

    json_mb = os.path.getsize(OUT_JSON) / (1024 * 1024)
    print(f"\nDONE! {len(units)} units | Total extracted words: {total_words:,} | JSON size: {json_mb:.2f} MB")


if __name__ == "__main__":
    main()
