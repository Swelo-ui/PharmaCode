import re


def normalize_heading(text: str) -> str:
    # Preserve the pharmacopoeia abbreviation Int. Ph.
    return re.sub(r"\b(Iub|Elisa|Lfts|Rfts|Mm|Lb|Bpc|Ph(?!\.))\b",
                  lambda m: "pH" if m[0] == "Ph" else m[0].upper(), text)
