/* TIER LIST DATA: edit this file after each patch (or use the in-page editor and paste its export here).
   basis tags: "R" = ranked statistics (win/ban rate), "P" = pro-scene pick/ban priority,
               "E" = editorial judgement (no hard data, e.g. a buff or a brand-new hero).
   A hero can sit in a lane once per list. Notes are short and bilingual. */
window.TIERLIST = {
  updated: "2026-12-13",
  patch: "2.2.23 (Original Server, 11 Nov 2026)",
  nextChange: {
    en: "Season 43 starts 16 Dec 2026 with new mid-lane mage Dori. Expect this list to move: re-check it after the first week of the new season.",
    id: "Season 43 mulai 16 Des 2026 bersama mage mid lane baru, Dori. List ini pasti bergeser: cek ulang setelah minggu pertama season baru."
  },
  method: {
    en: "Synthesis, not an official ranking. Moonton publishes no tier list. Ranked placement weighs December 2026 win/ban-rate snapshots from several stat sites (they disagree with each other and some mislabel the patch). Pro view weighs pick + ban presence at MPL ID Season 18 (Sep–Nov 2026) and MSC 2026. Tiers are relative within a lane: a B-tier hero you have mastered usually beats an S-tier hero you have not.",
    id: "Ini sintesis, bukan ranking resmi. Moonton tidak merilis tier list. Penempatan ranked menimbang snapshot win/ban rate Desember 2026 dari beberapa situs statistik (angkanya saling beda, dan ada yang salah label patch). Tampilan pro menimbang presence pick + ban di MPL ID Season 18 (Sep–Nov 2026) dan MSC 2026. Tier bersifat relatif di dalam satu lane: hero B-tier yang sudah kamu kuasai biasanya lebih kuat daripada hero S-tier yang belum kamu kuasai."
  },
  sources: [
    { label: "MLBBDex tier list (measured 9 Dec 2026)", url: "https://mlbbdex.com/en/tier-list" },
    { label: "MLBB Hub tier list & ban rates (Dec 2026)", url: "https://mlbbhub.com/tier-list" },
    { label: "esports.gg Season 42 tier list", url: "https://esports.gg/guides/mobile-legends-bang-bang/mobile-legends-hero-tier-list/" },
    { label: "MLBB Hub MPL ID S18 stats", url: "https://mlbbhub.com/mpl/id/stats" },
    { label: "MPL ID S18 final standings recap", url: "https://itemgame.com/en-id/blog/mpl-id-s18-final-standings-playoff-bracket-schedule" },
    { label: "Liquipedia MSC 2026 statistics", url: "https://liquipedia.net/mobilelegends/MSC/2026/Statistics" },
    { label: "Patch notes 2.2.23 (Fandom wiki)", url: "https://mobile-legends.fandom.com/wiki/Patch_Notes_2.2.23" }
  ],
  /* Heroes pro teams ban on sight. Shown above the pro view. */
  proBans: [
    { hero: "Freya", en: "MPL ID S18: 120 bans, the most of the season.", id: "MPL ID S18: 120 ban, terbanyak musim itu." },
    { hero: "Atlas", en: "MSC 2026: 65 bans.", id: "MSC 2026: 65 ban." },
    { hero: "Hirara", en: "MSC 2026: 37 bans on top of 56 picks.", id: "MSC 2026: 37 ban di samping 56 pick." },
    { hero: "Fanny", en: "MPL ID S17 Leg 1: banned in ~88% of games. Bans in pro are about denying a specialist, not raw strength.", id: "Leg 1 MPL ID S17: di-ban di ~88% game. Ban di pro sering soal menolak hero spesialis lawan, bukan kekuatan mentah." },
    { hero: "Marcel", en: "MPL ID S17 Leg 1: top-5 ban.", id: "Leg 1 MPL ID S17: top-5 ban." }
  ],
  lists: {
    ranked: {
      jungle: {
        S: [
          { hero: "Hirara", basis: "RP", en: "Most-banned hero in ranked (~67% ban rate, Dec 2026). Pick her if she gets through.", id: "Hero paling sering di-ban di ranked (~67% ban rate, Des 2026). Ambil kalau lolos ban." },
          { hero: "Sun", basis: "R", en: "Top jungle win rate on several sites; also plays EXP.", id: "Win rate jungle tertinggi di beberapa situs; juga bisa EXP." },
          { hero: "Nolan", basis: "R", en: "High burst, snowballs off early kills.", id: "Burst tinggi, snowball dari kill awal." }
        ],
        A: [
          { hero: "Ling", basis: "R", en: "Wall mobility; punishes squishy backlines. Weak to anti-dash.", id: "Mobilitas lewat tembok; menghukum backline tipis. Lemah lawan anti-dash." },
          { hero: "Fredrinn", basis: "R", en: "Tanky jungler; good when your team lacks frontline.", id: "Jungler tebal; bagus saat tim kurang frontline." },
          { hero: "Saber", basis: "R", en: "Point-and-click lockdown; strong in high-rank data.", id: "Lockdown point-and-click; kuat di data rank tinggi." },
          { hero: "Aulus", basis: "R", en: "Scales hard; flex to EXP.", id: "Scaling kuat; bisa flex ke EXP." }
        ],
        B: [
          { hero: "Leomord", basis: "P", en: "Pro staple in 2026 (MPL ID S17 top picks).", id: "Langganan pro 2026 (top pick MPL ID S17)." },
          { hero: "Suyou", basis: "P", en: "Frequent MPL pick; harder to execute in solo queue.", id: "Sering dipick MPL; lebih sulit dieksekusi di solo queue." },
          { hero: "Lancelot", basis: "E", en: "High ceiling, high risk.", id: "Ceiling tinggi, risiko tinggi." }
        ]
      },
      exp: {
        S: [
          { hero: "Sun", basis: "R", en: "Tops EXP lists by win rate (~54%) and is banned ~55%.", id: "Puncak list EXP berdasarkan win rate (~54%) dan di-ban ~55%." },
          { hero: "Freya", basis: "RP", en: "Most-banned hero of MPL ID S18 (120 bans).", id: "Hero paling sering di-ban MPL ID S18 (120 ban)." },
          { hero: "Argus", basis: "R", en: "Highest EXP win rate on one site (~57%), low pick rate: likely skewed by one-trick players.", id: "Win rate EXP tertinggi di satu situs (~57%), pick rate rendah: kemungkinan bias oleh one-trick." }
        ],
        A: [
          { hero: "Gloo", basis: "R", en: "Still heavily banned despite 2.2.23 nerf.", id: "Masih sering di-ban walau di-nerf di 2.2.23." },
          { hero: "Paquito", basis: "P", en: "Most-picked hero of MPL ID S18 (87 picks) but only ~45% win rate there.", id: "Hero paling sering dipick MPL ID S18 (87 pick) tapi win rate cuma ~45%." },
          { hero: "Aldous", basis: "R", en: "Buffed in 2.2.23; scales into a global threat.", id: "Di-buff di 2.2.23; scaling jadi ancaman global." },
          { hero: "Minsitthar", basis: "R", en: "Anti-dash ultimate counters much of the meta.", id: "Ultimate anti-dash meng-counter banyak hero meta." }
        ],
        B: [
          { hero: "Masha", basis: "R", en: "Nerfed in 2.2.23; dropped from S.", id: "Di-nerf di 2.2.23; turun dari S." },
          { hero: "Phoveus", basis: "E", en: "Situational: pick into dash-heavy drafts.", id: "Situasional: pick lawan draft yang banyak dash." },
          { hero: "Sora", basis: "P", en: "Top pick early in MPL ID S17; less dominant since.", id: "Top pick di awal MPL ID S17; tidak sedominan sekarang." }
        ]
      },
      mid: {
        S: [
          { hero: "Eudora", basis: "R", en: "Tops mid-lane win-rate lists; simple point-and-click burst.", id: "Puncak win rate mid; burst point-and-click yang simpel." },
          { hero: "Valir", basis: "R", en: "Knockbacks peel divers; strong in a dash-heavy meta.", id: "Knockback mengusir diver; kuat di meta banyak dash." },
          { hero: "Xavier", basis: "R", en: "Reworked damage in 2.2.23 for bigger AoE teamfights.", id: "Damage dirombak di 2.2.23 untuk teamfight AoE lebih besar." }
        ],
        A: [
          { hero: "Zhuxin", basis: "P", en: "Most-picked hero of MPL ID S17 (130 picks); flexes to roam.", id: "Hero paling sering dipick MPL ID S17 (130 pick); bisa flex ke roam." },
          { hero: "Lunox", basis: "R", en: "Buffed in 2.2.23.", id: "Di-buff di 2.2.23." },
          { hero: "Yve", basis: "P", en: "Zone control for objective fights.", id: "Zone control untuk fight objektif." }
        ],
        B: [
          { hero: "Novaria", basis: "E", en: "Long-range poke; good into immobile comps.", id: "Poke jarak jauh; bagus lawan komposisi yang tidak lincah." },
          { hero: "Dori", basis: "E", en: "New (16 Dec 2026). No live data yet: unranked placeholder.", id: "Baru (16 Des 2026). Belum ada data live: placeholder." }
        ]
      },
      gold: {
        S: [
          { hero: "Obsidia", basis: "R", en: "Top-2 overall on one site; banned ~58% in ranked.", id: "Top-2 keseluruhan di satu situs; di-ban ~58% di ranked." },
          { hero: "Claude", basis: "P", en: "Joint most-picked hero at MSC 2026 (56 picks).", id: "Hero paling sering dipick (seri) di MSC 2026 (56 pick)." },
          { hero: "Hanabi", basis: "R", en: "Most-picked hero in ranked; CC immunity while shielded.", id: "Hero paling sering dipick di ranked; kebal CC saat ber-shield." }
        ],
        A: [
          { hero: "Bruno", basis: "R", en: "Top-3 gold lane on one ranked list.", id: "Top-3 gold lane di satu list ranked." },
          { hero: "Harith", basis: "P", en: "High pro presence in 2026; mobile magic carry.", id: "Presence pro tinggi di 2026; carry magic yang lincah." },
          { hero: "Karrie", basis: "E", en: "True damage melts tank-heavy drafts.", id: "True damage melelehkan draft yang banyak tank." }
        ],
        B: [
          { hero: "Brody", basis: "E", en: "Strong early lane; falls off if behind.", id: "Lane awal kuat; melemah kalau tertinggal." },
          { hero: "Melissa", basis: "R", en: "Buffed in 2.2.23; self-peel vs divers.", id: "Di-buff di 2.2.23; bisa peel diri lawan diver." }
        ]
      },
      roam: {
        S: [
          { hero: "Belerick", basis: "RP", en: "#1 roam on one ranked list (~56% ban); 47 picks at MSC 2026.", id: "Roam #1 di satu list ranked (~56% ban); 47 pick di MSC 2026." },
          { hero: "Estes", basis: "R", en: "Top-5 ranked ban. Bring anti-heal if he gets through.", id: "Top-5 ban ranked. Siapkan anti-heal kalau dia lolos." },
          { hero: "Marcel", basis: "RP", en: "High ban rate in ranked and top-5 ban in MPL ID S17 Leg 1.", id: "Ban rate tinggi di ranked dan top-5 ban di Leg 1 MPL ID S17." }
        ],
        A: [
          { hero: "Atlas", basis: "P", en: "Top pick+ban presence at MSC 2026; nerfed in 2.2.23.", id: "Presence pick+ban tertinggi di MSC 2026; di-nerf di 2.2.23." },
          { hero: "Khufra", basis: "R", en: "Strong win rate with almost no bans; anti-dash.", id: "Win rate bagus, hampir tidak di-ban; anti-dash." },
          { hero: "Minotaur", basis: "R", en: "Reliable engage + heal.", id: "Engage + heal yang andal." },
          { hero: "Floryn", basis: "R", en: "Global heal; easy and valuable in solo queue.", id: "Heal global; mudah dan bernilai di solo queue." }
        ],
        B: [
          { hero: "Rafaela", basis: "R", en: "Speed + heal; good in organised play.", id: "Speed + heal; bagus kalau tim terkoordinasi." },
          { hero: "Diggie", basis: "E", en: "Answer to heavy-CC drafts.", id: "Jawaban untuk draft yang penuh CC." },
          { hero: "Kalea", basis: "R", en: "Appears on support S-lists.", id: "Muncul di list S support." },
          { hero: "Gloo", basis: "R", en: "Flex from EXP.", id: "Flex dari EXP." }
        ]
      }
    },
    pro: {
      jungle: {
        S: [
          { hero: "Hirara", basis: "P", en: "MSC 2026: 56 picks + 37 bans. MPL ID S18: ~84 picks, ~54% win rate.", id: "MSC 2026: 56 pick + 37 ban. MPL ID S18: ~84 pick, win rate ~54%." }
        ],
        A: [
          { hero: "Leomord", basis: "P", en: "MPL ID S17 Leg 1: 39 picks.", id: "Leg 1 MPL ID S17: 39 pick." },
          { hero: "Suyou", basis: "P", en: "High pick count in MPL ID S17 regular season.", id: "Jumlah pick tinggi di regular season MPL ID S17." }
        ],
        B: []
      },
      exp: {
        S: [
          { hero: "Freya", basis: "P", en: "MPL ID S18: picked or banned in 171 of 174 games.", id: "MPL ID S18: di-pick atau di-ban di 171 dari 174 game." },
          { hero: "Paquito", basis: "P", en: "MPL ID S18 most picked (87); MSC 2026: 48 picks.", id: "Paling sering dipick MPL ID S18 (87); MSC 2026: 48 pick." }
        ],
        A: [
          { hero: "Sora", basis: "P", en: "MPL ID S17 Leg 1: 41 picks.", id: "Leg 1 MPL ID S17: 41 pick." },
          { hero: "Gloo", basis: "P", en: "MPL ID S17 Leg 1: 39 picks.", id: "Leg 1 MPL ID S17: 39 pick." },
          { hero: "Guinevere", basis: "P", en: "Top-3 ban in MPL ID S17 Leg 1.", id: "Top-3 ban di Leg 1 MPL ID S17." }
        ],
        B: []
      },
      mid: {
        S: [
          { hero: "Zhuxin", basis: "P", en: "MPL ID S17: 130 picks, 72 bans (most picked).", id: "MPL ID S17: 130 pick, 72 ban (paling sering dipick)." }
        ],
        A: [
          { hero: "Yve", basis: "P", en: "MPL ID S17 Leg 1: 37 picks.", id: "Leg 1 MPL ID S17: 37 pick." }
        ],
        B: []
      },
      gold: {
        S: [
          { hero: "Claude", basis: "P", en: "MSC 2026: 56 picks (joint highest).", id: "MSC 2026: 56 pick (seri tertinggi)." }
        ],
        A: [
          { hero: "Harith", basis: "P", en: "High pick count in MPL ID S17.", id: "Jumlah pick tinggi di MPL ID S17." }
        ],
        B: []
      },
      roam: {
        S: [
          { hero: "Atlas", basis: "P", en: "MSC 2026: 44 picks + 65 bans (picked or banned in ~96% of games).", id: "MSC 2026: 44 pick + 65 ban (di-pick atau di-ban di ~96% game)." },
          { hero: "Belerick", basis: "P", en: "MSC 2026: 47 picks.", id: "MSC 2026: 47 pick." }
        ],
        A: [
          { hero: "Marcel", basis: "P", en: "Top-5 ban in MPL ID S17 Leg 1.", id: "Top-5 ban di Leg 1 MPL ID S17." }
        ],
        B: []
      }
    }
  }
};
