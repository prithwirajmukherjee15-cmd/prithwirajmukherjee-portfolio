"""Strip the original owner's third-party analytics from the mirrored pages.

The source site loads Google Analytics, Microsoft Clarity and Vercel
Insights with the original owner's IDs. Those must never run on this copy,
so they are removed from every HTML file under site/.
"""
import pathlib, re, sys

root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "site")
patterns = [
    re.compile(r'<script async src="https://www\.googletagmanager\.com/gtag/js\?id=[^"]+"></script>'),
    re.compile(r'<script>\(function\(\)\{const gaId = .*?</script>', re.S),
    re.compile(r'<script>\(function\(\)\{const clarityId = .*?</script>', re.S),
    re.compile(r'<script defer src="/_vercel/[^"]+"></script>'),
]
for path in root.rglob("*.html"):
    text = path.read_text(encoding="utf-8")
    new = text
    for p in patterns:
        new = p.sub("", new)
    if new != text:
        path.write_text(new, encoding="utf-8")
        print("sanitized", path)
for leftover in root.rglob("*.html"):
    t = leftover.read_text(encoding="utf-8")
    for marker in ("gtag", "clarity.ms", "_vercel"):
        if marker in t:
            print("WARNING:", marker, "still in", leftover)
