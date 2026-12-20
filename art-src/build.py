"""Writes the 13 SVG plates into public/images/{services,industries}."""
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))

from services import SERVICE_ART  # noqa: E402
from industries import INDUSTRY_ART  # noqa: E402


def write(group, items):
    out_dir = ROOT / "public" / "images" / group
    out_dir.mkdir(parents=True, exist_ok=True)
    for slug, fn in items.items():
        svg = fn()
        # Validate well-formed XML early so a typo never ships.
        ET.fromstring(svg)
        path = out_dir / f"{slug}.svg"
        path.write_text(svg.strip() + "\n", encoding="utf-8")
        print(f"  {group}/{slug}.svg  {len(svg) / 1024:.1f} KB")


if __name__ == "__main__":
    write("services", SERVICE_ART)
    write("industries", INDUSTRY_ART)
    print("done")
