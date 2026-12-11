import re, sys, importlib, html
sys.path.insert(0, '.')
import os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site', 'index.html')
s = open(F).read()
arts = list(re.finditer(r'<article class="wf".*?</article>', s, re.S))
assert len(arts) == 4
tpl = arts[0].group(0)
cards = [
  ("p_dropdial", "dark", "Drag. Shift. Drop. Done.", ["Product positioning", "Launch & website", "Localisation", "Open source"]),
  ("p_dapperden", "light", "Every doubt, answered in place", ["CRO audit", "Usability testing", "Campaign planning", "Lifecycle email"]),
  ("p_traackly", "dark", "Every change, acknowledged", ["B2B product", "Research", "Workflow design", "0 → 1"]),
  ("p_svaagat", "light", "Four desks, one account", ["Positioning", "Go-to-market", "Funnel modelling", "Launch planning"]),
]
out = []
for mod, tone, frank, tags in cards:
    P = importlib.import_module(mod).P
    slug, A = P["slug"], f"/assets/projects/{P['slug']}/"
    e = lambda t: html.escape(t, quote=True)
    c = tpl
    c = c.replace('data-accent="ember" data-tone="light"', f'data-accent="{P["accent"]}" data-tone="{tone}"')
    c = c.replace('>Ikarus Delta</p>', f'>{e(P["name"])}</p>')
    c = c.replace('href="/work/ikarus-configurator"', f'href="/work/{slug}"')
    c = re.sub(r'(<a href="/work/[^"]+"[^>]*>)[^<]*(</a></h3>)', lambda m: m.group(1) + e(P["card_title"]) + m.group(2), c)
    c = re.sub(r'(<p class="wf__summary"[^>]*>)[^<]*', lambda m: m.group(1) + e(P["card_sum"]), c)
    c = re.sub(r'(<ul class="wf__tags"[^>]*>).*?(</ul>)', lambda m: m.group(1) + "".join(f'<li data-astro-cid-7ikigt5y>{e(t)}</li>' for t in tags) + m.group(2), c)
    c = c.replace('/assets/projects/ikarus/final-editor-screen.webp', P["cover"])
    c = c.replace('alt="The Ikarus Delta 3D scene editor"', f'alt="{e(P["name"])}"')
    c = c.replace('/assets/clips/ikarus-delta-v3.mp4', A + "intro.mp4")
    c = c.replace('>Ten rounds of revisions, gone<', f'>{e(frank)}<')
    c = c.replace('<b data-astro-cid-7ikigt5y>Ikarus Delta</b><span data-astro-cid-7ikigt5y>8 min read', f'<b data-astro-cid-7ikigt5y>{e(P["name"])}</b><span data-astro-cid-7ikigt5y>{P["read_min"]} min read')
    c = c.replace('seal--work-ikarus-configurator', f'seal--work-{slug}')
    assert not re.search(r'ikarus|Ikarus', c), mod
    out.append(c)
s = s[:arts[0].start()] + "".join(out) + s[arts[-1].end():]
open(F, 'w').write(s)
print("ok", len(re.findall(r'ikarus|tbs', s, re.I)))
