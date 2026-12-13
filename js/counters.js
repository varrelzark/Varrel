/* Counter & synergy data.
   Curated for meta-relevant heroes only, and based on kit mechanics (what a skill does), not on
   matchup win-rate tables. Counters are tools, not guarantees: skill gap beats most matchups.
   counters = heroes/items that make life hard for this hero.
   strongVs = heroes this hero is good against.
   synergy  = heroes that pair well with this hero. */
window.COUNTERS = {
  "Fanny": {
    counters: [
      ["Minsitthar", "Ultimate stops dashes/blinks inside the zone, and Fanny's cables are dashes.", "Ultimate menghentikan dash/blink di dalam area; kabel Fanny termasuk dash."],
      ["Khufra", "Bouncing-ball stance stops dashers who run into him; knock-up interrupts cable chains.", "Bentuk bola memantulkan hero dash yang menabraknya; knock-up memutus rantai kabel."],
      ["Kaja", "Suppression ultimate is point-and-click: grab her mid-combo.", "Ultimate suppress point-and-click: tarik dia di tengah combo."],
      ["Saber", "Targeted ultimate kills her the moment she lands.", "Ultimate tertarget membunuhnya saat ia mendarat."],
      ["Item: Winter Crown / Dominance Ice", "Freeze or slow her energy-hungry chase.", "Bekukan atau lambatkan kejarannya yang boros energi."]
    ],
    strongVs: [["Squishy backlines", "Mages and marksmen without escapes.", "Mage dan marksman tanpa escape."]],
    synergy: [["Angela", "Ultimate attaches to Fanny: shield + heal during the dive.", "Ultimate menempel ke Fanny: shield + heal saat dive."]]
  },
  "Ling": {
    counters: [
      ["Minsitthar", "Anti-dash ultimate grounds him off walls.", "Ultimate anti-dash menjatuhkannya dari tembok."],
      ["Franco", "Hook + suppress punishes him when he lands.", "Hook + suppress menghukumnya saat ia mendarat."],
      ["Kaja", "Point-and-click suppress.", "Suppress point-and-click."],
      ["Saber", "Targeted burst catches him on the ground.", "Burst tertarget menangkapnya di tanah."]
    ],
    strongVs: [["Immobile mages/marksmen", "Wall approach skips the front line.", "Masuk lewat tembok melewati frontline."]],
    synergy: [["Angela", "Shield + heal on dive.", "Shield + heal saat dive."], ["Johnson", "Car delivers a follow-up diver.", "Mobil Johnson mengantar diver berikutnya."]]
  },
  "Freya": {
    counters: [
      ["Minsitthar", "Her leap is a dash: ultimate shuts it down.", "Lompatannya adalah dash: ultimate mematikannya."],
      ["Phoveus", "Ultimate triggers whenever enemies dash nearby.", "Ultimate aktif setiap musuh dash di dekatnya."],
      ["Kaja", "Suppress her before she lands the combo.", "Suppress sebelum combo-nya masuk."],
      ["Kiting marksmen + slows", "She wants to stick; slows and range deny that.", "Dia butuh menempel; slow dan jarak menolak itu."]
    ],
    strongVs: [["Short-range fighters", "Wins extended skirmishes with shields.", "Menang duel panjang berkat shield."]],
    synergy: [["Diggie", "Ultimate protects her from CC during the dive.", "Ultimate melindunginya dari CC saat dive."]]
  },
  "Estes": {
    counters: [
      ["Item: anti-heal", "Dominance Ice, Sea Halberd, Necklace of Durance cut his value hard.", "Dominance Ice, Sea Halberd, Necklace of Durance memotong nilainya drastis."],
      ["Baxia", "Passive reduces enemy shields and HP regen.", "Pasif mengurangi shield dan regen HP musuh."],
      ["Burst assassins", "One-shot the carry before heals tick.", "Bunuh carry sebelum heal sempat jalan."]
    ],
    strongVs: [["Poke comps", "Heals undo chip damage.", "Heal menghapus damage poke."]],
    synergy: [["Hyper-carry marksmen", "Karrie, Claude, Hanabi: long fights favour the healed carry.", "Karrie, Claude, Hanabi: fight panjang menguntungkan carry yang di-heal."]]
  },
  "Belerick": {
    counters: [
      ["Karrie", "True damage ignores his stacked defences.", "True damage mengabaikan defense-nya yang tebal."],
      ["Dyrroth", "Shreds physical defence.", "Mengikis physical defense."],
      ["Magic burst", "Most tanks build physical defence first.", "Banyak tank build physical defense duluan."]
    ],
    strongVs: [["Basic-attack carries", "His passive punishes enemies who attack him; taunt forces them to.", "Pasifnya menghukum yang menyerangnya; taunt memaksa mereka menyerang."]],
    synergy: [["AoE mages", "Taunt groups enemies for Yve, Pharsa, Valentina.", "Taunt mengumpulkan musuh untuk Yve, Pharsa, Valentina."]]
  },
  "Atlas": {
    counters: [
      ["Diggie", "Ultimate cleanses and grants CC immunity to allies.", "Ultimate membersihkan dan memberi kebal CC ke teman."],
      ["Battle spell: Purify", "Breaks the chain before damage lands.", "Memutus tarikan sebelum damage masuk."],
      ["Spread positioning", "Never clump: his ultimate wants five bodies together.", "Jangan menumpuk: ultimatenya butuh banyak target berkumpul."]
    ],
    strongVs: [["Grouped teams in narrow jungle", "Flank from fog.", "Flank dari fog."]],
    synergy: [["AoE burst", "Yve, Pharsa, Odette, Xavier follow up on the pull.", "Yve, Pharsa, Odette, Xavier follow-up setelah tarikan."]]
  },
  "Hanabi": {
    counters: [
      ["Burst/assassins", "Break the shield first, then she is CC-able and fragile.", "Pecah shield-nya dulu, setelah itu bisa di-CC dan rapuh."],
      ["Karrie / long-range poke", "Outrange or out-sustain her lane.", "Kalahkan jarak atau sustain-nya di lane."]
    ],
    strongVs: [["CC-heavy comps", "Shield grants CC immunity.", "Shield memberi kebal CC."]],
    synergy: [["Estes / Floryn", "Sustain keeps the shield up longer.", "Sustain menjaga shield lebih lama."]]
  },
  "Claude": {
    counters: [
      ["Point-and-click CC", "Kaja, Saber, Franco catch him through his mobility.", "Kaja, Saber, Franco menangkapnya walau lincah."],
      ["Belerick", "Taunt forces his ultimate into a tank whose passive punishes him.", "Taunt memaksa ultimatenya ke tank yang pasifnya menghukum dia."]
    ],
    strongVs: [["Slow, grouped front lines", "Ultimate AoE melts clumps.", "AoE ultimate melelehkan musuh yang menumpuk."]],
    synergy: [["Diggie / Estes", "Protect-the-carry setups.", "Setup protect-the-carry."]]
  },
  "Karrie": {
    counters: [
      ["Assassins", "No real escape; dive her.", "Escape minim; dive dia."],
      ["Long-range marksmen", "Out-poke her in lane.", "Kalahkan poke-nya di lane."]
    ],
    strongVs: [["Tanks and fighters", "True damage scales with their HP and defence.", "True damage efektif lawan HP dan defense tinggi."]],
    synergy: [["Estes / Belerick", "Front line + heals give her time to shred.", "Frontline + heal memberinya waktu untuk mengikis."]]
  },
  "Valir": {
    counters: [
      ["Long-range mages", "Out-range his poke.", "Kalahkan jarak poke-nya."],
      ["Burst assassins that don't dash in", "Burst before his knockback.", "Burst sebelum knockback-nya."]
    ],
    strongVs: [["Dash assassins", "Knockbacks and his ultimate cleanse/peel stop dives.", "Knockback dan ultimate (cleanse/peel) menghentikan dive."]],
    synergy: [["Front-line peel", "With a tank, he becomes very hard to dive.", "Dengan tank, dia sangat sulit di-dive."]]
  },
  "Hirara": {
    counters: [
      ["Ban her", "New hero with ~67% ranked ban rate (Dec 2026). Detailed counter data is still thin: treat sources with caution.", "Hero baru dengan ban rate ranked ~67% (Des 2026). Data counter detail masih tipis: hati-hati dengan sumber."],
      ["General assassin answers", "Point-and-click CC (Kaja, Saber), anti-dash (Minsitthar), and buying defence early.", "CC point-and-click (Kaja, Saber), anti-dash (Minsitthar), dan beli defense lebih awal."]
    ],
    strongVs: [],
    synergy: []
  },
  "Paquito": {
    counters: [
      ["Kiting + slows", "He wants melee range to land combos.", "Dia butuh jarak dekat untuk combo."],
      ["Minsitthar", "Grounds his dash engage.", "Menahan engage dash-nya."]
    ],
    strongVs: [["Squishy laners", "High early burst in EXP lane.", "Burst awal tinggi di EXP lane."]],
    synergy: [["CC roamers", "Khufra, Atlas lock targets for his combo.", "Khufra, Atlas mengunci target untuk combo-nya."]]
  },
  "Lancelot": {
    counters: [
      ["Khufra / Minsitthar", "Anti-dash tools.", "Alat anti-dash."],
      ["Point-and-click CC", "Catch him between dashes.", "Tangkap dia di sela dash."]
    ],
    strongVs: [["Immobile backline", "Dash resets kill isolated carries.", "Reset dash membunuh carry yang terisolasi."]],
    synergy: [["Angela / Rafaela", "Shield or speed during dive.", "Shield atau speed saat dive."]]
  },
  "Gusion": {
    counters: [
      ["Khufra / Minsitthar", "Anti-dash.", "Anti-dash."],
      ["Magic defence item early", "Athena's Shield or Radiant Armor blunt his burst.", "Athena's Shield atau Radiant Armor meredam burst-nya."]
    ],
    strongVs: [["Squishies", "Magic burst one-shots mages/marksmen.", "Burst magic one-shot mage/marksman."]],
    synergy: [["Rafaela", "Speed to reach the backline.", "Speed untuk mencapai backline."]]
  },
  "Diggie": {
    counters: [
      ["Pure damage comps without CC", "His ultimate is wasted when there is little CC to cleanse.", "Ultimatenya sia-sia kalau lawan minim CC."]
    ],
    strongVs: [["Atlas", "Cleanse the pull.", "Cleanse tarikan."], ["Tigreal / Khufra / Franco", "CC-chain comps.", "Komposisi rantai CC."]],
    synergy: [["Hyper-carries", "Keeps the carry alive through engage.", "Menjaga carry hidup saat di-engage."]]
  },
  "Minsitthar": {
    counters: [["Ranged poke", "Kite outside the ultimate zone.", "Kite di luar zona ultimate."]],
    strongVs: [["Fanny, Ling, Lancelot, Freya, Harith", "Ultimate disables dashes and blinks.", "Ultimate mematikan dash dan blink."]],
    synergy: [["AoE follow-up", "Holds enemies in place for mages.", "Menahan musuh di tempat untuk mage."]]
  },
  "Phoveus": {
    counters: [["Non-dash fighters/tanks", "Little to trigger his ultimate.", "Sedikit pemicu untuk ultimatenya."]],
    strongVs: [["Dash-heavy heroes", "Each dash lets him re-engage.", "Setiap dash memberi kesempatan engage ulang."]],
    synergy: [["Any roam with CC", "Lock targets after he jumps.", "Kunci target setelah dia melompat."]]
  },
  "Kaja": {
    counters: [["Diggie / Purify", "Break the suppress.", "Patahkan suppress."], ["Teams that group", "His pick potential needs isolated targets.", "Potensi pick-off butuh target terisolasi."]],
    strongVs: [["Fanny, Ling, Hayabusa", "Point-and-click suppress on solo divers.", "Suppress point-and-click lawan diver solo."]],
    synergy: [["Burst junglers", "He pulls, they kill.", "Dia tarik, mereka bunuh."]]
  },
  "Johnson": {
    counters: [["Spread out + watch the minimap", "The car is loud and visible on approach: if you see it coming, split apart.", "Mobilnya terlihat saat mendekat: kalau kelihatan datang, menyebar."]],
    strongVs: [["Grouped backlines", "Long-range engage.", "Engage jarak jauh."]],
    synergy: [["Odette", "Classic: carry Odette into the team, crash, then her ultimate.", "Klasik: bawa Odette ke tengah tim lawan, tabrak, lalu ultimate-nya."]]
  },
  "Yu Zhong": {
    counters: [["Anti-heal", "His sustain depends on lifesteal.", "Sustain-nya bergantung pada lifesteal."]],
    strongVs: [["Grouped melee", "AoE spell vamp keeps him up.", "Spell vamp AoE menjaganya tetap hidup."]],
    synergy: [["Front-line roam", "Lets him engage on his terms.", "Membiarkannya engage di waktu yang tepat."]]
  },
  "Esmeralda": {
    counters: [["True or burst damage", "She absorbs shields, not raw burst.", "Dia menyerap shield, bukan burst mentah."], ["Anti-heal", "Cuts her sustain.", "Memotong sustain-nya."]],
    strongVs: [["Shield-heavy heroes", "Converts enemy shields into her own.", "Mengubah shield musuh jadi miliknya."]],
    synergy: [["Roam with CC", "Lets her stick to targets.", "Membuatnya menempel ke target."]]
  },
  "Floryn": {
    counters: [["Anti-heal + burst", "Global heal has a long cooldown; burst before or after it.", "Heal global punya cooldown panjang; burst sebelum atau sesudahnya."]],
    strongVs: [["Long fights", "Global heal swings them.", "Heal global membalikkan fight."]],
    synergy: [["Split-pushers", "Heal reaches anyone holding a side lane.", "Heal menjangkau siapa pun yang menahan side lane."]]
  },
  "Chip": {
    counters: [["Pick-off before teleport ends", "Punish the destination.", "Hukum titik tujuan teleport."]],
    strongVs: [["Slow-rotating teams", "Teleport turns 2v2s into 4v2s.", "Teleport mengubah 2v2 jadi 4v2."]],
    synergy: [["Split-pushers and junglers", "Fast collapses on objectives.", "Collapse cepat ke objektif."]]
  }
};
