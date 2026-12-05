#!/usr/bin/env python3
"""Render blog images (cover + figures) in the portfolio's carousel house style.

Usage:  python3 scripts/blog_image.py spec.json
spec.json is a list of images, each one of:
  {"out": "public/blog/<slug>/cover.webp", "kind": "cover",
   "eyebrow": "SECURITY × CRYPTOGRAPHY", "title": "Plain words", "accent": "highlighted words", "sub": "one line"}
  {"out": "public/blog/<slug>/fig-1.webp", "kind": "list",
   "eyebrow": "WHAT'S AT RISK", "title": "Plain words", "accent": "highlighted words",
   "items": [["Bold lead", "rest of the line"], ...]}          (2–5 items)
  {"out": "public/blog/<slug>/fig-2.webp", "kind": "flow",
   "eyebrow": "HOW IT WORKS", "title": "...", "accent": "...",
   "steps": [["Step title", "short detail"], ...]}             (2–5 steps)
All images are 1200x630 (covers) or 1200x675 (figures), written as WebP; covers also get a .jpg twin for share previews.
Text only: no logos, no photos, no copyrighted images.
Needs google-chrome (headless) and Pillow.
"""
import html
import json
import os
import subprocess
import sys
import tempfile

from PIL import Image

E = html.escape

BASE_CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:WWpx;height:HHpx;overflow:hidden}
body{font-family:'Inter','Inter Display',sans-serif;color:#fff;background:#0a0d14;position:relative;
 background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);
 background-size:48px 48px}
body:before{content:"";position:absolute;width:760px;height:760px;right:-260px;top:-320px;background:radial-gradient(circle,rgba(124,58,237,.55),transparent 65%)}
body:after{content:"";position:absolute;width:700px;height:700px;left:-300px;bottom:-360px;background:radial-gradient(circle,rgba(20,184,166,.38),transparent 65%)}
.bar{position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#22d3ee,#7c3aed)}
.wrap{position:relative;z-index:1;padding:64px 72px;height:100%;display:flex;flex-direction:column}
.eyebrow{align-self:flex-start;border:2px solid #22d3ee;color:#22d3ee;font-family:'DejaVu Sans Mono',monospace;font-size:17px;letter-spacing:.28em;padding:10px 18px;text-transform:uppercase}
h1{font-family:'Inter Display','Inter',sans-serif;font-weight:800;letter-spacing:-.035em;line-height:1.02;margin-top:30px}
h1 em{font-style:normal;color:#22d3ee}
.sub{font-size:27px;color:#cbd5e1;margin-top:26px;line-height:1.4}
.foot{margin-top:auto;display:flex;justify-content:space-between;font-family:'DejaVu Sans Mono',monospace;font-size:17px;color:#64748b}
ul{list-style:none;margin-top:34px;display:grid;gap:20px}
li{display:flex;gap:18px;font-size:27px;line-height:1.35;color:#e2e8f0}
li:before{content:"";flex:none;width:14px;height:14px;background:#22d3ee;margin-top:11px}
li b{color:#fff}
.flow{display:flex;gap:16px;margin-top:40px;align-items:stretch}
.step{flex:1;border:2px solid rgba(34,211,238,.45);background:rgba(15,23,42,.7);border-radius:10px;padding:22px}
.step small{font-family:'DejaVu Sans Mono',monospace;color:#22d3ee;font-size:15px}
.step b{display:block;font-size:24px;margin-top:10px;line-height:1.2}
.step span{display:block;color:#cbd5e1;font-size:19px;margin-top:10px;line-height:1.35}
.arrow{align-self:center;color:#22d3ee;font-size:30px}
"""


def title_html(s):
    return E(s.get("title", "")) + (" <em>" + E(s["accent"]) + "</em>" if s.get("accent") else "")


def page(s):
    kind = s["kind"]
    w, h = (1200, 630) if kind == "cover" else (1200, 675)
    css = BASE_CSS.replace("WW", str(w)).replace("HH", str(h))
    if kind == "cover":
        body = f'<div class="eyebrow">{E(s["eyebrow"])}</div><h1 style="font-size:{s.get("size", 76)}px">{title_html(s)}</h1>'
        if s.get("sub"):
            body += f'<p class="sub">{E(s["sub"])}</p>'
    elif kind == "list":
        items = "".join(f"<li><span><b>{E(a)}</b> {E(b)}</span></li>" for a, b in s["items"])
        body = f'<div class="eyebrow">{E(s["eyebrow"])}</div><h1 style="font-size:{s.get("size", 54)}px">{title_html(s)}</h1><ul>{items}</ul>'
    elif kind == "flow":
        parts = []
        for i, (a, b) in enumerate(s["steps"]):
            if i:
                parts.append('<div class="arrow">→</div>')
            parts.append(f'<div class="step"><small>{i + 1:02d}</small><b>{E(a)}</b><span>{E(b)}</span></div>')
        body = f'<div class="eyebrow">{E(s["eyebrow"])}</div><h1 style="font-size:{s.get("size", 54)}px">{title_html(s)}</h1><div class="flow">{"".join(parts)}</div>'
    else:
        raise SystemExit(f"unknown kind {kind}")
    body += '<div class="foot"><span>Himanshu Bhardwaj</span><span>himanshubhardwaj.com</span></div>'
    return w, h, f'<!doctype html><meta charset="utf-8"><style>{css}</style><div class="bar"></div><div class="wrap">{body}</div>'


def render(s):
    w, h, doc = page(s)
    with tempfile.TemporaryDirectory() as tmp:
        src, png = os.path.join(tmp, "i.html"), os.path.join(tmp, "i.png")
        open(src, "w").write(doc)
        subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                        f"--window-size={w},{h}", f"--screenshot={png}", src], check=True, capture_output=True)
        os.makedirs(os.path.dirname(s["out"]), exist_ok=True)
        img = Image.open(png).convert("RGB").crop((0, 0, w, h))
        img.save(s["out"], "WEBP", quality=86, method=6)
        if s["kind"] == "cover":  # share previews (LinkedIn, WhatsApp) want a JPEG
            img.save(os.path.splitext(s["out"])[0] + ".jpg", "JPEG", quality=86, optimize=True, progressive=True)
    print(f"{s['out']}  {w}x{h}")


if __name__ == "__main__":
    for spec in json.load(open(sys.argv[1])):
        render(spec)
