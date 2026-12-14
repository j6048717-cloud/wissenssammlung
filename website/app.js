(function () {
  "use strict";

  var QUELLE = "https://raw.githubusercontent.com/j6048717-cloud/wissenssammlung/main/";
  var app = document.getElementById("app");
  var zustand = { struktur: null, index: null, artikel: new Map(), bereiche: new Map(), unter: new Map(), slugs: new Set(), token: 0 };

  function e(s) {
    return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function hole(pfad) {
    return fetch(QUELLE + pfad, { cache: "no-cache" }).then(function (a) {
      if (!a.ok) throw new Error("HTTP " + a.status);
      return a;
    });
  }

  function datumText(d) {
    if (!d) return "";
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(d));
    return m ? m[3] + "." + m[2] + "." + m[1] : String(d);
  }

  function statusKlasse(s) {
    return String(s || "").toLowerCase().replace(/\s+/g, "-");
  }

  function bereichName(id) {
    var b = zustand.bereiche.get(id);
    return b ? b.titel : id;
  }

  function unterName(bid, uid) {
    var b = zustand.bereiche.get(bid);
    if (!b) return uid;
    var u = (b.unterbereiche || []).filter(function (x) { return x.id === uid; })[0];
    return u ? u.titel : uid;
  }

  function artikelImBereich(bid) {
    return zustand.index.artikel.filter(function (a) { return a.bereich === bid; });
  }

  function artikelImUnter(bid, uid) {
    return zustand.index.artikel.filter(function (a) { return a.bereich === bid && a.unterbereich === uid; });
  }

  function krumen(teile) {
    var html = teile.map(function (t, i) {
      var letzte = i === teile.length - 1;
      if (letzte) return '<span aria-current="page">' + e(t.label) + "</span>";
      var ziel = '<a href="' + t.href + '">' + e(t.label) + "</a>";
      return ziel + '<span class="trenner" aria-hidden="true">/</span>';
    });
    return '<nav class="krumen" aria-label="Brotkrumen">' + html.join(" ") + "</nav>";
  }

  function statusPille(status) {
    if (!status) return "";
    return '<span class="status ' + e(statusKlasse(status)) + '">' + e(status) + "</span>";
  }

  function artikelZeilen(liste, mitBereich) {
    if (!liste.length) return '<p class="in-arbeit">In Arbeit – hier ist noch kein Artikel angelegt.</p>';
    return '<ul class="liste">' + liste.map(function (a) {
      var meta = [];
      if (mitBereich) meta.push(e(bereichName(a.bereich)));
      if (a.zuletzt_geprueft) meta.push("Zuletzt geprüft: " + e(datumText(a.zuletzt_geprueft)));
      if (a.status) meta.push(e(a.status));
      return '<li><a class="zeile" href="#/artikel/' + encodeURIComponent(a.slug) + '">' +
        '<span class="zeile-titel">' + e(a.titel) + "</span>" +
        '<span class="zeile-text">' + e(a.kurzfassung) + "</span>" +
        (meta.length ? '<span class="zeile-meta">' + meta.join(" · ") + "</span>" : "") +
        "</a></li>";
    }).join("") + "</ul>";
  }

  function tagLinks(tags) {
    return '<div class="tags">' + (tags || []).map(function (t) {
      return '<a class="tag" href="#/tag/' + encodeURIComponent(t) + '">' + e(t) + "</a>";
    }).join("") + "</div>";
  }

  function titelSetzen(t) { document.title = t ? t + " · Wissenssammlung" : "Wissenssammlung"; }

  /* ---------- Views ---------- */

  function zeigeStart() {
    titelSetzen("");
    var gesamt = zustand.index.artikel.length;
    var html = '<div class="intro"><h1>Wissenssammlung</h1>' +
      "<p>Grundlagenwissen in Bereichen und Unterbereichen. Jeder Artikel liegt als Markdown-Datei im Repository und wird beim Öffnen geladen; die Sammlung wächst laufend.</p></div>";

    html += '<section class="abschnitt" aria-labelledby="h-bereiche"><div class="abschnitt-kopf"><h2 id="h-bereiche">Bereiche</h2><p>' + gesamt + " Artikel</p></div>";
    html += '<ul class="bereiche">' + zustand.struktur.bereiche.map(function (b) {
      var anzahl = artikelImBereich(b.id).length;
      var unterAnzahl = (b.unterbereiche || []).length;
      var meta = anzahl === 0
        ? '<span class="in-arbeit">in Arbeit</span>'
        : "<span>" + anzahl + (anzahl === 1 ? " Artikel" : " Artikel") + "</span><span>" + unterAnzahl + " Unterbereiche</span>";
      return '<li class="bereich"><a href="#/bereich/' + encodeURIComponent(b.id) + '">' +
        '<span class="bereich-titel">' + e(b.titel) + "</span>" +
        '<span class="bereich-text">' + e(b.beschreibung) + "</span>" +
        '<span class="bereich-meta">' + meta + "</span></a></li>";
    }).join("") + "</ul></section>";

    var tagZaehler = new Map();
    zustand.index.artikel.forEach(function (a) {
      (a.tags || []).forEach(function (t) { tagZaehler.set(t, (tagZaehler.get(t) || 0) + 1); });
    });
    var tags = Array.from(tagZaehler.entries()).sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0], "de"); }).slice(0, 40);
    if (tags.length) {
      html += '<section class="abschnitt" aria-labelledby="h-themen"><div class="abschnitt-kopf"><h2 id="h-themen">Themen</h2></div><div class="tags">' +
        tags.map(function (t) {
          return '<a class="tag" href="#/tag/' + encodeURIComponent(t[0]) + '">' + e(t[0]) + '<span class="zahl">' + t[1] + "</span></a>";
        }).join("") + "</div></section>";
    }

    var neu = zustand.index.artikel.slice().sort(function (a, b) {
      return String(b.zuletzt_geprueft).localeCompare(String(a.zuletzt_geprueft));
    }).slice(0, 5);
    if (neu.length) {
      html += '<section class="abschnitt" aria-labelledby="h-neu"><div class="abschnitt-kopf"><h2 id="h-neu">Zuletzt geprüft</h2></div>' + artikelZeilen(neu, true) + "</section>";
    }

    app.innerHTML = html;
  }

  function zeigeBereich(bid) {
    var b = zustand.bereiche.get(bid);
    if (!b) return zeigeNichtGefunden("Bereich nicht gefunden");
    titelSetzen(b.titel);
    var liste = artikelImBereich(bid);
    var html = krumen([{ label: "Startseite", href: "#/" }, { label: b.titel }]) +
      "<h1>" + e(b.titel) + "</h1><p class=\"hinweis\">" + e(b.beschreibung) + "</p>";

    if ((b.unterbereiche || []).length) {
      html += '<section class="abschnitt" aria-labelledby="h-unter"><div class="abschnitt-kopf"><h2 id="h-unter">Unterbereiche</h2></div><div class="tags">' +
        b.unterbereiche.map(function (u) {
          var n = artikelImUnter(bid, u.id).length;
          return '<a class="tag" href="#/bereich/' + encodeURIComponent(bid) + "/" + encodeURIComponent(u.id) + '">' + e(u.titel) +
            (n ? '<span class="zahl">' + n + "</span>" : ' <span class="in-arbeit">in Arbeit</span>') + "</a>";
        }).join("") + "</div></section>";
    }

    html += '<section class="abschnitt" aria-labelledby="h-art"><div class="abschnitt-kopf"><h2 id="h-art">Artikel</h2><p>' + liste.length + "</p></div>" + artikelZeilen(liste, false) + "</section>";
    app.innerHTML = html;
  }

  function zeigeUnterbereich(bid, uid) {
    var b = zustand.bereiche.get(bid);
    if (!b) return zeigeNichtGefunden("Bereich nicht gefunden");
    var uName = unterName(bid, uid);
    titelSetzen(uName + " · " + b.titel);
    var liste = artikelImUnter(bid, uid);
    var html = krumen([
      { label: "Startseite", href: "#/" },
      { label: b.titel, href: "#/bereich/" + encodeURIComponent(bid) },
      { label: uName }
    ]) + "<h1>" + e(uName) + "</h1>";
    html += '<section class="abschnitt" aria-labelledby="h-art"><div class="abschnitt-kopf"><h2 id="h-art">Artikel</h2><p>' + liste.length + "</p></div>" + artikelZeilen(liste, false) + "</section>";
    app.innerHTML = html;
  }

  function zeigeTag(tag) {
    var liste = zustand.index.artikel.filter(function (a) { return (a.tags || []).indexOf(tag) >= 0; });
    titelSetzen("Thema " + tag);
    var html = krumen([{ label: "Startseite", href: "#/" }, { label: "Thema: " + tag }]) +
      "<h1>Thema: " + e(tag) + "</h1>" +
      '<section class="abschnitt"><div class="abschnitt-kopf"><h2>Artikel</h2><p>' + liste.length + "</p></div>" +
      artikelZeilen(liste, true) + "</section>";
    app.innerHTML = html;
  }

  function zeigeNichtGefunden(text) {
    titelSetzen("Nicht gefunden");
    app.innerHTML = krumen([{ label: "Startseite", href: "#/" }]) + "<h1>" + e(text || "Seite nicht gefunden") + '</h1><p><a href="#/">Zur Startseite</a></p>';
  }

  function zeigeSuche(q) {
    titelSetzen(q ? "Suche: " + q : "Suche");
    var kopf = krumen([{ label: "Startseite", href: "#/" }, { label: "Suche" }]) +
      "<h1>Suche</h1>" +
      '<form class="suche-lang" role="search" id="suche-lang"><label class="sr" for="q-lang">Volltextsuche</label>' +
      '<input id="q-lang" type="search" name="q" value="' + e(q) + '" placeholder="Begriff eingeben" autocomplete="off" /></form>';

    var treffer = [];
    var begriff = (q || "").trim().toLowerCase();
    if (begriff) {
      var teile = begriff.split(/\s+/);
      treffer = zustand.index.artikel.filter(function (a) {
        var heu = (a.titel + " " + (a.kurzfassung || "") + " " + (a.text || "") + " " + (a.tags || []).join(" ")).toLowerCase();
        return teile.every(function (t) { return heu.indexOf(t) >= 0; });
      });
    }

    var inhalt;
    if (!begriff) {
      inhalt = '<p class="hinweis">Begriff eingeben, um Titel, Kurzfassungen, Artikeltexte und Themen zu durchsuchen.</p>';
    } else if (!treffer.length) {
      inhalt = '<p class="hinweis">Keine Treffer für „' + e(q) + '“.</p>';
    } else {
      inhalt = '<div class="abschnitt-kopf"><h2>' + treffer.length + (treffer.length === 1 ? " Treffer" : " Treffer") + "</h2></div><ul class=\"liste\">" +
        treffer.map(function (a) {
          var text = a.text || "";
          var pos = text.toLowerCase().indexOf(teile[0]);
          var schnipsel = "";
          if (pos >= 0) {
            var von = Math.max(0, pos - 90);
            var bis = Math.min(text.length, pos + 130);
            schnipsel = (von > 0 ? "… " : "") + text.slice(von, bis) + (bis < text.length ? " …" : "");
          }
          return '<li><a class="zeile" href="#/artikel/' + encodeURIComponent(a.slug) + '">' +
            '<span class="zeile-titel">' + hervor(a.titel, q) + "</span>" +
            '<span class="zeile-text">' + e(a.kurzfassung) + "</span>" +
            (schnipsel ? '<span class="zeile-meta">' + hervor(schnipsel, q) + "</span>" : "") +
            "</a></li>";
        }).join("") + "</ul>";
    }

    app.innerHTML = kopf + inhalt;
    var form = document.getElementById("suche-lang");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var v = document.getElementById("q-lang").value.trim();
        location.hash = v ? "#/suche?q=" + encodeURIComponent(v) : "#/suche";
      });
    }
  }

  function hervor(text, q) {
    if (!q) return e(text);
    var stelle = String(text).toLowerCase().indexOf(String(q).toLowerCase());
    if (stelle < 0) return e(text);
    return e(text.slice(0, stelle)) + "<mark>" + e(text.slice(stelle, stelle + q.length)) + "</mark>" + e(text.slice(stelle + q.length));
  }

  /* ---------- Artikel ---------- */

  function frontmatter(roh) {
    var m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(roh);
    if (!m) return [{}, roh];
    var fm = {};
    try {
      if (window.jsyaml) fm = window.jsyaml.load(m[1]) || {};
    } catch (err) { fm = {}; }
    return [fm, roh.slice(m[0].length)];
  }

  function wikiLinks(text) {
    return text.replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, function (gesamt, ziel, label) {
      var slug = String(ziel).trim();
      var anzeige = String(label || ziel).trim();
      if (zustand.slugs.has(slug)) {
        return '<a class="wikilink" href="#/artikel/' + encodeURIComponent(slug) + '">' + e(anzeige) + "</a>";
      }
      return '<span class="wikilink fehlt">' + e(anzeige) + "</span>";
    });
  }

  function markdown(text) {
    if (!window.marked) return "<p>" + e(text) + "</p>";
    return window.marked.parse(wikiLinks(text), { gfm: true, headerIds: false, mangle: false });
  }

  function verlinkeUrls(wurzel) {
    var lauf = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (p && p.closest("a, code, pre")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var knoten = [];
    while (lauf.nextNode()) knoten.push(lauf.currentNode);
    knoten.forEach(function (n) {
      var txt = n.nodeValue;
      if (!txt || txt.indexOf("http") < 0) return;
      var re = /https?:\/\/[^\s<]+/g;
      var treffer = txt.match(re);
      if (!treffer) return;
      var fragment = document.createDocumentFragment();
      var rest = txt;
      treffer.forEach(function (url) {
        var idx = rest.indexOf(url);
        if (idx < 0) return;
        var sauber = url.replace(/[.,;:)\]]+$/, "");
        fragment.appendChild(document.createTextNode(rest.slice(0, idx)));
        var a = document.createElement("a");
        a.href = sauber; a.textContent = sauber;
        a.target = "_blank"; a.rel = "noopener";
        fragment.appendChild(a);
        var nach = url.slice(sauber.length);
        if (nach) fragment.appendChild(document.createTextNode(nach));
        rest = rest.slice(idx + url.length);
      });
      if (rest) fragment.appendChild(document.createTextNode(rest));
      n.parentNode.replaceChild(fragment, n);
    });
  }

  function zeigeArtikel(slug) {
    var eintrag = zustand.index.artikel.filter(function (a) { return a.slug === slug; })[0];
    if (!eintrag) return zeigeNichtGefunden("Artikel nicht gefunden");
    titelSetzen(eintrag.titel);

    var bName = bereichName(eintrag.bereich);
    var uName = unterName(eintrag.bereich, eintrag.unterbereich);
    var krumenHtml = krumen([
      { label: "Startseite", href: "#/" },
      { label: bName, href: "#/bereich/" + encodeURIComponent(eintrag.bereich) },
      { label: uName, href: "#/bereich/" + encodeURIComponent(eintrag.bereich) + "/" + encodeURIComponent(eintrag.unterbereich) },
      { label: eintrag.titel }
    ]);

    var meta = [];
    if (eintrag.status) meta.push(statusPille(eintrag.status));
    if (eintrag.zuletzt_geprueft) meta.push("<span>Zuletzt geprüft: " + e(datumText(eintrag.zuletzt_geprueft)) + "</span>");

    app.innerHTML = krumenHtml +
      '<article><div class="artikel-kopf"><h1>' + e(eintrag.titel) + "</h1>" +
      '<div class="meta-reihe">' + meta.join("") + "</div></div>" +
      '<div class="kurzfassung"><p>' + e(eintrag.kurzfassung) + "</p></div>" +
      '<div class="prose" id="artikel-text"><p class="lade">Artikel wird geladen …</p></div>' +
      (eintrag.tags && eintrag.tags.length ? '<div class="abschnitt">' + tagLinks(eintrag.tags) + "</div>" : "") +
      "</article>";

    var token = zustand.token;
    hole(eintrag.pfad).then(function (a) { return a.text(); }).then(function (roh) {
      if (token !== zustand.token) return;
      var teile = frontmatter(roh);
      var ziel = document.getElementById("artikel-text");
      if (!ziel) return;
      ziel.innerHTML = markdown(teile[1] || "");
      verlinkeUrls(ziel);
      ziel.querySelectorAll('a[href^="http"]').forEach(function (a) {
        a.target = "_blank";
        a.rel = "noopener";
      });
    }).catch(function () {
      if (token !== zustand.token) return;
      var ziel = document.getElementById("artikel-text");
      if (ziel) ziel.innerHTML = '<p class="hinweis">Der Artikeltext konnte nicht geladen werden. <a href="' + e(location.hash) + '">Erneut versuchen</a></p>';
    });
  }

  /* ---------- Router ---------- */

  function route() {
    if (!zustand.index || !zustand.struktur) return;
    zustand.token++;
    var roh = location.hash.replace(/^#/, "") || "/";
    var frage = "";
    var qPos = roh.indexOf("?");
    if (qPos >= 0) { frage = roh.slice(qPos + 1); roh = roh.slice(0, qPos); }
    var seg = roh.split("/").filter(Boolean).map(function (s) { return decodeURIComponent(s); });
    var kurz = document.getElementById("q-kurz");

    if (!seg.length) {
      if (kurz) kurz.value = "";
      zeigeStart();
    } else if (seg[0] === "artikel" && seg[1]) {
      zeigeArtikel(seg[1]);
    } else if (seg[0] === "bereich" && seg[1] && seg[2]) {
      zeigeUnterbereich(seg[1], seg[2]);
    } else if (seg[0] === "bereich" && seg[1]) {
      zeigeBereich(seg[1]);
    } else if (seg[0] === "tag" && seg[1]) {
      zeigeTag(seg[1]);
    } else if (seg[0] === "suche") {
      var q = new URLSearchParams(frage).get("q") || "";
      if (kurz) kurz.value = q;
      zeigeSuche(q);
    } else {
      zeigeNichtGefunden();
    }
    window.scrollTo(0, 0);
  }

  /* ---------- Start ---------- */

  function fehlerAnsicht(nachricht) {
    app.innerHTML = "<h1>Inhalte konnten nicht geladen werden</h1>" +
      '<p class="hinweis">' + e(nachricht) + "</p>" +
      '<p><button class="thema" id="erneut" type="button">Erneut versuchen</button></p>';
    var b = document.getElementById("erneut");
    if (b) b.addEventListener("click", function () { lade(); });
  }

  function lade() {
    app.innerHTML = '<p class="lade">Inhalte werden geladen …</p>';
    Promise.all([hole("wissen/_struktur.json").then(function (a) { return a.json(); }),
                 hole("wissen/_index.json").then(function (a) { return a.json(); })])
      .then(function (ergebnis) {
        zustand.struktur = ergebnis[0];
        zustand.index = ergebnis[1];
        zustand.bereiche = new Map((zustand.struktur.bereiche || []).map(function (b) { return [b.id, b]; }));
        zustand.slugs = new Set((zustand.index.artikel || []).map(function (a) { return a.slug; }));
        route();
      })
      .catch(function (err) {
        fehlerAnsicht("Die Dateien aus dem Repository sind nicht erreichbar (" + err.message + ").");
      });
  }

  var themaKnopf = document.getElementById("thema");
  if (themaKnopf) {
    themaKnopf.setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark" ? "true" : "false");
    themaKnopf.addEventListener("click", function () {
      var neu = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = neu;
      themaKnopf.setAttribute("aria-pressed", neu === "dark" ? "true" : "false");
    });
  }

  var kurzForm = document.getElementById("suche-kurz");
  if (kurzForm) {
    kurzForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = document.getElementById("q-kurz").value.trim();
      location.hash = v ? "#/suche?q=" + encodeURIComponent(v) : "#/";
    });
  }

  window.addEventListener("hashchange", route);
  lade();
})();
