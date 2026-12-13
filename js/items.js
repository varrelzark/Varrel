/* Items & emblems page: a build helper that turns "my role + what the enemy has" into a six-slot plan.
   Item names are examples from public 2026 item lists. Moonton reworks items often: if one is missing
   from your shop, pick another item that does the same job (the slot label says what the job is). */
(function () {
  "use strict";
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function bi(en, id) { return '<span class="en">' + esc(en) + '</span><span class="id">' + esc(id) + "</span>"; }

  var ROLES = [["jungle", "Jungle"], ["mid", "Mid"], ["roam", "Roam"], ["exp", "EXP"], ["gold", "Gold"]];
  var THREATS = [
    ["heal", "Healing / lifesteal (Estes, Floryn, Yu Zhong…)", "Heal / lifesteal (Estes, Floryn, Yu Zhong…)"],
    ["phys", "Physical burst (assassins, fighters)", "Burst physical (assassin, fighter)"],
    ["magic", "Magic burst (mages, magic assassins)", "Burst magic (mage, assassin magic)"],
    ["aa", "Basic-attack carries (marksmen)", "Carry basic attack (marksman)"],
    ["tank", "Tanky front line", "Frontline tebal"],
    ["cc", "Heavy crowd control", "CC berat"]
  ];

  function plan(role, dmg, th) {
    var has = function (k) { return th.indexOf(k) >= 0; };
    var squishy = role === "gold" || role === "mid";
    var slots = [];
    // 1. boots / blessing
    var boots;
    if (role === "jungle") boots = { k: ["Boots + jungle blessing", "Sepatu + blessing jungle"], it: "Retribution upgrade on boots", why: ["Junglers need the jungle blessing to farm and secure objectives.", "Jungler butuh blessing jungle untuk farm dan mengamankan objektif."] };
    else if (role === "roam") boots = { k: ["Boots + roam blessing", "Sepatu + blessing roam"], it: "Roaming blessing on boots", why: ["Gives you gold while you give the farm to others.", "Memberi gold walau farm diberikan ke teman."] };
    else if (has("magic") && !squishy) boots = { k: ["Defensive boots", "Sepatu defense"], it: "Tough Boots", why: ["Magic defence early against magic burst.", "Magic defense sejak awal lawan burst magic."] };
    else if ((has("phys") || has("aa")) && !squishy) boots = { k: ["Defensive boots", "Sepatu defense"], it: "Warrior Boots", why: ["Physical defence early against physical damage.", "Physical defense sejak awal lawan damage physical."] };
    else if (dmg === "magic") boots = { k: ["Mage boots", "Sepatu mage"], it: "Arcane Boots / Magic Shoes", why: ["Magic penetration or cooldown, depending on your hero.", "Magic penetration atau cooldown, tergantung hero."] };
    else if (role === "gold") boots = { k: ["Attack boots", "Sepatu serang"], it: "Swift Boots", why: ["Attack speed for basic-attack carries.", "Attack speed untuk carry basic attack."] };
    else boots = { k: ["Boots", "Sepatu"], it: "Warrior Boots / Tough Boots", why: ["Pick the defence type the enemy deals most.", "Pilih defense sesuai damage lawan yang paling banyak."] };
    slots.push(boots);

    // 2-3. core
    var core;
    if (role === "roam") core = [
      { k: ["Team aura", "Aura tim"], it: "Dominance Ice / Antique Cuirass", why: ["Tank items that also weaken nearby enemies.", "Item tank yang juga melemahkan musuh di dekatnya."] },
      { k: ["Team defence", "Defense tim"], it: "Oracle / Athena's Shield", why: ["Keeps you alive long enough to protect carries.", "Menjagamu cukup lama untuk melindungi carry."] }];
    else if (dmg === "magic") core = [
      { k: ["Magic core", "Core magic"], it: "Clock of Destiny / Enchanted Talisman", why: ["Mana and cooldown: more spells per fight.", "Mana dan cooldown: lebih banyak skill per fight."] },
      { k: ["Burst", "Burst"], it: "Holy Crystal / Lightning Truncheon", why: ["Magic power spike for kills.", "Lonjakan magic power untuk kill."] }];
    else if (role === "gold") core = [
      { k: ["Attack-speed core", "Core attack speed"], it: "Windtalker / Golden Staff", why: ["Attack speed and on-hit damage.", "Attack speed dan damage on-hit."] },
      { k: ["Crit / damage", "Crit / damage"], it: "Berserker's Fury / Demon Hunter Sword", why: ["Crit for squishies; Demon Hunter Sword if enemies are tanky.", "Crit lawan target tipis; Demon Hunter Sword kalau lawan tebal."] }];
    else if (role === "jungle") core = [
      { k: ["Burst core", "Core burst"], it: "Hunter Strike / Blade of Despair", why: ["Burst and chase for assassins. Tank junglers: build tank items instead.", "Burst dan kejar untuk assassin. Jungler tank: build item tank."] },
      { k: ["Penetration", "Penetrasi"], it: "Malefic Roar", why: ["Physical penetration once enemies buy defence.", "Physical penetration saat lawan mulai beli defense."] }];
    else core = [
      { k: ["Fighter core", "Core fighter"], it: "War Axe / Hunter Strike", why: ["Damage that ramps in long fights.", "Damage yang naik di fight panjang."] },
      { k: ["Sustain", "Sustain"], it: "Bloodlust Axe / Brute Force Breastplate", why: ["Spell vamp or stacking defence to stay in fights.", "Spell vamp atau defense bertumpuk agar tahan lama di fight."] }];
    slots = slots.concat(core);

    // 4-5. situational
    var sit = [];
    if (has("heal")) sit.push({ k: ["Anti-heal", "Anti-heal"], it: dmg === "magic" ? "Glowing Wand" : (role === "roam" ? "Dominance Ice" : "Sea Halberd"), why: ["Cuts enemy healing and lifesteal. Buy it early, before their sustain snowballs.", "Memotong heal dan lifesteal lawan. Beli lebih awal, sebelum sustain mereka membesar."], hot: true });
    if (has("tank")) sit.push({ k: ["Penetration vs tanks", "Penetrasi lawan tank"], it: dmg === "magic" ? "Genius Wand / Divine Glaive" : (role === "gold" ? "Demon Hunter Sword / Malefic Roar" : "Malefic Roar"), why: ["Defence-ignoring damage for a tanky front line.", "Damage yang menembus defense untuk frontline tebal."] });
    if (has("aa")) sit.push({ k: ["Vs basic attacks", "Lawan basic attack"], it: squishy ? "Wind of Nature (gold) / Winter Crown (mage)" : "Blade Armor / Dominance Ice", why: ["Punish or block marksmen who hit you.", "Hukum atau tahan marksman yang menyerangmu."] });
    if (has("phys")) sit.push({ k: ["Physical defence", "Physical defense"], it: squishy ? (dmg === "magic" ? "Winter Crown" : "Wind of Nature") : "Antique Cuirass", why: ["Survive the first burst of an assassin dive.", "Bertahan dari burst pertama saat assassin dive."] });
    if (has("magic")) sit.push({ k: ["Magic defence", "Magic defense"], it: "Athena's Shield / Radiant Armor", why: ["Shield and magic defence against burst mages.", "Shield dan magic defense lawan mage burst."] });
    if (has("cc")) sit.push({ k: ["Answer to CC", "Jawaban CC"], it: "Purify (battle spell)", why: ["Not an item: Purify removes the CC chain. Pick it instead of Flicker.", "Bukan item: Purify menghapus rantai CC. Ambil sebagai ganti Flicker."], spell: true });
    while (sit.length < 2) sit.push({ k: ["Flexible slot", "Slot fleksibel"], it: role === "roam" ? "Another team aura" : "Another damage item", why: ["No special threat ticked: more of what your hero wants.", "Tidak ada ancaman khusus: tambah yang dibutuhkan hero-mu."] });
    slots = slots.concat(sit.slice(0, 2));

    // 6. late
    slots.push(role === "roam" || role === "exp" ?
      { k: ["Late slot", "Slot akhir"], it: "Immortality / another defence", why: ["One more life wins the 20-minute fight.", "Satu nyawa tambahan memenangkan fight menit 20."] } :
      { k: ["Late survival", "Bertahan di late"], it: "Immortality", why: ["Carries who die first deal no damage. Late game, survival beats one more damage item.", "Carry yang mati duluan tidak memberi damage. Di late game, bertahan lebih penting dari satu item damage lagi."] });
    var extra = sit.slice(2);
    return { slots: slots, extra: extra };
  }

  function render(root) {
    var st = { role: "gold", dmg: "phys", th: ["heal"] };
    try { var sv = JSON.parse(localStorage.getItem("ml101-build")); if (sv && sv.role) st = sv; } catch (e) { /* ignore */ }
    root.innerHTML =
      '<div class="bh-controls">' +
      '<div><div class="bh-label">' + bi("Your role", "Role kamu") + '</div><div class="seg" data-g="role">' + ROLES.map(function (r) { return '<button data-role="' + r[0] + '">' + r[1] + "</button>"; }).join("") + "</div></div>" +
      '<div><div class="bh-label">' + bi("Your damage", "Damage kamu") + '</div><div class="seg" data-g="dmg"><button data-dmg="phys">Physical</button><button data-dmg="magic">Magic</button></div></div>' +
      '<div class="bh-threats"><div class="bh-label">' + bi("What does the enemy have?", "Lawan punya apa?") + "</div>" + THREATS.map(function (t) {
        return '<label class="chk"><input type="checkbox" data-th="' + t[0] + '"> ' + bi(t[1], t[2]) + "</label>";
      }).join("") + "</div></div>" +
      '<div class="bh-slots" id="bhSlots"></div><div id="bhExtra"></div>';
    function draw() {
      root.querySelectorAll("[data-role]").forEach(function (b) { b.classList.toggle("on", b.dataset.role === st.role); });
      root.querySelectorAll("[data-dmg]").forEach(function (b) { b.classList.toggle("on", b.dataset.dmg === st.dmg); });
      root.querySelectorAll("[data-th]").forEach(function (c) { c.checked = st.th.indexOf(c.dataset.th) >= 0; });
      var p = plan(st.role, st.dmg, st.th);
      root.querySelector("#bhSlots").innerHTML = p.slots.map(function (s, i) {
        return '<div class="bh-slot' + (s.hot ? " hot" : "") + '"><div class="n">' + (i + 1) + '</div><div class="k">' + bi(s.k[0], s.k[1]) + '</div><div class="it">' + esc(s.it) + '</div><div class="why">' + bi(s.why[0], s.why[1]) + "</div></div>";
      }).join("");
      root.querySelector("#bhExtra").innerHTML = p.extra.length ? '<p class="muted">' + bi("Also consider: ", "Pertimbangkan juga: ") + p.extra.map(function (s) { return esc(s.it); }).join(" · ") + "</p>" : "";
      try { localStorage.setItem("ml101-build", JSON.stringify(st)); } catch (e) { /* ignore */ }
    }
    root.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.role) { st.role = b.dataset.role; if (st.role === "mid") st.dmg = "magic"; if (st.role === "gold") st.dmg = "phys"; }
      if (b.dataset.dmg) st.dmg = b.dataset.dmg;
      draw();
    });
    root.addEventListener("change", function (e) {
      if (!e.target.dataset.th) return;
      st.th = Array.prototype.slice.call(root.querySelectorAll("[data-th]:checked")).map(function (c) { return c.dataset.th; });
      draw();
    });
    draw();
  }

  window.BuildHelper = { render: render, plan: plan };
})();
