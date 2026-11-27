/*
  SimCraft Labs — сезонна позначка біля назви сайту.
  Поруч із логотипом стоїть маленький малюнок місяця. Раз на кілька хвилин
  з нього падає кленовий листочок (осінь), згори сиплються сніжинки (зима),
  пелюстки (квітень, травень) або пролітає метелик (липень).

  Підключення: <script src="assets/season.js" defer></script> на сторінках сайту
  (не в застосунках: там учень працює, рух відволікає).
  Без бібліотек, без мережі. Якщо в системі вимкнено анімацію,
  лишається тільки нерухома позначка.

  Для перевірки: ?season=2026-12-25 в адресі підставляє дату;
  у консолі SimcraftSeason.drop(true) запускає падіння одразу.
  Пробна сторінка з галереєю всіх позначок: drafts/season/preview.html (не в git).
*/
(function () {
  "use strict";

  var FIRST_DELAY = 15e3;            // перше падіння: через 15 с після відкриття
  var EVERY = [270e3, 330e3];        // далі: раз на 4,5–5,5 хв

  /* ---------- Малюнки (viewBox 0 0 24 24) ---------- */
  function svg(body, vb) {
    return '<svg viewBox="' + (vb || "0 0 24 24") + '" aria-hidden="true" focusable="false">' + body + "</svg>";
  }
  // Кленовий лист; half — колір правої половини (лист, що тільки жовтіє)
  function maple(fill, vein, half) {
    return svg('<path d="M12 1l1.6 3.6 2-.8-.6 4.2 3.6-2.2-.6 2.6 3.8.2-2.2 2.8 1.4 1-4.4 3.2.6 2-4.6-1h-1.2l-4.6 1 .6-2L3 12.4l1.4-1-2.2-2.8 3.8-.2-.6-2.6L9 8l-.6-4.2 2 .8z" fill="' + fill + '"/>' +
      (half ? '<path d="M12 1l1.6 3.6 2-.8-.6 4.2 3.6-2.2-.6 2.6 3.8.2-2.2 2.8 1.4 1-4.4 3.2.6 2-4.6-1H12z" fill="' + half + '"/>' : "") +
      '<path d="M12 16.6V23M12 15.4V3.4M12 13.6l5.6-4.4M12 13.6 6.4 9.2M12 15l5.2.6M12 15l-5.2.6" stroke="' + vein +
      '" stroke-width=".8" stroke-linecap="round" fill="none" opacity=".8"/>');
  }
  function flake(c) {
    var arm = '<path d="M12 12V2.6M12 5.4 9.8 3.6M12 5.4l2.2-1.8M12 8.6 9 6.6M12 8.6l3-2"/>', g = "";
    for (var a = 0; a < 360; a += 60) g += '<g transform="rotate(' + a + ' 12 12)">' + arm + "</g>";
    return svg('<g fill="none" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round">' + g + "</g>");
  }
  var WREATH = svg(
    '<circle cx="12" cy="11.5" r="7" fill="none" stroke="#2f7d4a" stroke-width="4.2"/>' +
    '<circle cx="12" cy="11.5" r="7" fill="none" stroke="#5bb377" stroke-width="1.5" stroke-dasharray="1.4 2.3"/>' +
    '<g fill="#d93a3a"><circle cx="5.9" cy="8" r="1.2"/><circle cx="10.8" cy="4.6" r="1.2"/><circle cx="15.5" cy="5.4" r="1.2"/>' +
    '<circle cx="18.6" cy="13.9" r="1.2"/><circle cx="5.4" cy="13.9" r="1.2"/>' +
    '<path d="M12 18.5 8.6 16.4l.2 4.2zM12 18.5l3.4-2.1-.2 4.2z"/></g>' +
    '<path d="M12 18.6 10.4 22.6M12 18.6l1.6 4" stroke="#d93a3a" stroke-width="1.3" stroke-linecap="round"/>' +
    '<circle cx="12" cy="18.5" r="1.1" fill="#b52a2a"/>');
  var TREE = svg(
    '<rect x="10.8" y="20" width="2.4" height="3" fill="#8a5a2b"/>' +
    '<path d="M12 5 7 11h2.6l-4.4 5h3L4 20.2h16L15.8 16h3l-4.4-5H17z" fill="#2f8a4f"/>' +
    '<circle cx="10" cy="13.4" r=".95" fill="#d93a3a"/><circle cx="14.3" cy="17.6" r=".95" fill="#f5b301"/>' +
    '<circle cx="9.2" cy="18.3" r=".95" fill="#4f86d1"/><circle cx="13.5" cy="9.8" r=".95" fill="#f5b301"/>' +
    '<path d="M12 1l.62 1.75 1.85.05L13 3.92l.53 1.78L12 4.65 10.47 5.7 11 3.92 9.53 2.8l1.85-.05z" fill="#f5b301"/>');
  var SNOWDROP = svg(
    '<path d="M11 22.5C9 18 8 14 8.6 10.5c1.6 3.4 2.4 7.4 2.4 12z" fill="#4fa86a"/>' +
    '<path d="M11.2 22.5c1.2-4 3-6.8 5.6-8.6-.8 3.6-2.6 6.6-5.6 8.6z" fill="#3f8f4e"/>' +
    '<path d="M11 22.5C10.8 15 12 7.6 15.4 5.2c.9.4 1.1 1.2 1 2.2" stroke="#3f8f4e" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
    '<g stroke="#6f8199" stroke-width=".8">' +
    '<ellipse cx="16.4" cy="12.6" rx="2.1" ry="4.2" transform="rotate(32 16.4 8.4)" fill="#eef3f8"/>' +
    '<ellipse cx="16.4" cy="12.6" rx="2.1" ry="4.2" transform="rotate(-32 16.4 8.4)" fill="#eef3f8"/>' +
    '<ellipse cx="16.4" cy="12.8" rx="2.4" ry="4.4" fill="#fff"/></g>' +
    '<path d="M15.6 16.2q.8.9 1.6 0" stroke="#4fa86a" stroke-width=".9" fill="none" stroke-linecap="round"/>' +
    '<circle cx="16.4" cy="7.8" r="1.25" fill="#5aa863"/>');
  function blossom() {
    var p = "";
    for (var a = 0; a < 360; a += 72)
      p += '<ellipse cx="12" cy="6.9" rx="3.3" ry="4.3" transform="rotate(' + a + ' 12 12)"/>';
    return svg('<g fill="#f8cad6" stroke="#e08aa3" stroke-width=".7">' + p + "</g>" +
      '<circle cx="12" cy="12" r="2.1" fill="#fff3b0"/>' +
      '<g fill="#d9468a"><circle cx="12" cy="10.2" r=".55"/><circle cx="13.7" cy="11.5" r=".55"/><circle cx="13" cy="13.5" r=".55"/>' +
      '<circle cx="11" cy="13.5" r=".55"/><circle cx="10.3" cy="11.5" r=".55"/></g>');
  }
  function lilac() {
    var rows = [[4, [12]], [6.6, [10.7, 13.3]], [9.2, [9.4, 12, 14.6]], [11.8, [8.1, 10.7, 13.3, 15.9]], [14.4, [9.4, 12, 14.6]]],
      cols = ["#a678d6", "#8f5ec4", "#c3a2ea"], c = "", k = 0;
    rows.forEach(function (r) { r[1].forEach(function (x) { c += '<circle cx="' + x + '" cy="' + r[0] + '" r="1.7" fill="' + cols[k++ % 3] + '"/>'; }); });
    return svg('<ellipse cx="7.6" cy="18.4" rx="2.6" ry="4.6" transform="rotate(-48 7.6 18.4)" fill="#5a9e4e"/>' +
      '<path d="M12 15.5V22.5" stroke="#5a7a3a" stroke-width="1.3" stroke-linecap="round"/>' + c);
  }
  var SUN = (function () {
    var r = "";
    for (var a = 0; a < 360; a += 45) r += '<path d="M12 4.6V1.8" transform="rotate(' + a + ' 12 12)"/>';
    return svg('<g stroke="#f0a500" stroke-width="1.9" stroke-linecap="round">' + r + "</g>" +
      '<circle cx="12" cy="12" r="4.8" fill="#f5b301"/>');
  })();
  var BUTTERFLY = (function () {
    var half = '<path d="M11.4 11C9 6 4.5 4 3 6.2 2 8 4 11.6 11.4 12z" fill="#f08a24" stroke="#6b3d12" stroke-width=".7"/>' +
      '<path d="M11.4 12.6C7 12.6 4.6 15 5.6 17.4c1 2.2 4.4.6 5.8-3.8z" fill="#f6a94b" stroke="#6b3d12" stroke-width=".7"/>' +
      '<circle cx="5.7" cy="7.2" r=".9" fill="#fff"/>';
    return svg(half + '<g transform="matrix(-1 0 0 1 24 0)">' + half + "</g>" +
      '<ellipse cx="12" cy="12.4" rx=".95" ry="5" fill="#3a2a20"/>' +
      '<path d="M11.6 7.6 10 4.4M12.4 7.6 14 4.4" stroke="#3a2a20" stroke-width=".8" stroke-linecap="round" fill="none"/>');
  })();
  var MELON = svg('<g transform="translate(0 -2.5)">' +
    '<path d="M2 9a10 10 0 0 0 20 0z" fill="#3f8f4e"/><path d="M3.4 9a8.6 8.6 0 0 0 17.2 0z" fill="#d4ebb5"/>' +
    '<path d="M4.6 9a7.4 7.4 0 0 0 14.8 0z" fill="#ef4a57"/>' +
    '<g fill="#2a1a1a"><ellipse cx="8.6" cy="11.2" rx=".55" ry=".9" transform="rotate(-25 8.6 11.2)"/>' +
    '<ellipse cx="12" cy="12.9" rx=".55" ry=".9"/><ellipse cx="15.4" cy="11.2" rx=".55" ry=".9" transform="rotate(25 15.4 11.2)"/>' +
    '<ellipse cx="10.2" cy="14.4" rx=".5" ry=".8" transform="rotate(-15 10.2 14.4)"/><ellipse cx="13.8" cy="14.4" rx=".5" ry=".8" transform="rotate(15 13.8 14.4)"/></g></g>');
  var PETAL = function (fill, line) {
    return svg('<path d="M6 11C2.5 8 2 4 3.6 1.6 4.6 2.6 5.3 2.8 6 1.8c.7 1 1.4.8 2.4-.2C10 4 9.5 8 6 11z" fill="' + fill +
      '" stroke="' + line + '" stroke-width=".6"/>', "0 0 12 12");
  };
  var FLORET = svg('<g fill="#b48be0"><circle cx="6" cy="3.6" r="2.4"/><circle cx="8.4" cy="6" r="2.4"/><circle cx="6" cy="8.4" r="2.4"/>' +
    '<circle cx="3.6" cy="6" r="2.4"/></g><circle cx="6" cy="6" r="1" fill="#f3e7ff"/>', "0 0 12 12");

  /* ---------- Календар ---------- */
  var SEP = [maple("#7fb83e", "#4f7a1f", "#e9c23a"), maple("#9cc33c", "#5c7f22", "#e3b52a"), maple("#e9c23a", "#9a7414")];
  var OCT = [maple("#e2572b", "#a8341a"), maple("#f08a24", "#b25e10"), maple("#d63e2a", "#952615"), maple("#f2b51d", "#a8770a")];
  var NOV = [maple("#f2b51d", "#a8650a", "#e39a12"), maple("#e8a21a", "#91540a"), maple("#f5c842", "#a8770a", "#e8a21a")];
  var SNOW = [flake("#6f9fdc"), flake("#8ab3e6"), flake("#5b8fd6")];
  var FALL = {
    leaves: function (set) { return { kind: "leaf", count: 1, pics: set, size: [22, 28], dur: [13e3, 17e3], from: "mark" }; },
    snow: { kind: "snow", count: 7, pics: SNOW, size: [11, 18], dur: [14e3, 20e3], from: "top" },
    petals: function (pics) { return { kind: "petal", count: 4, pics: pics, size: [10, 14], dur: [12e3, 16e3], from: "mark" }; },
    fly: { kind: "fly", count: 1, pics: [BUTTERFLY], size: [24, 24], dur: [9e3, 9e3], from: "mark" }
  };
  var MONTHS = ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень", "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"];

  function themeFor(d) {
    var m = d.getMonth() + 1, day = d.getDate(), name = MONTHS[m - 1];
    if ((m === 12 && day >= 28) || (m === 1 && day <= 6)) return { title: "З Новим роком!", mark: TREE, fall: FALL.snow };
    if (m === 12 && day >= 18) return { title: "Веселого Різдва!", mark: WREATH, fall: FALL.snow };
    switch (m) {
      case 12: case 1: case 2: return { title: name, mark: SNOW[2], fall: FALL.snow, spin: true };
      case 3: return { title: name, mark: SNOWDROP };
      case 4: return { title: name, mark: blossom(), fall: FALL.petals([PETAL("#f8cad6", "#e08aa3"), PETAL("#fbe0e7", "#e9a3b7")]) };
      case 5: return { title: name, mark: lilac(), fall: FALL.petals([FLORET]) };
      case 6: return { title: name, mark: SUN };
      case 7: return { title: name, mark: BUTTERFLY, fall: FALL.fly };
      case 8: return { title: name, mark: MELON };
      case 9: return { title: name, mark: SEP[0], fall: FALL.leaves(SEP) };
      case 10: return { title: name, mark: OCT[0], fall: FALL.leaves(OCT) };
      default: return { title: name, mark: NOV[0], fall: FALL.leaves(NOV) };
    }
  }

  /* ---------- Стилі ---------- */
  var css =
    ".season-mark{display:inline-flex;width:22px;height:22px;margin-left:2px;transform-origin:50% 10%;flex:none}" +
    ".season-mark svg,.season-fall svg{display:block;width:100%;height:100%}" +
    ".season-mark.is-fixed{position:fixed;top:10px;left:10px;z-index:50}" +
    ".season-fall{position:fixed;left:0;top:0;pointer-events:none;z-index:60;will-change:transform,opacity}" +
    "@keyframes season-tug{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}60%{transform:rotate(10deg)}}" +
    ".season-mark.tug{animation:season-tug .9s ease-in-out}" +
    "@keyframes season-flap{from{transform:scaleX(1)}to{transform:scaleX(.35)}}" +
    ".season-fall.fly svg{animation:season-flap .18s ease-in-out infinite alternate}";

  /* ---------- Падіння ---------- */
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var theme, markEl, timer, live = 0;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  // Шлях падіння: рівномірно вниз, з погойдуванням убік і поворотами
  function path(kind, x0, y0, size) {
    var H = window.innerHeight + 40, W = window.innerWidth, k = [], n = 24,
      sway = kind === "snow" ? rnd(14, 30) : rnd(30, 60), turns = kind === "snow" ? rnd(2, 3.5) : rnd(3, 4.5),
      drift = rnd(-0.12, 0.22) * W, spin = kind === "snow" ? rnd(-200, 200) : 0, rot0 = rnd(-30, 30), phase = rnd(0, 6.28);
    if (kind === "fly") return flyPath(x0, y0, W);
    for (var i = 0; i <= n; i++) {
      var t = i / n, s = Math.sin(phase + t * turns * 2 * Math.PI),
        x = x0 + drift * t + sway * s,
        y = y0 + (H - y0) * t,
        r = kind === "snow" ? rot0 + spin * t : rot0 + 38 * Math.cos(phase + t * turns * 2 * Math.PI);
      k.push({ transform: "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + r.toFixed(1) + "deg)",
        opacity: t < 0.04 ? t / 0.04 : t > 0.9 ? (1 - t) / 0.1 : 1, offset: t });
    }
    return k;
  }
  // Метелик: вилітає з позначки, пурхає хвилею вправо й трохи вниз, зникає
  function flyPath(x0, y0, W) {
    var k = [], n = 30, dx = Math.min(W - x0 - 40, rnd(420, 760)), dy = rnd(120, 260);
    for (var i = 0; i <= n; i++) {
      var t = i / n, x = x0 + dx * t, y = y0 + dy * t - 28 * Math.sin(t * 5 * Math.PI) * (1 - t * 0.4);
      k.push({ transform: "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (12 * Math.cos(t * 5 * Math.PI)).toFixed(1) + "deg)",
        opacity: t < 0.05 ? t / 0.05 : t > 0.85 ? (1 - t) / 0.15 : 1, offset: t });
    }
    return k;
  }

  function startPoint(f) {
    if (f.from === "top") return { x: rnd(0.08, 0.92) * window.innerWidth, y: -24 };
    var r = markEl.getBoundingClientRect();
    return { x: r.left, y: Math.max(r.top, -10) };
  }

  // force — лише для пробної сторінки: показати падіння навіть при вимкненій анімації
  function drop(force) {
    var f = theme && theme.fall;
    if (!f || (reduce && !force) || live > 0) return;
    if (f.from === "mark" && f.kind !== "snow") {
      markEl.classList.remove("tug"); void markEl.offsetWidth; markEl.classList.add("tug");
    }
    var wait = f.from === "mark" ? 450 : 0;          // листочок «відривається» після смикання
    for (var i = 0; i < f.count; i++) { setTimeout(one, wait); wait += rnd(500, 1500); }
    function one() {
      var size = Math.round(rnd(f.size[0], f.size[1])), p = startPoint(f),
        el = document.createElement("div");
      el.className = "season-fall" + (f.kind === "fly" ? " fly" : "");
      el.style.width = el.style.height = size + "px";
      el.innerHTML = pick(f.pics);
      document.body.appendChild(el);
      live++;
      var a = el.animate(path(f.kind, p.x, p.y, size), { duration: rnd(f.dur[0], f.dur[1]), easing: "linear", fill: "forwards" });
      var done = function () { el.remove(); live--; };
      a.onfinish = done; a.oncancel = done;
    }
  }

  function schedule(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (!document.hidden) drop();
      schedule(rnd(EVERY[0], EVERY[1]));
    }, ms);
  }

  function dateFromUrl() {
    var m = /[?&]season=(\d{4})-(\d{1,2})-(\d{1,2})/.exec(location.search);
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
  }

  function apply(d) {
    theme = themeFor(d);
    markEl.innerHTML = theme.mark;
    markEl.title = theme.title;
  }

  function init() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    markEl = document.createElement("span");
    markEl.className = "season-mark";
    markEl.setAttribute("aria-hidden", "true");
    var brand = document.querySelector(".brand");
    if (brand) brand.appendChild(markEl);
    else { markEl.classList.add("is-fixed"); document.body.appendChild(markEl); }
    apply(dateFromUrl());
    if (!reduce && typeof Element.prototype.animate === "function") schedule(FIRST_DELAY);
  }

  window.SimcraftSeason = {
    drop: drop,
    setDate: function (s) { var m = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s); if (m) apply(new Date(+m[1], +m[2] - 1, +m[3])); return theme.title; }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
