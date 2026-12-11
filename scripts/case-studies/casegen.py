# Builds site/work/<slug>/index.html for a project by re-skinning the ikarus-nest case study:
# same choose screen, Read article shell, interactive board geometry, timings and scripts;
# new text, images, tour steps, captions and cold-open script.
# usage: python3 casegen.py p_traackly [p_dapperden ...]
import html, importlib, json, re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from nodes import text_nodes
from kit import e, a

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "site")
T = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "tpl/ikarus-nest.html"), encoding="utf-8").read()
INTRO_JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "tpl/RenderlyBoard.astro_astro_type_script_index_0_lang.CvxF5SUg.js"), encoding="utf-8").read()
ORDER = ["p_dropdial", "p_dapperden", "p_traackly", "p_svaagat"]
GO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.5 6.5 19 12l-6.5 5.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
GENERIC = {"1", "2", "3", "4", "5", "6", "?", "✓", "Case study", "1440 × 900", "keep scrolling to open it", "Next case study",
           "From", "0", "Scroll to begin", "Swipe up to begin", "Replay intro", "All work", "Map", "You’re at",
           "The cold open", "01", "/ 31", "Scroll the screen", "Back to the board", "The whole page"}
OLD_WORDS = re.compile(r"Renderly|Ikarus|Bhupesh|piracy|Piracy|slicer|printer|campaign|TBS|nest/|/people/|dragon", re.I)


def sub1(pat, rep, s, flags=re.S):
    n = len(re.findall(pat, s, flags))
    assert n == 1, (pat, n)
    return re.sub(pat, lambda m: rep, s, count=1, flags=flags)


def card_info(mod):
    try:
        return importlib.import_module(mod).P
    except ModuleNotFoundError:
        return dict(importlib.import_module("p_traackly").P, slug=mod[2:])


def build(mod):
    P = importlib.import_module(mod).P
    s = T
    slug = P["slug"]
    i = ORDER.index(mod)
    nxt = card_info(ORDER[(i + 1) % 4])
    more = [card_info(ORDER[(i + 2) % 4]), card_info(ORDER[(i + 3) % 4])]

    # ---- head
    s = sub1(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="https://prithwirajmukherjee.netlify.app/work/{slug}/">', s)
    s = sub1(r"<title>.*?</title>", f"<title>{e(P['title_tag'])}</title>", s)
    s = sub1(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{a(P["summary_plain"])}">', s)
    s = sub1(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{a(P["title_tag"])}">', s)
    s = sub1(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{a(P["summary_plain"])}">', s)
    s = re.sub(r'(<meta (?:property|name)="(?:og:image|twitter:image)" content=")[^"]*"', lambda m: m.group(1) + "https://prithwirajmukherjee.netlify.app" + P["hero_img"][0] + '"', s)
    s = re.sub(r'(<meta property="og:url" content=")[^"]*"', lambda m: m.group(1) + f'https://prithwirajmukherjee.netlify.app/work/{slug}/"', s)

    # ---- choose screen + hero
    pre, em, post = P["hook"]
    hook = f"{e(pre)} <em>{e(em)}</em> {e(post)}".strip()
    s = sub1(r'<p class="cs-choose__hook">.*?</p>', f'<p class="cs-choose__hook">{hook}</p>', s)
    s = sub1(r'<p class="cs-choose__plain">.*?</p>', f'<p class="cs-choose__plain">{e(P["plain"])}</p>', s)
    s = s.replace("Just scroll, I’ll show you around · 3 min", f"Just scroll, I’ll show you around · {P['play_min']} min")
    s = s.replace("Read it all, at your own pace · 9 min", f"Read it all, at your own pace · {P['read_min']} min")
    s = re.sub(r'(class="cs-choose" data-choose data-accent=")violet', r"\g<1>" + P["accent"], s)
    s = re.sub(r'(<article class="cs" data-accent=")violet', r"\g<1>" + P["accent"], s)
    s = sub1(r'<span class="cs-hero__client">.*?</span>', f'<span class="cs-hero__client">{e(P["client"])}</span>', s)
    s = sub1(r'<h1 class="cs-hero__title">.*?</h1>', f'<h1 class="cs-hero__title">{hook}</h1>', s)
    s = sub1(r'<p class="cs-hero__summary">.*?</p>', f'<p class="cs-hero__summary">{e(P["summary"])}</p>', s)
    src, alt = P["hero_img"]
    s = sub1(r'(<figure class="cs-hero__shot[^>]*>.*?)<img src="[^"]*" alt="[^"]*"', None or "", s) if False else s
    s = re.sub(r'(<figure class="cs-hero__shot cs-hero__shot--window">.*?<img )src="[^"]*" alt="[^"]*"',
               lambda m: m.group(1) + f'src="{src}" alt="{a(alt)}"', s, count=1, flags=re.S)
    meta = "".join(f"<div><dt>{e(k)}</dt><dd>{e(v)}</dd></div>" for k, v in
                   [("Client", P["meta_client"]), ("Role", P["meta_role"]), ("Timeline", P["meta_time"]), ("Focus", P["meta_focus"]), ("Read", f"{P['read_min']} min")])
    s = sub1(r'<dl class="cs-hero__meta">.*?</dl>', f'<dl class="cs-hero__meta">{meta}</dl>', s)

    # ---- toc, prose, jump sheet
    toc = P["toc"]
    assert len(toc) == 13
    lis = "".join(f'<li><a href="#{i_}" data-toc="{i_}"><span class="cs-toc__n" aria-hidden="true">{n + 1:02d}</span><span class="cs-toc__t">{e(t)}</span></a></li>' for n, (i_, t) in enumerate(toc))
    s = sub1(r'<ol class="cs-toc__list">.*?</ol>', f'<ol class="cs-toc__list">{lis}</ol>', s)
    sheet = "".join(f'<li><a href="#{i_}" data-sheet="{i_}"><span>{n + 1:02d}</span>{e(t)}</a></li>' for n, (i_, t) in enumerate(toc))
    s = sub1(r'<ol class="cs-sheet__list">.*?</ol>', f'<ol class="cs-sheet__list">{sheet}</ol>', s)
    s = sub1(r'<span class="cs-jump__t" id="csJumpT">.*?</span>', f'<span class="cs-jump__t" id="csJumpT">{e(toc[0][1])}</span>', s)
    a0 = s.index("<figure class=\"k-reel k-wide\" data-reel>")
    b0 = s.index("</div></div><button class=\"cs-jump\"")
    s = s[:a0] + P["prose"].strip() + "\n" + s[b0:]
    for i_, _ in toc:
        assert f'id="{i_}"' in P["prose"], i_

    # ---- next + more
    def nx_title(q):
        pre, em, post = q["hook"]
        return f"{e(pre)} <em>{e(em)}</em> {e(post)}".strip()
    nsec = (f'<section class="cs-next" aria-labelledby="cs-next-head"><a class="cs-next__card" href="/work/{nxt["slug"]}" data-accent="{nxt["accent"]}"><div class="cs-next__bg" aria-hidden="true"></div><div class="cs-next__txt"><p class="cs-next__label" id="cs-next-head">Next case study</p><p class="cs-next__client">{e(nxt["name"])}</p><h2 class="cs-next__title">{e(nxt["card_title"])}</h2><p class="cs-next__sum">{e(nxt["card_sum"])}</p><span class="cs-next__go">Read it{GO}</span></div><span class="cs-next__shot"><img src="{nxt["cover"]}" alt="" loading="lazy" decoding="async"></span></a></section>')
    mcards = "".join(f'<li><a class="cs-more__card" href="/work/{m["slug"]}" data-accent="{m["accent"]}"><span class="cs-more__shot"><img src="{m["cover"]}" alt="" loading="lazy" decoding="async"></span><span class="cs-more__txt"><span class="cs-more__client">{e(m["name"])}</span><b class="cs-more__title">{e(m["card_title"])}</b><span class="cs-more__sum">{e(m["card_sum"])}</span><span class="cs-more__go">Read the case study{GO}</span></span></a></li>' for m in more)
    msec = f'<section class="cs-more" aria-labelledby="cs-more-head"><h2 class="cs-more__head" id="cs-more-head">More work</h2><ul class="cs-more__grid">{mcards}</ul></section>'
    s = sub1(r'<section class="cs-next".*?</section><section class="cs-more".*?</section>', nsec + msec, s)

    # ---- board
    ba = s.index('<section class="bd bd--renderly"')
    bb = s.index('<script type="application/json" data-stops>')
    B = s[ba:bb]
    nodes = text_nodes(B)
    assert len(nodes) == 283, len(nodes)
    rep = dict(P["board"])
    # map / hit names
    oldnames = [nodes[k][2] for k in range(176, 188)]
    rep[188] = "Prithwiraj"
    nn = nxt
    rep[168] = f'{nn["name"]} — {nn["card_title"]}'
    rep[169] = nn["name"]
    rep[171], rep[172] = nn["next_title"]
    rep[173] = nn["card_sum"]
    missing = [k for k, (_, _, t) in enumerate(nodes) if k not in rep and html.unescape(t) not in GENERIC]
    assert not missing, ("board nodes not provided", [(k, nodes[k][2]) for k in missing])
    for k in sorted(rep, reverse=True):
        x, y, _ = nodes[k]
        B = B[:x] + e(rep[k]) + B[y:]
    for o, k in zip(oldnames, range(176, 188)):
        nw = rep[k]
        B = B.replace(f'aria-label="Fly to {o}"', f'aria-label="Fly to {a(nw)}"')
    # images
    P_imgs = dict(P["imgs"]); P_imgs[20] = (nn["cover"], 1600, 900)
    imgs = list(re.finditer(r"<img\b[^>]*>", B))
    assert len(imgs) == 36
    out, last = [], 0
    for k, m in enumerate(imgs):
        tag = m.group(0)
        if k in P_imgs:
            v = P_imgs[k]
            src, w, h = v[:3]
            tag = re.sub(r'src="[^"]*"', f'src="{src}"', tag)
            if 'width="' in tag:
                tag = re.sub(r'width="\d+"', f'width="{w}"', tag)
                tag = re.sub(r'height="\d+"', f'height="{h}"', tag)
            tag = re.sub(r"--pw:\d+px", f"--pw:{w}px", tag)
            if len(v) > 3:
                tag = re.sub(r'alt="[^"]*"', f'alt="{a(v[3])}"', tag)
            tag = tag.replace(' data-private-preview="true"', "")
        else:
            assert k == 35, k
        out.append(B[last:m.start()] + tag)
        last = m.end()
    B = "".join(out) + B[last:]
    # window buttons: data-view + aria-label from their first image and bar title
    def fixbtn(m):
        btn = m.group(0)
        src = re.search(r'<img[^>]*src="([^"]*)"', btn).group(1)
        tt = re.search(r'<span class="bd-win__bar"[^>]*><i></i><i></i><i></i>(?:<span class="bd-tour__ts"><span[^>]*>)?<span>([^<]*)</span>|<span class="bd-tour__t"[^>]*>([^<]*)</span>', btn)
        title = html.unescape(tt.group(1) or tt.group(2))
        view = json.dumps({"src": src, "title": title, "pts": [], "wide": True}, ensure_ascii=False)
        btn = re.sub(r'data-view="[^"]*"', f'data-view="{a(view)}"', btn)
        btn = re.sub(r'aria-label="Open the whole [^"]*"', f'aria-label="Open the whole screen: {a(title)}"', btn)
        return btn
    B = re.sub(r'<button type="button" class="bd-winbtn.*?</button>', fixbtn, B, flags=re.S)
    for tid, steps in P["tours"].items():
        cur = re.search(rf'id="{tid}"[^>]*data-tour="([^"]*)"', B).group(1)
        d = json.loads(html.unescape(cur))
        assert len(d["steps"]) == len(steps), tid
        d["steps"] = steps
        B = B.replace(f'data-tour="{cur}"', f'data-tour="{a(json.dumps(d, separators=(",", ":")))}"', 1)
    B = B.replace('aria-label="Interactive case study: Renderly, as a design board"', f'aria-label="Interactive case study: {a(P["name"])}, as a design board"')
    B = re.sub(r'href="/work/tbs/\?mode=interactive" data-nextgo aria-label="[^"]*"', f'href="/work/{nn["slug"]}/?mode=interactive" data-nextgo aria-label="Next case study: {a(nn["name"])} — {a(nn["card_title"])}"', B)
    B = B.replace('class="bd-next" style="left:600px;top:7000px;width:1920px;height:1200px" data-next data-accent="gold"',
                  f'class="bd-next" style="left:600px;top:7000px;width:1920px;height:1200px" data-next data-accent="{nn["accent"]}"')
    tally = P["tally"]  # (a_count, p_count)
    lis = '<li class="is-a"></li>' * tally[0] + '<li class="is-p"></li>' * tally[1]
    B = sub1(r'(<div class="rno-tally" aria-hidden="true"><ol>).*?(</ol>)', None, B) if False else re.sub(r'(<div class="rno-tally" aria-hidden="true"><ol>).*?(</ol>)', lambda m: m.group(1) + lis + m.group(2), B, count=1, flags=re.S)
    leftover = [w for w in OLD_WORDS.findall(re.sub(r'class="[^"]*"|data-[a-z-]+(="[^"]*")?', "", B))]
    assert not leftover, leftover
    s = s[:ba] + B + s[bb:]

    # ---- stops
    m = re.search(r'(<script type="application/json" data-stops>)(.*?)(</script>)', s, re.S)
    J = json.loads(m.group(2))
    tread = [t for t, _ in [("overview", 0), ("my-role", 1), ("the-problem", 2), ("what-we-learned-from-43-people", 3), ("the-turn", 4), ("onboarding", 5), ("explore", 6), ("the-model-page", 7), ("campaign-creation", 8), ("statistics", 9), ("edge-cases", 10), ("design-system-and-handoff", 11), ("what-i-learned", 12)]]
    for k, st in enumerate(J["stops"]):
        if "read" in st:
            st["read"] = toc[tread.index(st["read"])][0]
        upd = P["stops"].get(k, {})
        for key in ("t", "c", "says", "a", "h", "act"):
            if key in st and st[key] and key not in upd and key != "says":
                raise AssertionError(("stop text not provided", k, key, st[key]))
            if key in upd:
                st[key] = upd[key]
        if "says" in st and "says" not in upd:
            raise AssertionError(("stop says not provided", k))
        for g_i, g in enumerate(st.get("guests", [])):
            gu = upd.get("guests", [{}] * 9)[g_i]
            assert "says" in gu, ("guest says", k)
            g["says"] = gu["says"]
            g["who"] = gu.get("who", g["who"])
            if "av" in g:
                g["av"] = gu["av"]
    s = s[:m.start(2)] + json.dumps(J, ensure_ascii=False, separators=(",", ":")) + s[m.end(2):]

    # ---- cold-open script (per project) + hide the printer chrome
    js = INTRO_JS
    tot, ac = sum(tally), tally[0]
    js = js.replace("m*27/43", f"m*{ac}/{tot}").replace("e*27/43", f"e*{ac}/{tot}").replace("t<27?t<o:t-27<s", f"t<{ac}?t<o:t-{ac}<s").replace("r<27?r<t:r-27<e-t", f"r<{ac}?r<t:r-{ac}<e-t")
    js = js.replace("Math.round(43*(n+1)/d.length)", f"Math.round({tot}*(n+1)/d.length)").replace("_(43)", f"_({tot})")
    for old, new in zip(["by an artist · $12", "no download · print in the browser", "yours to keep · prints anywhere"], P["filesubs"]):
        assert js.count(old) >= 1, old
        js = js.replace(old, new)
    assert not re.search(r"(?<![\d.])(27|43)(?![\d])", js), "tally numbers left"
    jsname = f"cold-{slug}.js"
    open(f"{SITE}/_astro/{jsname}", "w", encoding="utf-8").write(js)
    s = s.replace("/_astro/RenderlyBoard.astro_astro_type_script_index_0_lang.CvxF5SUg.js", f"/_astro/{jsname}")
    css = ("<style>.rno-pr__post,.rno-pr__top,.rno-pr__gantry,.rno-pr__bed{display:none!important}"
           ".rno-pr__m img{border-radius:14px;box-shadow:0 30px 80px #0008}"
           f".rno-list__rows.is-proof .rno-list__shots i{{background-image:url({P['imgs'][26][0]})!important;background-size:cover!important}}"
           ".rno-pr__layers{display:none!important}" + P.get("css", "") + "</style>")
    s = s.replace("</head>", css + "</head>", 1)

    out = f"{SITE}/work/{slug}"
    os.makedirs(out, exist_ok=True)
    open(f"{out}/index.html", "w", encoding="utf-8").write(s)
    print("built", slug, len(s))


if __name__ == "__main__":
    for mod in sys.argv[1:]:
        build(mod)
