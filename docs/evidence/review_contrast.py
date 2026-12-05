"""Contrast check for the pressed language button (text colour on accent background).
WCAG AA for normal text needs at least 4.5:1. Run: python docs/evidence/review_contrast.py"""
def lum(h):
    h = h.lstrip('#'); r, g, b = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
def ratio(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)
import re, pathlib
css = (pathlib.Path(__file__).resolve().parents[2] / "src" / "style.css").read_text(encoding="utf-8")
pressed = re.search(r'aria-pressed="true"\]\{([^}]*)\}', css).group(1)
dark = re.search(r'data-theme="light"\]\)\{\s*\{?([^}]*)\}', css)
light_accent = "#0e6b75"; dark_accent = "#5fc7d2"
print("pressed rule:", pressed)
for m in re.finditer(r"--on-accent:(#[0-9a-fA-F]{6})", css): print("--on-accent defined as", m.group(1))
print("light theme, #ffffff on", light_accent, "=", round(ratio("#ffffff", light_accent), 2))
print("dark theme,  #ffffff on", dark_accent, "=", round(ratio("#ffffff", dark_accent), 2))
print("dark theme,  #141a24 on", dark_accent, "=", round(ratio("#141a24", dark_accent), 2))
