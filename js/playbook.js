/* Coach-style tactics board.
   - Playbook.mount(el, {ids, focus}) : animated step-by-step plays with arrows, zones and instructions.
   - Board.mount(el)                  : free board: drag players, draw arrows and lines, save locally.
   Coordinates use the same 1000x1000 map as js/map.js (your base bottom-left). Red positions that are
   not given are mirrored from blue across the river (x,y) -> (y,x). */
(function () {
  "use strict";
  var ROLES = ["J", "M", "R", "E", "G"];
  var ROLE_COLOR = { J: "#4fd1a1", M: "#6aa8ff", R: "#c08bff", E: "#ff8a4c", G: "#f4c04e" };
  var ROLE_NAME = { J: ["Jungle", "Jungle"], M: ["Mid", "Mid"], R: ["Roam", "Roam"], E: ["EXP", "EXP"], G: ["Gold", "Gold"] };
  var ARROW_COLOR = { b: "#9cc4ff", r: "#ff9aa5", y: "#ffd36b", w: "#eef6f1" };
  var mir = function (p) { return [p[1], p[0]]; };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function bi(en, id) { return '<span class="en">' + esc(en) + '</span><span class="id">' + esc(id) + "</span>"; }

  var START = { J: [262, 600], M: [430, 570], R: [660, 850], E: [115, 300], G: [700, 885] };
  function mirrorTeam(t) { var o = {}; for (var k in t) o[k] = mir(t[k]); return o; }

  /* ---------------- plays ---------------- */
  var PLAYS = [
    { id: "clear", en: "First clear & level 1", idn: "Clear pertama & level 1", focus: "J",
      steps: [
        { time: "0:15", blue: START, red: mirrorTeam(START),
          en: "Laners go to lane. The roamer starts with the gold laner, usually the most vulnerable lane. The jungler starts at a buff; a common opening is the buff nearest the EXP lane.",
          id: "Laner ke lane. Roamer mulai bersama gold laner, biasanya lane paling rawan. Jungler mulai dari buff; pembukaan yang umum adalah buff terdekat dari EXP lane." },
        { time: "0:45", blue: { J: [205, 455] }, red: { J: [455, 205] },
          arrows: [{ from: [262, 600], to: [205, 455], c: "b" }, { from: [600, 262], to: [455, 205], c: "r" }],
          en: "Clear the small camp on the same side.", id: "Clear camp kecil di sisi yang sama." },
        { time: "1:15", blue: { J: [440, 700] }, red: { J: [700, 440] },
          arrows: [{ from: [205, 455], via: [300, 640], to: [440, 700], c: "b" }],
          en: "Cross to the other half for the second buff. If the enemy mid and roamer vanish from the minimap, expect an invade.",
          id: "Pindah ke sisi lain untuk buff kedua. Kalau mid dan roamer lawan hilang dari minimap, waspadai invade." },
        { time: "1:45", blue: { J: [360, 430], R: [540, 640], M: [420, 520] },
          arrows: [{ from: [440, 700], via: [380, 560], to: [360, 430], c: "b" }, { from: [660, 850], to: [540, 640], c: "b" }],
          zones: [{ at: [272, 272], r: 110, c: "y" }],
          en: "Finish the clear walking toward the Turtle pit. Mid and roamer start drifting there too: Turtle spawns at 2:00.",
          id: "Akhiri clear sambil berjalan ke pit Turtle. Mid dan roamer juga mulai bergeser ke sana: Turtle muncul jam 2:00." }
      ] },
    { id: "turtle", en: "First Turtle at 2:00", idn: "Turtle pertama jam 2:00", focus: "R",
      steps: [
        { time: "1:45", blue: { J: [360, 430], M: [430, 570], R: [520, 640], E: [115, 300], G: [700, 885] },
          red: { J: [740, 470], M: [570, 430], R: [850, 660], E: [300, 115], G: [885, 700] },
          arrows: [{ from: [430, 570], to: [560, 440], c: "y", dash: true }, { from: [115, 300], to: [115, 190], c: "y", dash: true }, { from: [520, 640], via: [430, 470], to: [380, 380], c: "b" }],
          en: "Push before you move. Mid and EXP shove their waves (dashed) so the enemy laners are stuck clearing them.",
          id: "Dorong dulu, baru bergerak. Mid dan EXP mendorong wave (garis putus) supaya laner lawan sibuk membersihkannya." },
        { time: "1:58", blue: { J: [318, 345], R: [350, 300], M: [370, 360], E: [205, 225] },
          red: { M: [540, 460] },
          zones: [{ at: [272, 272], r: 120, c: "y", label: "4 v 1" }, { at: [740, 470], r: 70, c: "r", label: "?" }],
          en: "The enemy jungler was last seen on the far side. Four of you reach the pit first: start Turtle.",
          id: "Jungler lawan terakhir terlihat di sisi jauh. Empat orang kita sampai di pit duluan: mulai Turtle." },
        { time: "2:15", blue: { J: [300, 170], R: [350, 160], M: [395, 175], E: [255, 140] },
          arrows: [{ from: [318, 345], to: [300, 190], c: "b" }, { from: [205, 225], to: [255, 150], c: "b" }],
          zones: [{ at: [330, 115], r: 70, c: "b" }],
          en: "Convert it: walk straight to the nearest enemy turret while they are still on the far side.",
          id: "Konversi: langsung jalan ke turret lawan terdekat selagi mereka masih di sisi jauh." }
      ] },
    { id: "trade", en: "Losing Turtle? Trade it", idn: "Kalah Turtle? Tukar", focus: "J",
      steps: [
        { time: "2:00", blue: { J: [300, 430], M: [430, 570], R: [660, 850], E: [115, 300], G: [700, 885] },
          red: { J: [300, 230], R: [250, 195], M: [335, 255], E: [215, 175], G: [885, 700] },
          zones: [{ at: [272, 272], r: 120, c: "r", label: "4" }],
          en: "The enemy already has four at the Turtle. You can't match that in time.",
          id: "Lawan sudah berempat di Turtle. Kalian tidak bisa menyamai jumlahnya tepat waktu." },
        { time: "2:10", blue: { J: [715, 455], G: [880, 760], R: [845, 735], E: [115, 430] },
          arrows: [{ from: [300, 430], via: [560, 560], to: [715, 455], c: "b" }, { from: [700, 885], via: [860, 885], to: [880, 770], c: "b" }, { from: [115, 300], to: [115, 420], c: "w" }],
          zones: [{ at: [885, 670], r: 75, c: "b" }, { at: [738, 435], r: 60, c: "b" }],
          en: "Trade: take their far-side buff and hit their gold-lane turret at the same moment. EXP laner backs off so he can't be dived.",
          id: "Tukar: ambil buff mereka di sisi jauh dan pukul turret gold lane mereka di saat yang sama. EXP laner mundur supaya tidak di-dive." }
      ] },
    { id: "gank", en: "Gank a pushed lane", idn: "Gank lane yang terlalu maju", focus: "J",
      steps: [
        { time: "4:30", blue: { J: [480, 735], G: [440, 885], R: [380, 855], M: [430, 570], E: [115, 300] },
          red: { G: [565, 885], R: [570, 430], J: [262, 140], M: [560, 440], E: [300, 115] },
          zones: [{ at: [565, 885], r: 70, c: "r" }],
          en: "The enemy gold laner pushed past your outer turret. There's no turret of his own behind him.",
          id: "Gold laner lawan mendorong melewati turret luar kita. Tidak ada turret miliknya di belakangnya." },
        { time: "4:38", blue: { J: [650, 860], G: [510, 885], R: [500, 855] },
          arrows: [{ from: [480, 735], via: [640, 760], to: [650, 850], c: "b" }],
          en: "Go around and come from his escape side, so running away means running through you.",
          id: "Memutar dan datang dari arah kaburnya, sehingga kabur berarti melewati kamu." },
        { time: "4:45", dead: { red: ["G"] }, blue: { J: [840, 800], G: [860, 860], R: [800, 870] },
          arrows: [{ from: [650, 860], to: [870, 720], c: "y", dash: true }],
          zones: [{ at: [885, 670], r: 75, c: "b" }],
          en: "After the kill, push the wave into his turret. A kill should become a turret.",
          id: "Setelah kill, dorong wave ke turret-nya. Kill harus berubah jadi turret." }
      ] },
    { id: "lord", en: "Lord setup at 8:00", idn: "Setup Lord jam 8:00", focus: "J",
      steps: [
        { time: "7:20", blue: { E: [115, 230], M: [480, 520], G: [760, 885], J: [520, 700], R: [560, 740] },
          red: { E: [230, 115], M: [520, 480], G: [885, 760], J: [700, 450], R: [760, 520] },
          arrows: [{ from: [115, 230], via: [115, 130], to: [220, 115], c: "y", dash: true }, { from: [480, 520], to: [610, 390], c: "y", dash: true }, { from: [760, 885], to: [870, 885], c: "y", dash: true }],
          en: "Push all three waves out first. Waves crashing into your turrets during the Lord fight cost you turrets.",
          id: "Dorong ketiga wave keluar dulu. Wave yang menabrak turret saat fight Lord membuatmu kehilangan turret." },
        { time: "7:50", blue: { R: [700, 800], J: [665, 760], M: [615, 790], G: [585, 845], E: [665, 860] },
          red: { R: [800, 690], J: [760, 655], M: [800, 610], G: [845, 585], E: [860, 660] },
          zones: [{ at: [700, 800], r: 140, c: "b", label: "bush" }],
          en: "Take the bushes on your side of the pit before it spawns. Roamer in front, jungler close enough to Retribution, gold laner behind.",
          id: "Kuasai bush di sisi kalian sebelum Lord muncul. Roamer di depan, jungler cukup dekat untuk Retribution, gold laner di belakang." },
        { time: "8:00", blue: { R: [740, 790], J: [700, 770] },
          arrows: [{ from: [700, 800], to: [735, 770], c: "b" }, { from: [665, 760], to: [705, 750], c: "b" }],
          zones: [{ at: [728, 728], r: 70, c: "y", label: "Lord" }],
          en: "Start only with Retribution ready and the numbers on your side. If all five enemies arrive, fight them first, then take Lord.",
          id: "Mulai hanya kalau Retribution siap dan jumlah berpihak ke kalian. Kalau kelima lawan datang, lawan mereka dulu, baru ambil Lord." }
      ] },
    { id: "split", en: "Late game 1-3-1", idn: "Late game 1-3-1", focus: "E",
      steps: [
        { time: "15:00", blue: { E: [470, 115], G: [885, 540], J: [470, 540], M: [510, 510], R: [450, 575] },
          red: { E: [400, 115], G: [885, 420], M: [570, 450], J: [600, 390], R: [620, 430] },
          arrows: [{ from: [470, 115], to: [530, 115], c: "y", dash: true }, { from: [885, 540], to: [885, 480], c: "y", dash: true }],
          en: "Your two strongest side-laners push both side lanes. Three hold mid, out of range of a 5v3.",
          id: "Dua side-laner terkuat mendorong kedua side lane. Tiga orang menahan mid, di luar jangkauan 5v3." },
        { time: "15:15", blue: { E: [280, 115], J: [540, 470], M: [565, 450], R: [520, 500] },
          red: { J: [470, 160], R: [500, 180] },
          arrows: [{ from: [600, 390], to: [480, 170], c: "r" }, { from: [620, 430], to: [505, 190], c: "r" }, { from: [470, 115], to: [290, 115], c: "w" }, { from: [510, 510], to: [565, 455], c: "b" }],
          zones: [{ at: [590, 410], r: 80, c: "b", label: "3 v 1" }],
          en: "Two of them collapse on your EXP laner, so he backs off and mid becomes 3v1. Whoever they send, the other lane gains.",
          id: "Dua lawan mengejar EXP laner kita, jadi dia mundur dan mid jadi 3v1. Siapa pun yang mereka kirim, lane lain yang untung." }
      ] },
    { id: "afterfight", en: "After winning a late fight", idn: "Setelah menang fight late", focus: "G",
      steps: [
        { time: "17:30", blue: { J: [520, 480], M: [560, 470], R: [540, 440], E: [500, 520], G: [470, 500] },
          red: { E: [800, 200], G: [830, 160], J: [600, 430], M: [620, 450], R: [580, 400] }, dead: { red: ["J", "M", "R"] },
          en: "Late fight won: three enemies dead with long respawn timers.",
          id: "Fight late menang: tiga lawan mati dengan timer respawn yang lama." },
        { time: "17:40", blue: { J: [700, 300], M: [730, 280], R: [690, 330], E: [660, 310], G: [650, 345] },
          arrows: [{ from: [520, 480], to: [690, 310], c: "b" }],
          zones: [{ at: [770, 230], r: 80, c: "b" }],
          en: "Spend the window on base turrets, not jungle camps. Too low to tank turrets? Take Lord first and push with it.",
          id: "Pakai jendela ini untuk turret base, bukan camp jungle. HP terlalu tipis untuk menahan turret? Ambil Lord dulu dan push bersamanya." }
      ] }
  ];

  // resolve inherited positions
  PLAYS.forEach(function (p) {
    var cur = { blue: {}, red: {} };
    p.steps.forEach(function (s) {
      ["blue", "red"].forEach(function (t) {
        var src = s[t] || {};
        ROLES.forEach(function (r) { if (src[r]) cur[t][r] = src[r]; });
        s["_" + t] = JSON.parse(JSON.stringify(cur[t]));
      });
    });
  });

  /* ---------------- drawing helpers ---------------- */
  function defs(uid) {
    return "<defs>" + Object.keys(ARROW_COLOR).map(function (k) {
      return '<marker id="' + uid + "a" + k + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="' + ARROW_COLOR[k] + '"/></marker>';
    }).join("") + "</defs>";
  }
  function arrowPath(a) {
    var f = a.from, t = a.to;
    if (a.via) return "M" + f[0] + " " + f[1] + " Q" + a.via[0] + " " + a.via[1] + " " + t[0] + " " + t[1];
    return "M" + f[0] + " " + f[1] + " L" + t[0] + " " + t[1];
  }
  function arrowsSVG(list, uid) {
    return (list || []).map(function (a) {
      return '<path class="pb-arrow' + (a.dash ? " dash" : "") + '" d="' + arrowPath(a) + '" stroke="' + ARROW_COLOR[a.c || "b"] + '" marker-end="url(#' + uid + "a" + (a.c || "b") + ')"/>';
    }).join("");
  }
  function zonesSVG(list) {
    var col = { b: "#6aa8ff", r: "#ff5e7a", y: "#ffd36b" };
    return (list || []).map(function (z) {
      return '<circle class="pb-zone" cx="' + z.at[0] + '" cy="' + z.at[1] + '" r="' + z.r + '" stroke="' + col[z.c] + '" fill="' + col[z.c] + '"/>' +
        (z.label ? '<text class="pb-zlabel" x="' + z.at[0] + '" y="' + (z.at[1] - z.r - 14) + '" text-anchor="middle">' + esc(z.label) + "</text>" : "");
    }).join("");
  }
  function tokensSVG(focus) {
    var out = "";
    [["red", "#ff4d5e"], ["blue", "#2f7bff"]].forEach(function (t) {
      ROLES.forEach(function (r) {
        out += '<g class="tok ' + t[0] + (t[0] === "blue" && focus === r ? " focus" : "") + '" data-team="' + t[0] + '" data-role="' + r + '">' +
          '<circle class="halo" r="50"/><circle r="32" fill="' + t[1] + '" stroke="' + ROLE_COLOR[r] + '" stroke-width="8"/>' +
          '<text y="11" text-anchor="middle">' + r + '</text><path class="x" d="M-22 -22 L22 22 M22 -22 L-22 22"/></g>';
      });
    });
    return out;
  }
  function placeTokens(svg, step) {
    ["blue", "red"].forEach(function (t) {
      ROLES.forEach(function (r) {
        var g = svg.querySelector('.tok[data-team="' + t + '"][data-role="' + r + '"]');
        var p = step["_" + t][r];
        if (!g || !p) return;
        g.style.transform = "translate(" + p[0] + "px," + p[1] + "px)";
        var dead = step.dead && step.dead[t] && step.dead[t].indexOf(r) >= 0;
        g.classList.toggle("dead", !!dead);
      });
    });
  }
  function legend() {
    return '<div class="pb-legend">' + ROLES.map(function (r) {
      return '<span><i style="border-color:' + ROLE_COLOR[r] + '">' + r + "</i>" + ROLE_NAME[r][0] + "</span>";
    }).join("") + '<span><i class="lb"></i>' + bi("Your team", "Tim kita") + '</span><span><i class="lr"></i>' + bi("Enemy", "Lawan") + "</span>" +
      '<span><b class="ldash"></b>' + bi("Wave push", "Dorong wave") + "</span></div>";
  }

  var count = 0;
  function mount(el, opts) {
    opts = opts || {};
    var uid = "pb" + (++count);
    var plays = PLAYS.filter(function (p) { return !opts.ids || opts.ids.indexOf(p.id) >= 0; });
    var state = { play: 0, step: 0, timer: null };
    el.classList.add("pb");
    el.innerHTML =
      (plays.length > 1 ? '<div class="pb-tabs">' + plays.map(function (p, i) { return '<button data-play="' + i + '">' + bi(p.en, p.idn) + "</button>"; }).join("") + "</div>" : "") +
      '<div class="pb-stage"><svg viewBox="0 0 1000 1000" class="mlmap">' + defs(uid) + window.MLMap.svg({ labels: true }) +
      '<g class="pb-zones"></g><g class="pb-arrows"></g><g class="pb-toks">' + tokensSVG(opts.focus) + "</g></svg>" +
      '<div class="pb-side"><div class="pb-head"><span class="pb-time"></span><span class="pb-count"></span></div><p class="pb-text"></p>' +
      '<div class="pb-ctrl"><button class="btn" data-act="prev" aria-label="Previous">◀</button><button class="btn primary" data-act="play"></button><button class="btn" data-act="next" aria-label="Next">▶</button></div>' +
      '<div class="pb-dots"></div>' + legend() + "</div></div>";
    var svg = el.querySelector("svg");

    function render() {
      var p = plays[state.play], s = p.steps[state.step];
      el.querySelectorAll(".pb-tabs button").forEach(function (b, i) { b.classList.toggle("on", i === state.play); });
      placeTokens(svg, s);
      svg.querySelector(".pb-arrows").innerHTML = arrowsSVG(s.arrows, uid);
      svg.querySelector(".pb-zones").innerHTML = zonesSVG(s.zones);
      el.querySelector(".pb-time").textContent = s.time;
      el.querySelector(".pb-count").innerHTML = bi("Step ", "Langkah ") + (state.step + 1) + "/" + p.steps.length;
      el.querySelector(".pb-text").innerHTML = bi(s.en, s.id);
      el.querySelector(".pb-dots").innerHTML = p.steps.map(function (_, i) { return '<button data-dot="' + i + '" class="' + (i === state.step ? "on" : "") + '" aria-label="step ' + (i + 1) + '"></button>'; }).join("");
      el.querySelector('[data-act="play"]').innerHTML = state.timer ? "❚❚ " + bi("Pause", "Jeda") : "▶ " + bi("Play", "Putar");
    }
    function go(d) {
      var p = plays[state.play];
      state.step = Math.max(0, Math.min(p.steps.length - 1, state.step + d));
      render();
    }
    function stop() { clearInterval(state.timer); state.timer = null; }
    el.addEventListener("click", function (e) {
      var t = e.target.closest("button");
      if (!t || !el.contains(t)) return;
      if (t.dataset.play) { stop(); state.play = +t.dataset.play; state.step = 0; render(); }
      else if (t.dataset.dot) { stop(); state.step = +t.dataset.dot; render(); }
      else if (t.dataset.act === "prev") { stop(); go(-1); }
      else if (t.dataset.act === "next") { stop(); go(1); }
      else if (t.dataset.act === "play") {
        if (state.timer) { stop(); render(); return; }
        if (state.step === plays[state.play].steps.length - 1) state.step = 0;
        state.timer = setInterval(function () {
          if (state.step >= plays[state.play].steps.length - 1) { stop(); render(); return; }
          go(1);
        }, 4200);
        render();
      }
    });
    render();
  }

  /* ---------------- free board ---------------- */
  var BOARD_KEY = "ml101-board-v1";
  function mountBoard(el) {
    var uid = "bd" + (++count);
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(BOARD_KEY)); } catch (e) { saved = null; }
    var state = saved || { blue: JSON.parse(JSON.stringify(START)), red: mirrorTeam(START), draw: [] };
    var tool = "move", color = "y";
    el.classList.add("board");
    el.innerHTML =
      '<div class="board-tools">' +
      '<div class="seg" data-g="tool"><button data-tool="move" class="on">' + bi("Move players", "Geser pemain") + '</button><button data-tool="arrow">' + bi("Arrow", "Panah") + '</button><button data-tool="pen">' + bi("Pen", "Pena") + "</button></div>" +
      '<div class="seg" data-g="color">' + Object.keys(ARROW_COLOR).map(function (k) { return '<button data-color="' + k + '" class="sw' + (k === color ? " on" : "") + '" style="--sw:' + ARROW_COLOR[k] + '" aria-label="' + k + '"></button>'; }).join("") + "</div>" +
      '<button class="btn" data-act="undo">↶ ' + bi("Undo", "Batal") + '</button><button class="btn" data-act="clear">' + bi("Clear lines", "Hapus garis") + '</button><button class="btn" data-act="reset">' + bi("Reset players", "Reset pemain") + "</button>" +
      '<select data-act="preset"><option value="">' + "Preset…" + "</option>" + PLAYS.map(function (p, i) {
        return p.steps.map(function (s, j) { return '<option value="' + i + ":" + j + '">' + esc(p.en) + " · " + esc(s.time) + "</option>"; }).join("");
      }).join("") + "</select></div>" +
      '<svg viewBox="0 0 1000 1000" class="mlmap board-svg">' + defs(uid) + window.MLMap.svg({ labels: true }) +
      '<g class="pb-arrows"></g><g class="draft-line"></g><g class="pb-toks">' + tokensSVG(null) + "</g></svg>" +
      '<p class="muted board-tip">' + bi("Drag players to set up a play, then draw the movement. Saved in this browser.", "Geser pemain untuk menyusun rencana, lalu gambar pergerakannya. Tersimpan di browser ini.") + "</p>" + legend();
    var svg = el.querySelector("svg"), lines = svg.querySelector(".pb-arrows"), live = svg.querySelector(".draft-line");

    function save() { try { localStorage.setItem(BOARD_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ } }
    function renderLines() {
      lines.innerHTML = state.draw.map(function (d) {
        if (d.type === "arrow") return '<path class="pb-arrow static" d="M' + d.pts[0].join(" ") + " L" + d.pts[1].join(" ") + '" stroke="' + ARROW_COLOR[d.c] + '" marker-end="url(#' + uid + "a" + d.c + ')"/>';
        return '<path class="pb-pen" d="M' + d.pts.map(function (p) { return p.join(" "); }).join(" L") + '" stroke="' + ARROW_COLOR[d.c] + '"/>';
      }).join("");
    }
    function renderTokens() { placeTokens(svg, { _blue: state.blue, _red: state.red }); }
    function pt(e) {
      var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      var r = p.matrixTransform(svg.getScreenCTM().inverse());
      return [Math.round(Math.max(20, Math.min(980, r.x))), Math.round(Math.max(20, Math.min(980, r.y)))];
    }
    var drag = null, drawing = null;
    svg.addEventListener("pointerdown", function (e) {
      var tok = e.target.closest(".tok");
      if (tool === "move" && tok) {
        drag = { team: tok.dataset.team, role: tok.dataset.role, el: tok };
        tok.classList.add("dragging");
      } else if (tool !== "move") {
        drawing = { type: tool, c: color, pts: [pt(e)] };
      } else return;
      svg.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    svg.addEventListener("pointermove", function (e) {
      if (drag) {
        var p = pt(e);
        state[drag.team][drag.role] = p;
        drag.el.style.transition = "none";
        drag.el.style.transform = "translate(" + p[0] + "px," + p[1] + "px)";
      } else if (drawing) {
        var q = pt(e);
        if (drawing.type === "arrow") drawing.pts[1] = q; else drawing.pts.push(q);
        var d = drawing.type === "arrow" && drawing.pts[1] ?
          '<path class="pb-arrow static" d="M' + drawing.pts[0].join(" ") + " L" + drawing.pts[1].join(" ") + '" stroke="' + ARROW_COLOR[drawing.c] + '" marker-end="url(#' + uid + "a" + drawing.c + ')"/>' :
          '<path class="pb-pen" d="M' + drawing.pts.map(function (p) { return p.join(" "); }).join(" L") + '" stroke="' + ARROW_COLOR[drawing.c] + '"/>';
        live.innerHTML = d;
      }
    });
    function end() {
      if (drag) { drag.el.classList.remove("dragging"); drag.el.style.transition = ""; drag = null; save(); }
      if (drawing) {
        var ok = drawing.type === "arrow" ? drawing.pts[1] && Math.hypot(drawing.pts[1][0] - drawing.pts[0][0], drawing.pts[1][1] - drawing.pts[0][1]) > 25 : drawing.pts.length > 2;
        if (ok) { state.draw.push(drawing); save(); renderLines(); }
        drawing = null; live.innerHTML = "";
      }
    }
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);

    el.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.tool) { tool = b.dataset.tool; svg.classList.toggle("drawing", tool !== "move"); }
      if (b.dataset.color) color = b.dataset.color;
      if (b.dataset.tool || b.dataset.color) {
        b.parentNode.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
      }
      if (b.dataset.act === "undo") { state.draw.pop(); renderLines(); save(); }
      if (b.dataset.act === "clear") { state.draw = []; renderLines(); save(); }
      if (b.dataset.act === "reset") { state.blue = JSON.parse(JSON.stringify(START)); state.red = mirrorTeam(START); renderTokens(); save(); }
    });
    el.querySelector('[data-act="preset"]').addEventListener("change", function (e) {
      if (!e.target.value) return;
      var ij = e.target.value.split(":"), s = PLAYS[+ij[0]].steps[+ij[1]];
      state.blue = JSON.parse(JSON.stringify(s._blue)); state.red = JSON.parse(JSON.stringify(s._red));
      state.draw = (s.arrows || []).map(function (a) { return { type: "arrow", c: a.c || "b", pts: [a.from, a.to] }; });
      renderTokens(); renderLines(); save();
      e.target.value = "";
    });
    renderTokens(); renderLines();
  }

  /* ---------------- static mini map with tokens (formations) ---------------- */
  function mini(el, pos, opts) {
    opts = opts || {};
    var uid = "mn" + (++count);
    el.innerHTML = '<svg viewBox="' + (opts.viewBox || "0 0 1000 1000") + '" class="mlmap mini">' + defs(uid) + window.MLMap.svg({ labels: false }) +
      '<g class="pb-zones">' + zonesSVG(opts.zones) + '</g><g class="pb-arrows">' + arrowsSVG(opts.arrows, uid) + '</g><g class="pb-toks">' + tokensSVG(null) + "</g></svg>";
    var svg = el.querySelector("svg");
    var step = { _blue: pos.blue || {}, _red: pos.red || {} };
    svg.querySelectorAll(".tok").forEach(function (g) {
      var p = step["_" + g.dataset.team][g.dataset.role];
      if (!p) g.style.display = "none";
    });
    placeTokens(svg, step);
  }

  window.Playbook = { mount: mount, PLAYS: PLAYS, ROLE_COLOR: ROLE_COLOR };
  window.Board = { mount: mountBoard };
  window.MiniMap = { render: mini };
})();
