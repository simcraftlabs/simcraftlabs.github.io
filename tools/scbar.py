"""Однаковий «верх» для застосунків SimCraft Labs.

Додає в HTML-файл застосунку:
  * значок «SimCraft Labs» — посилання на https://simcraftlabs.github.io/;
  * лічильник GoatCounter (якщо його ще немає);
  * за потреби — тонку смужку на початку сторінки зі значком і кнопкою «Тема».

Запуск із кореня репозиторію:
  py tools/scbar.py ФАЙЛ --strip [--theme]       смужка на початку <body>
  py tools/scbar.py ФАЙЛ --before "ТЕКСТ"         значок перед унікальним ТЕКСТОМ (у шапці застосунку)
  py tools/scbar.py ФАЙЛ --after "ТЕКСТ"          значок після ТЕКСТУ
  --push        (з --before/--after) значок відсуває решту кнопок рядка праворуч
  --dark-attr   для тем на @media(prefers-color-scheme:dark){:root:not([data-theme=light]){…}}
                дописує ті самі кольори для :root[data-theme=dark], щоб кнопка «Тема»
                могла ввімкнути темну тему й тоді, коли в системі світла.

Повторний запуск нічого не дублює: усе вставлене позначено sc:start / sc:end.
"""
import argparse, pathlib, re, sys

GOAT = '<script data-goatcounter="https://helgovich.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>'

CSS = """<!-- sc:start — значок SimCraft Labs (tools/scbar.py) -->
<style>
/* !important — бо застосунки мають власні стилі для всіх a, button і svg */
.sc-bar{display:flex!important;align-items:center;justify-content:space-between;gap:8px;padding:6px 12px!important;margin:0!important;border-bottom:1px solid rgba(127,127,127,.25)}
.sc-home{display:inline-flex!important;align-items:center;gap:7px;color:inherit!important;background:transparent!important;text-decoration:none!important;padding:4px 8px 4px 4px!important;margin:0!important;border:0!important;border-radius:8px;font:600 14px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important;white-space:nowrap}
.sc-home:hover,.sc-home:focus-visible{background:rgba(127,127,127,.15)!important}
.sc-home svg{width:22px!important;height:22px!important;flex:none;margin:0!important}
.sc-home svg rect{stroke:rgba(127,127,127,.55);stroke-width:1.5}
.sc-theme{font:500 14px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important;color:inherit!important;background:transparent!important;border:1px solid rgba(127,127,127,.45)!important;border-radius:8px!important;padding:5px 10px!important;margin:0!important;width:auto!important;min-height:0!important;box-shadow:none!important;cursor:pointer}
.sc-theme:hover{background:rgba(127,127,127,.15)!important}
/* у шапці застосунку на вузькому екрані — лише логотип, без напису */
/* sc-push: значок ліворуч, решта кнопок шапки — праворуч (у рядках justify-content:space-between) */
.sc-push{margin-right:auto!important}
@media(max-width:520px){.sc-in span{display:none!important}.sc-in{padding:4px!important}}
@media print{.sc-bar,.sc-home{display:none!important}}
</style>
<!-- sc:end -->"""

HOME = ('<!-- sc:start --><a class="sc-home" href="https://simcraftlabs.github.io/" title="SimCraft Labs — усі матеріали">'
        '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#16181d"/>'
        '<path d="M6 19c3-8 6-8 9 0s6 8 9 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'
        '<circle cx="24" cy="11" r="2.6" fill="#fff"/></svg><span>SimCraft Labs</span></a><!-- sc:end -->')

# Кнопка теми для смужки: перемикає data-theme на <html> і запам'ятовує вибір
# (спільний ключ sc-theme — вибір діє в усіх застосунках сайту).
THEME = """<button class="sc-theme" type="button" id="scTheme" aria-label="Світла / темна тема">Тема ◐</button>
<script>
(function(){var r=document.documentElement,k="sc-theme";
  try{var s=localStorage.getItem(k);if(s)r.setAttribute("data-theme",s);}catch(e){}
  document.getElementById("scTheme").addEventListener("click",function(){
    var cur=r.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
    var n=cur==="dark"?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem(k,n);}catch(e){}});
})();
</script>"""

def strip_html(theme):
    inner = HOME.replace("<!-- sc:start -->", "").replace("<!-- sc:end -->", "")
    return ("<!-- sc:start — смужка SimCraft Labs -->\n<div class=\"sc-bar\">" + inner +
            ("\n" + THEME if theme else "") + "</div>\n<!-- sc:end -->\n")

def dark_attr(t):
    """Дописує :root[data-theme=dark]{…} після кожного медіазапиту темної теми."""
    out, pos = [], 0
    for m in re.finditer(r"@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)\s*\{", t):
        if m.start() < pos:
            continue
        depth, i = 1, m.end()
        while depth:
            depth += {"{": 1, "}": -1}.get(t[i], 0); i += 1
        body = t[m.end():i - 1]
        if ":not([data-theme" not in body:
            continue
        forced = re.sub(r':root:not\(\[data-theme=["\']?light["\']?\]\)', ':root[data-theme="dark"]', body)
        out.append(t[pos:i] + "\n/* sc: ті самі кольори, коли темну тему вибрано кнопкою */\n" + forced.strip() + "\n")
        pos = i
    if not out:
        sys.exit("--dark-attr: не знайдено @media(prefers-color-scheme:dark) з :not([data-theme=light])")
    return "".join(out) + t[pos:]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--strip", action="store_true")
    g.add_argument("--before"); g.add_argument("--after")
    g.add_argument("--update-css", action="store_true", help="лише замінити стилі значка на нові з цього файлу")
    ap.add_argument("--theme", action="store_true")
    ap.add_argument("--dark-attr", action="store_true")
    ap.add_argument("--push", action="store_true")
    a = ap.parse_args()
    p = pathlib.Path(a.file); t = p.read_text(encoding="utf-8")
    if a.update_css:
        t, n = re.subn(r"<!-- sc:start — значок SimCraft Labs.*?<!-- sc:end -->", lambda m: CSS, t, count=1, flags=re.S)
        if not n:
            sys.exit("%s: стилів значка немає" % p)
        p.write_text(t, encoding="utf-8", newline="\n"); print("CSS", p); return
    if "sc:start" in t:
        sys.exit("%s: значок уже є" % p)
    # Справжня межа head/body — остання пара «</head> … <body>»: вбудовані бібліотеки
    # (напр., jsPDF) містять у рядках власні «<body>», і перша знахідка буває всередині скрипту.
    hb = list(re.finditer(r"</head>\s*(<body[^>]*>)\s*", t))
    if not hb:
        sys.exit("%s: не знайдено «</head> <body>»" % p)
    m = hb[-1]
    head = (GOAT + "\n" if "gc.zgo.at/count.js" not in t else "") + CSS + "\n"
    bar = strip_html(a.theme) if a.strip else ""
    t = t[:m.start()] + head + "</head>\n" + m.group(1) + "\n" + bar + t[m.end():]
    if a.dark_attr:
        t = dark_attr(t)
    if not a.strip:
        key = a.before or a.after
        if t.count(key) != 1:
            sys.exit("%s: текст для вставки трапляється %d раз(и)" % (p, t.count(key)))
        home = HOME.replace('class="sc-home"', 'class="sc-home sc-in%s"' % (" sc-push" if a.push else ""))
        t = t.replace(key, home + key if a.before else key + home)
    p.write_text(t, encoding="utf-8", newline="\n")
    print("OK", p)

main()
