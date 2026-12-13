/* "What would you do?" decision scenarios. Each has one best answer and an explanation.
   Real games have more information than a paragraph can hold; the point is the reasoning. */
window.SCENARIOS = [
  {
    role: "jungle",
    en: { q: "1:55. You are the jungler, level 4 after your first clear. The enemy jungler was just seen on the far side of the map at his red buff. Your EXP laner and roamer are near the Turtle pit and Turtle spawns at 2:00.",
      o: ["Invade the enemy blue buff", "Contest Turtle with your EXP laner and roamer", "Farm your second camp, then decide", "Gank mid lane"],
      e: "You know where the enemy jungler is: far from Turtle. Your side has numbers near the pit. That is the textbook moment to take a free first Turtle. Invading blue is possible but gives less team gold and risks a collapse; farming wastes the information you were just given." },
    id: { q: "1:55. Kamu jungler, level 4 setelah clear pertama. Jungler lawan baru terlihat di sisi jauh map, di red buff-nya. EXP laner dan roamer kamu dekat pit Turtle, dan Turtle muncul jam 2:00.",
      o: ["Invade blue buff lawan", "Ambil Turtle bersama EXP laner dan roamer", "Farm camp kedua dulu, baru putuskan", "Gank mid lane"],
      e: "Kamu tahu posisi jungler lawan: jauh dari Turtle. Tim kamu unggul jumlah di dekat pit. Ini momen klasik untuk Turtle pertama gratis. Invade blue mungkin bisa, tapi gold tim lebih kecil dan berisiko di-collapse; farm berarti membuang informasi yang baru saja kamu dapat." },
    answer: 1
  },
  {
    role: "gold",
    en: { q: "4:30. You are gold laner, slightly ahead. The enemy gold laner and roamer have both disappeared from your lane. Your tower is healthy; the next wave arrives in a few seconds.",
      o: ["Push the wave under their tower", "Clear the wave at your tower and ping 'missing'", "Chase into the river to find them", "Take their jungle camp"],
      e: "Two enemies missing from your lane means they are either rotating to another lane or waiting in the bush for you. Clearing safely keeps your gold flowing without exposure, and pinging warns mid and jungle that a 2-man rotation is coming. Pushing deep or face-checking the river is exactly what a hidden roamer wants." },
    id: { q: "4:30. Kamu gold laner, sedikit unggul. Gold laner dan roamer lawan sama-sama hilang dari lane. Tower kamu masih sehat; wave berikutnya datang beberapa detik lagi.",
      o: ["Push wave sampai bawah tower lawan", "Clear wave di tower sendiri dan ping 'hilang'", "Kejar ke river untuk mencari mereka", "Ambil camp jungle lawan"],
      e: "Dua musuh hilang dari lane artinya mereka rotasi ke lane lain atau menunggu di bush. Clear dengan aman menjaga gold tetap masuk tanpa risiko, dan ping memperingatkan mid dan jungle bahwa ada rotasi 2 orang. Push dalam atau face-check river justru yang diinginkan roamer yang bersembunyi." },
    answer: 1
  },
  {
    role: "all",
    en: { q: "8:10. Lord just spawned. Your team won a fight 3-for-1 but your jungler is at 30% HP and Retribution is on cooldown for 15 seconds. The enemy jungler is alive with Retribution up.",
      o: ["Start Lord now while they are down", "Push the nearest tower with your 4 healthy members while the jungler resets", "Back to base as a team", "Start Lord with only the gold laner hitting it"],
      e: "Starting Lord without your Retribution against an enemy jungler who has his is a coin flip you can lose to a single steal. The enemy is down three players: cash that advantage into a tower (guaranteed gold) while your jungler recovers, then set up Lord with the bushes cleared and Retribution ready." },
    id: { q: "8:10. Lord baru muncul. Tim kamu menang fight 3-banding-1, tapi jungler kamu tinggal 30% HP dan Retribution cooldown 15 detik. Jungler lawan masih hidup dengan Retribution siap.",
      o: ["Mulai Lord sekarang selagi mereka kurang orang", "Push tower terdekat dengan 4 anggota yang sehat sambil jungler reset", "Back ke base bersama", "Mulai Lord hanya dengan gold laner yang memukul"],
      e: "Mulai Lord tanpa Retribution saat jungler lawan punya Retribution itu taruhan yang bisa kalah oleh satu steal. Lawan kurang 3 orang: uangkan keunggulan itu menjadi tower (gold pasti) sambil jungler pulih, lalu setup Lord dengan bush sudah dicek dan Retribution siap." },
    answer: 1
  },
  {
    role: "roam",
    en: { q: "6:00. You are the roamer. Your mid laner is pushed and safe, your gold laner is fine, but your EXP laner is losing 1v1 and the enemy jungler was last seen near the EXP lane.",
      o: ["Stay with gold lane", "Go to EXP lane, stand at the jungle entrance to give vision, and help hold the wave", "Invade the enemy jungle alone", "Go mid to roam together"],
      e: "The weakest lane with the enemy jungler nearby is where a dive is about to happen. Your job as roamer is vision and protecting whoever is under threat, not standing next to a lane that is already safe. MLBB has no ward items: your body at the jungle entrance is the vision, and it turns their gank into a counter-gank." },
    id: { q: "6:00. Kamu roamer. Mid laner kamu sudah push dan aman, gold laner baik-baik saja, tapi EXP laner kalah 1v1 dan jungler lawan terakhir terlihat dekat EXP lane.",
      o: ["Tetap di gold lane", "Ke EXP lane, berdiri di pintu jungle untuk memberi vision, dan bantu tahan wave", "Invade jungle lawan sendirian", "Ke mid untuk roam bareng"],
      e: "Lane paling lemah dengan jungler lawan di dekatnya adalah tempat dive akan terjadi. Tugas roamer adalah vision dan melindungi yang terancam, bukan berdiri di lane yang sudah aman. MLBB tidak punya item ward: badanmu di pintu jungle itulah vision-nya, dan itu mengubah gank lawan menjadi counter-gank." },
    answer: 1
  },
  {
    role: "mid",
    en: { q: "3:00. You are mid. You just shoved your wave into the enemy tower. Turtle fight is starting near the river on one side; the enemy mid is still in lane.",
      o: ["Keep farming mid", "Rotate to Turtle immediately", "Try to dive the enemy mid under tower", "Go to the opposite side lane"],
      e: "Shoving first is what gives you permission to rotate: the enemy mid must clear the wave or lose tower HP. You arrive at Turtle first and the fight becomes 3v2 or better. This 'push, then move' rhythm is the core of mid-lane macro." },
    id: { q: "3:00. Kamu mid. Wave kamu baru didorong sampai tower lawan. Fight Turtle mulai di river di satu sisi; mid lawan masih di lane.",
      o: ["Tetap farm mid", "Langsung rotasi ke Turtle", "Coba dive mid lawan di bawah tower", "Ke side lane yang berlawanan"],
      e: "Mendorong wave duluan memberi kamu 'izin' rotasi: mid lawan harus clear wave atau tower-nya terkikis. Kamu sampai di Turtle lebih dulu dan fight jadi 3v2 atau lebih baik. Ritme 'push, lalu gerak' ini inti macro mid lane." },
    answer: 1
  },
  {
    role: "exp",
    en: { q: "7:00. You are EXP laner and won your lane hard. Your team is grouping mid for the upcoming Lord at 8:00. Your side lane wave is about to crash into your outer tower.",
      o: ["Ignore the wave and group mid now", "Clear the wave, push it out, then join mid by about 7:40", "Split push the far side alone for the whole Lord fight", "Recall to buy items"],
      e: "A wave crashing into your tower right before an objective costs tower HP and gives the enemy free pressure. Clearing and pushing the wave out first means the enemy must deal with it during the Lord setup, and you still arrive in time. Splitting through the whole fight leaves your team 4v5 at the most important objective." },
    id: { q: "7:00. Kamu EXP laner dan menang lane telak. Tim berkumpul di mid untuk Lord jam 8:00. Wave di side lane kamu hampir menabrak outer tower sendiri.",
      o: ["Abaikan wave dan langsung kumpul mid", "Clear wave, dorong keluar, lalu gabung mid sekitar 7:40", "Split push sendirian di sisi jauh selama fight Lord", "Recall untuk beli item"],
      e: "Wave yang menabrak tower sesaat sebelum objektif membuat tower terkikis dan memberi tekanan gratis ke lawan. Clear dan dorong wave dulu artinya lawan yang harus mengurus wave saat setup Lord, dan kamu tetap datang tepat waktu. Split sepanjang fight membuat tim 4v5 di objektif terpenting." },
    answer: 1
  },
  {
    role: "all",
    en: { q: "14:00. You are behind by 5k gold. The enemy is starting Lord with all 5 members visible at the pit. Your team is full HP.",
      o: ["Fight them at the pit head-on", "Hide in fog near the pit, wait for Lord HP to drop, then engage with your best CC / burst on their carries", "Give up Lord and defend base", "Send one person to steal"],
      e: "Behind teams win by picking their moment, not by taking a fair fight. Lord taking damage from them means their HP and cooldowns drop too. Engaging from fog onto their carries (or stealing with your jungler's Retribution as the last resort) is your best odds. Conceding gives a strong team a free Lord push." },
    id: { q: "14:00. Kalian tertinggal 5k gold. Lawan mulai Lord dengan 5 anggota terlihat di pit. Tim kamu full HP.",
      o: ["Lawan mereka langsung di pit", "Sembunyi di fog dekat pit, tunggu HP Lord turun, lalu engage dengan CC/burst terbaik ke carry mereka", "Relakan Lord dan bertahan di base", "Kirim satu orang untuk steal"],
      e: "Tim yang tertinggal menang dengan memilih momen, bukan dengan fight yang adil. Saat mereka memukul Lord, HP dan cooldown mereka juga terkuras. Engage dari fog ke carry mereka (atau steal dengan Retribution jungler sebagai jalan terakhir) adalah peluang terbaik. Merelakan Lord memberi tim yang kuat dorongan Lord gratis." },
    answer: 1
  },
  {
    role: "all",
    en: { q: "16:00. You won a teamfight and killed 4. Their marksman is alive at their base. You have Lord on your side and two of your heroes are low HP.",
      o: ["Take Lord, then push with it", "Push straight into their base with what you have", "Farm the jungle", "Everyone recall"],
      e: "At 16:00 respawn timers are long, and a lone marksman cannot hold a base against three healthy heroes plus minions. Base turrets and the crystal win games; Lord is a tool for getting there. Spending 20–30 seconds on Lord hands back part of the respawn window. Exception: if your three remaining heroes are too low to tank base turrets, take Lord first and push with it. Farming or recalling throws the window away entirely." },
    id: { q: "16:00. Kalian menang teamfight dan membunuh 4. Marksman mereka hidup di base. Lord ada di sisimu dan dua hero kamu HP rendah.",
      o: ["Ambil Lord, lalu push bersama Lord", "Langsung push ke base dengan anggota yang ada", "Farm jungle", "Semua recall"],
      e: "Jam 16:00 timer respawn sudah lama, dan satu marksman tidak bisa menahan base melawan tiga hero sehat plus minion. Turret base dan crystal yang memenangkan game; Lord hanya alat untuk sampai ke sana. Menghabiskan 20–30 detik untuk Lord mengembalikan sebagian jendela respawn ke lawan. Pengecualian: kalau tiga hero tersisa terlalu tipis untuk menahan turret base, ambil Lord dulu lalu push bersamanya. Farm atau recall membuang jendela itu sepenuhnya." },
    answer: 1
  },
  {
    role: "jungle",
    en: { q: "0:40. Your first buff is up. The enemy roamer and mid are rotating toward your jungle at level 1 (you see them on the minimap). Your laners are still in lane.",
      o: ["Start your buff anyway", "Start the camp on the opposite side of your jungle and ping the invade", "Fight them alone", "Walk to lane and wait"],
      e: "Starting a buff while a 2-man invade arrives gets the buff stolen and you killed. Switching to the opposite side keeps your clear going, and pinging lets your laners collapse if they commit. Losing one buff is far cheaper than losing it plus first blood." },
    id: { q: "0:40. Buff pertama sudah ada. Roamer dan mid lawan rotasi ke jungle kamu di level 1 (terlihat di minimap). Laner kamu masih di lane.",
      o: ["Tetap mulai buff", "Mulai camp di sisi jungle yang berlawanan dan ping invade", "Lawan mereka sendirian", "Jalan ke lane dan tunggu"],
      e: "Memulai buff saat invade 2 orang datang berarti buff dicuri dan kamu mati. Pindah ke sisi berlawanan menjaga clear tetap jalan, dan ping memungkinkan laner collapse kalau lawan nekat. Kehilangan satu buff jauh lebih murah daripada kehilangan buff plus first blood." },
    answer: 1
  },
  {
    role: "gold",
    en: { q: "11:00. You are the gold laner with two items. A fight is happening in the river far from you; your team is 4v4 and the enemy gold laner is in the fight.",
      o: ["Farm your lane until you have three items", "Walk to the fight and arrive late", "Push the wave under their tower and hit the tower", "Join only if your team is winning"],
      e: "By mid-game the marksman's damage decides fights, and a 4v5 at 11:00 usually loses. Fights in MLBB often last longer than they look, so walking over is better than it sounds: you can still turn it or save someone. If the fight is truly out of reach, hitting their tower is the second-best way to make the enemy pay. Farming while your team fights without you is the classic solo-queue mistake." },
    id: { q: "11:00. Kamu gold laner dengan dua item. Ada fight di river yang jauh; tim kamu 4v4 dan gold laner lawan ikut fight.",
      o: ["Farm lane sampai tiga item", "Jalan ke fight walau datang terlambat", "Push wave ke bawah tower mereka dan pukul tower", "Ikut hanya kalau tim sedang menang"],
      e: "Di mid-game damage marksman yang menentukan fight, dan 4v5 di menit 11 biasanya kalah. Fight di MLBB sering lebih lama dari kelihatannya, jadi datang tetap berguna: kamu masih bisa membalikkan fight atau menyelamatkan teman. Kalau fight benar-benar tidak terjangkau, memukul tower lawan adalah cara kedua terbaik untuk menghukum. Farm saat tim fight tanpa kamu adalah kesalahan klasik solo queue." },
    answer: 1
  },
  {
    role: "all",
    en: { q: "Draft: your team has picked Atlas, Yve and Claude. The enemy has already shown Fanny and Ling. You have two picks left: EXP and jungle.",
      o: ["Two more damage heroes for maximum burst", "An anti-dash EXP (e.g. Minsitthar) and a jungler with point-and-click CC (e.g. Saber)", "Two tanks", "Whatever you are comfortable with"],
      e: "The enemy has shown two wall/cable divers who will hunt Yve and Claude. Minsitthar's ultimate denies both of their movement, and Saber can lock one down. Comfort matters, but when the enemy reveals a clear threat, the last picks are where you answer it." },
    id: { q: "Draft: tim kamu sudah pick Atlas, Yve, dan Claude. Lawan sudah menunjukkan Fanny dan Ling. Kamu punya dua pick tersisa: EXP dan jungle.",
      o: ["Dua hero damage lagi untuk burst maksimal", "EXP anti-dash (mis. Minsitthar) dan jungler dengan CC point-and-click (mis. Saber)", "Dua tank", "Apa pun yang kamu nyaman"],
      e: "Lawan menunjukkan dua diver tembok/kabel yang akan memburu Yve dan Claude. Ultimate Minsitthar mematikan pergerakan keduanya, dan Saber bisa mengunci salah satunya. Kenyamanan penting, tapi saat lawan membuka ancaman jelas, pick terakhir adalah tempat untuk menjawabnya." },
    answer: 1
  },
  {
    role: "all",
    en: { q: "18:00+. Late game, even gold. Lord respawns in 40 seconds. Both teams are full HP. Your side lane waves are pushed toward the enemy.",
      o: ["Send one person to split push the farthest lane right now", "Group as five, take the bushes around Lord, and keep side waves pushed until about 15 seconds before spawn", "Everyone farm jungle", "Dive their base turret"],
      e: "Late-game deaths are long, so the team that controls the area around Lord first usually wins the game. Pushed side waves mean the enemy must send someone to clear them (making it 5v4) while holding the bushes lets you see the fight coming. A lone split at this moment is the most common late-game throw." },
    id: { q: "18:00+. Late game, gold seimbang. Lord respawn 40 detik lagi. Kedua tim full HP. Wave side lane kamu sudah terdorong ke arah lawan.",
      o: ["Kirim satu orang split push lane terjauh sekarang", "Kumpul berlima, kuasai bush sekitar Lord, jaga wave side tetap terdorong sampai sekitar 15 detik sebelum spawn", "Semua farm jungle", "Dive turret base mereka"],
      e: "Kematian di late game lama, jadi tim yang menguasai area Lord lebih dulu biasanya memenangkan game. Wave side yang terdorong memaksa lawan mengirim orang untuk clear (jadi 5v4) sementara menguasai bush memperlihatkan fight yang akan datang. Split sendirian di momen ini adalah throw late game yang paling umum." },
    answer: 1
  }
];
