(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LANES = ["jungle", "exp", "mid", "gold", "roam"];
  var LANE_LABEL = { jungle: "Jungle", exp: "EXP", mid: "Mid", gold: "Gold", roam: "Roam" };
  var HERO_BY_NAME = {};
  window.HEROES.forEach(function (h) { HERO_BY_NAME[h.name] = h; });

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // bilingual inline text
  function bi(en, id) { return '<span class="en">' + esc(en) + '</span><span class="id">' + esc(id) + "</span>"; }
  function lang() { return document.documentElement.getAttribute("data-lang"); }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      if (val === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }

  /* ---------------- hero tokens (original monograms; optional user images) ---------------- */
  var ROLE_COL = { Tank: "#5aa9ff", Fighter: "#ff8a4c", Assassin: "#4fd1a1", Mage: "#c08bff", Marksman: "#f4c04e", Support: "#ff7ab8" };
  function initials(name) {
    var parts = String(name).split(/[\s.\-']+/).filter(Boolean);
    if (parts.length > 1) return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    return name.charAt(0).toUpperCase() + name.charAt(1).toLowerCase();
  }
  function ava(name, cls) {
    var h = HERO_BY_NAME[name], img = (window.HERO_IMAGES || {})[name];
    var c = (h && ROLE_COL[h.roles[0]]) || "#9dbdb2";
    var c2 = (h && h.roles[1] && ROLE_COL[h.roles[1]]) || c;
    return '<span class="ava' + (cls ? " " + cls : "") + (img ? " has-img" : "") + '" style="--c:' + c + ";--c2:" + c2 + '" title="' + esc(name + (h ? " · " + h.roles.join("/") : "")) + '" aria-hidden="true">' +
      (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : "<b>" + esc(initials(name)) + "</b>") + "</span>";
  }
  function avaLegend() {
    return '<div class="ava-legend">' + Object.keys(ROLE_COL).map(function (k) {
      return '<span><i style="background:' + ROLE_COL[k] + '"></i>' + k + "</span>";
    }).join("") + '<span class="muted">' + bi("Token colour = main role / second role", "Warna token = role utama / role kedua") + "</span></div>";
  }

  /* ---------------- language ---------------- */
  function setLang(l) {
    document.documentElement.setAttribute("data-lang", l);
    document.documentElement.setAttribute("lang", l);
    $$(".lang-toggle button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === l); });
    store("ml101-lang", l);
    renderQuiz(); // quiz renders text directly
  }
  $$(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  /* ---------------- router ---------------- */
  var PAGES = ["home", "basics", "roles", "macro", "draft", "comps", "decisions", "improve", "tierlist", "draftsim", "counters", "quiz", "timers", "items", "tactics"];
  function route() {
    var h = (location.hash || "#home").slice(1);
    var sub = null;
    if (/^roles-(jungle|mid|roam|exp|gold)$/.test(h)) { sub = h.slice(6); h = "roles"; }
    if (PAGES.indexOf(h) < 0) h = "home";
    if (sub) { var tb = $('[data-tabs="roles"] [data-tab="' + sub + '"]'); if (tb) tb.click(); }
    $$(".page").forEach(function (p) { p.classList.toggle("active", p.id === "page-" + h); });
    $$("#nav a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + h); });
    $("#nav").classList.remove("open");
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  $("#menuBtn").addEventListener("click", function () { $("#nav").classList.toggle("open"); });

  /* ---------------- generic tabs ---------------- */
  $$("[data-tabs]").forEach(function (group) {
    var name = group.dataset.tabs;
    $$("button", group).forEach(function (btn) {
      btn.addEventListener("click", function () {
        $$("button", group).forEach(function (b) { b.classList.toggle("on", b === btn); });
        $$('[data-panel^="' + name + ':"]').forEach(function (p) {
          p.classList.toggle("on", p.dataset.panel === name + ":" + btn.dataset.tab);
        });
      });
    });
  });

  /* ---------------- tier list ---------------- */
  var TL = window.TIERLIST;
  var TL_KEY = "ml101-tierlist-" + TL.updated;
  var tierData = store(TL_KEY) || JSON.parse(JSON.stringify(TL.lists));
  var tierView = "ranked", tierLane = "jungle", editing = false;

  function metaNote() {
    return "<b>" + bi("Meta snapshot: ", "Snapshot meta: ") + "</b>" +
      bi("updated " + TL.updated + ", patch " + TL.patch + ". ", "diperbarui " + TL.updated + ", patch " + TL.patch + ". ") +
      bi(TL.nextChange.en, TL.nextChange.id);
  }
  $("#homeMetaNote").innerHTML = bi("Ranked S-tier per lane · patch " + TL.patch.split(" ")[0] + " · updated " + TL.updated + ". ", "S-tier ranked per lane · patch " + TL.patch.split(" ")[0] + " · diperbarui " + TL.updated + ". ") +
    bi(TL.nextChange.en, TL.nextChange.id);
  function renderMetaRow() {
    $("#metaRow").innerHTML = LANES.map(function (l) {
      var s = (tierData.ranked[l].S || []);
      var top = s[0] ? s[0].hero : "—";
      var rest = s.slice(1).map(function (e) { return e.hero; }).join(", ");
      return '<a class="meta-cell" href="#tierlist"><span class="lane ' + l + '">' + LANE_LABEL[l] + '</span><span class="hero">' + (s[0] ? ava(top, "md") : "") + esc(top) + "</span>" +
        (rest ? "<small>+ " + esc(rest) + "</small>" : "") + "</a>";
    }).join("");
  }
  $("#tierMeta").innerHTML = metaNote() + (store(TL_KEY) ? "<br><b>" + bi("You are viewing your locally edited version.", "Kamu melihat versi yang kamu edit sendiri (lokal).") + "</b>" : "");
  $("#tierMethod").innerHTML = bi(TL.method.en, TL.method.id);
  $("#tierSources").innerHTML = TL.sources.map(function (s) {
    return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a></li>";
  }).join("");

  function heroChip(entry, tier, i) {
    var basis = (entry.basis || "").split("").map(function (b) { return '<span class="basis ' + b + '">' + b + "</span>"; }).join("");
    var html = '<div class="hero-chip">' + ava(entry.hero, "lg") + '<div class="hc-body"><div class="name">' + esc(entry.hero) + " " + basis + "</div>";
    if (entry.en || entry.id) html += '<div class="note">' + bi(entry.en || "", entry.id || entry.en || "") + "</div>";
    if (editing) {
      html += '<div class="edit-row"><select data-move="' + tier + ":" + i + '">' +
        ["S", "A", "B", "C"].map(function (t) { return "<option" + (t === tier ? " selected" : "") + ">" + t + "</option>"; }).join("") +
        '</select><button class="btn danger" data-del="' + tier + ":" + i + '">✕</button></div>';
    }
    return html + "</div></div>";
  }

  function renderTier() {
    var list = tierData[tierView][tierLane];
    var rows = "";
    ["S", "A", "B", "C"].forEach(function (t) {
      var arr = list[t] || [];
      if (!arr.length && !editing) return;
      rows += '<div class="tier-row" data-tier="' + t + '"><div class="tier-label">' + t + '</div><div class="tier-heroes">' +
        (arr.length ? arr.map(function (e, i) { return heroChip(e, t, i); }).join("") : '<span class="muted">—</span>') +
        "</div></div>";
    });
    $("#tierRows").innerHTML = avaLegend() + rows;
    $("#proBans").innerHTML = tierView === "pro" && TL.proBans ?
      '<div class="card"><h3>' + bi("Pro ban priority (all lanes)", "Prioritas ban pro (semua lane)") + '</h3><div class="ban-strip">' +
      TL.proBans.map(function (b) { return '<div class="hero-chip">' + ava(b.hero, "lg ban") + '<div class="hc-body"><div class="name">' + esc(b.hero) + '</div><div class="note">' + bi(b.en, b.id) + "</div></div></div>"; }).join("") +
      "</div></div>" : "";
    $("#tierEditor").hidden = !editing;
    renderRolePicks();
    renderMetaRow();
  }

  $$("#tierViewTabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      tierView = b.dataset.view;
      $$("#tierViewTabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
      renderTier();
    });
  });
  $$("#tierLaneTabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      tierLane = b.dataset.lane;
      $$("#tierLaneTabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
      renderTier();
    });
  });
  $("#tierEditBtn").addEventListener("click", function () { editing = !editing; renderTier(); });

  function saveTier() {
    store(TL_KEY, tierData);
    $("#tierMeta").innerHTML = metaNote() + "<br><b>" + bi("You are viewing your locally edited version.", "Kamu melihat versi yang kamu edit sendiri (lokal).") + "</b>";
  }
  $("#tierRows").addEventListener("change", function (e) {
    var sel = e.target.closest("[data-move]");
    if (!sel) return;
    var p = sel.dataset.move.split(":"), list = tierData[tierView][tierLane];
    var item = list[p[0]].splice(+p[1], 1)[0];
    (list[sel.value] = list[sel.value] || []).push(item);
    saveTier(); renderTier();
  });
  $("#tierRows").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-del]");
    if (!btn) return;
    var p = btn.dataset.del.split(":");
    tierData[tierView][tierLane][p[0]].splice(+p[1], 1);
    saveTier(); renderTier();
  });
  $("#addHeroSelect").innerHTML = window.HEROES.map(function (h) { return "<option>" + esc(h.name) + "</option>"; }).join("");
  $("#addHeroBtn").addEventListener("click", function () {
    var name = $("#addHeroSelect").value, t = $("#addHeroTier").value, list = tierData[tierView][tierLane];
    var exists = ["S", "A", "B", "C"].some(function (k) { return (list[k] || []).some(function (e) { return e.hero === name; }); });
    $("#editorMsg").innerHTML = exists ? bi(name + " is already in this lane.", name + " sudah ada di lane ini.") : "";
    if (exists) return;
    (list[t] = list[t] || []).push({ hero: name, basis: "E", en: "", id: "" });
    saveTier(); renderTier();
  });
  $("#exportBtn").addEventListener("click", function () {
    var box = $("#exportBox");
    box.hidden = false;
    box.value = "lists: " + JSON.stringify(tierData, null, 2);
    box.select();
  });
  var resetArmed = false;
  $("#resetBtn").addEventListener("click", function () {
    if (!resetArmed) {
      resetArmed = true;
      $("#editorMsg").innerHTML = bi("Click Reset again to discard all local changes.", "Klik Reset lagi untuk menghapus semua perubahan lokal.");
      setTimeout(function () { resetArmed = false; }, 4000);
      return;
    }
    resetArmed = false;
    $("#editorMsg").innerHTML = "";
    store(TL_KEY, null);
    tierData = JSON.parse(JSON.stringify(TL.lists));
    $("#tierMeta").innerHTML = metaNote();
    renderTier();
  });

  function tierOf(lane, name) {
    var list = tierData.ranked[lane] || {};
    for (var t in list) { if (list[t].some(function (e) { return e.hero === name; })) return t; }
    return null;
  }

  function renderRolePicks() {
    $$("[data-rolepicks]").forEach(function (el) {
      var lane = el.dataset.rolepicks, list = tierData.ranked[lane];
      var html = ["S", "A"].map(function (t) {
        var arr = list[t] || [];
        if (!arr.length) return "";
        return '<div class="pick-row"><b class="pick-tier t' + t + '">' + t + "</b>" + arr.map(function (e) { return '<span class="pick">' + ava(e.hero, "md") + esc(e.hero) + "</span>"; }).join("") + "</div>";
      }).join("");
      el.innerHTML = html + '<p class="muted">' + bi("Ranked view, patch " + TL.patch + ". ", "Tampilan ranked, patch " + TL.patch + ". ") +
        '<a href="#tierlist">' + bi("Full tier list →", "Tier list lengkap →") + "</a></p>";
    });
  }

  /* ---------------- draft simulator ---------------- */
  var FORMATS = {
    tournament: [
      ["B", "ban"], ["R", "ban"], ["B", "ban"], ["R", "ban"], ["B", "ban"], ["R", "ban"],
      ["B", "pick"], ["R", "pick"], ["R", "pick"], ["B", "pick"], ["B", "pick"], ["R", "pick"],
      ["R", "ban"], ["B", "ban"], ["R", "ban"], ["B", "ban"],
      ["R", "pick"], ["B", "pick"], ["B", "pick"], ["R", "pick"]
    ],
    ranked: [
      ["B", "ban"], ["R", "ban"], ["B", "ban"], ["R", "ban"], ["B", "ban"], ["R", "ban"], ["B", "ban"], ["R", "ban"], ["B", "ban"], ["R", "ban"],
      ["B", "pick"], ["R", "pick"], ["R", "pick"], ["B", "pick"], ["B", "pick"], ["R", "pick"], ["R", "pick"], ["B", "pick"], ["B", "pick"], ["R", "pick"]
    ]
  };
  var draft = { format: "tournament", steps: [] };

  var DASHERS = ["Fanny", "Ling", "Lancelot", "Gusion", "Hayabusa", "Freya", "Harith", "Benedetta", "Nolan", "Joy", "Hirara", "Aamon", "Helcurt", "Paquito", "Suyou", "Arlott"];
  var ANTI_DASH = ["Minsitthar", "Khufra", "Phoveus", "Kaja", "Saber", "Franco", "Valir", "Chou"];
  var HEAVY_CC = ["Atlas", "Tigreal", "Khufra", "Franco", "Minotaur", "Lolita", "Johnson", "Belerick", "Kaja", "Grock"];
  var CC_ANSWER = ["Diggie"];
  var HEALERS = ["Estes", "Floryn", "Rafaela", "Angela", "Minotaur"];
  var ANTI_HEAL_HEROES = ["Baxia"];

  function teamOf(side) {
    var bans = [], picks = [];
    var fmt = FORMATS[draft.format];
    draft.steps.forEach(function (name, i) {
      if (fmt[i][0] !== side) return;
      (fmt[i][1] === "ban" ? bans : picks).push(name);
    });
    return { bans: bans, picks: picks };
  }

  function assignLanes(picks) {
    // backtracking: find a lane for each hero, lanes unique
    var heroes = picks.map(function (n) { return HERO_BY_NAME[n]; });
    var used = {}, result = {};
    function go(i) {
      if (i === heroes.length) return true;
      var h = heroes[i];
      for (var j = 0; j < h.lanes.length; j++) {
        var l = h.lanes[j];
        if (!used[l]) { used[l] = true; result[h.name] = l; if (go(i + 1)) return true; used[l] = false; }
      }
      return false;
    }
    return go(0) ? result : null;
  }

  function analyse(side) {
    var me = teamOf(side), enemy = teamOf(side === "B" ? "R" : "B");
    var p = me.picks, out = [];
    if (!p.length) return '<li class="muted">' + bi("No picks yet.", "Belum ada pick.") + "</li>";
    var heroes = p.map(function (n) { return HERO_BY_NAME[n]; });
    var has = function (role) { return heroes.some(function (h) { return h.roles.indexOf(role) >= 0; }); };

    // lanes
    var lanes = assignLanes(p);
    if (lanes) {
      out.push('<li class="good">' + bi("Lanes: ", "Lane: ") + p.map(function (n) { return esc(n) + " → " + LANE_LABEL[lanes[n]]; }).join(", ") + "</li>");
    } else {
      out.push('<li class="warn">' + bi("These heroes overlap on lanes: someone will be off-role.", "Hero-hero ini bertabrakan lane: ada yang main di luar role biasanya.") + "</li>");
    }
    // front line
    if (p.length >= 3 && !has("Tank")) {
      out.push('<li class="warn">' + bi("No tank: who starts fights and absorbs damage?", "Tidak ada tank: siapa yang memulai fight dan menahan damage?") + "</li>");
    } else if (has("Tank")) {
      out.push('<li class="good">' + bi("Has a front line.", "Ada frontline.") + "</li>");
    }
    // damage mix (carries only)
    var carries = heroes.filter(function (h) { return h.roles[0] !== "Tank" && h.roles[0] !== "Support"; });
    var phys = carries.filter(function (h) { return h.dmg === "phys"; }).length;
    var mag = carries.filter(function (h) { return h.dmg === "magic"; }).length;
    if (carries.length >= 3 && (phys === 0 || mag === 0)) {
      out.push('<li class="warn">' + bi("Damage is all " + (phys ? "physical" : "magic") + ": the enemy can stack one defence type.", "Damage semuanya " + (phys ? "physical" : "magic") + ": lawan bisa menumpuk satu jenis defense.") + "</li>");
    } else if (phys && mag) {
      out.push('<li class="good">' + bi("Mixed damage (" + phys + " physical / " + mag + " magic).", "Damage campuran (" + phys + " physical / " + mag + " magic).") + "</li>");
    }
    if (p.length === 5 && !has("Marksman") && !heroes.some(function (h) { return h.lanes[0] === "gold"; })) {
      out.push('<li class="warn">' + bi("No gold-lane carry: turret damage and late-game DPS may be low.", "Tidak ada carry gold lane: damage turret dan DPS late game bisa kurang.") + "</li>");
    }
    // enemy threats
    var enemyDashers = enemy.picks.filter(function (n) { return DASHERS.indexOf(n) >= 0; });
    var myAntiDash = p.filter(function (n) { return ANTI_DASH.indexOf(n) >= 0; });
    if (enemyDashers.length >= 2) {
      out.push('<li class="' + (myAntiDash.length ? "good" : "warn") + '">' +
        bi("Enemy divers: " + enemyDashers.join(", ") + ". ", "Diver lawan: " + enemyDashers.join(", ") + ". ") +
        (myAntiDash.length ? bi("Your answer: " + myAntiDash.join(", ") + ".", "Jawabanmu: " + myAntiDash.join(", ") + ".")
          : bi("Consider Minsitthar, Khufra, Kaja or Saber.", "Pertimbangkan Minsitthar, Khufra, Kaja, atau Saber.")) + "</li>");
    }
    var enemyCC = enemy.picks.filter(function (n) { return HEAVY_CC.indexOf(n) >= 0; });
    if (enemyCC.length >= 2) {
      var ans = p.filter(function (n) { return CC_ANSWER.indexOf(n) >= 0; });
      out.push('<li class="' + (ans.length ? "good" : "warn") + '">' +
        bi("Heavy enemy CC (" + enemyCC.join(", ") + "). ", "CC lawan berat (" + enemyCC.join(", ") + "). ") +
        (ans.length ? bi("Diggie can cleanse it.", "Diggie bisa membersihkannya.") : bi("Consider Diggie or Purify on carries; spread out in fights.", "Pertimbangkan Diggie atau Purify untuk carry; menyebar saat fight.")) + "</li>");
    }
    var enemyHeal = enemy.picks.filter(function (n) { return HEALERS.indexOf(n) >= 0; });
    if (enemyHeal.length) {
      var ah = p.filter(function (n) { return ANTI_HEAL_HEROES.indexOf(n) >= 0; });
      out.push('<li class="' + (ah.length ? "good" : "warn") + '">' +
        bi("Enemy healing (" + enemyHeal.join(", ") + "): ", "Heal lawan (" + enemyHeal.join(", ") + "): ") +
        (ah.length ? bi("Baxia's passive helps; still buy anti-heal.", "Pasif Baxia membantu; tetap beli anti-heal.") : bi("plan anti-heal items.", "siapkan item anti-heal.")) + "</li>");
    }
    // counters & synergy from data
    enemy.picks.forEach(function (en) {
      var c = window.COUNTERS[en];
      if (!c) return;
      c.counters.forEach(function (row) {
        if (p.indexOf(row[0]) >= 0) out.push('<li class="good">' + bi("Your " + row[0] + " counters " + en + ": ", row[0] + " kalian meng-counter " + en + ": ") + bi(row[1], row[2]) + "</li>");
      });
    });
    p.forEach(function (mine) {
      var c = window.COUNTERS[mine];
      if (!c) return;
      c.synergy.forEach(function (row) {
        if (row[0] !== mine && p.indexOf(row[0]) >= 0) out.push('<li class="good">' + bi("Synergy: ", "Sinergi: ") + esc(mine) + " + " + esc(row[0]) + ". " + bi(row[1], row[2]) + "</li>");
      });
      c.counters.forEach(function (row) {
        if (enemy.picks.indexOf(row[0]) >= 0) out.push('<li class="warn">' + bi("Enemy " + row[0] + " counters your " + mine + ": ", row[0] + " lawan meng-counter " + mine + " kalian: ") + bi(row[1], row[2]) + "</li>");
      });
    });
    // tier info
    var strong = p.filter(function (n) { return lanes && tierOf(lanes[n], n) === "S"; });
    if (strong.length) out.push("<li>" + bi("S-tier in their lane (ranked): ", "S-tier di lane-nya (ranked): ") + esc(strong.join(", ")) + "</li>");
    return out.join("");
  }

  function slotHTML(name, kind, current) {
    return '<div class="slot ' + (name ? "filled " : "") + (kind === "ban" && name ? "ban " : "") + (current ? "current" : "") + '">' +
      (name ? '<span class="slot-hero">' + ava(name, kind === "ban" ? "sm ban" : "md") + "<span>" + esc(name) + "</span></span>" : '<small class="muted">' + (kind === "ban" ? "ban" : "pick") + "</small>") + "</div>";
  }

  function renderDraft() {
    var fmt = FORMATS[draft.format];
    var cur = draft.steps.length;
    ["B", "R"].forEach(function (side) {
      var bans = [], picks = [];
      fmt.forEach(function (st, i) {
        if (st[0] !== side) return;
        (st[1] === "ban" ? bans : picks).push(slotHTML(draft.steps[i], st[1], i === cur));
      });
      $(side === "B" ? "#blueBans" : "#redBans").innerHTML = bans.join("");
      $(side === "B" ? "#bluePicks" : "#redPicks").innerHTML = picks.join("");
    });
    if (cur < fmt.length) {
      var st = fmt[cur];
      var sideName = st[0] === "B" ? "Blue" : "Red";
      $("#turnBox").innerHTML = '<div class="muted">' + bi("Step", "Langkah") + " " + (cur + 1) + "/" + fmt.length + '</div><div class="big" style="color:' + (st[0] === "B" ? "var(--mid)" : "var(--tS)") + '">' +
        sideName + " " + (st[1] === "ban" ? "BAN" : "PICK") + '</div><div class="muted">' + bi("Choose a hero below", "Pilih hero di bawah") + "</div>";
    } else {
      $("#turnBox").innerHTML = '<div class="big" style="color:var(--ok)">' + bi("Draft complete", "Draft selesai") + '</div><div class="muted">' + bi("Read the analysis below.", "Baca analisis di bawah.") + "</div>";
    }
    $("#blueAnalysis").innerHTML = analyse("B");
    $("#redAnalysis").innerHTML = analyse("R");
    renderPool();
  }

  function renderPool() {
    var q = $("#poolSearch").value.trim().toLowerCase(), role = $("#poolRole").value, lane = $("#poolLane").value;
    var done = draft.steps.length >= FORMATS[draft.format].length;
    $("#pool").innerHTML = window.HEROES.filter(function (h) {
      return (!q || h.name.toLowerCase().indexOf(q) >= 0) && (!role || h.roles.indexOf(role) >= 0) && (!lane || h.lanes.indexOf(lane) >= 0);
    }).map(function (h) {
      var taken = draft.steps.indexOf(h.name) >= 0;
      return '<button data-hero="' + esc(h.name) + '"' + (taken || done ? " disabled" : "") + ">" + ava(h.name, "md") + '<span class="pn">' + esc(h.name) +
        '<span class="r">' + esc(h.roles.join("/")) + " · " + h.lanes.map(function (l) { return LANE_LABEL[l]; }).join("/") + "</span></span></button>";
    }).join("");
  }

  $("#pool").addEventListener("click", function (e) {
    var b = e.target.closest("[data-hero]");
    if (!b || b.disabled) return;
    draft.steps.push(b.dataset.hero);
    renderDraft();
  });
  ["#poolSearch", "#poolRole", "#poolLane"].forEach(function (s) { $(s).addEventListener("input", renderPool); });
  $("#draftUndo").addEventListener("click", function () { draft.steps.pop(); renderDraft(); });
  $("#draftReset").addEventListener("click", function () { draft.steps = []; renderDraft(); });
  $("#draftFormat").addEventListener("change", function (e) { draft.format = e.target.value; draft.steps = []; renderDraft(); });

  /* ---------------- counters ---------------- */
  var counterNames = Object.keys(window.COUNTERS).sort();
  $("#counterList").innerHTML = window.HEROES.map(function (h) { return '<option value="' + esc(h.name) + '">'; }).join("");
  $("#counterChips").innerHTML = counterNames.map(function (n) { return '<button data-c="' + esc(n) + '">' + ava(n, "sm") + esc(n) + "</button>"; }).join("");

  function listBlock(title, rows) {
    if (!rows || !rows.length) return "";
    return '<div class="card"><h3>' + title + '</h3><ul class="mlist">' + rows.map(function (r) {
      return '<li>' + ava(r[0], "md") + "<div><b>" + esc(r[0]) + "</b><br>" + bi(r[1], r[2]) + "</div></li>";
    }).join("") + "</ul></div>";
  }

  function showCounter(name) {
    $$("#counterChips button").forEach(function (b) { b.classList.toggle("on", b.dataset.c === name); });
    var h = HERO_BY_NAME[name], c = window.COUNTERS[name];
    if (!h) { $("#counterResult").innerHTML = ""; return; }
    var head = '<div class="card counter-head">' + ava(name, "xl") + '<div><h2 style="margin:0">' + esc(name) + "</h2><p class=\"muted\" style=\"margin:4px 0 0\">" + esc(h.roles.join(" / ")) + " · " +
      h.lanes.map(function (l) { return '<span class="lane ' + l + '">' + LANE_LABEL[l] + "</span>"; }).join(" ") + "</p></div></div>";
    // reverse lookup: heroes this hero is listed as a counter for
    var reverse = [];
    counterNames.forEach(function (other) {
      window.COUNTERS[other].counters.forEach(function (r) { if (r[0] === name) reverse.push([other, r[1], r[2]]); });
    });
    if (!c) {
      $("#counterResult").innerHTML = head + (reverse.length ? listBlock(bi("Good against", "Kuat melawan"), reverse) : "") +
        '<div class="callout">' + bi("No detailed entry for this hero yet. Use the universal counters table below, or add an entry in js/counters.js.",
          "Belum ada entri detail untuk hero ini. Pakai tabel counter universal di bawah, atau tambahkan entri di js/counters.js.") + "</div>";
      return;
    }
    var strong = (c.strongVs || []).concat(reverse);
    $("#counterResult").innerHTML = head + '<div class="grid grid-3">' +
      listBlock(bi("Countered by", "Di-counter oleh"), c.counters) +
      listBlock(bi("Strong against", "Kuat melawan"), strong) +
      listBlock(bi("Synergy", "Sinergi"), c.synergy) + "</div>";
  }
  $("#counterChips").addEventListener("click", function (e) {
    var b = e.target.closest("[data-c]");
    if (b) { $("#counterSearch").value = b.dataset.c; showCounter(b.dataset.c); }
  });
  $("#counterSearch").addEventListener("input", function (e) {
    var v = e.target.value.trim().toLowerCase();
    var match = window.HEROES.filter(function (h) { return h.name.toLowerCase() === v; })[0];
    if (match) showCounter(match.name);
  });

  /* ---------------- quiz ---------------- */
  var quiz = null;
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function newQuiz() {
    var role = $("#quizRole").value;
    var qs = window.SCENARIOS.filter(function (s) { return !role || s.role === role || (role !== "all" && s.role === "all"); });
    quiz = {
      items: shuffle(qs.map(function (s) { return { s: s, order: shuffle(s.en.o.map(function (_, i) { return i; })) }; })),
      i: 0, score: 0, answered: null
    };
    renderQuiz();
  }
  function renderQuiz() {
    if (!quiz) return;
    var box = $("#quizBox"), l = lang();
    if (!quiz.items.length) { box.innerHTML = "<p>" + bi("No scenarios for this filter.", "Tidak ada skenario untuk filter ini.") + "</p>"; return; }
    if (quiz.i >= quiz.items.length) {
      box.innerHTML = "<h2 style=\"margin-top:0\">" + bi("Done", "Selesai") + ": " + quiz.score + " / " + quiz.items.length + "</h2><p>" +
        bi("Re-read the explanations for the ones you missed: the reasoning is the skill.", "Baca ulang pembahasan yang salah: cara berpikirnya itulah skill-nya.") +
        '</p><button class="btn primary" id="quizAgain">' + bi("Again", "Ulangi") + "</button>";
      $("#quizAgain").onclick = newQuiz;
      return;
    }
    var it = quiz.items[quiz.i], s = it.s, t = s[l] || s.en;
    var html = '<div class="progress"><div style="width:' + (quiz.i / quiz.items.length * 100) + '%"></div></div>' +
      '<p class="muted">' + (quiz.i + 1) + " / " + quiz.items.length + " · " + (s.role === "all" ? "General" : LANE_LABEL[s.role]) +
      " · " + bi("Score", "Skor") + ": " + quiz.score + '</p><p class="quiz-q">' + esc(t.q) + '</p><div class="quiz-opts">';
    it.order.forEach(function (oi) {
      var cls = "";
      if (quiz.answered !== null) {
        if (oi === s.answer) cls = "right"; else if (oi === quiz.answered) cls = "wrong";
      }
      html += '<button data-o="' + oi + '" class="' + cls + '"' + (quiz.answered !== null ? " disabled" : "") + ">" + esc(t.o[oi]) + "</button>";
    });
    html += "</div>";
    if (quiz.answered !== null) {
      html += '<div class="callout ' + (quiz.answered === s.answer ? "ok" : "warn") + '"><b>' +
        (quiz.answered === s.answer ? bi("Correct. ", "Benar. ") : bi("Not quite. ", "Kurang tepat. ")) + "</b>" + esc(t.e) + "</div>" +
        '<button class="btn primary" id="quizNext">' + bi("Next →", "Lanjut →") + "</button>";
    }
    box.innerHTML = html;
    $$("[data-o]", box).forEach(function (b) {
      b.onclick = function () {
        quiz.answered = +b.dataset.o;
        if (quiz.answered === s.answer) quiz.score++;
        renderQuiz();
      };
    });
    var nx = $("#quizNext");
    if (nx) nx.onclick = function () { quiz.i++; quiz.answered = null; renderQuiz(); };
  }
  $("#quizRole").addEventListener("change", newQuiz);

  /* ---------------- timers ---------------- */
  var clock = { base: 0, startedAt: null };
  function now() { return clock.base + (clock.startedAt ? (Date.now() - clock.startedAt) / 1000 : 0); }
  function fmt(sec) {
    sec = Math.max(0, Math.round(sec));
    return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
  }
  var TIMERS = [
    { key: "turtle", en: "Turtle", id: "Turtle", first: 120, respawn: 120, note: ["First 2:00 (consistent). Respawn ~2 min (most sources).", "Pertama 2:00 (konsisten). Respawn ~2 menit (kebanyakan sumber)."] },
    { key: "lord", en: "Lord", id: "Lord", first: 480, respawn: 180, note: ["First 8:00 (consistent). Respawn ~3 min (reported).", "Pertama 8:00 (konsisten). Respawn ~3 menit (dilaporkan)."] },
    { key: "myBlue", en: "Our Blue buff", id: "Blue buff kita", first: 0, respawn: 90, note: ["Respawn default is a placeholder: check in-game and edit.", "Default respawn hanya placeholder: cek di game lalu ubah."] },
    { key: "myRed", en: "Our Red buff", id: "Red buff kita", first: 0, respawn: 90, note: ["Respawn default is a placeholder: check in-game and edit.", "Default respawn hanya placeholder: cek di game lalu ubah."] },
    { key: "enBlue", en: "Enemy Blue buff", id: "Blue buff lawan", first: 0, respawn: 90, note: ["Track when you see it taken.", "Lacak saat kamu lihat diambil."] },
    { key: "enRed", en: "Enemy Red buff", id: "Red buff lawan", first: 0, respawn: 90, note: ["Track when you see it taken.", "Lacak saat kamu lihat diambil."] }
  ];
  var saved = store("ml101-respawns") || {};
  TIMERS.forEach(function (t) { if (saved[t.key]) t.respawn = saved[t.key]; t.killedAt = null; });

  $("#timerGrid").innerHTML = TIMERS.map(function (t) {
    return '<div class="timer" data-t="' + t.key + '"><div><b>' + bi(t.en, t.id) + '</b></div><div class="clock">--:--</div>' +
      '<div class="muted" data-status style="font-size:.85rem"></div>' +
      '<div class="row" style="margin:8px 0"><button class="btn primary" data-kill>' + bi("Killed", "Mati") + '</button><button class="btn" data-clear>' + bi("Clear", "Hapus") + "</button></div>" +
      "<label>" + bi("Respawn (s)", "Respawn (detik)") + ' <input type="number" min="10" step="5" value="' + t.respawn + '" data-respawn></label>' +
      '<div class="muted" style="font-size:.78rem;margin-top:6px">' + bi(t.note[0], t.note[1]) + "</div></div>";
  }).join("");

  function tickTimers() {
    var n = now();
    $("#gameClock").textContent = fmt(n);
    TIMERS.forEach(function (t) {
      var el = $('[data-t="' + t.key + '"]'), clk = $(".clock", el), st = $("[data-status]", el);
      var due = t.killedAt !== null ? t.killedAt + t.respawn : t.first;
      var left = due - n;
      el.classList.toggle("ready", left <= 0);
      el.classList.toggle("soon", left > 0 && left <= 30);
      if (left <= 0) { clk.textContent = "UP"; st.innerHTML = bi("Alive / available", "Ada / tersedia"); }
      else { clk.textContent = fmt(left); st.innerHTML = bi("Spawns at ", "Muncul jam ") + fmt(due); }
    });
  }
  $("#timerGrid").addEventListener("click", function (e) {
    var card = e.target.closest("[data-t]");
    if (!card) return;
    var t = TIMERS.filter(function (x) { return x.key === card.dataset.t; })[0];
    if (e.target.closest("[data-kill]")) t.killedAt = now();
    if (e.target.closest("[data-clear]")) t.killedAt = null;
    tickTimers();
  });
  $("#timerGrid").addEventListener("change", function (e) {
    if (!e.target.matches("[data-respawn]")) return;
    var card = e.target.closest("[data-t]");
    var t = TIMERS.filter(function (x) { return x.key === card.dataset.t; })[0];
    t.respawn = Math.max(10, +e.target.value || t.respawn);
    saved[t.key] = t.respawn; store("ml101-respawns", saved);
    tickTimers();
  });
  $("#clockStart").onclick = function () { if (!clock.startedAt) clock.startedAt = Date.now(); };
  $("#clockPause").onclick = function () { clock.base = now(); clock.startedAt = null; tickTimers(); };
  $("#clockPlus").onclick = function () { clock.base += 10; tickTimers(); };
  $("#clockMinus").onclick = function () { clock.base = Math.max(0, clock.base - 10); tickTimers(); };
  $("#clockReset").onclick = function () {
    clock.base = 0; clock.startedAt = null;
    TIMERS.forEach(function (t) { t.killedAt = null; });
    tickTimers();
  };
  setInterval(tickTimers, 250);

  /* ---------------- maps ---------------- */
  function mapSVG(opts, label) {
    return '<svg viewBox="0 0 1000 1000" class="mlmap" role="img" aria-label="' + esc(label) + '">' + window.MLMap.svg(opts) + "</svg>";
  }
  if ($("#homeMap")) $("#homeMap").innerHTML = mapSVG({ hotspots: true, minions: true }, "Map overview: tap a lane to open its role guide");

  var SPOTS = {
    "lane-exp": [["EXP lane", "Solo lane for fighters and tanks; both EXP laners meet here. Hold the wave alone and be ready for the first Turtle, whose pit is on this side of the river."],
      ["EXP lane", "Lane solo untuk fighter dan tank; kedua EXP laner bertemu di sini. Tahan wave sendirian dan siap untuk Turtle pertama, pit-nya di sisi river ini."], "#roles-exp"],
    "lane-mid": [["Mid lane", "Shortest lane, between both jungles. Mages clear the wave fast, then rotate to whichever side has the next fight or objective."],
      ["Mid lane", "Lane terpendek, di antara kedua jungle. Mage clear wave dengan cepat, lalu rotasi ke sisi yang punya fight atau objektif berikutnya."], "#roles-mid"],
    "lane-gold": [["Gold lane", "The marksman's farm lane; both Gold laners meet here. Stay alive, farm, and hit turrets when the enemy roamer shows up elsewhere."],
      ["Gold lane", "Lane farm marksman; kedua Gold laner bertemu di sini. Tetap hidup, farm, dan pukul turret saat roamer lawan terlihat di tempat lain."], "#roles-gold"],
    river: [["River", "Splits the map in half. Both objective pits and the river creeps sit in it. Whoever controls the river before a spawn usually gets the objective."],
      ["River", "Membelah map jadi dua. Kedua pit objektif dan creep river ada di sini. Yang menguasai river sebelum spawn biasanya mendapat objektifnya."]],
    turtle: [["Turtle", "First spawn 2:00 in the EXP-side pit. Team gold + EXP and a shield. Jungler, roamer and mid should be there before it spawns."],
      ["Turtle", "Spawn pertama 2:00 di pit sisi EXP. Gold + EXP tim dan shield. Jungler, roamer, dan mid sebaiknya sudah di sana sebelum spawn."]],
    lord: [["Lord", "Spawns 8:00. Pushes a lane for the team that kills it. Late game: Lord + a won fight usually ends the game."],
      ["Lord", "Spawn 8:00. Mendorong lane untuk tim yang membunuhnya. Late game: Lord + menang fight biasanya mengakhiri game."]],
    crab: [["Lithowanderer", "Small river creep worth gold/EXP; a reason to fight for river control early. Its exact reward changes by patch."],
      ["Lithowanderer", "Creep kecil di river yang memberi gold/EXP; alasan untuk berebut kontrol river di awal. Hadiah persisnya berubah tiap patch."]],
    buff: [["Buff camps", "Each jungle has two buffs, orange (red buff) and purple (blue buff). The jungler's route starts at one of them. Stealing the enemy's buff slows their jungler."],
      ["Camp buff", "Tiap jungle punya dua buff, oranye (red buff) dan ungu (blue buff). Rute jungler dimulai dari salah satunya. Mencuri buff lawan memperlambat jungler mereka."]],
    camp: [["Small camps", "Extra gold and EXP for the jungler between buffs. Laners and roamers should leave them to the jungler early on."],
      ["Camp kecil", "Gold dan EXP tambahan untuk jungler di antara buff. Laner dan roamer sebaiknya tidak mengambilnya di awal game."]],
    turret: [["Turrets", "Three per lane: outer, inner and base turret. Outer turrets are the early goals; each one you take opens that part of the enemy jungle."],
      ["Turret", "Tiga per lane: outer, inner, dan base turret. Outer turret adalah target awal; setiap turret yang diambil membuka bagian jungle lawan itu."]],
    "base-blue": [["Your base", "Respawn point and healing fountain. Defend here only when you cannot win anywhere else."],
      ["Base kita", "Titik respawn dan fountain penyembuh. Bertahan di sini hanya kalau tidak bisa menang di tempat lain."]],
    "base-red": [["Enemy base", "Destroy the enemy crystal to win. You must break through at least one lane's turrets to reach it."],
      ["Base lawan", "Hancurkan crystal lawan untuk menang. Kamu harus menembus turret minimal satu lane untuk mencapainya."]]
  };
  function spotInfo(key) {
    var s = SPOTS[key];
    if (!s) return;
    $("#basicsMapInfo").innerHTML = '<h3>' + bi(s[0][0], s[1][0]) + "</h3><p>" + bi(s[0][1], s[1][1]) + "</p>" +
      (s[2] ? '<p><a href="' + s[2] + '">' + bi("Open the role guide →", "Buka panduan role →") + "</a></p>" : "") +
      '<div class="spot-list">' + Object.keys(SPOTS).map(function (k) {
        return '<button data-spotbtn="' + k + '" class="' + (k === key ? "on" : "") + '">' + bi(SPOTS[k][0][0], SPOTS[k][1][0]) + "</button>";
      }).join("") + "</div>" +
      '<p class="muted small">' + bi("Lanes, pits and spawn times are verified; jungle camp positions are approximate.", "Lane, pit, dan waktu spawn sudah dicek; posisi camp jungle perkiraan.") + "</p>";
    $$("#basicsMap [data-spot]").forEach(function (g) { g.classList.toggle("spot-on", g.dataset.spot === key); });
  }
  if ($("#basicsMap")) {
    $("#basicsMap").innerHTML = mapSVG({ labels: true }, "Interactive map: tap a lane, pit, camp or turret");
    $("#basicsMap").addEventListener("click", function (e) {
      var g = e.target.closest("[data-spot]");
      if (g) spotInfo(g.dataset.spot);
    });
    $("#basicsMapInfo").addEventListener("click", function (e) {
      var b = e.target.closest("[data-spotbtn]");
      if (b) spotInfo(b.dataset.spotbtn);
    });
    spotInfo("turtle");
  }

  /* ---------------- playbooks & tactics board ---------------- */
  $$(".pb-mount").forEach(function (el) {
    var ids = el.dataset.pb === "all" ? null : el.dataset.pb.split(",");
    window.Playbook.mount(el, { ids: ids, focus: el.dataset.focus || null });
  });
  if ($("#freeBoard")) window.Board.mount($("#freeBoard"));
  if ($("#buildHelper")) window.BuildHelper.render($("#buildHelper"));

  /* ---------------- draft order diagram ---------------- */
  function draftOrder(fmtKey) {
    var f = FORMATS[fmtKey], html = "", phase = null, n = 0;
    f.forEach(function (st, i) {
      var round = fmtKey === "tournament" ? (i >= 12 ? 2 : 1) : 0;
      var ph = st[1] + round;
      if (ph !== phase) {
        if (phase !== null) html += "</div></div>";
        phase = ph;
        var lbl = st[1] === "ban" ? bi("Ban phase", "Fase ban") : bi("Pick phase", "Fase pick");
        html += '<div class="do-phase ' + st[1] + '"><div class="do-lbl">' + lbl + (round ? " " + round : "") + '</div><div class="do-row">';
      }
      html += '<span class="do-step ' + st[0] + " " + st[1] + '" title="' + (st[0] === "B" ? "Blue" : "Red") + " " + st[1] + '"><b>' + (i + 1) + "</b>" + (st[0] === "B" ? "B" : "R") + "</span>";
    });
    return html + "</div></div>";
  }
  function renderDraftOrder(k) {
    var box = $("#draftOrderViz");
    if (!box) return;
    box.innerHTML = '<div class="seg do-switch"><button data-do="tournament" class="' + (k === "tournament" ? "on" : "") + '">' + bi("Tournament", "Turnamen") + '</button><button data-do="ranked" class="' + (k === "ranked" ? "on" : "") + '">Ranked (10 bans)</button></div>' +
      '<div class="do-wrap">' + draftOrder(k) + "</div>" +
      '<p class="muted small">' + bi("Blue = first-pick side, red = second. Outlined = ban, filled = pick. After the first pick, each side picks two in a row (R-R, B-B), so plan your picks in pairs.",
        "Biru = sisi first pick, merah = sisi kedua. Bergaris = ban, penuh = pick. Setelah first pick, tiap sisi pick dua berturut-turut (R-R, B-B), jadi rencanakan pick berpasangan.") + "</p>";
  }
  if ($("#draftOrderViz")) {
    renderDraftOrder("tournament");
    $("#draftOrderViz").addEventListener("click", function (e) { var b = e.target.closest("[data-do]"); if (b) renderDraftOrder(b.dataset.do); });
  }

  /* ---------------- team comp formations ---------------- */
  var FORMS = [
    { // teamfight / wombo
      blue: { R: [640, 820], J: [600, 770], E: [585, 860], M: [530, 820], G: [500, 870] },
      red: { R: [770, 690], J: [740, 640], E: [805, 640], M: [720, 590], G: [690, 560] },
      arrows: [{ from: [640, 820], to: [745, 690], c: "y" }, { from: [530, 820], to: [700, 650], c: "b", dash: true }],
      zones: [{ at: [745, 640], r: 95, c: "y", label: "AoE" }]
    },
    { // dive
      blue: { J: [880, 450], E: [600, 520], R: [600, 700], M: [540, 640], G: [500, 700] },
      red: { R: [700, 620], E: [730, 570], J: [770, 500], M: [800, 430], G: [840, 400] },
      arrows: [{ from: [880, 450], to: [845, 410], c: "y" }, { from: [600, 520], via: [700, 440], to: [795, 425], c: "y" }],
      zones: [{ at: [820, 415], r: 70, c: "r", label: "backline" }]
    },
    { // protect the carry
      blue: { G: [470, 800], R: [550, 740], E: [560, 800], J: [500, 730], M: [440, 740] },
      red: { J: [650, 640], E: [680, 700], R: [700, 620], M: [740, 650], G: [760, 590] },
      arrows: [{ from: [470, 800], to: [640, 650], c: "b", dash: true }, { from: [550, 740], to: [620, 680], c: "w" }],
      zones: [{ at: [490, 770], r: 95, c: "b", label: "peel" }]
    },
    { // poke / siege
      blue: { M: [760, 790], G: [720, 830], R: [800, 760], E: [690, 760], J: [740, 720] },
      red: { R: [885, 600], E: [860, 520], J: [910, 540], M: [870, 470], G: [900, 440] },
      arrows: [{ from: [760, 790], to: [870, 660], c: "b", dash: true }, { from: [720, 830], to: [880, 680], c: "b", dash: true }],
      zones: [{ at: [885, 670], r: 70, c: "r", label: "turret" }]
    },
    { // pick-off
      blue: { R: [600, 300], J: [560, 250], M: [500, 330], E: [300, 160], G: [700, 860] },
      red: { M: [700, 330], J: [800, 300], R: [860, 220], E: [330, 115], G: [880, 700] },
      arrows: [{ from: [600, 300], to: [690, 330], c: "y" }, { from: [560, 250], to: [680, 315], c: "y" }],
      zones: [{ at: [580, 280], r: 70, c: "b", label: "fog" }]
    },
    { // split push
      blue: { E: [420, 120], J: [620, 760], R: [600, 820], M: [560, 790], G: [520, 850] },
      red: { E: [790, 330], J: [700, 640], R: [740, 620], M: [760, 680], G: [800, 600] },
      arrows: [{ from: [420, 120], to: [340, 115], c: "b", dash: true }, { from: [620, 760], to: [560, 820], c: "w" }],
      zones: [{ at: [330, 115], r: 60, c: "r", label: "turret" }]
    }
  ];
  $$("#compGrid > .card").forEach(function (card, i) {
    if (!FORMS[i]) return;
    var box = document.createElement("div");
    box.className = "formation";
    card.insertBefore(box, card.children[1] || null);
    window.MiniMap.render(box, FORMS[i], { arrows: FORMS[i].arrows, zones: FORMS[i].zones });
  });

  /* ---------------- decision loop ---------------- */
  (function () {
    var grid = $("#page-decisions .grid.grid-3");
    if (!grid) return;
    var cards = $$(".card", grid), N = cards.length, R = 150, C = 200;
    var nodes = cards.map(function (c, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / N;
      var x = C + R * Math.cos(a), y = C + R * Math.sin(a);
      var title = $("h3", c).innerHTML.replace(/^\d+\s*·\s*/, "");
      return '<g class="dl-node" data-i="' + i + '" tabindex="0" role="button" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ')">' +
        '<circle r="46"/><text y="-6" text-anchor="middle" class="n">' + (i + 1) + '</text><foreignObject x="-60" y="2" width="120" height="40"><div class="dl-t">' + title + "</div></foreignObject></g>";
    }).join("");
    var arcs = "";
    for (var i = 0; i < N; i++) {
      var a1 = -Math.PI / 2 + i * 2 * Math.PI / N + 0.3, a2 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / N - 0.3;
      arcs += '<path d="M' + (C + R * Math.cos(a1)).toFixed(1) + " " + (C + R * Math.sin(a1)).toFixed(1) + " A" + R + " " + R + " 0 0 1 " +
        (C + R * Math.cos(a2)).toFixed(1) + " " + (C + R * Math.sin(a2)).toFixed(1) + '" marker-end="url(#dlArrow)"/>';
    }
    var wrap = document.createElement("div");
    wrap.className = "dloop";
    wrap.innerHTML = '<svg viewBox="0 0 400 400" class="dl-svg"><defs><marker id="dlArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#ff7a45"/></marker></defs>' +
      '<g class="dl-arcs">' + arcs + '</g><text x="200" y="196" text-anchor="middle" class="dl-c">' + '<tspan class="en">Repeat when</tspan><tspan class="id">Ulangi saat</tspan>' +
      '</text><text x="200" y="220" text-anchor="middle" class="dl-c2"><tspan class="en">anything changes</tspan><tspan class="id">ada yang berubah</tspan></text>' + nodes + "</svg>" +
      '<div class="dl-card"></div>';
    grid.parentNode.insertBefore(wrap, grid);
    grid.style.display = "none";
    var cur = 0, timer = null;
    function show(i) {
      cur = i;
      $$(".dl-node", wrap).forEach(function (n) { n.classList.toggle("on", +n.dataset.i === i); });
      $(".dl-card", wrap).innerHTML = cards[i].innerHTML +
        '<div class="row"><button class="btn" data-dl="-1">◀</button><button class="btn primary" data-dl="1">' + bi("Next question", "Pertanyaan berikutnya") + " ▶</button></div>";
    }
    wrap.addEventListener("click", function (e) {
      var n = e.target.closest(".dl-node"), b = e.target.closest("[data-dl]");
      if (n) show(+n.dataset.i);
      if (b) show((cur + (+b.dataset.dl) + N) % N);
    });
    wrap.addEventListener("keydown", function (e) {
      var n = e.target.closest(".dl-node");
      if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); show(+n.dataset.i); }
    });
    show(0);
  })();

  /* ---------------- init ---------------- */
  var initialLang = store("ml101-lang") || ((navigator.language || "").toLowerCase().indexOf("id") === 0 ? "id" : "en");
  renderTier();
  renderDraft();
  newQuiz();
  setLang(initialLang);
  tickTimers();
  route();
})();
