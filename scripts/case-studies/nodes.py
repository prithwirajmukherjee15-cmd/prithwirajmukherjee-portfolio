import re
SKIP = re.compile(r'<(script|style|svg)\b[^>]*>.*?</\1>', re.S)
def text_nodes(s):
    """Text nodes (start,end,text) in s, skipping script/style/svg, comments."""
    masked = SKIP.sub(lambda m: ' ' * len(m.group(0)), s)
    masked = re.sub(r'<!--.*?-->', lambda m: ' ' * len(m.group(0)), masked, flags=re.S)
    out = []
    for m in re.finditer(r'>([^<]+)<', masked):
        t = m.group(1)
        if t.strip():
            a = m.start(1) + (len(t) - len(t.lstrip())); b = m.end(1) - (len(t) - len(t.rstrip()))
            out.append((a, b, s[a:b]))
    return out
def imgs(s):
    return [(m.start(), m.end(), m.group(0)) for m in re.finditer(r'<img\b[^>]*>', s)]
