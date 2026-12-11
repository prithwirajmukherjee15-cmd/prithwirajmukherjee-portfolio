# HTML helpers that emit the same "k-*" prose kit markup the case-study template uses.
import html as _h

def e(t):
    return _h.escape(t, quote=False)

def a(t):
    return _h.escape(t, quote=True)

def ic(name):
    return f'<svg class="k-ic"><use href="#i-{name}"/></svg>'

def tile(name, plain=False):
    return f'<span class="k-tile{" k-tile--plain" if plain else ""}">{ic(name)}</span>'

def p(*paras):
    return "\n".join(f"<p>{x}</p>" for x in paras)

def h2(id_, t):
    return f'<h2 id="{id_}">{e(t)}</h2>'

def h3(id_, t):
    return f'<h3 id="{id_}">{e(t)}</h3>'

def hook(t, em, mute=False):
    return f'<p class="k-hook{" k-hook--mute" if mute else ""}">{e(t)} <em>{e(em)}</em></p>'

def reel(src, poster, label, w=1920, h=1080, cap="The 30-second version"):
    return f'''<figure class="k-reel k-wide" data-reel>
  <div class="k-reel__stage">
    <div class="k-reel__frame">
      <video class="k-reel__video" data-nav-tone="light" src="{src}" poster="{poster}" muted playsinline loop preload="metadata" width="{w}" height="{h}" aria-label="{a(label)}"></video>
      <button class="k-reel__play" type="button" aria-label="Play the overview"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg></button>
      <button class="k-reel__sound" type="button" aria-pressed="false" aria-label="Unmute"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="k-reel__spk" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="k-reel__on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="k-reel__off" d="m16 9.5 5 5m0-5-5 5"/></svg></button>
      <span class="k-reel__bar" aria-hidden="true"><i></i></span>
    </div>
  </div>
  <figcaption class="k-reel__cap">{e(cap)}</figcaption>
</figure>'''

def tldr(items):  # [(icon, b, text)]
    cells = "".join(f'<div>{tile(i)}<b>{e(b)}</b><p>{t}</p></div>' for i, b, t in items)
    return f'<div class="k-tldr k-wide">\n  <p class="k-tldr__label">The short version</p>\n  <div class="k-tldr__grid">{cells}</div>\n</div>'

def stats(items):  # [(icon, value, label)]
    cells = "".join(f'<div>{tile(i)}<span class="k-stats__v"><b>{e(v)}</b><span>{e(l)}</span></span></div>' for i, v, l in items)
    return f'<div class="k-stats k-wide">{cells}</div>'

def role(items):  # [(icon, b, text)]
    cells = "\n".join(f'  <div>{tile(i)}<b>{e(b)}</b><p>{t}</p></div>' for i, b, t in items)
    return f'<div class="k-role k-wide">\n{cells}\n</div>'

def aside(icon, h, text):
    return f'<div class="k-aside k-wide">\n  <div class="k-aside__h">{tile(icon, True)}<h4>{e(h)}</h4></div>\n  <p>{text}</p>\n</div>'

def journey(items, key=1):  # [(icon, b, text)]
    lis = "\n".join(f'  <li{" class=\"is-key\"" if n == key else ""}><span class="k-journey__dot">{ic(i)}</span><b>{e(b)}</b><span>{e(t)}</span></li>' for n, (i, b, t) in enumerate(items))
    return f'<ol class="k-journey k-wide">\n{lis}\n</ol>'

def problem(who, need, because, hmw):
    return f'''<div class="k-problem k-wide">
  <div><dt>Who</dt><dd>{who}</dd></div>
  <div><dt>Need</dt><dd>{need}</dd></div>
  <div><dt>Because</dt><dd>{because}</dd></div>
  <p class="k-problem__hmw"><em>How might we</em> {hmw}</p>
</div>'''

def cards(items, mode="c2", faces=None):  # [(icon or img, h, text)]
    out = []
    for i, h, t in items:
        head = f'<img class="k-face" src="{i}" alt="" width="320" height="320" loading="lazy" />' if i.startswith("/") else tile(i)
        out.append(f'  <div class="k-card">\n    <div class="k-card__h">{head}<h4>{e(h)}</h4></div>\n    <p>{t}</p>\n  </div>')
    return f'<div class="k-duo k-duo--{mode} k-wide">\n' + "\n".join(out) + "\n</div>"

def gain(goal, found, designed, changed, labels=("Goal", "What we found", "What I designed", "What it changed")):
    vals = (goal, found, designed, changed)
    cells = "\n".join(f"  <div><b>{e(l)}</b><p>{v}</p></div>" for l, v in zip(labels, vals))
    return f'<div class="k-gain k-wide">\n{cells}\n</div>'

def notes(items, row=True):  # [(b, text)]
    lis = "\n".join(f"    <li><span><b>{e(b)}</b><span>{e(t)}</span></span></li>" for b, t in items)
    return f'<ol class="k-notes{" k-notes--row" if row else " k-wide"}">\n{lis}\n  </ol>'

def win(title, img, cap_b, cap, note_items=None, crop=False):
    src, w, h, alt = img
    n = ("\n  " + notes(note_items)) if note_items else ""
    return f'''<figure class="k-cap k-wide">
  <div class="k-mount">
    <div class="k-win{" k-win--crop" if crop else ""}">
      <div class="k-win__bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span class="k-win__title">{e(title)}</span></div>
      <div class="k-win__view"><img src="{src}" alt="{a(alt)}" loading="lazy" width="{w}" height="{h}" /></div>
    </div>
  </div>{n}
  <figcaption><b>{e(cap_b)}</b> — {cap}</figcaption>
</figure>'''

def plate(img, cap):
    src, w, h, alt = img
    return f'''<figure class="k-cap k-wide">
  <div class="k-plate">
    <img src="{src}" alt="{a(alt)}" loading="lazy" width="{w}" height="{h}" />
  </div>
  <figcaption>{cap}</figcaption>
</figure>'''

def grid(items, cols=2):  # [((src,w,h,alt), b, text)]
    figs = "\n".join(f'  <figure><img src="{s}" alt="{a(al)}" loading="lazy" width="{w}" height="{h}" /><figcaption><b>{e(b)}</b>{e(t)}</figcaption></figure>' for (s, w, h, al), b, t in items)
    return f'<div class="k-grid k-grid--c{cols} k-wide">\n{figs}\n</div>'

def decision(icon, h, d, because, result):
    return f'''<div class="k-decision k-wide">
  <div class="k-decision__h">{tile(icon)}<h4>{e(h)}</h4></div>
  <dl>
    <div><dt>Decision</dt><dd>{d}</dd></div>
    <div><dt>Because</dt><dd>{because}</dd></div>
    <div><dt>Result</dt><dd>{result}</dd></div>
  </dl>
</div>'''

def why(items):  # [(icon, h, text)]
    cells = "\n".join(f'  <div>{tile(i)}<div><h4>{e(h)}</h4><p>{t}</p></div></div>' for i, h, t in items)
    return f'<div class="k-why k-wide">\n{cells}\n</div>'

def band(icon, h, em, text):
    return f'<div class="k-band k-wide">\n  {tile(icon)}\n  <div><h4>{e(h)} <em>{e(em)}</em></h4><p>{text}</p></div>\n</div>'

def alif(items):  # [(icon, b, text)]
    cells = "\n".join(f'  <div>{tile(i)}<b>{e(b)}</b><p>{t}</p></div>' for i, b, t in items)
    return f'<div class="k-alif k-wide">\n{cells}\n</div>'

def close(text):
    return f'<div class="k-close k-wide">\n  <p class="k-close__label">In short</p>\n  <p>{text}</p>\n</div>'
