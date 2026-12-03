#!/usr/bin/env python3
"""
Unified Global Header Generator (scripts/build_header.py)
Standardizes the global sticky header, skip-to-content link, aria-current="page",
and mobile hamburger toggle across all internal customer-facing HTML pages.
"""

from __future__ import annotations
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

EXCLUDED_DIRS = {
    ".git", ".gemini", "brain", "node_modules", ".venv",
    "reports", "test-results", "audit", "audit-output",
    "data", "scratch", "public", "snapshots",
    "AI_TOOL_GEMS_COMPETITOR_INTELLIGENCE_2026-11-15",
}

EXCLUDED_FILES = {
    "index.html",
    "admin.html",
    "googleb36d12ee905644d9.html",
    "gsc_daily_checklist.html",
    "privacy.html",
    "terms.html",
}


def detect_active_section(rel: str) -> str:
    if rel.startswith("tools/") or rel.startswith("directory/"):
        return "tools"
    if rel.startswith("category/"):
        return "categories"
    if rel.startswith("compare/"):
        return "compare"
    if rel.startswith("deals/"):
        return "deals"
    if rel.startswith("guides/") or rel.startswith("blog/"):
        return "guides"
    if rel.startswith("find/"):
        return "find"
    return ""


def build_header_html(prefix: str, active: str) -> str:
    def cur(key: str) -> str:
        return ' aria-current="page"' if active == key else ""

    home = prefix or "./"
    return (
        f'<header class="topbar">\n'
        f'    <a class="brand" href="{home}">\n'
        f'      <img src="{prefix}assets/brand-logo-light.webp" width="44" height="44" alt="" loading="lazy">\n'
        f'      <span>AI TOOL <b>GEMS</b><small>WORLDWIDE &amp; PK</small></span>\n'
        f'    </a>\n'
        f'    <button type="button" class="topbar-menu-btn" aria-expanded="false" aria-label="Toggle navigation menu" onclick="var h=this.closest(\'.topbar\');var o=h.classList.toggle(\'nav-open\');this.setAttribute(\'aria-expanded\',String(o));">\n'
        f'      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>\n'
        f'    </button>\n'
        f'    <nav aria-label="Main navigation">\n'
        f'      <a href="{prefix}tools/"{cur("tools")}>Tools</a>\n'
        f'      <a href="{home}#categories"{cur("categories")}>Categories</a>\n'
        f'      <a href="{prefix}compare/"{cur("compare")}>Compare</a>\n'
        f'      <a href="{prefix}deals/"{cur("deals")}>Deals</a>\n'
        f'      <a href="{prefix}guides/"{cur("guides")}>Guides</a>\n'
        f'      <a href="{prefix}find/" class="topbar-cta"{cur("find")}>Find My Tool</a>\n'
        f'    </nav>\n'
        f'  </header>'
    )


def process_file(fp: Path, rel: str) -> bool:
    depth = rel.count("/")
    prefix = "../" * depth
    active = detect_active_section(rel)
    txt = fp.read_text(encoding="utf-8")
    orig = txt

    # 1. Fix root-relative links in hand-authored root/prices pages -> relative
    if rel in ("prices/index.html", "how-we-review.html", "how-we-price.html", "how-we-source.html", "product-verification.html", "correction-policy.html", "404.html"):
        txt = txt.replace('href="/"', f'href="{prefix or "./"}"')
        txt = txt.replace('href="/prices/"', f'href="{prefix}prices/"')
        txt = txt.replace('href="/how-we-review.html"', f'href="{prefix}how-we-review.html"')
        txt = txt.replace('href="/how-we-price.html"', f'href="{prefix}how-we-price.html"')
        txt = txt.replace('href="/how-we-source.html"', f'href="{prefix}how-we-source.html"')
        txt = txt.replace('href="/product-verification.html"', f'href="{prefix}product-verification.html"')
        txt = txt.replace('href="/correction-policy.html"', f'href="{prefix}correction-policy.html"')

    # 2. Ensure 404.html loads tool-page.css if it has no stylesheet
    if rel == "404.html" and "tool-page.css" not in txt and "</head>" in txt:
        txt = txt.replace("</head>", '  <link rel="stylesheet" href="tool-page.css">\n</head>', 1)

    # 3. Ensure <main> has an id & skip-to-content exists right after <body...>
    if "<main" in txt and not re.search(r"<main\b[^>]*\bid=", txt, re.I):
        txt = re.sub(r"<main\b", '<main id="top" tabindex="-1"', txt, count=1, flags=re.I)

    if "skip-to-content" not in txt:
        main_id_m = re.search(r'<main\b[^>]*\bid=["\']([^"\']+)["\']', txt, re.I)
        target_id = f"#{main_id_m.group(1)}" if main_id_m else "#top"
        txt = re.sub(
            r"(<body[^>]*>)",
            rf'\1\n  <a href="{target_id}" class="skip-to-content">Skip to main content</a>',
            txt,
            count=1,
            flags=re.I,
        )

    # 4. Ensure <main id="top"...> or <main id="main"...> exists if missing (e.g., 404.html)
    if "<main" not in txt and "<body" in txt:
        txt = re.sub(r'(<a[^>]+skip-to-content[^>]*>.*?</a>)', r'\1\n  <main id="top" tabindex="-1">', txt, count=1, flags=re.S)
        if "<footer" in txt:
            txt = txt.replace("<footer", "  </main>\n  <footer", 1)
        elif "</body>" in txt:
            txt = txt.replace("</body>", "  </main>\n</body>", 1)

    header_html = build_header_html(prefix, active)

    # 5. Replace existing <header>...</header> OR insert before first <nav class="breadcrumbs"> / <main>
    if re.search(r"<header\b.*?</header>", txt, re.S | re.I):
        txt = re.sub(r"<header\b.*?</header>", header_html, txt, count=1, flags=re.S | re.I)
    elif '<nav class="breadcrumbs"' in txt:
        txt = txt.replace('<nav class="breadcrumbs"', header_html + '\n\n  <nav class="breadcrumbs"', 1)
    elif "<main" in txt:
        txt = re.sub(r"(<main\b)", header_html + r"\n\n  \1", txt, count=1, flags=re.I)

    if txt != orig:
        fp.write_text(txt, encoding="utf-8")
        return True
    return False


def main() -> None:
    updated = 0
    total = 0
    for root_dir, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in EXCLUDED_DIRS and not d.startswith(".")]
        for fname in sorted(files):
            if not fname.endswith(".html"):
                continue
            p = Path(root_dir) / fname
            rel = str(p.relative_to(ROOT)).replace("\\", "/")
            if rel in EXCLUDED_FILES or fname in EXCLUDED_FILES and "/" not in rel:
                continue
            total += 1
            if process_file(p, rel):
                updated += 1
    print(f"[BUILD-HEADER] Scanned {total} internal HTML files, updated {updated}.")


if __name__ == "__main__":
    main()
