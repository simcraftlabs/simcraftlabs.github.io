/* SimCraft Labs — логіка каталогу та сторінки матеріалу.
   Дані беруться з assets/catalog.js (window.SIMCRAFT). Без бібліотек. */
(function () {
  "use strict";

  var DATA = window.SIMCRAFT;
  if (!DATA) return;
  var SUBJECTS = DATA.SUBJECTS, TYPES = DATA.TYPES, ITEMS = DATA.MATERIALS;
  /* Показуємо лише класи, для яких у каталозі вже є матеріали */
  var GRADES = [];
  ITEMS.forEach(function (m) { m.grades.forEach(function (g) { if (GRADES.indexOf(g) < 0) GRADES.push(g); }); });
  GRADES.sort(function (a, b) { return a - b; });
  /* Приклади (sample: true) — заглушки; коли їх немає, фільтр і примітку про них ховаємо */
  var HAS_SAMPLES = ITEMS.some(function (m) { return m.sample; });

  /* ── Допоміжне ─────────────────────────────── */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function plural(n, one, few, many) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }
  function materialsWord(n) { return plural(n, "матеріал", "матеріали", "матеріалів"); }
  function norm(s) {
    return String(s).toLowerCase().replace(/[’ʼ`']/g, "'").replace(/ё/g, "е").replace(/\s+/g, " ").trim();
  }
  function gradesLabel(g) {
    if (g.length === 1) return g[0] + " клас";
    var contiguous = g[g.length - 1] - g[0] === g.length - 1;
    return (contiguous ? g[0] + "–" + g[g.length - 1] : g.join(", ")) + " клас";
  }
  function byId(id) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i]; return null; }

  var ICON = {
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 19h14"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h5v5"/><path d="M19 5 11 13"/><path d="M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
  };

  /* ── Малюнки-заглушки для прикладів (за темою) ── */
  var M = {
    motion: '<path d="M18 70h124" stroke-width="2"/><circle cx="46" cy="62" r="8" fill="currentColor"/><circle cx="104" cy="62" r="8" fill="none" stroke-width="2.5"/><path d="M58 50h22m-6-5 6 5-6 5M116 50h14m-5-5 5 5-5 5" stroke-width="2"/><path d="M24 86h112" stroke-dasharray="3 5" stroke-width="1.5" opacity=".5"/>',
    units: '<rect x="20" y="40" width="120" height="22" rx="3" stroke-width="2"/><path d="M32 40v10M44 40v6M56 40v10M68 40v6M80 40v14M92 40v6M104 40v10M116 40v6M128 40v10" stroke-width="2"/><path d="M48 78h64" stroke-width="2"/><path d="m104 73 8 5-8 5" stroke-width="2"/>',
    forces: '<rect x="62" y="38" width="36" height="28" rx="3" stroke-width="2.5"/><path d="M98 52h36m-7-6 7 6-7 6" stroke-width="2.5"/><path d="M62 52H34m7-6-7 6 7 6" stroke-width="2.5" opacity=".55"/><path d="M80 66v18m-6-7 6 7 6-7" stroke-width="2" opacity=".55"/><path d="M24 70h112" stroke-width="2"/>',
    friction: '<path d="M16 74h128" stroke-width="2"/><path d="M20 80l6-6M32 80l6-6M44 80l6-6M56 80l6-6M68 80l6-6M80 80l6-6M92 80l6-6M104 80l6-6M116 80l6-6M128 80l6-6" stroke-width="1.5" opacity=".5"/><rect x="40" y="48" width="38" height="26" rx="3" stroke-width="2.5"/><path d="M78 60h10l4-6 4 12 4-12 4 12 4-6h18" stroke-width="2"/><rect x="128" y="52" width="16" height="16" rx="3" stroke-width="2"/>',
    archimedes: '<path d="M50 34v52a6 6 0 0 0 6 6h48a6 6 0 0 0 6-6V34" stroke-width="2.5"/><path d="M50 56c10 4 20-4 30 0s20 4 30 0" stroke-width="2"/><path d="M80 12v30" stroke-width="2"/><rect x="70" y="42" width="20" height="24" rx="2" fill="currentColor" opacity=".85"/>',
    lever: '<path d="M22 50h116" stroke-width="3"/><path d="M80 50l-12 30h24z" stroke-width="2.5"/><rect x="28" y="30" width="20" height="20" rx="2" fill="currentColor"/><rect x="112" y="38" width="14" height="12" rx="2" stroke-width="2"/><path d="M20 86h120" stroke-width="2"/>',
    heat: '<path d="M30 40v40a6 6 0 0 0 6 6h28a6 6 0 0 0 6-6V40M90 40v40a6 6 0 0 0 6 6h28a6 6 0 0 0 6-6V40" stroke-width="2.5"/><path d="M30 60h40" stroke-width="2"/><path d="M90 66h40" stroke-width="2" opacity=".55"/><path d="M80 18v44" stroke-width="5" stroke-linecap="round" opacity=".35"/><circle cx="80" cy="68" r="7" fill="currentColor"/><path d="M80 40v28" stroke-width="5" stroke-linecap="round"/>',
    circuit: '<rect x="30" y="26" width="100" height="56" rx="4" stroke-width="2.5"/><path d="M66 82h-6M70 74v16M78 78v8" stroke-width="3" stroke="var(--bg-cut,#fff)"/><path d="M68 74v16M78 78v8" stroke-width="3"/><circle cx="80" cy="26" r="11" fill="var(--bg-cut,#fff)" stroke-width="2.5"/><path d="M73 19l14 14M87 19 73 33" stroke-width="2"/><circle cx="130" cy="54" r="9" fill="var(--bg-cut,#fff)" stroke-width="2.5"/><text x="130" y="58.5" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" stroke="none">A</text>',
    parts: '<rect x="18" y="22" width="124" height="62" rx="6" stroke-width="1.6" stroke-dasharray="4 4" opacity=".55"/><rect x="30" y="38" width="30" height="16" rx="2" stroke-width="2.5"/><path d="M60 42v8" stroke-width="3"/><circle cx="88" cy="46" r="9" stroke-width="2.5"/><path d="M82 40l12 12M94 40 82 52" stroke-width="2"/><circle cx="114" cy="50" r="3" fill="currentColor"/><circle cx="132" cy="50" r="3" fill="currentColor"/><path d="M114 50l16-10" stroke-width="2.5"/><path d="M34 72c10-8 22 8 34 0M80 74c12-10 26 6 40-2" stroke-width="2"/>',
    sheet: '<rect x="44" y="12" width="72" height="80" rx="3" stroke-width="2.5"/><path d="M54 26h52M54 34h36" stroke-width="2"/><path d="M54 46h52v32H54zM54 56h52M54 66h52M72 46v32M90 46v32" stroke-width="1.6"/>',
    pendulum: '<path d="M50 14h60" stroke-width="3"/><path d="M80 14l-22 56" stroke-width="2"/><circle cx="58" cy="72" r="9" fill="currentColor"/><path d="M80 14v58" stroke-width="1.5" stroke-dasharray="3 4" opacity=".55"/><path d="M50 74q30 18 60 0" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/>',
    wave: '<path d="M14 52c10-30 20-30 30 0s20 30 30 0 20-30 30 0 20 30 30 0 10-15 12-12" stroke-width="2.8"/><path d="M14 52h132" stroke-width="1.5" opacity=".4"/><path d="M44 22v60" stroke-width="1.5" stroke-dasharray="3 4" opacity=".5"/><path d="M104 22v60" stroke-width="1.5" stroke-dasharray="3 4" opacity=".5"/>',
    magnet: '<path d="M54 36h52M54 44h52M54 52h52M54 60h52M54 68h52" stroke-width="2.5"/><rect x="50" y="30" width="60" height="44" rx="4" stroke-width="1.6" opacity=".5"/><ellipse cx="80" cy="52" rx="62" ry="38" stroke-width="1.6" stroke-dasharray="4 5" opacity=".55"/><ellipse cx="80" cy="52" rx="44" ry="28" stroke-width="1.6" stroke-dasharray="4 5" opacity=".7"/>',
    refraction: '<path d="M10 52h140" stroke-width="2"/><rect x="10" y="52" width="140" height="44" fill="currentColor" opacity=".12" stroke="none"/><path d="M80 10v84" stroke-width="1.5" stroke-dasharray="3 4" opacity=".6"/><path d="M36 12 80 52l22 42" stroke-width="2.8"/><path d="M80 52l44-40" stroke-width="2" opacity=".45"/>',
    lens: '<path d="M80 18c10 12 10 56 0 68-10-12-10-56 0-68z" stroke-width="2.5"/><path d="M14 52h132" stroke-width="1.5" opacity=".45"/><path d="M22 34h58l46 34M22 52h104M22 70h58l46-34" stroke-width="2"/><circle cx="120" cy="52" r="3" fill="currentColor"/>',
    code: '<rect x="20" y="20" width="58" height="14" rx="3" fill="currentColor"/><rect x="28" y="38" width="58" height="14" rx="3" stroke-width="2"/><rect x="28" y="56" width="48" height="14" rx="3" stroke-width="2"/><rect x="20" y="74" width="40" height="10" rx="3" fill="currentColor" opacity=".55"/><path d="M98 80V36h40" stroke-width="2" stroke-dasharray="4 4"/><path d="M134 30l10 6-10 6z" fill="currentColor"/>',
    binary: '<circle cx="28" cy="44" r="9" fill="currentColor"/><circle cx="54" cy="44" r="9" stroke-width="2.5"/><circle cx="80" cy="44" r="9" fill="currentColor"/><circle cx="106" cy="44" r="9" fill="currentColor"/><circle cx="132" cy="44" r="9" stroke-width="2.5"/><text x="80" y="82" text-anchor="middle" font-size="18" font-weight="700" letter-spacing="10" fill="currentColor" stroke="none">10110</text>',
    sort: '<path d="M28 84V60M46 84V36M64 84V70M82 84V24M100 84V50M118 84V42M136 84V66" stroke-width="10" stroke-linecap="butt"/><path d="M82 84V24" stroke-width="10" opacity=".4" stroke-linecap="butt"/><path d="M60 14h44m-7-5 7 5-7 5" stroke-width="2"/>',
    network: '<path d="M30 30 80 52l50-26M80 52l-36 32M80 52l40 30M30 30l14 54M130 26l-10 56" stroke-width="2"/><circle cx="30" cy="30" r="8" fill="currentColor"/><circle cx="130" cy="26" r="8" fill="currentColor"/><circle cx="80" cy="52" r="10" fill="var(--bg-cut,#fff)" stroke-width="2.5"/><circle cx="44" cy="84" r="7" stroke-width="2.5" fill="var(--bg-cut,#fff)"/><circle cx="120" cy="82" r="7" stroke-width="2.5" fill="var(--bg-cut,#fff)"/>',
    gates: '<path d="M56 28h20a24 24 0 0 1 0 48H56z" stroke-width="2.8"/><path d="M26 40h30M26 64h30M100 52h34" stroke-width="2.5"/><circle cx="26" cy="40" r="4" fill="currentColor"/><circle cx="26" cy="64" r="4" fill="currentColor"/><circle cx="134" cy="52" r="5" stroke-width="2.5"/>',
    truth: '<rect x="34" y="14" width="92" height="76" rx="3" stroke-width="2.5"/><path d="M34 33h92M34 52h92M34 71h92M65 14v76M96 14v76" stroke-width="1.6"/><text font-size="12" font-weight="700" fill="currentColor" stroke="none" text-anchor="middle"><tspan x="50" y="28">A</tspan><tspan x="81" y="28">B</tspan><tspan x="111" y="28">A∧B</tspan><tspan x="50" y="47">0</tspan><tspan x="81" y="47">1</tspan><tspan x="111" y="47">0</tspan><tspan x="50" y="66">1</tspan><tspan x="81" y="66">0</tspan><tspan x="111" y="66">0</tspan><tspan x="50" y="85">1</tspan><tspan x="81" y="85">1</tspan><tspan x="111" y="85">1</tspan></text>',
    knights: '<path d="M18 84c20-12 104-12 124 0" stroke-width="2"/><circle cx="56" cy="44" r="8" stroke-width="2.5"/><path d="M56 52v18M48 84l8-14 8 14" stroke-width="2.5"/><circle cx="104" cy="44" r="8" fill="currentColor"/><path d="M104 52v18M96 84l8-14 8 14" stroke-width="2.5"/><path d="M66 20h28a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6H84l-6 6v-6H66a6 6 0 0 1-6-6v-6a6 6 0 0 1 6-6z" stroke-width="2"/><text x="80" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" stroke="none">?</text>'
  };
  var TINT = { physics: "#e9effb", geography: "#e3f2e9", informatics: "#f0eafa", logic: "#fbf0de", misc: "#e1f1f3", finance: "#fbe8ee" };

  function thumbHTML(m, big) {
    var cls = "thumb subj-" + m.subject;
    var sample = m.sample ? '<span class="chip sample">Приклад</span>' : "";
    if (m.thumb) {
      var crop = m.thumbCrop ? ' style="--s:' + m.thumbCrop[0] + ";--o:" + m.thumbCrop[1] + '"' : "";
      return '<div class="' + cls + '"><img src="' + esc(m.thumb) + '"' + crop + ' alt="" loading="' + (big ? "eager" : "lazy") + '" width="960" height="600">' + sample + "</div>";
    }
    var art = M[m.motif] || M.sheet;
    return '<div class="' + cls + '" style="--bg-cut:' + TINT[m.subject] + '"><svg class="motif" viewBox="0 0 160 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + art + "</svg>" + sample + "</div>";
  }

  function cardHTML(m) {
    var subj = SUBJECTS[m.subject].name;
    var href = "material.html?id=" + encodeURIComponent(m.id);
    var actions;
    if (m.sample) {
      actions = '<p class="pending">Матеріал ще в роботі</p>';
    } else {
      actions = '<div class="actions">' +
        '<a class="btn btn-primary btn-sm" href="' + esc(m.open) + '" target="_blank" rel="noopener">Відкрити' + ICON.external + '<span class="visually-hidden"> (у новій вкладці)</span></a>' +
        (m.download ? '<a class="btn btn-secondary btn-sm" href="' + esc(m.download) + '" download title="Завантажити для роботи без інтернету">' + ICON.download + '<span class="num">' + esc(m.size) + '</span><span class="visually-hidden"> — завантажити .zip</span></a>' : "") +
        "</div>";
    }
    return '<li><article class="card' + (m.sample ? " is-sample" : "") + '">' + thumbHTML(m) +
      '<div class="body">' +
        '<div class="chips"><span class="chip subj-' + m.subject + '">' + esc(subj) + '</span><span class="chip">' + esc(TYPES[m.type]) + '</span><span class="chip num">' + esc(gradesLabel(m.grades)) + "</span></div>" +
        '<h3><a href="' + href + '">' + esc(m.title) + "</a></h3>" +
        '<p class="summary">' + esc(m.summary) + "</p>" +
        '<p class="meta">' + esc(m.topic) + "</p>" +
        actions +
      "</div></article></li>";
  }

  /* ── Каталог (index.html) ───────────────────── */
  function initCatalog() {
    var $ = function (id) { return document.getElementById(id); };
    var state = readState();

    function readState() {
      var p = new URLSearchParams(location.search);
      return {
        s: SUBJECTS[p.get("s")] ? p.get("s") : "all",
        q: p.get("q") || "",
        g: (p.get("g") || "").split(",").filter(Boolean).map(Number),
        t: (p.get("t") || "").split("|").filter(Boolean),
        type: (p.get("type") || "").split(",").filter(Boolean),
        mobile: p.get("mobile") === "1",
        nosamples: HAS_SAMPLES && p.get("samples") === "0",
        sort: p.get("sort") || "new"
      };
    }
    function writeState() {
      var p = new URLSearchParams();
      if (state.s !== "all") p.set("s", state.s);
      if (state.q) p.set("q", state.q);
      if (state.g.length) p.set("g", state.g.join(","));
      if (state.t.length) p.set("t", state.t.join("|"));
      if (state.type.length) p.set("type", state.type.join(","));
      if (state.mobile) p.set("mobile", "1");
      if (state.nosamples) p.set("samples", "0");
      if (state.sort !== "new") p.set("sort", state.sort);
      var qs = p.toString();
      history.replaceState(null, "", qs ? "?" + qs : location.pathname);
    }

    function matches(m, skip) {
      if (skip !== "s" && state.s !== "all" && m.subject !== state.s) return false;
      if (skip !== "g" && state.g.length && !m.grades.some(function (g) { return state.g.indexOf(g) > -1; })) return false;
      if (skip !== "t" && state.t.length && state.t.indexOf(m.topic) === -1) return false;
      if (skip !== "type" && state.type.length && state.type.indexOf(m.type) === -1) return false;
      if (state.mobile && !m.mobile) return false;
      if (state.nosamples && m.sample) return false;
      if (state.q) {
        var hay = norm([m.title, m.summary, m.topic, TYPES[m.type], SUBJECTS[m.subject].name, (m.features || []).join(" "), m.grades.join(" ") + " клас"].join(" "));
        var words = norm(state.q).split(" ");
        for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) === -1) return false;
      }
      return true;
    }

    /* Вкладки предметів */
    function renderTabs() {
      var html = "";
      var keys = ["all"].concat(Object.keys(SUBJECTS));
      keys.forEach(function (k) {
        var n = ITEMS.filter(function (m) { return (k === "all" || m.subject === k) && (!state.nosamples || !m.sample); }).length;
        var label = k === "all" ? "Усі предмети" : SUBJECTS[k].name;
        html += '<button class="tab" role="tab" type="button" data-subject="' + k + '" aria-selected="' + (state.s === k) + '">' + label + ' <span class="count num">' + n + "</span></button>";
      });
      $("tabs").innerHTML = html;
    }

    function renderFilters() {
      /* Класи */
      var gh = "";
      GRADES.forEach(function (g) {
        var avail = ITEMS.some(function (m) { return m.grades.indexOf(g) > -1 && matches(m, "g"); });
        var on = state.g.indexOf(g) > -1;
        gh += '<label><input type="checkbox" value="' + g + '"' + (on ? " checked" : "") + (!avail && !on ? " disabled" : "") + '><span>' + g + "</span></label>";
      });
      $("f-grades").innerHTML = gh;

      /* Теми */
      var tbox = $("f-topics");
      if (state.s === "all") {
        tbox.innerHTML = '<p class="hint">Оберіть предмет угорі, щоб звузити пошук за темою програми.</p>';
      } else {
        var th = '<ul class="checks">';
        SUBJECTS[state.s].topics.forEach(function (t) {
          var n = ITEMS.filter(function (m) { return m.topic === t && matches(m, "t"); }).length;
          var on = state.t.indexOf(t) > -1;
          th += '<li><label><input type="checkbox" value="' + esc(t) + '"' + (on ? " checked" : "") + '><span' + (n ? "" : ' class="zero"') + ">" + esc(t) + '</span><span class="count">' + n + "</span></label></li>";
        });
        tbox.innerHTML = th + "</ul>";
      }

      /* Типи */
      var yh = '<ul class="checks">';
      Object.keys(TYPES).forEach(function (k) {
        var n = ITEMS.filter(function (m) { return m.type === k && matches(m, "type"); }).length;
        var on = state.type.indexOf(k) > -1;
        yh += '<li><label><input type="checkbox" value="' + k + '"' + (on ? " checked" : "") + '><span' + (n ? "" : ' class="zero"') + ">" + TYPES[k] + '</span><span class="count">' + n + "</span></label></li>";
      });
      $("f-types").innerHTML = yh + "</ul>";

      $("f-mobile").checked = state.mobile;
      $("f-samples").checked = state.nosamples;
      var active = state.g.length + state.t.length + state.type.length + (state.mobile ? 1 : 0) + (state.nosamples ? 1 : 0);
      $("f-count").textContent = active ? " (" + active + ")" : "";
      $("reset").hidden = !(active || state.q || state.s !== "all");
    }

    function renderGrid() {
      var list = ITEMS.filter(function (m) { return matches(m); });
      list.sort(function (a, b) {
        if (state.sort === "title") return a.title.localeCompare(b.title, "uk");
        if (state.sort === "grade") return a.grades[0] - b.grades[0] || a.title.localeCompare(b.title, "uk");
        if (!!a.sample !== !!b.sample) return a.sample ? 1 : -1; /* справжні матеріали першими */
        return a.added < b.added ? 1 : -1;
      });
      $("found").innerHTML = list.length + " " + materialsWord(list.length) +
        (state.s !== "all" ? " <span>· " + SUBJECTS[state.s].name + "</span>" : "");
      if (!list.length) {
        $("grid").innerHTML = "";
        $("empty").hidden = false;
        $("empty-text").textContent = state.q
          ? "За запитом «" + state.q + "» з цими фільтрами нічого немає. Спробуйте коротше слово або приберіть частину фільтрів."
          : "З такими фільтрами матеріалів поки немає. Приберіть частину фільтрів.";
      } else {
        $("empty").hidden = true;
        $("grid").innerHTML = list.map(cardHTML).join("");
      }
    }

    function render() {
      document.body.dataset.subject = state.s;
      $("sort").value = state.sort;
      renderTabs(); renderFilters(); renderGrid(); writeState();
    }

    /* Події */
    var q = $("q"), searchBox = q.parentNode, timer;
    q.value = state.q;
    searchBox.classList.toggle("has-value", !!state.q);
    q.addEventListener("input", function () {
      searchBox.classList.toggle("has-value", !!q.value);
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = q.value.trim(); render(); }, 120);
    });
    $("clear").addEventListener("click", function () { q.value = ""; state.q = ""; searchBox.classList.remove("has-value"); render(); q.focus(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement !== q && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
    });

    $("tabs").addEventListener("click", function (e) {
      var b = e.target.closest(".tab"); if (!b) return;
      state.s = b.dataset.subject; state.t = []; render();
    });
    $("tabs").addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var tabs = [].slice.call(this.querySelectorAll(".tab")), i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      n.focus(); n.click(); this.querySelector('[data-subject="' + state.s + '"]').focus();
    });
    $("f-grades").addEventListener("change", function () {
      state.g = [].slice.call(this.querySelectorAll("input:checked")).map(function (i) { return +i.value; }); render();
    });
    $("f-topics").addEventListener("change", function () {
      state.t = [].slice.call(this.querySelectorAll("input:checked")).map(function (i) { return i.value; }); render();
    });
    $("f-types").addEventListener("change", function () {
      state.type = [].slice.call(this.querySelectorAll("input:checked")).map(function (i) { return i.value; }); render();
    });
    $("f-mobile").addEventListener("change", function () { state.mobile = this.checked; render(); });
    $("f-samples").addEventListener("change", function () { state.nosamples = this.checked; render(); });
    if (!HAS_SAMPLES) {
      $("f-samples").closest("li").hidden = true;
      var sn = document.querySelector(".samples-note"); if (sn) sn.hidden = true;
    }
    $("sort").addEventListener("change", function () { state.sort = this.value; render(); });
    function resetAll() { state = { s: "all", q: "", g: [], t: [], type: [], mobile: false, nosamples: false, sort: state.sort }; q.value = ""; searchBox.classList.remove("has-value"); render(); }
    $("reset").addEventListener("click", resetAll);
    $("empty-reset").addEventListener("click", resetAll);

    var ft = $("filters-toggle");
    ft.addEventListener("click", function () {
      var open = $("filters").classList.toggle("open");
      ft.setAttribute("aria-expanded", open);
    });

    render();
  }

  /* ── Сторінка матеріалу (material.html) ─────── */
  function initMaterial() {
    var id = new URLSearchParams(location.search).get("id");
    var m = byId(id), root = document.getElementById("material");
    if (!m) {
      document.title = "Матеріал не знайдено — SimCraft Labs";
      root.innerHTML = '<div class="empty" style="margin:40px 0"><h2>Такого матеріалу немає</h2><p>Можливо, посилання застаріло або матеріал перейменовано.</p><a class="btn btn-primary" href="index.html">До каталогу</a></div>';
      return;
    }
    var subj = SUBJECTS[m.subject].name;
    document.title = m.title + " — " + subj + " — SimCraft Labs";

    var actions = m.sample
      ? '<div class="sample-box"><b>Це приклад.</b> Матеріалу ще немає: картка показує, як виглядатиме каталог, коли матеріалів стане більше.</div>'
      : '<div class="actions">' +
          '<a class="btn btn-primary" href="' + esc(m.open) + '" target="_blank" rel="noopener">Відкрити ' + esc((DATA.TYPES_ACC && DATA.TYPES_ACC[m.type]) || TYPES[m.type].toLowerCase()) + ICON.external + "</a>" +
          (m.download ? '<a class="btn btn-secondary" href="' + esc(m.download) + '" download>' + ICON.download + 'Завантажити для офлайн · <span class="num">' + esc(m.size) + "</span></a>" : "") +
          '<p class="note">Відкривається в новій вкладці. Завантажений архів працює без інтернету.</p>' +
        "</div>";

    var facts = '<dl class="facts">' +
      '<dt>Предмет</dt><dd><span class="chip subj-' + m.subject + '">' + esc(subj) + "</span></dd>" +
      "<dt>Клас</dt><dd>" + esc(gradesLabel(m.grades)) + "</dd>" +
      "<dt>Тема програми</dt><dd>" + esc(m.topic) + "</dd>" +
      "<dt>Тип</dt><dd>" + esc(TYPES[m.type]) + "</dd>" +
      "<dt>На телефоні</dt><dd>" + (m.mobile ? "працює" : "краще на комп'ютері") + "</dd>" +
      (m.sources ? "<dt>Джерела даних</dt><dd>" + esc(m.sources) + "</dd>" : "") +
      "</dl>";

    var feats = (m.features || []).map(function (f) { return "<li>" + ICON.check + "<span>" + esc(f) + "</span></li>"; }).join("");

    var related = ITEMS.filter(function (x) { return x !== m && x.subject === m.subject; })
      .sort(function (a, b) { return (b.topic === m.topic) - (a.topic === m.topic) || (!!a.sample - !!b.sample); })
      .slice(0, 4);

    root.innerHTML =
      '<nav class="crumbs" aria-label="Шлях"><a href="index.html">Каталог</a><span aria-hidden="true">/</span><a href="index.html?s=' + m.subject + '">' + esc(subj) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(m.title) + "</span></nav>" +
      '<div class="material">' + thumbHTML(m, true) +
        "<div>" +
          "<h1>" + esc(m.title) + "</h1>" +
          '<p class="summary">' + esc(m.summary) + "</p>" +
          actions + facts +
        "</div>" +
      "</div>" +
      '<div class="material-grid">' +
        (feats ? '<section class="section"><h2>Що можна робити на уроці</h2><ul class="ticks">' + feats + "</ul></section>" : "") +
        (m.sample ? "" : '<section class="section"><h2>Як працювати без інтернету</h2><ol class="steps">' +
          "<li><b>Завантажте архів</b><p>Кнопка «Завантажити для офлайн» вище.</p></li>" +
          "<li><b>Розпакуйте</b><p>Можна одразу на флешку або в папку на шкільному комп'ютері.</p></li>" +
          "<li><b>Відкрийте файл</b><p>Подвійний клік по HTML-файлу. Працює в Chrome, Edge і Firefox.</p></li>" +
        "</ol></section>") +
      "</div>" +
      (related.length ? '<section class="section"><h2>Ще з предмета «' + esc(subj) + '»</h2><ul class="grid">' + related.map(cardHTML).join("") + "</ul></section>" : "");
  }

  var page = document.body.getAttribute("data-page");
  if (page === "catalog") initCatalog();
  if (page === "material") initMaterial();
})();
