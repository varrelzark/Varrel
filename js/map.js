/* Shared map renderer. All coordinates live in a 1000 x 1000 viewBox, drawn from YOUR team's view:
   your base bottom-left, enemy base top-right, EXP lane along the left/top edges, Gold lane along the
   bottom/right edges, Mid lane on the diagonal, river on the other diagonal.
   Verified across sources: lane sides, river with two pits, first Turtle at the EXP-side pit.
   Approximate: exact camp spots, turret spacing, which pit hosts Lord (some sources say it varies).
   To trace the real minimap later, edit the numbers in MAP below; every diagram on the site follows. */
(function () {
  "use strict";
  var mirror = function (p) { return [p[1], p[0]]; }; // across the river (y = x)

  var MAP = {
    base: { blue: [115, 885], red: [885, 115] },
    lanes: {
      exp: "M115 885 L115 175 Q115 115 175 115 L885 115",
      gold: "M115 885 L825 885 Q885 885 885 825 L885 115",
      mid: "M115 885 L885 115"
    },
    pits: { turtle: [272, 272], lord: [728, 728] },
    crabs: [[405, 405], [595, 595]],
    turrets: {
      blue: [[115, 330], [115, 540], [115, 740], [670, 885], [460, 885], [260, 885], [410, 590], [320, 680], [230, 770]]
    },
    camps: {
      blue: { buffs: [[262, 565], [435, 738]], small: [[185, 420], [580, 815]] }
    },
    trees: {
      blue: [[300, 470, 46], [340, 520, 34], [220, 610, 40], [180, 520, 30], [500, 690, 46], [470, 650, 32], [610, 760, 40], [520, 790, 30], [330, 760, 34], [260, 690, 28]]
    }
  };
  MAP.turrets.red = MAP.turrets.blue.map(mirror);
  MAP.camps.red = { buffs: MAP.camps.blue.buffs.map(mirror), small: MAP.camps.blue.small.map(mirror) };
  MAP.trees.red = MAP.trees.blue.map(function (t) { return [t[1], t[0], t[2]]; });

  var uid = 0;
  function svg(opts) {
    opts = opts || {};
    var id = "m" + (++uid), labels = opts.labels !== false, hot = !!opts.hotspots;
    var o = [];
    o.push('<defs><radialGradient id="' + id + 'g" cx="50%" cy="50%" r="72%"><stop offset="0" stop-color="#1f5644"/><stop offset=".7" stop-color="#123a2e"/><stop offset="1" stop-color="#0a221b"/></radialGradient>' +
      '<filter id="' + id + 'b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter></defs>');
    o.push('<rect x="8" y="8" width="984" height="984" rx="48" fill="url(#' + id + 'g)" stroke="#2f6b58" stroke-width="3"/>');
    // trees
    o.push('<g fill="#0c2a21">' + MAP.trees.blue.concat(MAP.trees.red).map(function (t) {
      return '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="' + t[2] + '"/>';
    }).join("") + "</g>");
    // river
    o.push('<g data-spot="river">');
    o.push('<path d="M30 30 L970 970" stroke="#38b7c9" stroke-width="120" opacity=".18" filter="url(#' + id + 'b)"/>');
    o.push('<path d="M30 30 L970 970" stroke="#2b8fa1" stroke-width="64" stroke-linecap="round" opacity=".8"/>');
    o.push('<path d="M30 30 L970 970" stroke="#8be3ee" stroke-width="3" stroke-dasharray="10 22" opacity=".55"/>');
    o.push("</g>");
    // lanes
    var laneColor = { exp: "#ff8a4c", gold: "#f4c04e", mid: "#6aa8ff" };
    ["exp", "gold", "mid"].forEach(function (k) {
      var a = hot ? '<a href="#roles-' + k + '" class="lane-link" data-spot="lane-' + k + '">' : '<g data-spot="lane-' + k + '">';
      o.push(a + '<path d="' + MAP.lanes[k] + '" fill="none" stroke="#d8c79b" stroke-width="44" stroke-linejoin="round" stroke-linecap="round" opacity=".88"/>' +
        '<path d="' + MAP.lanes[k] + '" fill="none" stroke="' + laneColor[k] + '" stroke-width="6" stroke-linejoin="round" opacity=".9"/>' + (hot ? "</a>" : "</g>"));
    });
    // pits
    var t = MAP.pits.turtle, l = MAP.pits.lord;
    o.push('<g data-spot="turtle"><circle cx="' + t[0] + '" cy="' + t[1] + '" r="52" fill="#0d2f36" stroke="#8be3ee" stroke-width="5"/>' +
      '<ellipse cx="' + (t[0] - 4) + '" cy="' + (t[1] + 4) + '" rx="26" ry="19" fill="#4fd1a1"/><circle cx="' + (t[0] + 25) + '" cy="' + (t[1] - 2) + '" r="9" fill="#4fd1a1"/>' +
      '<path d="M' + (t[0] - 18) + " " + (t[1] - 2) + " h28 M" + (t[0] - 20) + " " + (t[1] + 10) + ' h32" stroke="#0d2f36" stroke-width="3"/></g>');
    o.push('<g data-spot="lord"><circle cx="' + l[0] + '" cy="' + l[1] + '" r="56" fill="#2a1630" stroke="#c08bff" stroke-width="5"/>' +
      '<path d="M' + (l[0] - 24) + " " + (l[1] + 18) + " L" + (l[0] - 14) + " " + (l[1] - 22) + " L" + l[0] + " " + (l[1] + 2) + " L" + (l[0] + 14) + " " + (l[1] - 22) + " L" + (l[0] + 24) + " " + (l[1] + 18) + ' Z" fill="#c08bff"/></g>');
    // crabs
    MAP.crabs.forEach(function (c, i) {
      o.push('<g data-spot="crab"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="20" fill="#16485a" stroke="#8be3ee" stroke-width="3"/><circle cx="' + c[0] + '" cy="' + c[1] + '" r="7" fill="#8be3ee"/></g>');
    });
    // camps
    ["blue", "red"].forEach(function (side) {
      var col = side === "blue" ? "#7fb2ff" : "#ff8f9a";
      MAP.camps[side].buffs.forEach(function (b) {
        o.push('<g data-spot="buff"><circle cx="' + b[0] + '" cy="' + b[1] + '" r="26" fill="#1a3b2e" stroke="#ffd36b" stroke-width="4"/><path d="M' + b[0] + " " + (b[1] - 13) + " l11 13 l-11 13 l-11 -13 Z" + '" fill="#ffd36b"/></g>');
      });
      MAP.camps[side].small.forEach(function (b) {
        o.push('<g data-spot="camp"><circle cx="' + b[0] + '" cy="' + b[1] + '" r="16" fill="#1a3b2e" stroke="' + col + '" stroke-width="3"/></g>');
      });
    });
    // turrets
    ["blue", "red"].forEach(function (side) {
      var fill = side === "blue" ? "#7fb2ff" : "#ff7a85";
      o.push('<g data-spot="turret" fill="' + fill + '" stroke="#0a221b" stroke-width="5">' + MAP.turrets[side].map(function (p) {
        return '<rect x="' + (p[0] - 16) + '" y="' + (p[1] - 16) + '" width="32" height="32" rx="6" transform="rotate(45 ' + p[0] + " " + p[1] + ')"/>';
      }).join("") + "</g>");
    });
    // bases
    [["blue", "#2f7bff", "#cfe0ff"], ["red", "#ff4d5e", "#ffd6db"]].forEach(function (b) {
      var p = MAP.base[b[0]];
      o.push('<g data-spot="base-' + b[0] + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="90" fill="' + b[1] + '" opacity=".35" filter="url(#' + id + 'b)"/>' +
        '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="54" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="7"/></g>');
    });
    if (opts.minions) {
      var paths = [["M115 885 L500 500", "M885 115 L500 500"], ["M115 885 L115 115", "M885 115 L115 115"], ["M115 885 L885 885", "M885 115 L885 885"]];
      o.push('<g class="minions">');
      paths.forEach(function (pp, li) {
        [["#cfe0ff", pp[0]], ["#ffd6db", pp[1]]].forEach(function (m) {
          [0, 0.7, 1.4].forEach(function (d) {
            var dur = li === 0 ? 8 : 11, beg = "-" + d + "s";
            o.push('<circle r="9" fill="' + m[0] + '"><animateMotion dur="' + dur + 's" begin="' + beg + '" repeatCount="indefinite" path="' + m[1] + '"/>' +
              '<animate attributeName="opacity" values="0;1;1;0" dur="' + dur + 's" begin="' + beg + '" repeatCount="indefinite"/></circle>');
          });
        });
      });
      o.push("</g>");
    }
    if (labels) {
      o.push('<g class="map-label">' +
        '<text x="62" y="500" transform="rotate(-90 62 500)" text-anchor="middle">EXP lane</text>' +
        '<text x="500" y="945" text-anchor="middle">Gold lane</text>' +
        '<text x="590" y="380" transform="rotate(-45 590 380)" text-anchor="middle">Mid lane</text>' +
        '<text x="' + t[0] + '" y="' + (t[1] + 92) + '" text-anchor="middle">Turtle</text>' +
        '<text x="' + l[0] + '" y="' + (l[1] + 96) + '" text-anchor="middle">Lord</text>' +
        '<text x="455" y="430" transform="rotate(45 455 430)" text-anchor="middle" class="river">River</text>' +
        '<text x="115" y="990" text-anchor="middle" class="base"><tspan class="en">Your base</tspan><tspan class="id">Base kita</tspan></text>' +
        '<text x="885" y="40" text-anchor="middle" class="base"><tspan class="en">Enemy base</tspan><tspan class="id">Base lawan</tspan></text></g>');
    }
    return o.join("");
  }

  window.MLMap = { MAP: MAP, svg: svg };
})();
