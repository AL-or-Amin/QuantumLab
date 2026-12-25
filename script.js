// ==========================================
// 1. DATABASE UNSUR, DROP RATE & HARGA JUAL
// ==========================================
const ELEMENTS_DATA = [
  { z: 1, sym: "H", name: "Hidrogen", cat: "nonlogam", r: 1, c: 1, weight: 30, rarity: "Common", price: 15, desc: "Gas paling ringan dan melimpah di alam semesta." },
  { z: 2, sym: "He", name: "Helium", cat: "nonlogam", r: 1, c: 18, weight: 20, rarity: "Common", price: 20, desc: "Gas mulia ringan untuk pendingin kriogenik." },
  { z: 3, sym: "Li", name: "Litium", cat: "logam", r: 2, c: 1, weight: 22, rarity: "Common", price: 20, desc: "Logam alkali ringan untuk baterai energi tinggi." },
  { z: 4, sym: "Be", name: "Berilium", cat: "logam", r: 2, c: 2, weight: 16, rarity: "Rare", price: 30, desc: "Logam alkali tanah kuat untuk struktur satelit." },
  { z: 5, sym: "B", name: "Boron", cat: "metaloid", r: 2, c: 13, weight: 28, rarity: "Common", price: 25, desc: "Metaloid semi-konduktor tahan panas." },
  { z: 6, sym: "C", name: "Karbon", cat: "nonlogam", r: 2, c: 14, weight: 28, rarity: "Common", price: 20, desc: "Pondasi kehidupan dan material nano-grafena." },
  { z: 7, sym: "N", name: "Nitrogen", cat: "nonlogam", r: 2, c: 15, weight: 25, rarity: "Common", price: 18, desc: "Menyusun 78% atmosfer Bumi." },
  { z: 8, sym: "O", name: "Oksigen", cat: "nonlogam", r: 2, c: 16, weight: 30, rarity: "Common", price: 15, desc: "Unsur vital pembakaran dan respirasi." },
  { z: 9, sym: "F", name: "Fluorin", cat: "nonlogam", r: 2, c: 17, weight: 14, rarity: "Rare", price: 35, desc: "Halogen paling reaktif di tabel periodik." },
  { z: 10, sym: "Ne", name: "Neon", cat: "nonlogam", r: 2, c: 18, weight: 12, rarity: "Rare", price: 40, desc: "Gas mulia pemancar cahaya plasma merah-oranye." },
  { z: 11, sym: "Na", name: "Natrium", cat: "logam", r: 3, c: 1, weight: 24, rarity: "Common", price: 20, desc: "Logam lunak reaktif pembentuk garam." },
  { z: 12, sym: "Mg", name: "Magnesium", cat: "logam", r: 3, c: 2, weight: 20, rarity: "Common", price: 22, desc: "Logam ringan yang menyala putih terang." },
  { z: 13, sym: "Al", name: "Aluminium", cat: "logam", r: 3, c: 13, weight: 24, rarity: "Common", price: 20, desc: "Logam ringan anti-karat untuk rangka pesawat." },
  { z: 14, sym: "Si", name: "Silikon", cat: "metaloid", r: 3, c: 14, weight: 32, rarity: "Common", price: 25, desc: "Metaloid utama pembuat mikroprosesor kuantum." },
  { z: 15, sym: "P", name: "Fosfor", cat: "nonlogam", r: 3, c: 15, weight: 18, rarity: "Common", price: 22, desc: "Unsur reaktif penyimpan energi sel." },
  { z: 16, sym: "S", name: "Belerang", cat: "nonlogam", r: 3, c: 16, weight: 20, rarity: "Common", price: 20, desc: "Nonlogam kuning vulkanik." },
  { z: 17, sym: "Cl", name: "Klorin", cat: "nonlogam", r: 3, c: 17, weight: 22, rarity: "Common", price: 22, desc: "Gas halogen pemurni dan pembentuk senyawa ionik." },
  { z: 18, sym: "Ar", name: "Argon", cat: "nonlogam", r: 3, c: 18, weight: 15, rarity: "Rare", price: 32, desc: "Gas pelindung pengelasan laser." },
  { z: 19, sym: "K", name: "Kalium", cat: "logam", r: 4, c: 1, weight: 20, rarity: "Common", price: 22, desc: "Logam alkali penting untuk impuls saraf." },
  { z: 20, sym: "Ca", name: "Kalsium", cat: "logam", r: 4, c: 2, weight: 20, rarity: "Common", price: 22, desc: "Logam penguat struktur mineral." },
  { z: 22, sym: "Ti", name: "Titanium", cat: "logam", r: 4, c: 4, weight: 14, rarity: "Rare", price: 45, desc: "Logam super kuat dan ringan untuk armor mecha." },
  { z: 26, sym: "Fe", name: "Besi", cat: "logam", r: 4, c: 8, weight: 26, rarity: "Common", price: 25, desc: "Logam transisi inti industri dan magnetisme." },
  { z: 29, sym: "Cu", name: "Tembaga", cat: "logam", r: 4, c: 11, weight: 22, rarity: "Common", price: 25, desc: "Konduktor listrik dan panas unggulan." },
  { z: 32, sym: "Ge", name: "Germanium", cat: "metaloid", r: 4, c: 14, weight: 20, rarity: "Rare", price: 40, desc: "Metaloid optik inframerah dan transistor." },
  { z: 33, sym: "As", name: "Arsenik", cat: "metaloid", r: 4, c: 15, weight: 18, rarity: "Rare", price: 35, desc: "Metaloid bahan semikonduktor laser." },
  { z: 47, sym: "Ag", name: "Perak", cat: "logam", r: 5, c: 11, weight: 12, rarity: "Rare", price: 55, desc: "Logam dengan konduktivitas listrik tertinggi." },
  { z: 51, sym: "Sb", name: "Antimon", cat: "metaloid", r: 5, c: 15, weight: 16, rarity: "Rare", price: 42, desc: "Metaloid pengeras paduan logam." },
  { z: 52, sym: "Te", name: "Telurium", cat: "metaloid", r: 5, c: 16, weight: 10, rarity: "Epic", price: 75, desc: "Metaloid langka untuk panel surya efisiensi tinggi." },
  { z: 79, sym: "Au", name: "Emas", cat: "logam", r: 6, c: 11, weight: 8, rarity: "Epic", price: 95, desc: "Logam mulia tahan korosi untuk sirkuit presisi." },
  { z: 92, sym: "U", name: "Uranium", cat: "logam", r: 9, c: 6, weight: 5, rarity: "Epic", price: 130, desc: "Logam radioaktif berat bahan bakar reaktor fisi." },
  { z: 94, sym: "Pu", name: "Plutonium", cat: "logam", r: 9, c: 8, weight: 4, rarity: "Epic", price: 150, desc: "Unsur aktinida berenergi nuklir ekstrem." },
  { z: 119, sym: "Uue", name: "Ununennium (Sintetis)", cat: "sintetis", r: 8, c: 1, weight: 0, rarity: "Mythic", price: 500, synthOnly: true, desc: "Unsur hipotesis periode 8 hasil fusi Uranium + Plutonium!" }
];

const FULL_118 = (() => {
  const map = new Map(ELEMENTS_DATA.map(e => [e.z, e]));
  const list = [];
  const positions = [
    [1,1],[1,18],
    [2,1],[2,2],[2,13],[2,14],[2,15],[2,16],[2,17],[2,18],
    [3,1],[3,2],[3,13],[3,14],[3,15],[3,16],[3,17],[3,18],
    ...Array.from({length:18}, (_,i)=>[4,i+1]),
    ...Array.from({length:18}, (_,i)=>[5,i+1]),
    [6,1],[6,2], ...Array.from({length:15}, (_,i)=>[8,i+4]), ...Array.from({length:15}, (_,i)=>[6,i+4]),
    [7,1],[7,2], ...Array.from({length:15}, (_,i)=>[9,i+4]), ...Array.from({length:15}, (_,i)=>[7,i+4])
  ];
  for (let z = 1; z <= 118; z++) {
    if (map.has(z)) {
      list.push(map.get(z));
    } else {
      const [r, c] = positions[z - 1] || [7, 18];
      const cat = c >= 14 && r <= 5 ? "nonlogam" : (c === 13 || c === 14 ? "metaloid" : "logam");
      list.push({
        z: z,
        sym: "E" + z,
        name: "Unsur #" + z,
        cat: cat,
        r: r,
        c: c,
        price: 25,
        desc: "Unsur tabel periodik nomor atom " + z + "."
      });
    }
  }
  list.push(map.get(119));
  return list;
})();

// ==========================================
// 2. DATABASE AVATAR PROFIL (LEVEL & STORE)
// ==========================================
const AVATARS = [
  {
    id: "av_default",
    name: "Peneliti Kadet",
    unlockText: "Default (Lv.1)",
    svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#0b1324" stroke="#38bdf8" stroke-width="2.5"/><path d="M22 88 C22 66, 78 66, 78 88" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><circle cx="50" cy="42" r="18" fill="#fde68a"/><rect x="33" y="36" width="34" height="10" rx="4" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.5"/><line x1="50" y1="36" x2="50" y2="46" stroke="#0f172a" stroke-width="2"/><path d="M32 34 C34 20, 66 20, 68 34" fill="#334155"/></svg>'
  },
  {
    id: "av_lv3",
    name: "Ahli Kimia",
    unlockText: "Buka di Lv. 3",
    reqLv: 3,
    svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#052e16" stroke="#10b981" stroke-width="2.5"/><path d="M22 88 C22 66, 78 66, 78 88" fill="#064e3b" stroke="#34d399" stroke-width="2"/><circle cx="50" cy="42" r="18" fill="#fed7aa"/><rect x="32" y="35" width="36" height="11" rx="5" fill="#10b981" stroke="#a7f3d0" stroke-width="1.5"/><path d="M30 33 C35 16, 65 16, 70 33" fill="#065f46"/></svg>'
  },
  {
    id: "av_lv5",
    name: "Profesor Emas",
    unlockText: "Buka di Lv. 5",
    reqLv: 5,
    svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#451a03" stroke="#f59e0b" stroke-width="3"/><path d="M22 88 C22 66, 78 66, 78 88" fill="#78350f" stroke="#fbbf24" stroke-width="2"/><circle cx="50" cy="42" r="18" fill="#fde68a"/><rect x="31" y="35" width="38" height="11" rx="4" fill="#f59e0b" stroke="#fef08a" stroke-width="1.5"/><polygon points="50,12 58,24 42,24" fill="#fbbf24"/></svg>'
  },
  {
    id: "av_lv10",
    name: "Grand Legend",
    unlockText: "Buka di Lv. 10",
    reqLv: 10,
    svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#450a0a" stroke="#ef4444" stroke-width="3"/><path d="M20 88 C20 64, 80 64, 80 88" fill="#7f1d1d" stroke="#f87171" stroke-width="2"/><circle cx="50" cy="43" r="17" fill="#fed7aa"/><polygon points="32,37 68,37 64,47 36,47" fill="#dc2626" stroke="#fecaca" stroke-width="1.5"/><polygon points="34,24 42,14 50,22 58,14 66,24" fill="#fbbf24"/></svg>'
  },
  {
    id: "av_cyber",
    name: "Cyber Alchemist",
    unlockText: "Beli di Store (300 Qoin)",
    shopOnly: true,
    svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#2e1065" stroke="#a855f7" stroke-width="3"/><path d="M22 88 C22 66, 78 66, 78 88" fill="#4c1d95" stroke="#c084fc" stroke-width="2"/><circle cx="50" cy="42" r="18" fill="#e9d5ff"/><rect x="30" y="34" width="40" height="12" rx="6" fill="#9333ea" stroke="#f3e8ff" stroke-width="2"/><circle cx="42" cy="40" r="3" fill="#38bdf8"/><circle cx="58" cy="40" r="3" fill="#38bdf8"/></svg>'
  },
  {
    id: "av_mecha",
    name: "Mecha Android X-9",
    unlockText: "Beli di Store (450 Qoin)",
    shopOnly: true,
    svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#0f172a" stroke="#22d3ee" stroke-width="3"/><rect x="30" y="25" width="40" height="36" rx="8" fill="#334155" stroke="#38bdf8" stroke-width="2"/><rect x="35" y="36" width="30" height="10" rx="3" fill="#06b6d4"/><circle cx="43" cy="41" r="2.5" fill="#fff"/><circle cx="57" cy="41" r="2.5" fill="#fff"/><path d="M24 88 L32 65 L68 65 L76 88 Z" fill="#1e293b" stroke="#22d3ee" stroke-width="2"/></svg>'
  }
];

// ==========================================
// 3. RESEP KOMBINASI (GROWTOPIA STYLE)
// ==========================================
const RECIPES = [
  {
    inputs: ["H", "O"],
    output: { id: "ITEM_H2O", sym: "H₂O", name: "Air Murni", type: "compound", value: 40 },
    exp: 35,
    qoin: 40,
    msg: "Sintesis Berhasil! Terbentuk Air Murni (H₂O)."
  },
  {
    inputs: ["Na", "Cl"],
    output: { id: "ITEM_NACL", sym: "NaCl", name: "Kristal Garam", type: "compound", value: 50 },
    exp: 40,
    qoin: 50,
    msg: "Reaksi Ionik Sukses! Terbentuk Kristal Garam (NaCl)."
  },
  {
    inputs: ["Fe", "C"],
    output: { id: "ITEM_STEEL", sym: "Steel", name: "Baja Karbon", type: "compound", value: 75 },
    exp: 60,
    qoin: 75,
    msg: "Metalurgi Sukses! Baja Karbon siap dipakai untuk konstruksi."
  },
  {
    inputs: ["Si", "Au", "Ne"],
    output: { id: "GEAR_VISOR", sym: "🥽", name: "Cybernetic Visor", type: "gear", value: 250 },
    exp: 150,
    qoin: 200,
    msg: "GEAR LANGKA TERCIPTA! Cybernetic Visor masuk ke Storage!"
  },
  {
    inputs: ["U", "Pu"],
    unlockZ: 119,
    output: { id: "EL_119", sym: "Uue", name: "Ununennium (119)", type: "element", z: 119, value: 500 },
    exp: 300,
    qoin: 350,
    msg: "TEROBOSAN SEJARAH! Unsur Sintetis #119 Ununennium berhasil ditemukan!"
  }
];

// ==========================================
// 4. VISUAL NOVEL SCRIPT & QUESTS
// ==========================================
const STORY_CHAPTERS = [
  {
    chapter: "BAB 1: PERCIKAN PERTAMA",
    lines: [
      { speaker: "Dr. Nova (Mentor Lab)", text: "Selamat datang di Quantum Lab, Ilmuwan Pemula! Mulai hari ini, fasilitas eksperimen ini berada di bawah kendalimu." },
      { speaker: "Dr. Nova (Mentor Lab)", text: "Gunakan Quantum Energy untuk mengaktifkan Quantum Particle Collider dan mengekstrak unsur-unsur dari tabel periodik." },
      { speaker: "Dr. Nova (Mentor Lab)", text: "Tugas pertamamu: Buka tab Quantum Collider dan lakukan 1x Gacha sekarang!" }
    ]
  },
  {
    chapter: "BAB 2: REAKSI SINTESIS",
    lines: [
      { speaker: "Dr. Nova (Mentor Lab)", text: "Kerja bagus! Kamu sudah mendapatkan unsur pertamamu dan menyimpannya di Storage bawah." },
      { speaker: "Dr. Nova (Mentor Lab)", text: "Sekarang coba gabungkan minimal 2 unsur berbeda di Lab Combiner—misalnya Hidrogen (H) dan Oksigen (O)—untuk menciptakan senyawa baru!" }
    ]
  },
  {
    chapter: "BAB 3: MENUJU ILMUWAN LEGEND",
    lines: [
      { speaker: "Dr. Nova (Mentor Lab)", text: "Luar biasa! Kamu mulai menguasai hukum reaksi kimia dan fisika kuantum." },
      { speaker: "Dr. Nova (Mentor Lab)", text: "Terus kumpulkan 118 unsur di Index, ciptakan Cybernetic Visor, dan temukan Unsur Sintetis #119 untuk meraih gelar Ilmuwan Legend!" }
    ]
  }
];

const MAIN_QUESTS = [
  { id: 0, title: "Bab 1: Percikan Pertama", desc: "Lakukan 1x Gacha di Quantum Collider.", target: 1, rewardQoin: 100, rewardExp: 60 },
  { id: 1, title: "Bab 2: Reaksi Sintesis", desc: "Berhasil melakukan 1x Sintesis di Lab Combiner.", target: 1, rewardQoin: 150, rewardExp: 100 },
  { id: 2, title: "Bab 3: Kolektor Periodik", desc: "Buka minimal 6 unsur berbeda di Index.", target: 6, rewardQoin: 300, rewardExp: 200 }
];

const SIDE_QUESTS = [
  { title: "Eksperimen Harian", desc: "Lakukan 3x Gacha Partikel.", type: "gacha", target: 3, rewardQoin: 90, rewardExp: 50 },
  { title: "Ahli Kombinasi", desc: "Lakukan 2x Kombinasi di Lab.", type: "combine", target: 2, rewardQoin: 120, rewardExp: 70 },
  { title: "Pemburu Unsur", desc: "Lakukan 5x Gacha Partikel.", type: "gacha", target: 5, rewardQoin: 160, rewardExp: 90 }
];

// ==========================================
// 5. GAME STATE & LOCAL STORAGE
// ==========================================
const SAVE_KEY = "quantum_lab_save_v2";

let state = {
  playerName: "Dr. Arka",
  selectedAvatar: "av_default",
  ownedAvatars: ["av_default"],
  lv: 1,
  exp: 0,
  qoin: 250,
  energy: 25,
  maxSlots: 24,
  unlockedZ: [1, 8],
  inventory: [
    { id: "EL_1", sym: "H", name: "Hidrogen", type: "element", z: 1, qty: 2, value: 15 },
    { id: "EL_8", sym: "O", name: "Oksigen", type: "element", z: 8, qty: 2, value: 15 }
  ],
  combinerSlots: [null, null, null],
  mqIndex: 0,
  mqProgress: 0,
  sqIndex: 0,
  sqProgress: 0,
  storySeen: false
};

let activeBanner = "logam";
let selectedInvIndex = null;
let vnChapterIdx = 0;
let vnLineIdx = 0;

function saveGame() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem("quantum_lab_save_v1");
  if (raw) {
    try {
      state = Object.assign({}, state, JSON.parse(raw));
      if (!Array.isArray(state.ownedAvatars)) state.ownedAvatars = ["av_default"];
    } catch (e) {
      console.error("Save rusak, memuat default.");
    }
  }
}

// ==========================================
// 6. CORE PROGRESSION, AVATAR & PROFILE UI
// ==========================================
function getExpNeeded(lv) {
  return lv * 100;
}

function checkLevelAvatarUnlocks() {
  AVATARS.forEach(av => {
    if (av.reqLv && state.lv >= av.reqLv && !state.ownedAvatars.includes(av.id)) {
      state.ownedAvatars.push(av.id);
    }
  });
}

function addExp(amount) {
  state.exp += amount;
  while (state.exp >= getExpNeeded(state.lv)) {
    state.exp -= getExpNeeded(state.lv);
    state.lv++;
    checkLevelAvatarUnlocks();
    showBannerMsg("🎉 NAIK LEVEL! Sekarang kamu Level " + state.lv + "!", false);
  }
  updateAllUI();
}

function updateProfileUI() {
  checkLevelAvatarUnlocks();
  document.getElementById("player-name").textContent = state.playerName || "Dr. Arka";

  const currentAv = AVATARS.find(a => a.id === state.selectedAvatar) || AVATARS[0];
  document.getElementById("active-avatar-render").innerHTML = currentAv.svg;

  document.getElementById("player-lv").textContent = state.lv;
  const needed = getExpNeeded(state.lv);
  document.getElementById("exp-text").textContent = state.exp + " / " + needed + " EXP";
  const pct = Math.min(100, (state.exp / needed) * 100);
  document.getElementById("exp-bar-fill").style.width = pct + "%";

  document.getElementById("qoin-val").textContent = state.qoin;
  document.getElementById("energy-val").textContent = state.energy;

  const badgeEl = document.getElementById("rank-badge");
  const titleEl = document.getElementById("rank-title");
  const iconEl = document.getElementById("badge-icon");

  badgeEl.className = "badge";
  if (state.lv >= 10) {
    badgeEl.classList.add("badge-legend");
    titleEl.textContent = "Ilmuwan Legend";
    iconEl.textContent = "👑";
  } else if (state.lv >= 5) {
    badgeEl.classList.add("badge-expert");
    titleEl.textContent = "Ilmuwan Ahli";
    iconEl.textContent = "⭐";
  } else {
    badgeEl.classList.add("badge-novice");
    titleEl.textContent = "Ilmuwan Pemula";
    iconEl.textContent = "💠";
  }

  const slot2 = document.getElementById("slot-2");
  if (state.lv >= 3) {
    slot2.classList.remove("locked");
    if (!state.combinerSlots[2]) {
      slot2.innerHTML = '<span class="slot-hint">+ Unsur 3</span>';
    }
  }

  const btnCyber = document.getElementById("btn-buy-av-cyber");
  const btnMecha = document.getElementById("btn-buy-av-mecha");
  if (btnCyber && state.ownedAvatars.includes("av_cyber")) {
    btnCyber.textContent = "Dimiliki";
    btnCyber.disabled = true;
  }
  if (btnMecha && state.ownedAvatars.includes("av_mecha")) {
    btnMecha.textContent = "Dimiliki";
    btnMecha.disabled = true;
  }
}

function renderAvatarGallery() {
  const gallery = document.getElementById("avatar-gallery");
  gallery.innerHTML = "";
  document.getElementById("input-player-name").value = state.playerName;

  AVATARS.forEach(av => {
    const isOwned = state.ownedAvatars.includes(av.id);
    const isActive = state.selectedAvatar === av.id;

    const card = document.createElement("div");
    card.className = "av-card" + (isActive ? " active" : "") + (!isOwned ? " locked" : "");
    card.innerHTML = av.svg + "<h5>" + av.name + "</h5><small>" + (isActive ? "✅ Dipakai" : (isOwned ? "Klik untuk pakai" : "🔒 " + av.unlockText)) + "</small>";

    if (isOwned) {
      card.onclick = function() {
        state.selectedAvatar = av.id;
        updateAllUI();
        renderAvatarGallery();
      };
    }
    gallery.appendChild(card);
  });
}

// ==========================================
// 7. INVENTORY SYSTEM (DENGAN HARGA JUAL)
// ==========================================
function addItemToInventory(itemObj, count) {
  if (count === undefined) count = 1;
  const existing = state.inventory.find(i => i.id === itemObj.id);
  if (existing) {
    existing.qty += count;
    return true;
  }
  if (state.inventory.length >= state.maxSlots) {
    showBannerMsg("⚠️ Storage Penuh! Jual item atau upgrade slot di Shop.", true);
    return false;
  }
  state.inventory.push(Object.assign({}, itemObj, { qty: count }));
  return true;
}

function removeItemQty(index, count) {
  if (count === undefined) count = 1;
  const item = state.inventory[index];
  if (!item) return;
  item.qty -= count;
  if (item.qty <= 0) {
    state.inventory.splice(index, 1);
    if (selectedInvIndex === index) selectedInvIndex = null;
  }
}

function renderInventory() {
  const grid = document.getElementById("inventory-grid");
  grid.innerHTML = "";
  document.getElementById("slot-usage").textContent = state.inventory.length + " / " + state.maxSlots + " Slot";

  for (let i = 0; i < state.maxSlots; i++) {
    const slot = document.createElement("div");
    slot.className = "inv-slot" + (selectedInvIndex === i ? " selected" : "");
    const item = state.inventory[i];

    if (item) {
      slot.draggable = true;
      slot.innerHTML =
        "<span class='inv-price-badge'>" + item.value + "Q</span>" +
        "<strong>" + item.sym + "</strong>" +
        "<span class='inv-qty'>x" + item.qty + "</span>";
      slot.ondragstart = function(e) {
        e.dataTransfer.setData("invIndex", i);
      };
      slot.onclick = function() {
        selectedInvIndex = i;
        inspectText(
          "<strong>" + item.name + " (" + item.sym + ")</strong><br>" +
          "Stok: " + item.qty + " | Harga Jual: <span style='color:#fbbf24;font-weight:bold'>" + item.value + " Qoin / unit</span>"
        );
        renderInventory();
      };
    }
    grid.appendChild(slot);
  }

  const selItem = selectedInvIndex !== null ? state.inventory[selectedInvIndex] : null;
  const previewEl = document.getElementById("selected-item-preview");
  const sellBtn = document.getElementById("btn-inv-sell");

  if (selItem) {
    previewEl.innerHTML = "<strong>" + selItem.name + "</strong><br><small>Harga Jual: " + selItem.value + " Qoin</small>";
    sellBtn.textContent = "Jual (+" + selItem.value + " Qoin)";
  } else {
    previewEl.innerHTML = "Pilih Item di Kotak";
    sellBtn.textContent = "Jual Item";
  }

  document.getElementById("btn-inv-use").disabled = !selItem;
  sellBtn.disabled = !selItem;
  document.getElementById("btn-inv-drop").disabled = !selItem;
}

// ==========================================
// 8. COMBINER SYSTEM (GROWTOPIA LAB BLOCK)
// ==========================================
function allowDrop(e) {
  e.preventDefault();
}

function dropToSlot(e, slotIdx) {
  e.preventDefault();
  const invIdx = parseInt(e.dataTransfer.getData("invIndex"), 10);
  assignItemToCombiner(invIdx, slotIdx);
}

function assignItemToCombiner(invIdx, targetSlot) {
  if (targetSlot === undefined) targetSlot = null;
  if (targetSlot === 2 && state.lv < 3) {
    showBannerMsg("🔒 Slot ke-3 terbuka di Level 3!", true);
    return;
  }
  const item = state.inventory[invIdx];
  if (!item) return;

  if (targetSlot === null) {
    const maxS = state.lv >= 3 ? 3 : 2;
    for (let s = 0; s < maxS; s++) {
      if (!state.combinerSlots[s]) {
        targetSlot = s;
        break;
      }
    }
  }
  if (targetSlot === null) {
    showBannerMsg("⚠️ Semua slot combiner terisi!", true);
    return;
  }

  if (state.combinerSlots[targetSlot]) {
    addItemToInventory(state.combinerSlots[targetSlot], 1);
  }

  state.combinerSlots[targetSlot] = Object.assign({}, item, { qty: 1 });
  removeItemQty(invIdx, 1);
  updateAllUI();
}

function renderCombinerSlots() {
  for (let s = 0; s < 3; s++) {
    const el = document.querySelector('.combine-slot[data-slot="' + s + '"]');
    const item = state.combinerSlots[s];
    if (s === 2 && state.lv < 3) {
      el.classList.add("locked");
      el.innerHTML = '<span class="slot-hint">🔒 Lv.3</span>';
      continue;
    }
    el.classList.remove("locked");
    if (item) {
      el.classList.add("filled");
      el.innerHTML = "<strong>" + item.sym + "</strong><small>" + item.name + "</small>";
      el.onclick = function() {
        addItemToInventory(item, 1);
        state.combinerSlots[s] = null;
        updateAllUI();
      };
    } else {
      el.classList.remove("filled");
      el.innerHTML = '<span class="slot-hint">+ Unsur ' + (s + 1) + '</span>';
      el.onclick = null;
    }
  }
}

function executeCombine() {
  const filled = state.combinerSlots.filter(Boolean);
  if (filled.length < 2) {
    showBannerMsg("⚠️ Minimal masukkan 2 unsur berbeda untuk sintesis!", true);
    return;
  }

  const symbols = filled.map(i => i.sym);
  const uniqueSymbols = new Set(symbols);
  if (uniqueSymbols.size < 2) {
    showBannerMsg("⚠️ Harus menggunakan minimal 2 unsur yang BERBEDA!", true);
    return;
  }

  const matched = RECIPES.find(rec => {
    if (rec.inputs.length !== symbols.length) return false;
    return rec.inputs.every(req => symbols.includes(req));
  });

  state.combinerSlots = [null, null, null];

  if (matched) {
    addItemToInventory(matched.output, 1);
    if (matched.unlockZ && !state.unlockedZ.includes(matched.unlockZ)) {
      state.unlockedZ.push(matched.unlockZ);
    }
    state.qoin += matched.qoin;
    addExp(matched.exp);
    advanceQuest("combine", 1);
    showBannerMsg(
      "✨ " + matched.msg + " [Nilai Jual: " + matched.output.value + " Qoin] (+" + matched.qoin + " Qoin, +" + matched.exp + " EXP)",
      false
    );
  } else {
    addItemToInventory({ id: "ITEM_SLAG", sym: "Res", name: "Residu Reaksi", type: "compound", value: 15 }, 1);
    addExp(10);
    advanceQuest("combine", 1);
    showBannerMsg("💥 Reaksi tidak stabil! Terbentuk Residu Reaksi [Nilai Jual: 15 Qoin] (+10 EXP).", true);
  }

  updateAllUI();
}

function showBannerMsg(text, isError) {
  const b = document.getElementById("combine-result-banner");
  b.textContent = text;
  b.className = "result-banner" + (isError ? " error" : "");
  b.classList.remove("hidden");
}

// ==========================================
// 9. QUANTUM PARTICLE COLLIDER & DROP RATES
// ==========================================
const BANNER_INFO = {
  logam: {
    title: "PARTICLE STREAM: LOGAM",
    desc: "Memfokuskan tumbukan partikel untuk mengekstrak unsur Logam Alkali, Transisi, hingga Radioaktif."
  },
  nonlogam: {
    title: "PARTICLE STREAM: NONLOGAM",
    desc: "Mengekstrak gas ringan, halogen reaktif, karbon, oksigen, hingga gas mulia."
  },
  metaloid: {
    title: "PARTICLE STREAM: METALOID",
    desc: "Menghasilkan unsur semikonduktor langka seperti Silikon, Boron, Germanium, dan Telurium."
  }
};

function getBannerPoolWithRates(bannerCat) {
  const pool = ELEMENTS_DATA.filter(e => e.cat === bannerCat && !e.synthOnly);
  const totalWeight = pool.reduce((sum, el) => sum + (el.weight || 10), 0);
  return pool.map(el => {
    const pct = (((el.weight || 10) / totalWeight) * 100).toFixed(2);
    return Object.assign({}, el, { chance: pct });
  }).sort((a, b) => parseFloat(b.chance) - parseFloat(a.chance));
}

function openDropRatesModal() {
  const items = getBannerPoolWithRates(activeBanner);
  document.getElementById("rates-modal-title").textContent = "📊 DROP RATE: " + activeBanner.toUpperCase();
  const listEl = document.getElementById("rates-list");
  listEl.innerHTML = "";

  items.forEach(el => {
    const rarClass = "rar-" + (el.rarity || "Common").toLowerCase();
    const row = document.createElement("div");
    row.className = "rate-row";
    row.innerHTML =
      "<div><strong>#" + el.z + " " + el.name + " (" + el.sym + ")</strong>" +
      "<span class='rate-rarity " + rarClass + "'>" + (el.rarity || "Common") + "</span>" +
      " <small style='color:#fbbf24'>[Jual: " + el.price + " Qoin]</small></div>" +
      "<span class='rate-badge'>" + el.chance + "%</span>";
    listEl.appendChild(row);
  });

  document.getElementById("rates-modal").classList.remove("hidden");
}

function pullGacha(times) {
  const cost = times * 5;
  if (state.energy < cost) {
    alert("Quantum Energy tidak cukup! Butuh " + cost + " Q-Energy (Beli di Lab Store pakai Qoin).");
    return;
  }

  state.energy -= cost;
  const pool = ELEMENTS_DATA.filter(e => e.cat === activeBanner && !e.synthOnly);
  const totalWeight = pool.reduce((sum, el) => sum + (el.weight || 10), 0);
  const resContainer = document.getElementById("gacha-results");
  resContainer.innerHTML = "";

  for (let i = 0; i < times; i++) {
    let roll = Math.random() * totalWeight;
    let picked = pool[0];
    for (let j = 0; j < pool.length; j++) {
      roll -= (pool[j].weight || 10);
      if (roll <= 0) {
        picked = pool[j];
        break;
      }
    }

    const isNew = !state.unlockedZ.includes(picked.z);
    if (isNew) state.unlockedZ.push(picked.z);

    addItemToInventory({
      id: "EL_" + picked.z,
      sym: picked.sym,
      name: picked.name,
      type: "element",
      z: picked.z,
      value: picked.price || 25
    }, 1);

    const card = document.createElement("div");
    card.className = "pull-card";
    card.innerHTML =
      "<strong>" + picked.sym + "</strong> (#" + picked.z + ")<br>" +
      "<small>" + picked.name + (isNew ? " 🆕" : "") + "</small><br>" +
      "<small style='color:#fbbf24'>Jual: " + (picked.price || 25) + " Qoin</small>";
    resContainer.appendChild(card);
  }

  addExp(times * 15);
  advanceQuest("gacha", times);
  updateAllUI();
}

// ==========================================
// 10. PERIODIC TABLE INDEX (118 + 1 SYNTHETIC)
// ==========================================
function renderPeriodicIndex() {
  const grid = document.getElementById("periodic-grid");
  grid.innerHTML = "";
  const unlockedCount = state.unlockedZ.filter(z => z <= 118).length;
  document.getElementById("index-counter").textContent = unlockedCount + " / 118";

  FULL_118.forEach(el => {
    const cell = document.createElement("div");
    const unlocked = state.unlockedZ.includes(el.z);
    cell.style.gridRow = el.r;
    cell.style.gridColumn = el.c;

    if (unlocked) {
      cell.className = "pt-cell unlocked " + el.cat;
      cell.innerHTML = '<span style="font-size:0.48rem">' + el.z + "</span><strong>" + el.sym + "</strong>";
      cell.onclick = function() {
        inspectText(
          "<strong>#" + el.z + " " + el.name + " (" + el.sym + ")</strong> [" + el.cat.toUpperCase() + "] " +
          "<span style='color:#fbbf24'>(Harga Jual: " + (el.price || 25) + " Qoin)</span><br>" + el.desc
        );
      };
    } else {
      cell.className = "pt-cell";
      cell.innerHTML = "<strong>?</strong>";
      cell.onclick = function() {
        const hint = el.synthOnly ? "Hanya bisa diciptakan lewat Lab Combiner!" : "Dapatkan lewat Quantum Particle Collider.";
        inspectText("<strong>Unsur #" + el.z + " Belum Teridentifikasi</strong><br>" + hint);
      };
    }
    grid.appendChild(cell);
  });
}

function inspectText(html) {
  document.getElementById("inspector-text").innerHTML = html;
}

// ==========================================
// 11. QUEST & VISUAL NOVEL ENGINE
// ==========================================
function advanceQuest(actionType, amount) {
  const sq = SIDE_QUESTS[state.sqIndex % SIDE_QUESTS.length];
  if (sq.type === actionType) {
    state.sqProgress = Math.min(sq.target, state.sqProgress + amount);
  }

  const mq = MAIN_QUESTS[state.mqIndex];
  if (mq) {
    if (mq.id === 0 && actionType === "gacha") state.mqProgress = Math.min(mq.target, state.mqProgress + amount);
    if (mq.id === 1 && actionType === "combine") state.mqProgress = Math.min(mq.target, state.mqProgress + amount);
    if (mq.id === 2) state.mqProgress = Math.min(mq.target, state.unlockedZ.length);
  }
}

function renderQuests() {
  const mq = MAIN_QUESTS[state.mqIndex];
  if (mq) {
    if (mq.id === 2) state.mqProgress = Math.min(mq.target, state.unlockedZ.length);
    document.getElementById("mq-title").textContent = mq.title;
    document.getElementById("mq-desc").textContent = mq.desc;
    document.getElementById("mq-progress").textContent = state.mqProgress + "/" + mq.target;
    document.getElementById("btn-claim-mq").disabled = state.mqProgress < mq.target;
  } else {
    document.getElementById("mq-title").textContent = "Semua Bab Story Selesai!";
    document.getElementById("mq-desc").textContent = "Terus lengkapi 118 Unsur di Index Periodik.";
    document.getElementById("mq-progress").textContent = "MAX";
    document.getElementById("btn-claim-mq").disabled = true;
  }

  const sq = SIDE_QUESTS[state.sqIndex % SIDE_QUESTS.length];
  document.getElementById("sq-title").textContent = sq.title;
  document.getElementById("sq-desc").textContent = sq.desc;
  document.getElementById("sq-progress").textContent = state.sqProgress + "/" + sq.target;
  document.getElementById("btn-claim-sq").disabled = state.sqProgress < sq.target;
}

function openVN(chapterIdx) {
  vnChapterIdx = Math.min(chapterIdx, STORY_CHAPTERS.length - 1);
  vnLineIdx = 0;
  document.getElementById("vn-overlay").classList.remove("hidden");
  renderVNLine();
}

function renderVNLine() {
  const chap = STORY_CHAPTERS[vnChapterIdx];
  const line = chap.lines[vnLineIdx];
  document.getElementById("vn-chapter").textContent = chap.chapter;
  document.getElementById("vn-speaker").textContent = line.speaker;
  document.getElementById("vn-text").textContent = line.text;
}

// ==========================================
// 12. EVENT LISTENERS & INITIALIZATION
// ==========================================
function updateAllUI() {
  advanceQuest("check", 0);
  updateProfileUI();
  renderInventory();
  renderCombinerSlots();
  renderPeriodicIndex();
  renderQuests();
  saveGame();
}

document.addEventListener("DOMContentLoaded", function() {
  loadGame();

  // Tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.onclick = function() {
      document.querySelectorAll(".tab-btn, .tab-content").forEach(el => el.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    };
  });

  // Gacha Banners & Drop Rates Modal
  document.querySelectorAll(".banner-btn").forEach(btn => {
    btn.onclick = function() {
      document.querySelectorAll(".banner-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeBanner = btn.dataset.banner;
      const disp = document.getElementById("banner-card");
      disp.className = "banner-display " + activeBanner;
      document.getElementById("banner-title").textContent = BANNER_INFO[activeBanner].title;
      document.getElementById("banner-desc").textContent = BANNER_INFO[activeBanner].desc;
    };
  });

  document.getElementById("banner-card").onclick = openDropRatesModal;
  document.getElementById("btn-close-rates").onclick = function() {
    document.getElementById("rates-modal").classList.add("hidden");
  };

  document.getElementById("btn-pull-1").onclick = function() { pullGacha(1); };
  document.getElementById("btn-pull-5").onclick = function() { pullGacha(5); };

  // Profile & Avatar Modal
  document.getElementById("avatar-trigger").onclick = function() {
    renderAvatarGallery();
    document.getElementById("profile-modal").classList.remove("hidden");
  };
  document.getElementById("btn-close-profile").onclick = function() {
    document.getElementById("profile-modal").classList.add("hidden");
  };
  document.getElementById("btn-save-name").onclick = function() {
    const val = document.getElementById("input-player-name").value.trim();
    if (val) {
      state.playerName = val;
      updateAllUI();
      alert("Nama ilmuwan berhasil diubah menjadi " + val + "!");
    }
  };

  // Combiner buttons
  document.getElementById("btn-combine").onclick = executeCombine;
  document.getElementById("btn-clear-slots").onclick = function() {
    state.combinerSlots.forEach(item => {
      if (item) addItemToInventory(item, 1);
    });
    state.combinerSlots = [null, null, null];
    updateAllUI();
  };

  // Inventory Drawer Toggle & Buttons
  const drawer = document.getElementById("inventory-drawer");
  document.getElementById("drawer-handle").onclick = function() {
    drawer.classList.toggle("open");
  };

  document.getElementById("btn-inv-use").onclick = function() {
    if (selectedInvIndex !== null) assignItemToCombiner(selectedInvIndex);
  };
  document.getElementById("btn-inv-sell").onclick = function() {
    if (selectedInvIndex === null) return;
    const item = state.inventory[selectedInvIndex];
    state.qoin += item.value;
    removeItemQty(selectedInvIndex, 1);
    updateAllUI();
  };
  document.getElementById("btn-inv-drop").onclick = function() {
    if (selectedInvIndex === null) return;
    removeItemQty(selectedInvIndex, 1);
    updateAllUI();
  };

  // Quests Claim
  document.getElementById("btn-claim-mq").onclick = function() {
    const mq = MAIN_QUESTS[state.mqIndex];
    if (!mq || state.mqProgress < mq.target) return;
    state.qoin += mq.rewardQoin;
    addExp(mq.rewardExp);
    state.mqIndex++;
    state.mqProgress = 0;
    updateAllUI();
    if (state.mqIndex < STORY_CHAPTERS.length) openVN(state.mqIndex);
  };

  document.getElementById("btn-claim-sq").onclick = function() {
    const sq = SIDE_QUESTS[state.sqIndex % SIDE_QUESTS.length];
    if (state.sqProgress < sq.target) return;
    state.qoin += sq.rewardQoin;
    addExp(sq.rewardExp);
    state.sqIndex++;
    state.sqProgress = 0;
    updateAllUI();
  };

  // Visual Novel Controls
  document.getElementById("btn-story-replay").onclick = function() {
    openVN(state.mqIndex);
  };
  document.getElementById("btn-vn-next").onclick = function() {
    const chap = STORY_CHAPTERS[vnChapterIdx];
    if (vnLineIdx < chap.lines.length - 1) {
      vnLineIdx++;
      renderVNLine();
    } else {
      document.getElementById("vn-overlay").classList.add("hidden");
    }
  };
  document.getElementById("btn-vn-skip").onclick = function() {
    document.getElementById("vn-overlay").classList.add("hidden");
  };

  // Shop Modal
  document.getElementById("btn-open-shop").onclick = function() {
    document.getElementById("shop-modal").classList.remove("hidden");
  };
  document.getElementById("btn-close-shop").onclick = function() {
    document.getElementById("shop-modal").classList.add("hidden");
  };
  document.querySelectorAll(".btn-buy").forEach(btn => {
    btn.onclick = function() {
      const type = btn.dataset.buy;
      if (type === "energy" && state.qoin >= 100) {
        state.qoin -= 100;
        state.energy += 15;
      } else if (type === "storage" && state.qoin >= 200) {
        state.qoin -= 200;
        state.maxSlots += 6;
      } else if (type === "exp" && state.qoin >= 150) {
        state.qoin -= 150;
        addExp(120);
      } else if (type === "av_cyber" && state.qoin >= 300 && !state.ownedAvatars.includes("av_cyber")) {
        state.qoin -= 300;
        state.ownedAvatars.push("av_cyber");
        state.selectedAvatar = "av_cyber";
        alert("Avatar Cyber Alchemist berhasil dibeli dan dipasang!");
      } else if (type === "av_mecha" && state.qoin >= 450 && !state.ownedAvatars.includes("av_mecha")) {
        state.qoin -= 450;
        state.ownedAvatars.push("av_mecha");
        state.selectedAvatar = "av_mecha";
        alert("Avatar Mecha Android X-9 berhasil dibeli dan dipasang!");
      } else {
        alert("Qoin tidak cukup atau item sudah dimiliki!");
      }
      updateAllUI();
    };
  });

  // Reset Save
  document.getElementById("btn-reset-save").onclick = function() {
    if (confirm("Hapus semua progres dan mulai dari Lv.1 Ilmuwan Pemula?")) {
      localStorage.removeItem(SAVE_KEY);
      localStorage.removeItem("quantum_lab_save_v1");
      location.reload();
    }
  };

  // Passive Quantum Energy Regen (+1 setiap 15 detik)
  setInterval(function() {
    state.energy += 1;
    updateProfileUI();
    saveGame();
  }, 15000);

  updateAllUI();
  if (!state.storySeen) {
    state.storySeen = true;
    saveGame();
    openVN(0);
  }
});

// ==========================================
// 13. EXTENSION: EQUIP GEAR, BUFF & COMPOUND OUTLINE
// ==========================================
const GEAR_CATALOG = {
  GEAR_VISOR: {
    id: "GEAR_VISOR",
    sym: "🥽",
    name: "Cybernetic Visor",
    buffDesc: "+25% EXP & +15% Qoin",
    expMult: 1.25,
    qoinMult: 1.15,
    value: 250
  }
};

// Pastikan properti gear ada di state
if (!Array.isArray(state.ownedGears)) state.ownedGears = [];
if (state.equippedGear === undefined) state.equippedGear = null;

function getActiveGearBuff() {
  return state.equippedGear ? GEAR_CATALOG[state.equippedGear] : null;
}

// 1. Override addExp agar menerima buff dari Gear yang dipakai
const _origAddExp = addExp;
addExp = function(amount) {
  const buff = getActiveGearBuff();
  const finalExp = buff ? Math.round(amount * buff.expMult) : amount;
  _origAddExp(finalExp);
};

// 2. Override executeCombine agar Gear masuk ke Profil (bukan Inventory) & dapat buff Qoin
executeCombine = function() {
  const filled = state.combinerSlots.filter(Boolean);
  if (filled.length < 2) {
    showBannerMsg("⚠️ Minimal masukkan 2 unsur berbeda untuk sintesis!", true);
    return;
  }

  const symbols = filled.map(i => i.sym);
  const uniqueSymbols = new Set(symbols);
  if (uniqueSymbols.size < 2) {
    showBannerMsg("⚠️ Harus menggunakan minimal 2 unsur yang BERBEDA!", true);
    return;
  }

  const matched = RECIPES.find(rec => {
    if (rec.inputs.length !== symbols.length) return false;
    return rec.inputs.every(req => symbols.includes(req));
  });

  state.combinerSlots = [null, null, null];
  const buff = getActiveGearBuff();

  if (matched) {
    const qoinGain = buff ? Math.round(matched.qoin * buff.qoinMult) : matched.qoin;

    if (matched.output.type === "gear") {
      if (!state.ownedGears.includes(matched.output.id)) {
        state.ownedGears.push(matched.output.id);
        state.equippedGear = matched.output.id;
        showBannerMsg(
          "🛡️ GEAR BARU TERPASANG DI PROFIL! " + matched.output.name + " (" + GEAR_CATALOG[matched.output.id].buffDesc + ") [Nilai Jual: " + matched.output.value + " Qoin]",
          false
        );
      } else {
        state.qoin += matched.output.value;
        showBannerMsg(
          "✨ Kamu sudah punya " + matched.output.name + ", otomatis dikonversi menjadi +" + matched.output.value + " Qoin!",
          false
        );
      }
    } else {
      addItemToInventory(matched.output, 1);
      showBannerMsg(
        "✨ " + matched.msg + " [Nilai Jual: " + matched.output.value + " Qoin] (+" + qoinGain + " Qoin, +" + matched.exp + " EXP)",
        false
      );
    }

    if (matched.unlockZ && !state.unlockedZ.includes(matched.unlockZ)) {
      state.unlockedZ.push(matched.unlockZ);
    }
    state.qoin += qoinGain;
    addExp(matched.exp);
    advanceQuest("combine", 1);
  } else {
    addItemToInventory({ id: "ITEM_SLAG", sym: "Res", name: "Residu Reaksi", type: "compound", value: 15 }, 1);
    addExp(10);
    advanceQuest("combine", 1);
    showBannerMsg("💥 Reaksi tidak stabil! Terbentuk Residu Reaksi [Nilai Jual: 15 Qoin] (+10 EXP).", true);
  }

  updateAllUI();
};

// 3. Override renderInventory untuk memberi outline berbeda pada Senyawa (compound)
const _origRenderInventory = renderInventory;
renderInventory = function() {
  _origRenderInventory();
  const slots = document.querySelectorAll("#inventory-grid .inv-slot");
  slots.forEach((slotEl, idx) => {
    const item = state.inventory[idx];
    if (item && item.type === "compound") {
      slotEl.classList.add("type-compound");
    }
  });
};

// 4. Render daftar Equipment & Buff di dalam Modal Profil
function renderGearSection() {
  const listEl = document.getElementById("gear-list");
  const badgeEl = document.getElementById("active-buff-badge");
  if (!listEl || !badgeEl) return;

  const activeBuff = getActiveGearBuff();
  badgeEl.textContent = activeBuff ? "Buff Aktif: " + activeBuff.buffDesc : "Buff: Tidak ada";

  listEl.innerHTML = "";
  if (!state.ownedGears || state.ownedGears.length === 0) {
    listEl.innerHTML = "<small style='color:#94a3b8'>Belum ada Equipment. Coba sintesis <strong>Si + Au + Ne</strong> di Lab Combiner!</small>";
    return;
  }

  state.ownedGears.forEach(gearId => {
    const g = GEAR_CATALOG[gearId];
    if (!g) return;
    const isEq = state.equippedGear === gearId;

    const card = document.createElement("div");
    card.className = "gear-card" + (isEq ? " equipped" : "");
    card.innerHTML =
      "<div><strong>" + g.sym + " " + g.name + "</strong><br><small style='color:#6ee7b7'>" + g.buffDesc + "</small></div>" +
      "<div class='gear-actions'>" +
        "<button class='btn-gear-eq " + (isEq ? "active" : "") + "'>" + (isEq ? "Dipakai" : "Equip") + "</button>" +
        "<button class='btn-gear-sell'>Jual (+" + g.value + "Q)</button>" +
      "</div>";

    card.querySelector(".btn-gear-eq").onclick = function() {
      state.equippedGear = isEq ? null : gearId;
      updateAllUI();
      renderGearSection();
    };

    card.querySelector(".btn-gear-sell").onclick = function() {
      if (confirm("Jual " + g.name + " seharga " + g.value + " Qoin?")) {
        state.qoin += g.value;
        state.ownedGears = state.ownedGears.filter(id => id !== gearId);
        if (state.equippedGear === gearId) state.equippedGear = null;
        updateAllUI();
        renderGearSection();
      }
    };

    listEl.appendChild(card);
  });
}

// 5. Hook renderAvatarGallery agar otomatis merender Gear saat Profil dibuka
const _origRenderAvatarGallery = renderAvatarGallery;
renderAvatarGallery = function() {
  if (!Array.isArray(state.ownedGears)) state.ownedGears = [];
  _origRenderAvatarGallery();
  renderGearSection();
};

// ==========================================
// 14. EXTENSION V3: 118 UNSUR ASLI, 22 RESEP RAHASIA,
//     3 INDEX SWITCH, GEAR VISUAL EQUIP, SEARCH & SELL ALL
// ==========================================

// A. DATABASE LENGKAP 118 UNSUR ASLI TABEL PERIODIK
const REAL_118_RAW = [
  [1,"H","Hidrogen","nonlogam",1,1,30,15,"Gas paling ringan dan bahan bakar bintang."],
  [2,"He","Helium","nonlogam",1,18,22,20,"Gas mulia ringan untuk pendingin kriogenik."],
  [3,"Li","Litium","logam",2,1,24,20,"Logam alkali ringan untuk baterai kuantum."],
  [4,"Be","Berilium","logam",2,2,16,30,"Logam alkali tanah kuat untuk struktur satelit."],
  [5,"B","Boron","metaloid",2,13,28,25,"Metaloid semikonduktor tahan suhu ekstrem."],
  [6,"C","Karbon","nonlogam",2,14,30,20,"Pondasi kehidupan dan material grafena."],
  [7,"N","Nitrogen","nonlogam",2,15,28,18,"Menyusun 78% atmosfer Bumi."],
  [8,"O","Oksigen","nonlogam",2,16,30,15,"Gas vital pembakaran dan oksidasi."],
  [9,"F","Fluorin","nonlogam",2,17,15,35,"Halogen paling elektronegatif dan reaktif."],
  [10,"Ne","Neon","nonlogam",2,18,14,40,"Gas mulia pemancar cahaya plasma."],
  [11,"Na","Natrium","logam",3,1,25,20,"Logam alkali lunak reaktif pembentuk garam."],
  [12,"Mg","Magnesium","logam",3,2,22,22,"Logam ringan yang terbakar putih terang."],
  [13,"Al","Aluminium","logam",3,13,25,20,"Logam ringan anti-korosi."],
  [14,"Si","Silikon","metaloid",3,14,32,25,"Metaloid utama pembuat chip prosesor."],
  [15,"P","Fosfor","nonlogam",3,15,20,22,"Unsur reaktif penyimpan energi sel."],
  [16,"S","Belerang","nonlogam",3,16,22,20,"Nonlogam kuning vulkanik."],
  [17,"Cl","Klorin","nonlogam",3,17,24,22,"Gas halogen pembentuk senyawa ionik."],
  [18,"Ar","Argon","nonlogam",3,18,16,32,"Gas mulia pelindung pengelasan laser."],
  [19,"K","Kalium","logam",4,1,22,22,"Logam alkali reaktif penghantar impuls."],
  [20,"Ca","Kalsium","logam",4,2,22,22,"Logam penguat struktur mineral."],
  [21,"Sc","Skandium","logam",4,3,14,40,"Logam transisi ringan untuk dirgantara."],
  [22,"Ti","Titanium","logam",4,4,15,45,"Logam super kuat dan ringan tahan korosi."],
  [23,"V","Vanadium","logam",4,5,14,42,"Logam pengeras paduan baja."],
  [24,"Cr","Kromium","logam",4,6,16,38,"Logam mengilap tahan karat."],
  [25,"Mn","Mangan","logam",4,7,18,30,"Logam penting dalam produksi baja."],
  [26,"Fe","Besi","logam",4,8,28,25,"Logam transisi inti industri dan magnet."],
  [27,"Co","Kobalt","logam",4,9,15,45,"Logam biru magnetik untuk katoda baterai."],
  [28,"Ni","Nikel","logam",4,10,18,35,"Logam tahan panas dan korosi."],
  [29,"Cu","Tembaga","logam",4,11,24,25,"Konduktor listrik dan panas unggulan."],
  [30,"Zn","Seng","logam",4,12,22,25,"Logam pelindung galvanisasi besi."],
  [31,"Ga","Galium","logam",4,13,14,48,"Logam lunak yang meleleh di telapak tangan."],
  [32,"Ge","Germanium","metaloid",4,14,22,40,"Metaloid optik inframerah dan transistor."],
  [33,"As","Arsenik","metaloid",4,15,20,35,"Metaloid bahan semikonduktor laser."],
  [34,"Se","Selenium","nonlogam",4,16,15,38,"Nonlogam fotokonduktif untuk sel surya."],
  [35,"Br","Bromin","nonlogam",4,17,14,40,"Satu-satunya nonlogam berwujud cair di suhu ruang."],
  [36,"Kr","Kripton","nonlogam",4,18,12,50,"Gas mulia untuk lampu kilat berkecepatan tinggi."],
  [37,"Rb","Rubidium","logam",5,1,14,45,"Logam alkali untuk jam atom presisi."],
  [38,"Sr","Stronsium","logam",5,2,15,40,"Logam penghasil nyala merah terang."],
  [39,"Y","Itrium","logam",5,3,13,50,"Logam tanah jarang untuk laser kristal."],
  [40,"Zr","Zirkonium","logam",5,4,14,48,"Logam pelindung batang bahan bakar nuklir."],
  [41,"Nb","Niobium","logam",5,5,12,55,"Logam superkonduktor akselerator partikel."],
  [42,"Mo","Molibdenum","logam",5,6,14,48,"Logam titik leleh sangat tinggi."],
  [43,"Tc","Teknesium","logam",5,7,10,65,"Unsur sintetis pertama yang ditemukan."],
  [44,"Ru","Rutenium","logam",5,8,10,70,"Logam golongan platina untuk katalis."],
  [45,"Rh","Rodium","logam",5,9,8,85,"Logam mulia pemantul cahaya ultra-tinggi."],
  [46,"Pd","Paladium","logam",5,10,10,75,"Logam penyerap gas hidrogen."],
  [47,"Ag","Perak","logam",5,11,14,55,"Konduktor listrik terbaik di alam."],
  [48,"Cd","Kadmium","logam",5,12,14,40,"Logam lunak untuk sel fotovoltaik."],
  [49,"In","Indium","logam",5,13,13,50,"Logam pembentuk layar sentuh transparan."],
  [50,"Sn","Timah","logam",5,14,20,30,"Logam mudah ditempa pembentuk perunggu."],
  [51,"Sb","Antimon","metaloid",5,15,18,42,"Metaloid pengeras paduan logam."],
  [52,"Te","Telurium","metaloid",5,16,12,75,"Metaloid langka untuk panel surya."],
  [53,"I","Iodin","nonlogam",5,17,15,38,"Halogen padat ungu kehitaman."],
  [54,"Xe","Xenon","nonlogam",5,18,10,65,"Gas mulia untuk pendorong ion pesawat luar angkasa."],
  [55,"Cs","Sesium","logam",6,1,12,60,"Logam standar penentu waktu detik atomik."],
  [56,"Ba","Barium","logam",6,2,15,40,"Logam reaktif penyerap gas sisa tabung vakum."],
  [57,"La","Lantanum","logam",8,4,12,55,"Logam pembuka deret Lantanida."],
  [58,"Ce","Serium","logam",8,5,13,50,"Logam tanah jarang paling melimpah."],
  [59,"Pr","Praseodimium","logam",8,6,11,58,"Logam pembentuk kaca pelindung laser."],
  [60,"Nd","Neodimium","logam",8,7,12,65,"Bahan magnet permanen terkuat di dunia."],
  [61,"Pm","Prometium","logam",8,8,8,80,"Lantanida radioaktif bercahaya biru pucat."],
  [62,"Sm","Samarium","logam",8,9,10,65,"Logam magnet tahan suhu ekstrem."],
  [63,"Eu","Europium","logam",8,10,9,75,"Logam fosfor merah pada layar hologram."],
  [64,"Gd","Gadolinium","logam",8,11,10,68,"Logam dengan sifat magnetik unik."],
  [65,"Tb","Terbium","logam",8,12,9,75,"Logam pemancar cahaya hijau fosfor."],
  [66,"Dy","Disprosium","logam",8,13,9,75,"Logam penguat magnet neodimium."],
  [67,"Ho","Holmium","logam",8,14,8,80,"Logam dengan kekuatan magnetik tertinggi."],
  [68,"Er","Erbium","logam",8,15,9,75,"Logam penguat sinyal serat optik."],
  [69,"Tm","Tulium","logam",8,16,8,85,"Lantanida paling langka untuk sinar-X portabel."],
  [70,"Yb","Iterbium","logam",8,17,9,75,"Logam jam optik kuantum."],
  [71,"Lu","Lutesium","logam",8,18,8,85,"Logam terkeras di deret Lantanida."],
  [72,"Hf","Hafnium","logam",6,4,11,65,"Logam penyerap neutron reaktor nuklir."],
  [73,"Ta","Tantalum","logam",6,5,11,65,"Logam tahan asam untuk kapasitor mikro."],
  [74,"W","Wolfram","logam",6,6,13,60,"Logam dengan titik leleh tertinggi (3.422°C)."],
  [75,"Re","Renium","logam",6,7,8,90,"Logam superalloy mesin jet."],
  [76,"Os","Osmium","logam",6,8,7,100,"Logam alami terpadat di Bumi."],
  [77,"Ir","Iridium","logam",6,9,7,105,"Logam langka tahan korosi ekstrem."],
  [78,"Pt","Platina","logam",6,10,8,100,"Logam mulia katalis sel bahan bakar."],
  [79,"Au","Emas","logam",6,11,9,95,"Logam mulia konduktor presisi."],
  [80,"Hg","Raksa","logam",6,12,14,45,"Satu-satunya logam cair di suhu ruang."],
  [81,"Tl","Talium","logam",6,13,11,55,"Logam lunak untuk detektor inframerah."],
  [82,"Pb","Timbal","logam",6,14,20,30,"Logam berat perisai radiasi."],
  [83,"Bi","Bismut","logam",6,15,15,45,"Logam kristal pelangi diamagnetik."],
  [84,"Po","Polonium","metaloid",6,16,6,115,"Metaloid radioaktif pemancar partikel alfa."],
  [85,"At","Astatin","metaloid",6,17,5,130,"Unsur alami paling langka di kerak Bumi."],
  [86,"Rn","Radon","nonlogam",6,18,8,70,"Gas mulia radioaktif terberat."],
  [87,"Fr","Fransium","logam",7,1,5,135,"Logam alkali super reaktif dan berumur pendek."],
  [88,"Ra","Radium","logam",7,2,6,120,"Logam radioaktif bercahaya dalam gelap."],
  [89,"Ac","Aktinium","logam",9,4,6,120,"Logam pembuka deret Aktinida."],
  [90,"Th","Torium","logam",9,5,9,85,"Bahan bakar nuklir generasi masa depan."],
  [91,"Pa","Protaktinium","logam",9,6,6,120,"Aktinida langka radioaktif."],
  [92,"U","Uranium","logam",9,7,7,130,"Logam berat bahan bakar reaktor fisi."],
  [93,"Np","Neptunium","logam",9,8,6,135,"Unsur transuranium pertama."],
  [94,"Pu","Plutonium","logam",9,9,5,150,"Unsur aktinida berenergi nuklir ekstrem."],
  [95,"Am","Amerisium","logam",9,10,6,130,"Unsur sintetis untuk sensor partikel."],
  [96,"Cm","Kurium","logam",9,11,5,140,"Sumber tenaga termoelektrik wahana antariksa."],
  [97,"Bk","Berkelium","logam",9,12,4,155,"Aktinida sintetis berenergi tinggi."],
  [98,"Cf","Kalifornium","logam",9,13,4,165,"Pemancar neutron kuat untuk inisiasi reaktor."],
  [99,"Es","Einsteinium","logam",9,14,4,170,"Unsur sintetis dinamai dari Albert Einstein."],
  [100,"Fm","Fermium","logam",9,15,4,175,"Unsur terberat yang dibentuk lewat penangkapan neutron."],
  [101,"Md","Mendelevium","logam",9,16,3,185,"Dinamai dari Dmitri Mendeleev."],
  [102,"No","Nobelium","logam",9,17,3,190,"Aktinida sintetis berumur singkat."],
  [103,"Lr","Lawrensium","logam",9,18,3,195,"Penutup deret Aktinida."],
  [104,"Rf","Ruterfordium","logam",7,4,3,200,"Logam transaktinida superberat."],
  [105,"Db","Dubnium","logam",7,5,3,205,"Unsur sintetis akselerator ion berat."],
  [106,"Sg","Seaborgium","logam",7,6,3,210,"Unsur superberat golongan 6."],
  [107,"Bh","Bohrium","logam",7,7,3,215,"Dinamai dari fisikawan Niels Bohr."],
  [108,"Hs","Hasium","logam",7,8,2,225,"Unsur superberat super padat."],
  [109,"Mt","Meitnerium","logam",7,9,2,230,"Dinamai dari fisikawan Lise Meitner."],
  [110,"Ds","Darmstadtium","logam",7,10,2,235,"Unsur sintetis berumur milidetik."],
  [111,"Rg","Roentgenium","logam",7,11,2,240,"Logam mulia superberat golongan 11."],
  [112,"Cn","Kopernisium","logam",7,12,2,245,"Logam superberat volatil golongan 12."],
  [113,"Nh","Nihonium","logam",7,13,2,250,"Unsur pertama yang ditemukan di Asia."],
  [114,"Fl","Flerovium","logam",7,14,2,260,"Unsur di sekitar pulau stabilitas nuklir."],
  [115,"Mc","Moskovium","logam",7,15,2,270,"Unsur superberat golongan 15."],
  [116,"Lv","Livermorium","logam",7,16,2,280,"Unsur superberat golongan 16."],
  [117,"Ts","Tenesin","metaloid",7,17,1,300,"Halogen/metaloid superberat paling langka."],
  [118,"Og","Oganeson","nonlogam",7,18,1,350,"Gas mulia superberat penutup Tabel Periodik!"]
];

// Timpa ELEMENTS_DATA & FULL_118 dengan 118 unsur asli
ELEMENTS_DATA.length = 0;
FULL_118.length = 0;
REAL_118_RAW.forEach(item => {
  const rarity = item[5] >= 22 ? "Common" : (item[5] >= 10 ? "Rare" : (item[5] >= 4 ? "Epic" : "Mythic"));
  const obj = {
    z: item[0], sym: item[1], name: item[2], cat: item[3],
    r: item[4], c: item[5], weight: item[6], price: item[7],
    rarity: rarity, desc: item[8]
  };
  ELEMENTS_DATA.push(obj);
  FULL_118.push(obj);
});

// B. KATALOG GEAR (MENGUBAH AVATAR PROFIL + MEMBERI BUFF BESAR)
const V3_GEAR_DATA = {
  GEAR_VISOR: {
    id: "GEAR_VISOR", sym: "🥽", name: "Cybernetic Visor",
    buffDesc: "+40% EXP & +25% Qoin", expMult: 1.4, qoinMult: 1.25, value: 300,
    avatarSvg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#082f49" stroke="#38bdf8" stroke-width="3"/><path d="M22 88 C22 66, 78 66, 78 88" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><circle cx="50" cy="42" r="18" fill="#fde68a"/><rect x="28" y="34" width="44" height="13" rx="5" fill="#06b6d4" stroke="#ffffff" stroke-width="2"/><line x1="34" y1="40" x2="66" y2="40" stroke="#fef08a" stroke-width="2"/><path d="M32 33 C34 18, 66 18, 68 33" fill="#1e293b"/></svg>'
  },
  GEAR_COAT: {
    id: "GEAR_COAT", sym: "🥼", name: "Quantum Lab Coat",
    buffDesc: "+60% EXP Riset", expMult: 1.6, qoinMult: 1.0, value: 350,
    avatarSvg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#1e1b4b" stroke="#a855f7" stroke-width="3"/><path d="M18 88 L30 62 L70 62 L82 88 Z" fill="#f8fafc" stroke="#a855f7" stroke-width="2.5"/><circle cx="50" cy="42" r="18" fill="#fed7aa"/><rect x="33" y="36" width="34" height="10" rx="4" fill="#7c3aed" stroke="#e9d5ff" stroke-width="1.5"/><circle cx="50" cy="74" r="5" fill="#a855f7"/></svg>'
  },
  GEAR_GAUNTLET: {
    id: "GEAR_GAUNTLET", sym: "🦾", name: "Reactor Gauntlet",
    buffDesc: "+50% Qoin & +20% EXP", expMult: 1.2, qoinMult: 1.5, value: 450,
    avatarSvg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#451a03" stroke="#f59e0b" stroke-width="3"/><path d="M22 88 C22 66, 78 66, 78 88" fill="#78350f" stroke="#fbbf24" stroke-width="2"/><circle cx="50" cy="42" r="18" fill="#fde68a"/><rect x="32" y="35" width="36" height="11" rx="4" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/><circle cx="72" cy="72" r="11" fill="#f59e0b" stroke="#fef08a" stroke-width="2"/><circle cx="72" cy="72" r="4" fill="#38bdf8"/></svg>'
  },
  GEAR_CROWN: {
    id: "GEAR_CROWN", sym: "👑", name: "Singularity Crown",
    buffDesc: "+100% EXP & +80% Qoin", expMult: 2.0, qoinMult: 1.8, value: 900,
    avatarSvg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#450a0a" stroke="#ef4444" stroke-width="3.5"/><path d="M20 88 C20 64, 80 64, 80 88" fill="#7f1d1d" stroke="#fca5a5" stroke-width="2"/><circle cx="50" cy="44" r="17" fill="#fed7aa"/><polygon points="30,27 38,13 50,23 62,13 70,27" fill="#fbbf24" stroke="#fff" stroke-width="1.5"/><rect x="33" y="38" width="34" height="10" rx="4" fill="#dc2626" stroke="#fecaca" stroke-width="1.5"/></svg>'
  }
};

// C. 22 RESEP SINTESIS (18 SENYAWA + 4 GEAR) - RESEP DIRAHASIAKAN!
RECIPES.length = 0;
[
  // 18 Senyawa Kimia Dunia Nyata
  { inputs: ["H", "O"], output: { id: "CMP_H2O", sym: "H₂O", name: "Air Murni", type: "compound", value: 45 }, exp: 35, qoin: 40, msg: "Terbentuk Air Murni (H₂O)!" },
  { inputs: ["Na", "Cl"], output: { id: "CMP_NACL", sym: "NaCl", name: "Natrium Klorida", type: "compound", value: 55 }, exp: 40, qoin: 50, msg: "Terbentuk Kristal Garam (NaCl)!" },
  { inputs: ["C", "O"], output: { id: "CMP_CO2", sym: "CO₂", name: "Karbon Dioksida", type: "compound", value: 45 }, exp: 35, qoin: 40, msg: "Terbentuk Gas Karbon Dioksida (CO₂)!" },
  { inputs: ["N", "H"], output: { id: "CMP_NH3", sym: "NH₃", name: "Amonia", type: "compound", value: 50 }, exp: 40, qoin: 45, msg: "Terbentuk Senyawa Amonia (NH₃)!" },
  { inputs: ["C", "H"], output: { id: "CMP_CH4", sym: "CH₄", name: "Metana", type: "compound", value: 50 }, exp: 40, qoin: 45, msg: "Terbentuk Gas Metana (CH₄)!" },
  { inputs: ["H", "Cl"], output: { id: "CMP_HCL", sym: "HCl", name: "Asam Klorida", type: "compound", value: 60 }, exp: 45, qoin: 55, msg: "Terbentuk Asam Klorida (HCl)!" },
  { inputs: ["Fe", "C"], output: { id: "CMP_STEEL", sym: "Fe-C", name: "Baja Karbon", type: "compound", value: 85 }, exp: 65, qoin: 80, msg: "Terbentuk Paduan Baja Karbon!" },
  { inputs: ["Cu", "Sn"], output: { id: "CMP_BRONZE", sym: "Cu-Sn", name: "Perunggu", type: "compound", value: 90 }, exp: 70, qoin: 85, msg: "Terbentuk Logam Perunggu!" },
  { inputs: ["Cu", "Zn"], output: { id: "CMP_BRASS", sym: "Cu-Zn", name: "Kuningan", type: "compound", value: 85 }, exp: 65, qoin: 80, msg: "Terbentuk Paduan Kuningan!" },
  { inputs: ["Si", "O"], output: { id: "CMP_SIO2", sym: "SiO₂", name: "Kristal Kuarsa", type: "compound", value: 95 }, exp: 75, qoin: 90, msg: "Terbentuk Kristal Kuarsa Silika (SiO₂)!" },
  { inputs: ["Ca", "O"], output: { id: "CMP_CAO", sym: "CaO", name: "Kalsium Oksida", type: "compound", value: 65 }, exp: 50, qoin: 60, msg: "Terbentuk Kalsium Oksida (CaO)!" },
  { inputs: ["Al", "O"], output: { id: "CMP_AL2O3", sym: "Al₂O₃", name: "Safir Korundum", type: "compound", value: 110 }, exp: 85, qoin: 100, msg: "Terbentuk Kristal Korundum (Al₂O₃)!" },
  { inputs: ["Fe", "O"], output: { id: "CMP_FE2O3", sym: "Fe₂O₃", name: "Oksida Besi", type: "compound", value: 65 }, exp: 50, qoin: 60, msg: "Terbentuk Oksida Besi (Fe₂O₃)!" },
  { inputs: ["Ag", "Cl"], output: { id: "CMP_AGCL", sym: "AgCl", name: "Perak Klorida", type: "compound", value: 120 }, exp: 90, qoin: 110, msg: "Terbentuk Perak Klorida (AgCl)!" },
  { inputs: ["Ti", "N"], output: { id: "CMP_TIN", sym: "TiN", name: "Titanium Nitrida", type: "compound", value: 140 }, exp: 110, qoin: 130, msg: "Terbentuk Lapisan Emas Titanium Nitrida (TiN)!" },
  { inputs: ["H", "S", "O"], output: { id: "CMP_H2SO4", sym: "H₂SO₄", name: "Asam Sulfat", type: "compound", value: 130 }, exp: 100, qoin: 120, msg: "Terbentuk Asam Sulfat Pekat (H₂SO₄)!" },
  { inputs: ["Na", "O", "H"], output: { id: "CMP_NAOH", sym: "NaOH", name: "Soda Kaustik", type: "compound", value: 115 }, exp: 90, qoin: 105, msg: "Terbentuk Natrium Hidroksida (NaOH)!" },
  { inputs: ["Ca", "C", "O"], output: { id: "CMP_CACO3", sym: "CaCO₃", name: "Kalsium Karbonat", type: "compound", value: 125 }, exp: 95, qoin: 115, msg: "Terbentuk Mineral Kalsit (CaCO₃)!" },
  // 4 Gear Langka (Masuk ke Inventory & Bisa Di-Equip!)
  { inputs: ["Si", "Au", "Ne"], output: { id: "GEAR_VISOR", sym: "🥽", name: "Cybernetic Visor", type: "gear", value: 300 }, exp: 160, qoin: 200, msg: "GEAR LANGKA TERCIPTA! Cybernetic Visor masuk ke Inventory!" },
  { inputs: ["C", "H", "Ar"], output: { id: "GEAR_COAT", sym: "🥼", name: "Quantum Lab Coat", type: "gear", value: 350 }, exp: 180, qoin: 220, msg: "GEAR LANGKA TERCIPTA! Quantum Lab Coat masuk ke Inventory!" },
  { inputs: ["Ti", "Cu", "Li"], output: { id: "GEAR_GAUNTLET", sym: "🦾", name: "Reactor Gauntlet", type: "gear", value: 450 }, exp: 220, qoin: 280, msg: "GEAR LANGKA TERCIPTA! Reactor Gauntlet masuk ke Inventory!" },
  { inputs: ["Au", "Pt", "U"], output: { id: "GEAR_CROWN", sym: "👑", name: "Singularity Crown", type: "gear", value: 900 }, exp: 400, qoin: 500, msg: "GEAR MYTHIC TERCIPTA! Singularity Crown masuk ke Inventory!" }
].forEach(r => RECIPES.push(r));

// D. STATE & TRACKER INDEX SENYAWA / GEAR
if (!Array.isArray(state.discoveredItems)) state.discoveredItems = [];
if (state.equippedGear === undefined) state.equippedGear = null;
let activeIndexTab = "elements";
let invSearchQuery = "";

// Ganti Catatan Peneliti menjadi Teaser Misterius (Resep Dirahasiakan)
const recipeBookEl = document.querySelector(".recipe-book");
if (recipeBookEl) {
  recipeBookEl.innerHTML =
    "<h4>🔒 Jurnal Eksperimen Rahasia (22 Formula Tersembunyi):</h4>" +
    "<ul>" +
      "<li>🧪 <strong>18 Senyawa Kimia:</strong> Gabungkan gas, halogen, dan logam bumi (contoh: air, garam, asam, paduan logam).</li>" +
      "<li>🥽 <strong>Cybernetic Visor:</strong> Paduan metaloid chip + logam mulia + gas neon.</li>" +
      "<li>🥼 <strong>Quantum Lab Coat:</strong> Serat karbon + gas ringan + pelindung argon.</li>" +
      "<li>🦾 <strong>Reactor Gauntlet:</strong> Logam dirgantara + konduktor + sel baterai alkali.</li>" +
      "<li>👑 <strong>Singularity Crown:</strong> Dua logam mulia tertinggi + inti radioaktif.</li>" +
    "</ul>";
}

// E. INJECT UI: 3 INDEX TABS, SEARCH BAR, SELL ALL & EQUIP BUTTON
(function initV3UI() {
  // 1. Tambah 3 Tombol Switch Index di Panel Kanan
  const rightPanel = document.querySelector(".panel-right");
  const legendEl = rightPanel.querySelector(".index-legend");
  const switchBar = document.createElement("div");
  switchBar.className = "index-switch-bar";
  switchBar.innerHTML =
    '<button class="idx-tab-btn active" data-idxtab="elements">⚛️ 118 Unsur</button>' +
    '<button class="idx-tab-btn" data-idxtab="compounds">🧪 Senyawa</button>' +
    '<button class="idx-tab-btn" data-idxtab="gears">🛡️ Gear</button>';
  rightPanel.insertBefore(switchBar, legendEl);

  switchBar.querySelectorAll(".idx-tab-btn").forEach(btn => {
    btn.onclick = function() {
      switchBar.querySelectorAll(".idx-tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeIndexTab = btn.dataset.idxtab;
      renderPeriodicIndex();
    };
  });

  // 2. Tambah Badge Status Gear di Kartu Profil Kiri
  const profileCard = document.querySelector(".profile-card");
  const gearBadgeDiv = document.createElement("div");
  gearBadgeDiv.id = "profile-gear-status";
  gearBadgeDiv.className = "profile-gear-status";
  gearBadgeDiv.textContent = "🛡️ Gear: Kosong (Slot 1/1)";
  profileCard.appendChild(gearBadgeDiv);

  // 3. Tambah Search Input di Handle Inventory Bawah
  const drawerHandle = document.getElementById("drawer-handle");
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.className = "inv-search-input";
  searchInput.placeholder = "🔍 Cari item di storage...";
  searchInput.onclick = function(e) { e.stopPropagation(); };
  searchInput.oninput = function(e) {
    invSearchQuery = e.target.value.toLowerCase().trim();
    renderInventory();
  };
  drawerHandle.insertBefore(searchInput, document.getElementById("slot-usage"));

  // 4. Tambah Tombol Equip/Unequip & Sell All di Sidebar Inventory
  const invSidebar = document.querySelector(".inventory-sidebar");
  const btnEquip = document.createElement("button");
  btnEquip.id = "btn-inv-equip";
  btnEquip.className = "inv-btn equip";
  btnEquip.textContent = "Equip Gear";
  btnEquip.disabled = true;

  const btnSellAll = document.createElement("button");
  btnSellAll.id = "btn-inv-sell-all";
  btnSellAll.className = "inv-btn sell-all";
  btnSellAll.textContent = "Jual Semua";
  btnSellAll.disabled = true;

  const sellSingleBtn = document.getElementById("btn-inv-sell");
  invSidebar.insertBefore(btnEquip, sellSingleBtn);
  invSidebar.insertBefore(btnSellAll, document.getElementById("btn-inv-drop"));

  btnEquip.onclick = function() {
    if (selectedInvIndex === null) return;
    const item = state.inventory[selectedInvIndex];
    if (!item || item.type !== "gear") return;
    if (state.equippedGear === item.id) {
      state.equippedGear = null;
    } else {
      state.equippedGear = item.id;
    }
    updateAllUI();
  };

  btnSellAll.onclick = function() {
    if (selectedInvIndex === null) return;
    const item = state.inventory[selectedInvIndex];
    if (!item) return;
    if (item.type === "gear" && state.equippedGear === item.id) {
      state.equippedGear = null;
    }
    state.qoin += item.value * item.qty;
    state.inventory.splice(selectedInvIndex, 1);
    selectedInvIndex = null;
    updateAllUI();
  };

  // 5. Tambah Tombol Buy Max di Lab Store
  document.querySelectorAll("#shop-modal .shop-item").forEach(shopRow => {
    const buyBtn = shopRow.querySelector(".btn-buy");
    const type = buyBtn.dataset.buy;
    if (type === "energy" || type === "storage" || type === "exp") {
      const maxBtn = document.createElement("button");
      maxBtn.className = "btn-buy-max";
      maxBtn.textContent = "Beli Max";
      maxBtn.onclick = function() {
        const prices = { energy: 100, storage: 200, exp: 150 };
        const cost = prices[type];
        const count = Math.floor(state.qoin / cost);
        if (count <= 0) {
          alert("Qoin tidak cukup!");
          return;
        }
        state.qoin -= count * cost;
        if (type === "energy") state.energy += count * 15;
        if (type === "storage") state.maxSlots += count * 6;
        if (type === "exp") addExp(count * 120);
        updateAllUI();
      };
      shopRow.appendChild(maxBtn);
    }
  });
})();

// F. OVERRIDE FUNGSI UTAMA AGAR TERINTEGRASI PENUH
function getV3Buff() {
  return state.equippedGear ? V3_GEAR_DATA[state.equippedGear] : null;
}

const _v3OrigAddExp = addExp;
addExp = function(amount) {
  const buff = getV3Buff();
  const finalExp = buff ? Math.round(amount * buff.expMult) : amount;
  _v3OrigAddExp(finalExp);
};

const _v3OrigUpdateProfile = updateProfileUI;
updateProfileUI = function() {
  _v3OrigUpdateProfile();
  const buff = getV3Buff();
  const statusEl = document.getElementById("profile-gear-status");
  if (buff) {
    document.getElementById("active-avatar-render").innerHTML = buff.avatarSvg;
    if (statusEl) statusEl.innerHTML = "🛡️ <strong>" + buff.name + "</strong> (" + buff.buffDesc + ")";
  } else {
    if (statusEl) statusEl.textContent = "🛡️ Gear: Kosong (Maks 1 Gear)";
  }
};

executeCombine = function() {
  const filled = state.combinerSlots.filter(Boolean);
  if (filled.length < 2) {
    showBannerMsg("⚠️ Minimal masukkan 2 unsur berbeda untuk sintesis!", true);
    return;
  }
  const symbols = filled.map(i => i.sym);
  if (new Set(symbols).size < 2) {
    showBannerMsg("⚠️ Harus menggunakan minimal 2 unsur yang BERBEDA!", true);
    return;
  }

  const matched = RECIPES.find(rec => rec.inputs.length === symbols.length && rec.inputs.every(req => symbols.includes(req)));
  state.combinerSlots = [null, null, null];
  const buff = getV3Buff();

  if (matched) {
    const qoinGain = buff ? Math.round(matched.qoin * buff.qoinMult) : matched.qoin;
    addItemToInventory(matched.output, 1);
    if (!state.discoveredItems.includes(matched.output.id)) {
      state.discoveredItems.push(matched.output.id);
    }
    state.qoin += qoinGain;
    addExp(matched.exp);
    advanceQuest("combine", 1);
    showBannerMsg("✨ " + matched.msg + " [Nilai Jual: " + matched.output.value + " Qoin] (+" + qoinGain + " Qoin, +" + matched.exp + " EXP)", false);
  } else {
    addItemToInventory({ id: "ITEM_SLAG", sym: "Res", name: "Residu Reaksi", type: "compound", value: 15 }, 1);
    addExp(10);
    advanceQuest("combine", 1);
    showBannerMsg("💥 Reaksi gagal! Terbentuk Residu Reaksi (+10 EXP). Coba kombinasi unsur lain!", true);
  }
  updateAllUI();
};

renderInventory = function() {
  const grid = document.getElementById("inventory-grid");
  grid.innerHTML = "";
  document.getElementById("slot-usage").textContent = state.inventory.length + " / " + state.maxSlots + " Slot";

  for (let i = 0; i < state.maxSlots; i++) {
    const slot = document.createElement("div");
    const item = state.inventory[i];

    // Filter Search
    if (item && invSearchQuery) {
      const match = item.name.toLowerCase().includes(invSearchQuery) || item.sym.toLowerCase().includes(invSearchQuery);
      if (!match) continue;
    }

    slot.className = "inv-slot" + (selectedInvIndex === i ? " selected" : "");
    if (item) {
      if (item.type === "compound") slot.classList.add("type-compound");
      if (item.type === "gear") slot.classList.add("type-gear");
      if (state.equippedGear === item.id) slot.classList.add("is-equipped");

      slot.draggable = true;
      slot.innerHTML =
        "<span class='inv-price-badge'>" + item.value + "Q</span>" +
        "<strong>" + item.sym + "</strong>" +
        "<span class='inv-qty'>x" + item.qty + "</span>";
      slot.ondragstart = function(e) { e.dataTransfer.setData("invIndex", i); };
      slot.onclick = function() {
        selectedInvIndex = i;
        const extra = item.type === "gear" && V3_GEAR_DATA[item.id] ? " | Buff: <span style='color:#6ee7b7'>" + V3_GEAR_DATA[item.id].buffDesc + "</span>" : "";
        inspectText("<strong>" + item.name + " (" + item.sym + ")</strong><br>Stok: " + item.qty + " | Jual: <span style='color:#fbbf24'>" + item.value + " Qoin</span>" + extra);
        renderInventory();
      };
    }
    grid.appendChild(slot);
  }

  const selItem = selectedInvIndex !== null ? state.inventory[selectedInvIndex] : null;
  const previewEl = document.getElementById("selected-item-preview");
  const sellBtn = document.getElementById("btn-inv-sell");
  const sellAllBtn = document.getElementById("btn-inv-sell-all");
  const equipBtn = document.getElementById("btn-inv-equip");

  if (selItem) {
    previewEl.innerHTML = "<strong>" + selItem.name + "</strong><br><small>Stok: " + selItem.qty + " | @" + selItem.value + "Q</small>";
    sellBtn.textContent = "Jual 1 (+" + selItem.value + "Q)";
    sellAllBtn.textContent = "Jual Semua (+" + (selItem.value * selItem.qty) + "Q)";
    sellAllBtn.disabled = false;

    if (selItem.type === "gear") {
      equipBtn.disabled = false;
      equipBtn.textContent = state.equippedGear === selItem.id ? "Unequip Gear" : "Equip Gear (1/1)";
    } else {
      equipBtn.disabled = true;
      equipBtn.textContent = "Equip Gear";
    }
  } else {
    previewEl.innerHTML = "Pilih Item di Kotak";
    sellBtn.textContent = "Jual Item";
    sellAllBtn.textContent = "Jual Semua";
    sellAllBtn.disabled = true;
    equipBtn.disabled = true;
    equipBtn.textContent = "Equip Gear";
  }

  document.getElementById("btn-inv-use").disabled = !selItem || selItem.type === "gear";
  sellBtn.disabled = !selItem;
  document.getElementById("btn-inv-drop").disabled = !selItem;
};

// Override Jual 1 agar otomatis unequip jika stok gear habis terjual
document.getElementById("btn-inv-sell").onclick = function() {
  if (selectedInvIndex === null) return;
  const item = state.inventory[selectedInvIndex];
  if (item.type === "gear" && item.qty <= 1 && state.equippedGear === item.id) {
    state.equippedGear = null;
  }
  state.qoin += item.value;
  removeItemQty(selectedInvIndex, 1);
  updateAllUI();
};

const _v3OrigRenderPeriodic = renderPeriodicIndex;
renderPeriodicIndex = function() {
  const scrollBox = document.querySelector(".periodic-scroll");
  const legendEl = document.querySelector(".index-legend");
  const counterEl = document.getElementById("index-counter");

  if (activeIndexTab === "elements") {
    legendEl.style.display = "flex";
    scrollBox.innerHTML = '<div id="periodic-grid" class="periodic-grid"></div>';
    _v3OrigRenderPeriodic();
    return;
  }

  legendEl.style.display = "none";
  const targetType = activeIndexTab === "compounds" ? "compound" : "gear";
  const list = RECIPES.filter(r => r.output.type === targetType).map(r => r.output);
  const unlockedCount = list.filter(it => state.discoveredItems.includes(it.id)).length;
  counterEl.textContent = unlockedCount + " / " + list.length;

  const grid = document.createElement("div");
  grid.className = "catalog-grid";
  list.forEach(it => {
    const isFound = state.discoveredItems.includes(it.id);
    const card = document.createElement("div");
    card.className = "cat-card" + (isFound ? " unlocked" + (targetType === "gear" ? " gear-cat" : "") : "");
    if (isFound) {
      card.innerHTML = "<div style='font-size:1.1rem'><strong>" + it.sym + "</strong></div><div>" + it.name + "</div><small style='color:#fbbf24'>Jual: " + it.value + " Qoin</small>";
      card.onclick = function() {
        const buffInfo = targetType === "gear" && V3_GEAR_DATA[it.id] ? "<br>Efek Buff: <span style='color:#6ee7b7'>" + V3_GEAR_DATA[it.id].buffDesc + "</span>" : "";
        inspectText("<strong>" + it.name + " (" + it.sym + ")</strong><br>Harga Jual: " + it.value + " Qoin" + buffInfo);
      };
    } else {
      card.innerHTML = "<div style='font-size:1.1rem'><strong>?</strong></div><div>Terkunci</div><small>Sintesis di Lab</small>";
      card.onclick = function() {
        inspectText("<strong>Formula Belum Ditemukan</strong><br>Bereksperimenlah di Lab Combiner untuk membuka item ini!");
      };
    }
    grid.appendChild(card);
  });

  scrollBox.innerHTML = "";
  scrollBox.appendChild(grid);
};

updateAllUI();

// ==========================================
// 15. EXTENSION V4: WEB AUDIO API SFX & PARTICLE ANIMATIONS
// ==========================================
const SoundFX = (() => {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function playTone(freq, type, duration, delay, vol) {
    if (muted) return;
    const ac = getCtx();
    if (!ac) return;
    const startTime = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator();
    const gain = ac.createGain();

    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(vol || 0.12, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ac.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  return {
    isMuted: () => muted,
    toggleMute: () => { muted = !muted; return muted; },
    click: () => {
      playTone(620, "sine", 0.06, 0, 0.06);
    },
    gachaSpin: (times) => {
      if (muted) return;
      const ac = getCtx();
      if (!ac) return;
      // Suara charge naik (sweep)
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ac.currentTime + 0.35);
      gain.gain.setValueAtTime(0.09, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.38);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + 0.38);

      // Nada kristal berurutan sesuai jumlah pull
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      for (let i = 0; i < times; i++) {
        playTone(notes[i % notes.length], "triangle", 0.25, 0.28 + i * 0.09, 0.12);
      }
    },
    synthSuccess: (isGear) => {
      // Akor harmoni C Mayor / Fanfare
      playTone(440, "triangle", 0.35, 0, 0.12);
      playTone(554.37, "triangle", 0.35, 0.07, 0.12);
      playTone(659.25, "triangle", 0.45, 0.14, 0.14);
      if (isGear) {
        playTone(880, "sine", 0.55, 0.22, 0.16);
        playTone(1108.73, "sine", 0.6, 0.3, 0.16);
      }
    },
    synthFail: () => {
      playTone(160, "sawtooth", 0.25, 0, 0.1);
      playTone(110, "sawtooth", 0.3, 0.12, 0.1);
    }
  };
})();

// Fungsi spawn partikel ledakan neon di titik layar tertentu
function spawnParticleBurst(targetEl, colors, count) {
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const palette = colors || ["#38bdf8", "#a855f7", "#10b981", "#fde047"];
  const total = count || 22;

  for (let i = 0; i < total; i++) {
    const p = document.createElement("div");
    p.className = "fx-particle";
    const angle = (Math.PI * 2 * i) / total + (Math.random() * 0.3);
    const dist = 55 + Math.random() * 95;
    p.style.left = cx + "px";
    p.style.top = cy + "px";
    p.style.backgroundColor = palette[i % palette.length];
    p.style.boxShadow = "0 0 8px " + palette[i % palette.length];
    p.style.setProperty("--tx", Math.cos(angle) * dist + "px");
    p.style.setProperty("--ty", Math.sin(angle) * dist + "px");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 780);
  }
}

// Tambah tombol Mute/Unmute SFX di pojok kanan atas Profile Card
(function addSfxButton() {
  const card = document.querySelector(".profile-card");
  if (!card) return;
  const btn = document.createElement("button");
  btn.className = "sfx-toggle-btn";
  btn.title = "Matikan / Nyalakan Efek Suara";
  btn.textContent = "🔊";
  btn.onclick = function() {
    const muted = SoundFX.toggleMute();
    btn.textContent = muted ? "🔇" : "🔊";
    if (!muted) SoundFX.click();
  };
  card.appendChild(btn);

  // Suara klik halus untuk tombol-tombol navigasi & slot
  document.addEventListener("click", function(e) {
    if (e.target.closest("button") && !e.target.closest("#btn-combine") && !e.target.closest(".btn-gacha")) {
      SoundFX.click();
    }
  });
})();

// Hook Animasi & SFX ke pullGacha
const _v4OrigPullGacha = pullGacha;
pullGacha = function(times) {
  const cost = times * 5;
  if (state.energy < cost) {
    SoundFX.synthFail();
    _v4OrigPullGacha(times);
    return;
  }

  SoundFX.gachaSpin(times);
  const ring = document.querySelector(".collider-ring");
  if (ring) {
    ring.classList.add("overdrive");
    spawnParticleBurst(ring, ["#38bdf8", "#c084fc", "#f472b6", "#fde047"], times === 5 ? 32 : 18);
    setTimeout(() => ring.classList.remove("overdrive"), 650);
  }

  _v4OrigPullGacha(times);

  // Beri animasi staggered muncul satu per satu pada kartu hasil gacha
  const cards = document.querySelectorAll("#gacha-results .pull-card");
  cards.forEach((card, idx) => {
    card.classList.add("anim-reveal");
    card.style.animationDelay = (idx * 0.08) + "s";
  });
};

// Hook Animasi & SFX ke executeCombine
const _v4OrigExecuteCombine = executeCombine;
executeCombine = function() {
  const filled = state.combinerSlots.filter(Boolean);
  const symbols = filled.map(i => i.sym);
  const isValidInput = filled.length >= 2 && new Set(symbols).size >= 2;
  const matched = isValidInput
    ? RECIPES.find(rec => rec.inputs.length === symbols.length && rec.inputs.every(req => symbols.includes(req)))
    : null;

  _v4OrigExecuteCombine();

  const chamber = document.querySelector(".holo-chamber");
  const slotsWrap = document.querySelector(".combiner-slots");

  if (!isValidInput) {
    SoundFX.synthFail();
    return;
  }

  if (matched) {
    const isGear = matched.output.type === "gear";
    SoundFX.synthSuccess(isGear);
    if (chamber) {
      chamber.classList.remove("synth-flash");
      void chamber.offsetWidth;
      chamber.classList.add("synth-flash");
    }
    spawnParticleBurst(
      slotsWrap,
      isGear ? ["#fbbf24", "#f59e0b", "#ef4444", "#ffffff"] : ["#10b981", "#38bdf8", "#a855f7"],
      isGear ? 36 : 24
    );
  } else {
    SoundFX.synthFail();
    if (chamber) {
      chamber.classList.remove("synth-shake");
      void chamber.offsetWidth;
      chamber.classList.add("synth-shake");
    }
    spawnParticleBurst(slotsWrap, ["#ef4444", "#94a3b8"], 14);
  }
};

// ==========================================
// 16. EXTENSION V5: CEGAH GACHA SAAT STORAGE PENUH & NOTIF DI TAB GACHA
// ==========================================
(function initGachaStorageGuard() {
  const gachaChamber = document.querySelector(".gacha-chamber");
  const gachaActions = document.querySelector(".gacha-actions");
  if (!gachaChamber || !gachaActions) return;

  // Buat elemen notifikasi khusus di dalam tab Gacha
  const gachaNotif = document.createElement("div");
  gachaNotif.id = "gacha-notif-banner";
  gachaNotif.className = "gacha-notif-banner hidden";
  gachaChamber.insertBefore(gachaNotif, gachaActions);
})();

function showGachaNotif(text, isWarn) {
  const el = document.getElementById("gacha-notif-banner");
  if (!el) return;
  el.textContent = text;
  el.className = "gacha-notif-banner" + (isWarn ? " warn" : "");
  el.classList.remove("hidden");
}

function hideGachaNotif() {
  const el = document.getElementById("gacha-notif-banner");
  if (el) el.classList.add("hidden");
}

// Update tampilan tombol Gacha otomatis sesuai sisa slot Storage
function updateGachaStorageState() {
  const freeSlots = state.maxSlots - state.inventory.length;
  const btn1 = document.getElementById("btn-pull-1");
  const btn5 = document.getElementById("btn-pull-5");
  if (!btn1 || !btn5) return;

  if (freeSlots <= 0) {
    btn1.classList.add("blocked");
    btn5.classList.add("blocked");
    showGachaNotif("🚫 STORAGE PENUH (" + state.inventory.length + "/" + state.maxSlots + " Slot)! Jual item di Storage atau upgrade slot di Lab Store sebelum Gacha.", false);
  } else if (freeSlots < 5) {
    btn1.classList.remove("blocked");
    btn5.classList.add("blocked");
    showGachaNotif("⚠️ Sisa " + freeSlots + " slot kosong di Storage! Overdrive 5x dikunci agar item baru tidak terbuang.", true);
  } else {
    btn1.classList.remove("blocked");
    btn5.classList.remove("blocked");
    hideGachaNotif();
  }
}

// Hook ke updateAllUI agar status tombol & notif Gacha selalu sinkron
const _v5OrigUpdateAllUI = updateAllUI;
updateAllUI = function() {
  _v5OrigUpdateAllUI();
  updateGachaStorageState();
};

// Override pullGacha agar memblokir penarikan jika slot kosong tidak mencukupi
const _v5OrigPullGacha = pullGacha;
pullGacha = function(times) {
  const freeSlots = state.maxSlots - state.inventory.length;

  if (freeSlots <= 0) {
    if (typeof SoundFX !== "undefined") SoundFX.synthFail();
    showGachaNotif("🚫 GAGAL GACHA! Storage penuh (" + state.inventory.length + "/" + state.maxSlots + "). Kosongkan minimal 1 slot dulu!", false);
    return;
  }

  if (freeSlots < times) {
    if (typeof SoundFX !== "undefined") SoundFX.synthFail();
    showGachaNotif("🚫 GAGAL OVERDRIVE " + times + "x! Sisa slot kosong cuma " + freeSlots + " (butuh " + times + " slot kosong).", false);
    return;
  }

  hideGachaNotif();
  _v5OrigPullGacha(times);
};

// Jalankan sinkronisasi awal
updateGachaStorageState();

// ==========================================
// 17. UNIFIED SAVE ENGINE, PERMANENT PLAYER ID & CLOUD FIRESTORE
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyCjl4HLx59rXukZfvr0YQrH0WtUU9E0Lsk",
  authDomain: "gg-gaming-66321.firebaseapp.com",
  databaseURL: "https://gg-gaming-66321-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "gg-gaming-66321",
  storageBucket: "gg-gaming-66321.firebasestorage.app",
  messagingSenderId: "442853131602",
  appId: "1:442853131602:web:3fe28211c433100cdfe68b",
  measurementId: "G-JBX54D0MGF"
};

const UNIFIED_SAVE_KEY = "quantum_lab_master_save";
const UNIFIED_PID_KEY = "quantum_lab_master_pid";

let firestoreDb = null;
let isApplyingRemoteGift = false;

// 1. Kunci Player ID permanen (tidak akan berubah saat refresh kecuali klik Reset Data)
function getPermanentPlayerId() {
  let pid = localStorage.getItem(UNIFIED_PID_KEY);
  if (!pid) {
    pid = "QL-" + Math.floor(100000 + Math.random() * 900000);
    localStorage.setItem(UNIFIED_PID_KEY, pid);
  }
  return pid;
}

// 2. Fungsi Load & Save tunggal yang bersih
loadGame = function() {
  const pid = getPermanentPlayerId();
  const raw = localStorage.getItem(UNIFIED_SAVE_KEY);
  if (raw) {
    try {
      const saved = JSON.parse(raw);
      Object.assign(state, saved);
    } catch (e) {
      console.error("Gagal membaca save:", e);
    }
  }
  state.playerId = pid;
  if (!Array.isArray(state.discoveredItems)) state.discoveredItems = [];
  if (state.equippedGear === undefined) state.equippedGear = null;
};

function syncToFirestore() {
  if (!firestoreDb || isApplyingRemoteGift || !state.playerId) return;
  firestoreDb.collection("quantum_players").doc(state.playerId).set({
    playerId: state.playerId,
    playerName: state.playerName,
    lv: state.lv,
    exp: state.exp,
    qoin: state.qoin,
    energy: state.energy,
    maxSlots: state.maxSlots,
    equippedGear: state.equippedGear,
    unlockedZ: state.unlockedZ,
    discoveredItems: state.discoveredItems,
    inventory: state.inventory,
    lastGiftId: state.lastGiftId || "",
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true }).catch(function(err) {
    console.warn("Firestore sync gagal:", err);
  });
}

saveGame = function() {
  state.playerId = getPermanentPlayerId();
  localStorage.setItem(UNIFIED_SAVE_KEY, JSON.stringify(state));
  syncToFirestore();
};

// 3. Tampilkan Badge Player ID & Perbaiki Tombol Reset
(function setupIdentityUI() {
  loadGame();

  const metaBox = document.querySelector(".profile-meta");
  if (metaBox && !document.getElementById("player-id-badge")) {
    const idDiv = document.createElement("div");
    idDiv.id = "player-id-badge";
    idDiv.style.cssText = "font-size:0.72rem; color:#38bdf8; margin-bottom:4px; cursor:pointer; font-family:monospace; font-weight:bold;";
    idDiv.title = "Klik untuk menyalin Player ID";
    idDiv.textContent = "ID: " + state.playerId + " 📋";
    idDiv.onclick = function() {
      if (navigator.clipboard) navigator.clipboard.writeText(state.playerId);
      alert("Player ID " + state.playerId + " berhasil disalin!");
    };
    const nameEl = document.getElementById("player-name");
    metaBox.insertBefore(idDiv, nameEl.nextSibling);
  }

  // Tutup VN otomatis jika pemain sudah pernah main
  if (state.storySeen) {
    const vnBox = document.getElementById("vn-overlay");
    if (vnBox) vnBox.classList.add("hidden");
  }

  const resetBtn = document.getElementById("btn-reset-save");
  if (resetBtn) {
    resetBtn.onclick = function() {
      if (confirm("Hapus semua progres & buat Player ID baru dari Lv.1?")) {
        localStorage.removeItem(UNIFIED_PID_KEY);
        localStorage.removeItem(UNIFIED_SAVE_KEY);
        localStorage.removeItem("quantum_lab_save_v1");
        localStorage.removeItem("quantum_lab_save_v2");
        location.reload();
      }
    };
  }

  updateAllUI();
})();

// 4. Muat SDK Firebase (Path CDN Lengkap) & Aktifkan Cloud Sync + Real-time Gift
(function connectFirebaseCloud() {
  const sdkBase = ["https://", "www.gstatic.com", "/firebasejs/10.12.2/"].join("");

  function loadScript(filename, callback) {
    const s = document.createElement("script");
    s.src = sdkBase + filename;
    s.onload = callback;
    document.head.appendChild(s);
  }

  loadScript("firebase-app-compat.js", function() {
    loadScript("firebase-firestore-compat.js", function() {
      if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
      }
      firestoreDb = firebase.firestore();
      console.log("✅ Terhubung ke Cloud Firestore! Player ID:", state.playerId);

      const playerRef = firestoreDb.collection("quantum_players").doc(state.playerId);

      // Cek data cloud saat pertama kali terhubung
      playerRef.get().then(function(doc) {
        if (doc.exists) {
          const cloud = doc.data();
          if ((cloud.lv && cloud.lv > state.lv) || (cloud.qoin && cloud.qoin > state.qoin)) {
            isApplyingRemoteGift = true;
            Object.assign(state, cloud);
            state.storySeen = true;
            localStorage.setItem(UNIFIED_SAVE_KEY, JSON.stringify(state));
            updateAllUI();
            isApplyingRemoteGift = false;
          }
        }
        syncToFirestore();
      });

      // Dengarkan kiriman hadiah dari admin.html secara real-time
      playerRef.onSnapshot(function(doc) {
        if (!doc.exists) return;
        const remote = doc.data();
        if (remote.adminGiftNote && remote.adminGiftId !== state.lastGiftId) {
          isApplyingRemoteGift = true;
          state.lastGiftId = remote.adminGiftId;
          if (remote.qoin !== undefined) state.qoin = remote.qoin;
          if (remote.energy !== undefined) state.energy = remote.energy;
          if (remote.lv !== undefined) state.lv = remote.lv;
          if (Array.isArray(remote.inventory)) state.inventory = remote.inventory;
          if (Array.isArray(remote.discoveredItems)) state.discoveredItems = remote.discoveredItems;
          localStorage.setItem(UNIFIED_SAVE_KEY, JSON.stringify(state));
          updateAllUI();
          isApplyingRemoteGift = false;

          if (typeof SoundFX !== "undefined") SoundFX.synthSuccess(true);
          alert("🎁 KIRIMAN ADMIN DITERIMA!\n" + remote.adminGiftNote);
        }
      });
    });
  });
})();

// ==========================================
// 18. REDEEM CODE MODAL UI & ADMIN DEDUCT SYNC
// ==========================================
(function initRedeemModalAndSync() {
  // 1. Tambah tombol khusus Redeem Code di panel kiri bawah
  const leftActions = document.querySelector(".left-actions");
  if (leftActions && !document.getElementById("btn-redeem-code")) {
    const btnRedeem = document.createElement("button");
    btnRedeem.id = "btn-redeem-code";
    btnRedeem.className = "btn-nav";
    btnRedeem.style.borderColor = "#10b981";
    btnRedeem.style.color = "#6ee7b7";
    btnRedeem.textContent = "🎟️ Redeem Code";
    btnRedeem.onclick = openRedeemModal;
    leftActions.insertBefore(btnRedeem, leftActions.firstChild);
  }

  // 2. Buat Modal Khusus Redeem Code di tampilan pemain
  if (!document.getElementById("redeem-modal")) {
    const modal = document.createElement("div");
    modal.id = "redeem-modal";
    modal.className = "modal-overlay hidden";
    modal.innerHTML =
      '<div class="modal-box">' +
        '<div class="panel-header">' +
          '<span>🎟️ KLAIM REDEEM CODE</span>' +
          '<button id="btn-close-redeem" class="btn-mini">✕</button>' +
        '</div>' +
        '<p class="modal-sub">Masukkan kode hadiah dari Admin untuk mendapatkan Qoin, Quantum Energy, atau Gear Langka:</p>' +
        '<div class="name-edit-row">' +
          '<input type="text" id="input-redeem-code" maxlength="24" placeholder="Contoh: AminKeren" style="text-transform:uppercase; font-weight:bold; letter-spacing:1px;" />' +
          '<button id="btn-submit-redeem" class="btn-primary" style="background:linear-gradient(90deg,#10b981,#059669); color:#022c22;">Klaim</button>' +
        '</div>' +
        '<div id="redeem-feedback" class="result-banner hidden" style="margin-top:10px;"></div>' +
      '</div>';
    document.body.appendChild(modal);

    document.getElementById("btn-close-redeem").onclick = function() {
      modal.classList.add("hidden");
    };
    document.getElementById("btn-submit-redeem").onclick = submitRedeemCode;
    document.getElementById("input-redeem-code").addEventListener("keydown", function(e) {
      if (e.key === "Enter") submitRedeemCode();
    });
  }

  // 3. Sinkronkan jika Admin menghapus Gear yang sedang dipakai
  setTimeout(function() {
    if (!firestoreDb || !state.playerId) return;
    firestoreDb.collection("quantum_players").doc(state.playerId).onSnapshot(function(doc) {
      if (!doc.exists) return;
      const remote = doc.data();
      if (remote.equippedGear === null && state.equippedGear !== null) {
        state.equippedGear = null;
        localStorage.setItem(UNIFIED_SAVE_KEY, JSON.stringify(state));
        updateAllUI();
      }
    });
  }, 2000);
})();

function openRedeemModal() {
  const modal = document.getElementById("redeem-modal");
  const fb = document.getElementById("redeem-feedback");
  const inp = document.getElementById("input-redeem-code");
  if (!modal) return;
  fb.classList.add("hidden");
  inp.value = "";
  modal.classList.remove("hidden");
  setTimeout(function() { inp.focus(); }, 100);
}

function showRedeemFeedback(msg, isError) {
  const fb = document.getElementById("redeem-feedback");
  fb.textContent = msg;
  fb.className = "result-banner" + (isError ? " error" : "");
  fb.classList.remove("hidden");
}

async function submitRedeemCode() {
  if (!firestoreDb) {
    return showRedeemFeedback("⏳ Koneksi Cloud Firestore belum siap, tunggu 2 detik lalu coba lagi.", true);
  }
  const inp = document.getElementById("input-redeem-code");
  const code = inp.value.trim().toUpperCase();
  if (!code) {
    return showRedeemFeedback("⚠️ Masukkan kode redeem terlebih dahulu!", true);
  }

  try {
    const codeRef = firestoreDb.collection("quantum_redeem_codes").doc(code);
    const snap = await codeRef.get();

    if (!snap.exists) {
      if (typeof SoundFX !== "undefined") SoundFX.synthFail();
      return showRedeemFeedback("❌ Kode '" + code + "' tidak ditemukan atau sudah dihapus Admin!", true);
    }

    const data = snap.data();
    const claimedBy = Array.isArray(data.claimedBy) ? data.claimedBy : [];

    if (claimedBy.includes(state.playerId)) {
      if (typeof SoundFX !== "undefined") SoundFX.synthFail();
      return showRedeemFeedback("⚠️ Kamu sudah pernah mengklaim kode '" + code + "'!", true);
    }

    if (claimedBy.length >= (data.maxUses || 1)) {
      if (typeof SoundFX !== "undefined") SoundFX.synthFail();
      return showRedeemFeedback("⚠️ Kuota pemakaian kode '" + code + "' sudah habis!", true);
    }

    // Catat klaim di Firestore
    claimedBy.push(state.playerId);
    await codeRef.update({ claimedBy: claimedBy });

    // Berikan hadiah (Qoin, Q-Energy, Gear)
    const rewardLog = [];
    if (data.qoin > 0) {
      state.qoin += data.qoin;
      rewardLog.push("+" + data.qoin + " Qoin");
    }
    if (data.energy > 0) {
      state.energy += data.energy;
      rewardLog.push("+" + data.energy + " Q-Energy");
    }
    if (data.gearId && typeof V3_GEAR_DATA !== "undefined" && V3_GEAR_DATA[data.gearId]) {
      const g = V3_GEAR_DATA[data.gearId];
      addItemToInventory({ id: g.id, sym: g.sym, name: g.name, type: "gear", value: g.value }, 1);
      if (!state.discoveredItems.includes(g.id)) state.discoveredItems.push(g.id);
      rewardLog.push("Gear: " + g.name);
    }

    saveGame();
    updateAllUI();
    inp.value = "";
    if (typeof SoundFX !== "undefined") SoundFX.synthSuccess(true);
    showRedeemFeedback("🎉 BERHASIL! Hadiah diterima: " + rewardLog.join(" | "), false);
  } catch (err) {
    showRedeemFeedback("Error: " + err.message, true);
  }
}

// ==========================================
// 19. CLEAN FIX: LAYERED AVATAR + GEAR COMBO & REMOVE RESET
// ==========================================
(function applyAvatarGearCombo() {
  // 1. Hapus tombol Reset Data dari DOM jika masih ada
  const resetBtn = document.getElementById("btn-reset-save");
  if (resetBtn) resetBtn.remove();

  // 2. Layer Gear transparan yang menempel di atas karakter pilihanmu
  const GEAR_LAYERS = {
    GEAR_VISOR:
      '<g>' +
        '<rect x="27" y="33" width="46" height="14" rx="5" fill="rgba(6, 182, 212, 0.88)" stroke="#ffffff" stroke-width="2"/>' +
        '<line x1="33" y1="40" x2="67" y2="40" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/>' +
      '</g>',
    GEAR_COAT:
      '<g>' +
        '<path d="M20 88 L31 63 L44 63 L50 75 L56 63 L69 63 L80 88 Z" fill="#f8fafc" stroke="#38bdf8" stroke-width="2"/>' +
        '<circle cx="50" cy="80" r="4.5" fill="#06b6d4"/>' +
      '</g>',
    GEAR_GAUNTLET:
      '<g>' +
        '<rect x="63" y="64" width="20" height="22" rx="6" fill="#d97706" stroke="#fef08a" stroke-width="2"/>' +
        '<circle cx="73" cy="75" r="5" fill="#38bdf8"/>' +
      '</g>',
    GEAR_CROWN:
      '<g>' +
        '<polygon points="30,26 37,11 44,21 50,9 56,21 63,11 70,26" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<rect x="30" y="24" width="40" height="4.5" rx="2" fill="#dc2626" stroke="#fef08a" stroke-width="1"/>' +
        '<circle cx="50" cy="21" r="2.8" fill="#38bdf8"/>' +
      '</g>'
  };

  function getComboSvg(avatarId, gearId) {
    const base = AVATARS.find(function(a) { return a.id === avatarId; }) || AVATARS[0];
    let svg = base.svg;
    if (gearId && GEAR_LAYERS[gearId]) {
      svg = svg.replace("</svg>", GEAR_LAYERS[gearId] + "</svg>");
    }
    return svg;
  }

  // 3. Timpa updateProfileUI secara penuh agar tidak mengubah warna avatar dasar
  const prevUpdate = updateProfileUI;
  updateProfileUI = function() {
    prevUpdate();
    const renderBox = document.getElementById("active-avatar-render");
    if (renderBox) {
      renderBox.innerHTML = getComboSvg(state.selectedAvatar, state.equippedGear);
    }
  };

  // 4. Perbarui preview di galeri Profil agar ikut menampilkan kombinasi Gear
  const prevGallery = renderAvatarGallery;
  renderAvatarGallery = function() {
    prevGallery();
    const cards = document.querySelectorAll("#avatar-gallery .av-card");
    AVATARS.forEach(function(av, i) {
      if (cards[i]) {
        const svgEl = cards[i].querySelector("svg");
        if (svgEl) svgEl.outerHTML = getComboSvg(av.id, state.equippedGear);
      }
    });
  };

  // Terapkan langsung sekarang
  updateProfileUI();
})();

// ==========================================
// 20. ACCOUNT RECOVERY (IMPORT PLAYER ID FROM FIRESTORE)
// ==========================================
(function initAccountRecoveryUI() {
  const profileModalBox = document.querySelector("#profile-modal .modal-box");
  const avatarGallery = document.getElementById("avatar-gallery");
  if (!profileModalBox || !avatarGallery) return;

  if (!document.getElementById("account-recovery-box")) {
    const recBox = document.createElement("div");
    recBox.id = "account-recovery-box";
    recBox.style.cssText =
      "margin-top:12px; padding:10px; background:rgba(15,23,42,0.85); " +
      "border:1px solid #0284c7; border-radius:8px;";

    recBox.innerHTML =
      '<div style="font-size:0.78rem; font-weight:700; color:#38bdf8; margin-bottom:6px;">' +
        '🔄 PULIHKAN AKUN LAMA' +
      '</div>' +
      '<div style="display:flex; gap:8px; align-items:center;">' +
        '<input type="text" id="input-import-pid" maxlength="12" placeholder="Masukkan ID Lama" ' +
          'style="flex:1; padding:7px 10px; border-radius:6px; border:1px solid #334155; background:#060b19; color:#fff; font-family:monospace; text-transform:uppercase; user-select:text;" />' +
        '<button id="btn-import-pid" class="btn-primary" style="background:linear-gradient(90deg,#0284c7,#0369a1);">Pulihkan</button>' +
      '</div>' +
      '<div id="import-pid-feedback" style="font-size:0.72rem; margin-top:6px; color:#94a3b8;">' +
        'Simpan baik-baik Player ID kamu untuk memulihkan progres di perangkat lain.' +
      '</div>';

    // Pindahkan ke bagian paling bawah modal Profil (di bawah galeri avatar)
    profileModalBox.appendChild(recBox);


    document.getElementById("btn-import-pid").onclick = importAccountByPlayerId;
  }
})();

async function importAccountByPlayerId() {
  const inp = document.getElementById("input-import-pid");
  const fb = document.getElementById("import-pid-feedback");
  const targetPid = inp.value.trim().toUpperCase();

  if (!targetPid || !targetPid.startsWith("QL-")) {
    fb.style.color = "#fca5a5";
    fb.textContent = "⚠️ Format ID tidak valid! Harus diawali 'QL-' (Contoh: QL-481250).";
    return;
  }

  if (targetPid === state.playerId) {
    fb.style.color = "#fde047";
    fb.textContent = "ℹ️ Kamu sudah sedang menggunakan Player ID ini.";
    return;
  }

  if (!firestoreDb) {
    fb.style.color = "#fca5a5";
    fb.textContent = "⏳ Koneksi Cloud Firestore belum siap, tunggu 2 detik lalu coba lagi.";
    return;
  }

  fb.style.color = "#38bdf8";
  fb.textContent = "🔍 Mencari data akun " + targetPid + " di Cloud Firestore...";

  try {
    const doc = await firestoreDb.collection("quantum_players").doc(targetPid).get();
    if (!doc.exists) {
      if (typeof SoundFX !== "undefined") SoundFX.synthFail();
      fb.style.color = "#fca5a5";
      fb.textContent = "❌ Akun dengan ID '" + targetPid + "' tidak ditemukan di database!";
      return;
    }

    const cloudData = doc.data();
    if (!confirm("Akun ditemukan: " + (cloudData.playerName || "Ilmuwan") + " (Lv. " + (cloudData.lv || 1) + ", " + (cloudData.qoin || 0) + " Qoin).\nTimpa progres di perangkat ini dengan akun tersebut?")) {
      fb.style.color = "#94a3b8";
      fb.textContent = "Pemulihan akun dibatalkan.";
      return;
    }

    // Kunci ID baru ini sebagai ID permanen di perangkat sekarang
    localStorage.setItem("quantum_lab_master_pid", targetPid);
    localStorage.setItem("quantum_lab_permanent_pid", targetPid);

    isApplyingRemoteGift = true;
    Object.assign(state, cloudData);
    state.playerId = targetPid;
    state.storySeen = true;
    localStorage.setItem("quantum_lab_master_save", JSON.stringify(state));
    isApplyingRemoteGift = false;

    if (typeof SoundFX !== "undefined") SoundFX.synthSuccess(true);
    alert("✅ Akun '" + (cloudData.playerName || targetPid) + "' berhasil dipulihkan! Halaman akan dimuat ulang.");
    location.reload();
  } catch (err) {
    fb.style.color = "#fca5a5";
    fb.textContent = "Gagal memulihkan akun: " + err.message;
  }
}

// ==========================================
// 21. SMOOTH HORIZONTAL MOUSE WHEEL SCROLL ON PERIODIC TABLE
// ==========================================
(function enableHorizontalWheelScroll() {
  const periodicContainer = document.querySelector(".periodic-scroll");
  if (!periodicContainer) return;

  periodicContainer.addEventListener("wheel", function(e) {
    if (e.deltaY !== 0) {
      e.preventDefault();
      periodicContainer.scrollLeft += e.deltaY;
    }
  }, { passive: false });
})();

// ==========================================
// 22. PRO MOBILE UI CONTROLLER (TOP MINI-HUD & 4 BOTTOM TABS)
// ==========================================
(function initMobileProUI() {
  // 1. Buat Top Mini-HUD Bar khusus Mobile
  const topHud = document.createElement("header");
  topHud.id = "mobile-top-hud";
  topHud.innerHTML =
    '<div class="m-hud-profile" id="m-open-profile" title="Buka Profil & Avatar">' +
      '<div class="m-hud-avatar" id="m-hud-avatar"></div>' +
      '<div class="m-hud-info">' +
        '<span class="m-hud-name" id="m-hud-name">Dr. Arka</span>' +
        '<span class="m-hud-sub" id="m-hud-rank">Lv.1 • Pemula</span>' +
      '</div>' +
    '</div>' +
    '<div class="m-hud-currencies">' +
      '<div class="m-curr-pill" style="color:#fbbf24;">🪙 <span id="m-hud-qoin">250</span></div>' +
      '<div class="m-curr-pill" style="color:#38bdf8;">⚡ <span id="m-hud-energy">25</span></div>' +
    '</div>';
  document.body.insertBefore(topHud, document.getElementById("app"));

  // Klik profil mini di atas -> langsung buka Modal Pengaturan Profil & Avatar
  document.getElementById("m-open-profile").onclick = function() {
    renderAvatarGallery();
    document.getElementById("profile-modal").classList.remove("hidden");
  };

  // 2. Pindahkan Inventory Drawer ke dalam #app saat layar mobile agar menyatu dalam sistem tab
  const appEl = document.getElementById("app");
  const invDrawer = document.getElementById("inventory-drawer");

  // 3. Buat Bottom Navigation Bar 4 Tab
  const bottomNav = document.createElement("nav");
  bottomNav.id = "mobile-bottom-nav";
  bottomNav.innerHTML =
    '<button class="m-nav-btn active" data-mtab="lab"><span class="m-ico">⚗️</span><span>Lab & Gacha</span></button>' +
    '<button class="m-nav-btn" data-mtab="storage"><span class="m-ico">🎒</span><span>Storage</span></button>' +
    '<button class="m-nav-btn" data-mtab="quest"><span class="m-ico">📜</span><span>Quest & Shop</span></button>' +
    '<button class="m-nav-btn" data-mtab="index"><span class="m-ico">🧬</span><span>Index</span></button>';
  document.body.appendChild(bottomNav);

  function switchMobileTab(tabName) {
    document.body.classList.remove("m-tab-lab", "m-tab-storage", "m-tab-quest", "m-tab-index");
    document.body.classList.add("m-tab-" + tabName);
    bottomNav.querySelectorAll(".m-nav-btn").forEach(function(b) {
      b.classList.toggle("active", b.dataset.mtab === tabName);
    });
    if (tabName === "storage") {
      invDrawer.classList.add("open");
    }
  }

  bottomNav.querySelectorAll(".m-nav-btn").forEach(function(btn) {
    btn.onclick = function() {
      switchMobileTab(btn.dataset.mtab);
    };
  });

  // Otomatis pindah ke tab Lab saat pemain menekan "Taruh ke Combiner" dari Storage HP
  const useBtn = document.getElementById("btn-inv-use");
  if (useBtn) {
    const origUseClick = useBtn.onclick;
    useBtn.onclick = function(e) {
      if (origUseClick) origUseClick.call(this, e);
      if (window.innerWidth <= 860) {
        switchMobileTab("lab");
      }
    };
  }

  // Sesuaikan posisi DOM Storage antara mode HP vs Laptop saat resize
  function syncResponsiveLayout() {
    if (window.innerWidth <= 860) {
      if (invDrawer.parentElement !== appEl) {
        appEl.appendChild(invDrawer);
      }
      if (!document.body.className.includes("m-tab-")) {
        switchMobileTab("lab");
      }
    } else {
      if (invDrawer.parentElement !== document.body) {
        document.body.insertBefore(invDrawer, document.getElementById("vn-overlay"));
      }
    }
  }

  window.addEventListener("resize", syncResponsiveLayout);
  syncResponsiveLayout();

  // Sinkronkan data Top Mini-HUD setiap kali updateProfileUI berjalan
  const _v8OrigUpdateProfile = updateProfileUI;
  updateProfileUI = function() {
    _v8OrigUpdateProfile();
    const mName = document.getElementById("m-hud-name");
    const mRank = document.getElementById("m-hud-rank");
    const mQoin = document.getElementById("m-hud-qoin");
    const mEnergy = document.getElementById("m-hud-energy");
    const mAv = document.getElementById("m-hud-avatar");

    if (mName) mName.textContent = state.playerName || "Dr. Arka";
    const rankShort = state.lv >= 10 ? "Legend" : (state.lv >= 5 ? "Ahli" : "Pemula");
    if (mRank) mRank.textContent = "Lv." + state.lv + " • " + rankShort;
    if (mQoin) mQoin.textContent = state.qoin;
    if (mEnergy) mEnergy.textContent = state.energy;
    if (mAv) {
      const mainAv = document.getElementById("active-avatar-render");
      if (mainAv) mAv.innerHTML = mainAv.innerHTML;
    }
  };

  updateProfileUI();
})();
