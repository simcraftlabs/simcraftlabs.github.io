/* SimCraft Labs — сторінка «Практикум» (practicum.html).
   Дані: assets/practicum.js (window.SIMCRAFT_PRACTICUM). Без бібліотек.
   Без ?id — список робіт (предмет → клас → номер); з ?id=... — сторінка роботи. */
(function () {
  "use strict";

  var DATA = window.SIMCRAFT_PRACTICUM;
  var root = document.getElementById("practicum");
  if (!DATA || !root) return;
  var SUBJECTS = DATA.SUBJECTS, KINDS = DATA.KINDS, WORKS = DATA.WORKS;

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
  function gradesLabel(g) {
    if (g.length === 1) return g[0] + " клас";
    return g[0] + "–" + g[g.length - 1] + " клас";
  }
  function code(w) { return KINDS[w.kind].short + " № " + w.num; }
  function fullName(w) { return KINDS[w.kind].name + " № " + w.num; }
  function byId(id) { for (var i = 0; i < WORKS.length; i++) if (WORKS[i].id === id) return WORKS[i]; return null; }
  function order(a, b) {
    var sk = Object.keys(SUBJECTS);
    return sk.indexOf(a.subject) - sk.indexOf(b.subject) ||
      a.grades[0] - b.grades[0] ||
      (a.kind === b.kind ? 0 : a.kind === "lab" ? -1 : 1) ||
      a.num - b.num;
  }

  var ICON = {
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h5v5"/><path d="M19 5 11 13"/><path d="M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 19h14"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
  };

  function rowHTML(w) {
    var href = "practicum.html?id=" + encodeURIComponent(w.id);
    return '<li class="work subj-' + w.subject + '">' +
      '<span class="wcode num">' + esc(code(w)) + "</span>" +
      '<div class="wbody">' +
        '<h3><a href="' + href + '">' + esc(w.title) + "</a></h3>" +
        '<p class="wmeta">' + esc(w.topic) + " · " + esc(w.report.split(/[,:(]/)[0].trim()) + "</p>" +
      "</div>" +
      '<div class="wactions">' +
        (w.workbook ? '<a class="btn btn-secondary btn-sm" href="' + esc(w.workbook) + '" download title="Робочий зошит для друку">' + ICON.doc + "Зошит<span class=\"visually-hidden\"> .docx</span></a>" : "") +
        '<a class="btn btn-primary btn-sm" href="' + esc(w.open) + '" target="_blank" rel="noopener">Відкрити' + ICON.external + '<span class="visually-hidden"> «' + esc(w.title) + '» у новій вкладці</span></a>' +
      "</div>" +
    "</li>";
  }

  /* ── Список робіт ─────────────────────────── */
  function initList() {
    var p = new URLSearchParams(location.search);
    var state = {
      s: SUBJECTS[p.get("s")] ? p.get("s") : "all",
      k: KINDS[p.get("k")] ? p.get("k") : "all",
      g: +p.get("g") || 0
    };

    root.innerHTML =
      '<section class="intro">' +
        "<h1>Практикум</h1>" +
        "<p>Лабораторні та практичні роботи за програмою НУШ. Учень виконує роботу в браузері: на комп'ютері, планшеті чи телефоні. Звіт зберігає у файл і здає вчителю. Реєстрація не потрібна.</p>" +
        '<div class="tabs" id="p-tabs" role="tablist" aria-label="Предмети"></div>' +
      "</section>" +
      '<div class="pbar">' +
        '<div class="seg" id="p-kinds" role="group" aria-label="Вид роботи"></div>' +
        '<div class="grades" id="p-grades" role="group" aria-label="Клас"></div>' +
      "</div>" +
      '<div id="p-list" class="plist"></div>';

    function matches(w, skip) {
      if (skip !== "s" && state.s !== "all" && w.subject !== state.s) return false;
      if (skip !== "k" && state.k !== "all" && w.kind !== state.k) return false;
      if (skip !== "g" && state.g && w.grades.indexOf(state.g) < 0) return false;
      return true;
    }

    function render() {
      document.body.dataset.subject = state.s;

      /* Предмети: показуємо лише ті, де вже є роботи */
      var keys = ["all"].concat(Object.keys(SUBJECTS).filter(function (k) { return WORKS.some(function (w) { return w.subject === k; }); }));
      document.getElementById("p-tabs").innerHTML = keys.map(function (k) {
        var n = WORKS.filter(function (w) { return (k === "all" || w.subject === k) && matches(w, "s"); }).length;
        return '<button class="tab" role="tab" type="button" data-subject="' + k + '" aria-selected="' + (state.s === k) + '">' +
          (k === "all" ? "Усі предмети" : SUBJECTS[k]) + ' <span class="count num">' + n + "</span></button>";
      }).join("");

      /* Вид роботи */
      var kinds = [["all", "Усі"]].concat(Object.keys(KINDS).map(function (k) { return [k, KINDS[k].many]; }));
      document.getElementById("p-kinds").innerHTML = kinds.map(function (k) {
        var n = WORKS.filter(function (w) { return (k[0] === "all" || w.kind === k[0]) && matches(w, "k"); }).length;
        return '<button type="button" data-kind="' + k[0] + '" aria-pressed="' + (state.k === k[0]) + '"' + (n || state.k === k[0] ? "" : " disabled") + ">" +
          k[1] + ' <span class="count num">' + n + "</span></button>";
      }).join("");

      /* Класи */
      var grades = [];
      WORKS.forEach(function (w) { w.grades.forEach(function (g) { if (grades.indexOf(g) < 0) grades.push(g); }); });
      grades.sort(function (a, b) { return a - b; });
      document.getElementById("p-grades").innerHTML = '<span class="glabel">Клас</span>' + grades.map(function (g) {
        var avail = WORKS.some(function (w) { return w.grades.indexOf(g) > -1 && matches(w, "g"); });
        var on = state.g === g;
        return '<label><input type="checkbox" value="' + g + '"' + (on ? " checked" : "") + (!avail && !on ? " disabled" : "") + "><span>" + g + "</span></label>";
      }).join("");

      /* Список: предмет → клас */
      var list = WORKS.filter(function (w) { return matches(w); }).sort(order);
      var html = "", group = "";
      list.forEach(function (w) {
        var key = w.subject + "|" + w.grades[0];
        if (key !== group) {
          if (group) html += "</ol></section>";
          group = key;
          html += '<section class="pgroup"><h2><span class="chip subj-' + w.subject + '">' + esc(SUBJECTS[w.subject]) + "</span> " + esc(gradesLabel(w.grades)) + '</h2><ol class="works">';
        }
        html += rowHTML(w);
      });
      if (group) html += "</ol></section>";
      document.getElementById("p-list").innerHTML = html ||
        '<div class="empty"><h2>Таких робіт поки немає</h2><p>Приберіть частину фільтрів.</p></div>';

      var q = new URLSearchParams();
      if (state.s !== "all") q.set("s", state.s);
      if (state.k !== "all") q.set("k", state.k);
      if (state.g) q.set("g", state.g);
      var qs = q.toString();
      history.replaceState(null, "", qs ? "?" + qs : location.pathname);
    }

    root.addEventListener("click", function (e) {
      var t = e.target.closest(".tab");
      if (t) { state.s = t.dataset.subject; render(); return; }
      var k = e.target.closest("[data-kind]");
      if (k && !k.disabled) { state.k = k.dataset.kind; render(); }
    });
    root.addEventListener("change", function (e) {
      if (e.target.closest("#p-grades")) { state.g = e.target.checked ? +e.target.value : 0; render(); }
    });
    render();
  }

  /* ── Сторінка роботи ──────────────────────── */
  function initWork(w) {
    var subj = SUBJECTS[w.subject];
    document.title = code(w) + ". " + w.title + " — " + subj + ", " + gradesLabel(w.grades) + " — SimCraft Labs";
    document.body.dataset.subject = w.subject;

    var others = WORKS.filter(function (x) { return x !== w && x.subject === w.subject; }).sort(order);

    root.innerHTML =
      '<nav class="crumbs" aria-label="Шлях"><a href="practicum.html">Практикум</a><span aria-hidden="true">/</span>' +
        '<a href="practicum.html?s=' + w.subject + '">' + esc(subj) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(code(w)) + ", " + esc(gradesLabel(w.grades)) + "</span></nav>" +
      '<div class="work-head subj-' + w.subject + '">' +
        '<p class="kicker">' + esc(fullName(w)) + " · " + esc(subj) + " · " + esc(gradesLabel(w.grades)) + "</p>" +
        "<h1>" + esc(w.title) + "</h1>" +
        '<p class="aim"><b>Мета.</b> ' + esc(w.aim) + "</p>" +
        '<div class="actions">' +
          '<a class="btn btn-primary" href="' + esc(w.open) + '" target="_blank" rel="noopener">Відкрити роботу' + ICON.external + "</a>" +
          (w.workbook ? '<a class="btn btn-secondary" href="' + esc(w.workbook) + '" download>' + ICON.doc + "Робочий зошит (.docx)</a>" : "") +
          (w.download ? '<a class="btn btn-secondary" href="' + esc(w.download) + '" download>' + ICON.download + "Завантажити для офлайн" + (w.size ? ' · <span class="num">' + esc(w.size) + "</span>" : "") + "</a>" : "") +
        "</div>" +
        '<dl class="facts">' +
          "<dt>Розділ</dt><dd>" + esc(w.topic) + "</dd>" +
          "<dt>Що здає учень</dt><dd>" + esc(w.report) + "</dd>" +
          "<dt>На телефоні</dt><dd>" + (w.mobile ? "можна виконувати" : "краще на комп'ютері") + "</dd>" +
          "<dt>Без інтернету</dt><dd>" + (w.needsNet ? esc(w.needsNet) : "працює повністю") + "</dd>" +
        "</dl>" +
      "</div>" +
      '<div class="material-grid">' +
        '<section class="section"><h2>Що робить учень</h2><ul class="ticks">' +
          w.steps.map(function (s) { return "<li>" + ICON.check + "<span>" + esc(s) + "</span></li>"; }).join("") +
        "</ul></section>" +
        '<section class="section"><h2>Як провести роботу</h2><ol class="steps">' +
          "<li><b>Дайте учням посилання</b><p>Або файл із архіву: на шкільних комп'ютерах робота відкривається без інтернету.</p></li>" +
          "<li><b>Учень виконує роботу</b><p>Вводить прізвище й виконує завдання. Відповіді застосунок перевіряє одразу.</p></li>" +
          "<li><b>Учень здає звіт</b><p>Зберігає файл звіту і надсилає його вам: у Classroom, на пошту або в месенджер.</p></li>" +
        "</ol></section>" +
      "</div>" +
      (others.length ? '<section class="section"><h2>Інші роботи з предмета «' + esc(subj) + '»</h2><ol class="works">' + others.map(rowHTML).join("") + "</ol></section>" : "");
  }

  var id = new URLSearchParams(location.search).get("id");
  if (id) {
    var w = byId(id);
    if (w) initWork(w);
    else {
      document.title = "Роботу не знайдено — SimCraft Labs";
      root.innerHTML = '<div class="empty" style="margin:40px 0"><h2>Такої роботи немає</h2><p>Можливо, посилання застаріло.</p><a class="btn btn-primary" href="practicum.html">До Практикуму</a></div>';
    }
  } else {
    initList();
  }
})();
