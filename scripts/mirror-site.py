import re, os, sys, urllib.request, urllib.parse, ssl, json, html
BASE = "https://designedbybhupesh.in"
OUT = sys.argv[1]
ctx = ssl.create_default_context(cafile="/root/.ccr/ca-bundle.crt")
seen, queue, failed = set(), ["/", "/about", "/playground", "/404", "/robots.txt", "/sitemap-index.xml", "/favicon.svg", "/favicon.ico", "/manifest.webmanifest", "/site.webmanifest"], []
def local_path(p):
    p = urllib.parse.urlparse(p).path
    if p.endswith("/"): p += "index.html"
    elif "." not in os.path.basename(p): p += "/index.html"
    return os.path.join(OUT, p.lstrip("/"))
def refs(text, cur):
    found = set()
    for m in re.finditer(r'''(?:href|src|poster|data-src|content)\s*=\s*["']([^"']+)["']''', text): found.add(m.group(1))
    for m in re.finditer(r'''url\(\s*["']?([^"')]+)["']?\s*\)''', text): found.add(m.group(1))
    for m in re.finditer(r'''["'`](/(?:_astro|assets|audio|fonts|work|img|images|video|media)[^"'`\s]*)["'`]''', text): found.add(m.group(1))
    for m in re.finditer(r'''(?:import\(|from\s*)["'](\.{1,2}/[^"']+|/[^"']+)["']''', text): found.add(m.group(1))
    for m in re.finditer(r'''["'](\.\/[A-Za-z0-9_.\-]+\.(?:js|css))["']''', text): found.add(m.group(1))
    for m in re.finditer(r'srcset\s*=\s*["\']([^"\']+)["\']', text):
        for part in m.group(1).split(","):
            u = part.strip().split(" ")[0]
            if u: found.add(u)
    out = set()
    for u in found:
        u = html.unescape(u)
        if u.startswith(("data:", "mailto:", "tel:", "#", "javascript:")): continue
        full = urllib.parse.urljoin(BASE + cur, u)
        pu = urllib.parse.urlparse(full)
        if pu.netloc != "designedbybhupesh.in": continue
        out.add(pu.path)
    return out
while queue:
    p = queue.pop(0)
    if p in seen: continue
    seen.add(p)
    if "${" in p or "{" in p: continue
    try:
        req = urllib.request.Request(BASE + urllib.parse.quote(p), headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, context=ctx, timeout=60) as r:
            data = r.read(); ct = r.headers.get("content-type", "")
    except Exception as e:
        failed.append((p, str(e))); continue
    lp = local_path(p); os.makedirs(os.path.dirname(lp), exist_ok=True)
    open(lp, "wb").write(data)
    if any(t in ct for t in ("html", "css", "javascript", "json", "xml", "svg")):
        for r2 in refs(data.decode("utf-8", "replace"), p):
            if r2 not in seen: queue.append(r2)
print("fetched", len(seen) - len(failed))
print(json.dumps(failed, indent=1))
