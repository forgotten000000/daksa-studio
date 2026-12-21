const s = String.fromCharCode(47);
const d = String.fromCharCode(46);
const phone = "6285163107510";

const wa = (msg) =>
  "https:" + s + s + "wa" + d + "me" + s + phone + "?text=" + encodeURIComponent(msg);

const mapUrl =
  "https:" + s + s + "www" + d + "google" + d + "com" + s + "maps" + s + "search" + s +
  "?api=1&query=" + encodeURIComponent("Daksa.Studio_ Pekanbaru");

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

const fx = document.getElementById("fx");
[
  ["width:260px;height:260px;background:#ca8a04;top:-60px;left:-60px"],
  ["width:250px;height:250px;background:#9a3412;bottom:40px;right:-60px;animation-delay:-5s"]
].forEach(([css]) => {
  const orb = el("div", "orb");
  orb.style.cssText = css;
  fx.appendChild(orb);
});

for (let i = 0; i < 16; i += 1) {
  const sp = el("span", "sp");
  sp.style.left = (i * 6.4) + "%";
  sp.style.animationDuration = (8 + (i % 6) * 2) + "s";
  sp.style.animationDelay = (-i * 0.9) + "s";
  fx.appendChild(sp);
}

const app = document.getElementById("app");
const addPop = (node, idx) => {
  node.classList.add("pop");
  node.style.animationDelay = (idx * 0.06) + "s";
  app.appendChild(node);
};

const hero = el("section", "hero");
const lens = el("div", "lens");
lens.appendChild(el("b", "", "DS"));

const live = el("div", "live");
live.append(el("span", "dot"), "Jadwal Pemotretan Dibuka");

const stats = el("div", "stats");
[
  ["5,0", "Rating Maps"],
  ["565", "Ulasan Asli"],
  ["1 Klik", "Booking WA"]
].forEach(([num, cap]) => {
  const st = el("div", "stat");
  st.append(el("strong", "", num), el("span", "", cap));
  stats.appendChild(st);
});

const qbar = el("div", "qbar");
[
  ["WA", "Booking", wa("Halo Kak/Admin Daksa.Studio_, mau booking jadwal sesi foto.")],
  ["MAPS", "Rute", mapUrl],
  ["CALL", "Telepon", "tel:+" + phone]
].forEach(([code, lbl, href]) => {
  const a = el("a", "qb press");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.append(el("i", "", code), lbl);
  qbar.appendChild(a);
});

const cp = el("button", "qb press");
const cpTxt = el("span", "", "Salin");
cp.append(el("i", "", "LINK"), cpTxt);
cp.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    cpTxt.textContent = "Tersalin";
  } catch {
    cpTxt.textContent = "Siap";
  }
  setTimeout(() => {
    cpTxt.textContent = "Salin";
  }, 1500);
});
qbar.appendChild(cp);

hero.append(
  lens,
  live,
  el("h1", "", "Daksa.Studio_"),
  el(
    "p",
    "sub",
    "Studio foto di Pekanbaru dengan rating sempurna 5,0. Cek pricelist, pilih nuansa backdrop, ikuti patokan lokasi, dan kunci jadwal dalam 1 klik."
  ),
  stats,
  qbar
);
addPop(hero, 1);

const tick = el("div", "tick");
const run =
  "Rating 5,0 dari 565 ulasan Google Maps  •  Panduan patokan lokasi biar tidak nyasar  •  Pilih tema backdrop favoritmu  •  Booking cepat via WhatsApp  •  ";
tick.appendChild(el("div", "", run + run));
addPop(tick, 2);

addPop(el("div", "lbl", "Coba Nuansa Backdrop Studio"), 3);
const moods = el("div", "moods");
[
  ["Warm Gold", "#f59e0b", "#fde68a", "#0b0908", "#f59e0b"],
  ["Ivory Soft", "#eab308", "#fef9c3", "#14110f", "#e7e5e4"],
  ["Rose Clay", "#fb7185", "#fecdd3", "#120b0e", "#fb7185"],
  ["Sage Mist", "#34d399", "#a7f3d0", "#09110e", "#34d399"]
].forEach(([name, ac, ac2, bg, sw], i) => {
  const b = el("button", i === 0 ? "mood press on" : "mood press");
  const dot = el("span");
  dot.style.background = sw;
  b.append(dot, name);
  b.addEventListener("click", () => {
    moods.querySelectorAll(".mood").forEach((m) => m.classList.remove("on"));
    b.classList.add("on");
    const r = document.documentElement.style;
    r.setProperty("--ac", ac);
    r.setProperty("--ac2", ac2);
    r.setProperty("--bg", bg);
  });
  moods.appendChild(b);
});
addPop(moods, 4);

addPop(el("div", "lbl", "Aksi Cepat 1 Klik"), 5);
[
  [
    "Booking Jadwal Sesi Foto",
    "Cek jam kosong & amankan tanggal pilihanmu",
    "Halo Kak/Admin Daksa.Studio_, mau cek jadwal kosong untuk sesi foto.",
    true
  ],
  [
    "Kirim Pricelist Paket Lengkap",
    "Daftar paket terbaru beserta detail file & cetak",
    "Halo Kak/Admin Daksa.Studio_, boleh minta pricelist lengkapnya?",
    false
  ],
  [
    "Minta Shareloc & Patokan Jalan",
    "Panduan belokan terakhir biar langsung ketemu studio",
    "Halo Kak/Admin Daksa.Studio_, boleh kirim shareloc dan patokan menuju studio?",
    false
  ]
].forEach(([t, sub, msg, pri], idx) => {
  const a = el("a", pri ? "btn pri press" : "btn press");
  a.href = wa(msg);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  const box = el("div");
  box.append(el("strong", "", t), el("small", "", sub));
  a.append(box, el("span", "", "→"));
  addPop(a, 6 + idx);
});

addPop(el("div", "lbl", "Menu Lengkap Studio"), 9);
const menu = {
  Pricelist: [
    ["Personal / Portrait", "Sesi solo • Pilihan backdrop & hasil edit", "Tanya"],
    ["Couple / Prewedding", "Nuansa hangat & intimate di dalam studio", "Tanya"],
    ["Wisuda & Keluarga", "Foto bareng orang terdekat atau grup", "Tanya"]
  ],
  Rute: [
    ["1. Buka Titik Maps", "Arahkan navigasi ke Daksa.Studio_ Pekanbaru", "Maps"],
    ["2. Dekat Area Studio", "Lokasi agak masuk, perhatikan patokan sekitar", "Shareloc"],
    ["3. Panduan Langsung", "Chat admin saat sudah dekat agar dipandu", "Pandu"]
  ],
  Fasilitas: [
    ["Area Ganti & Cermin", "Siap untuk rapikan outfit & touch up", "Tanya"],
    ["Properti & Kursi Studio", "Mendukung pose duduk, berdiri, dan grup", "Tanya"],
    ["Arahan Pose Santai", "Cocok buat yang baru pertama foto studio", "Tanya"]
  ],
  FAQ: [
    ["Ketentuan DP & Slot", "Cara kunci tanggal dan jam pemotretan", "Tanya"],
    ["File Foto & Edit", "Info file mentah dan lama proses retouch", "Tanya"],
    ["Ubah Jadwal", "Aturan reschedule bila ada keperluan mendadak", "Tanya"]
  ]
};

const tabs = el("div", "tabs");
const panel = el("div", "panel");
const renderTab = (k) => {
  panel.innerHTML = "";
  menu[k].forEach(([h, p, cta]) => {
    const c = el("div", "card press");
    const info = el("div");
    info.append(el("h4", "", h), el("p", "", p));
    const link = el("a", "mini press", cta);
    link.href =
      cta === "Maps"
        ? mapUrl
        : wa("Halo Kak/Admin Daksa.Studio_, mau tanya info: " + h + ".");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    c.append(info, link);
    panel.appendChild(c);
  });
};

Object.keys(menu).forEach((k, i) => {
  const b = el("button", i === 0 ? "tb press on" : "tb press", k);
  b.addEventListener("click", () => {
    tabs.querySelectorAll(".tb").forEach((x) => x.classList.remove("on"));
    b.classList.add("on");
    renderTab(k);
  });
  tabs.appendChild(b);
});
renderTab("Pricelist");
addPop(tabs, 10);
addPop(panel, 11);

addPop(el("div", "lbl", "Rakit Pesan Booking Cepat"), 12);
const builder = el("div", "panel-box");
let pickSesi = "Personal / Portrait";
let pickWaktu = "Sore";

const rowSesi = el("div", "pills");
const rowWaktu = el("div", "pills");
const sum = el("div", "summary");
const sendBuild = el("a", "btn pri press");
sendBuild.target = "_blank";
sendBuild.rel = "noopener noreferrer";
const sbTxt = el("div");
sbTxt.append(
  el("strong", "", "Kirim Rencana Booking ke WA"),
  el("small", "", "Format pesan otomatis terisi sesuai pilihan")
);
sendBuild.append(sbTxt, el("span", "", "→"));

const syncBuild = () => {
  const txt =
    "Halo Kak/Admin Daksa.Studio_, saya tertarik sesi " +
    pickSesi +
    " untuk jadwal " +
    pickWaktu +
    ". Boleh info slot kosong dan pricelistnya?";
  sum.textContent = "Draf pesan: \"" + txt + "\"";
  sendBuild.href = wa(txt);
};

["Personal / Portrait", "Couple / Prewedding", "Wisuda / Grup"].forEach((sName, i) => {
  const p = el("button", i === 0 ? "pill press on" : "pill press", sName);
  p.addEventListener("click", () => {
    rowSesi.querySelectorAll(".pill").forEach((x) => x.classList.remove("on"));
    p.classList.add("on");
    pickSesi = sName;
    syncBuild();
  });
  rowSesi.appendChild(p);
});

["Pagi", "Siang", "Sore", "Malam"].forEach((wName, i) => {
  const p = el("button", i === 2 ? "pill press on" : "pill press", wName);
  p.addEventListener("click", () => {
    rowWaktu.querySelectorAll(".pill").forEach((x) => x.classList.remove("on"));
    p.classList.add("on");
    pickWaktu = wName;
    syncBuild();
  });
  rowWaktu.appendChild(p);
});

syncBuild();
builder.append(rowSesi, rowWaktu, sum, sendBuild);
addPop(builder, 13);

addPop(el("div", "lbl", "Tautan Lainnya"), 14);
const g2 = el("div", "grid-2");
[
  ["565 Ulasan Bintang 5", "Buka ulasan Google Maps", mapUrl],
  ["Konsultasi Outfit", "Tanya warna baju yang cocok", wa("Halo Daksa.Studio_, mau tanya rekomendasi warna outfit.")],
  ["Booking Rombongan", "Wisuda, keluarga, atau tim", wa("Halo Daksa.Studio_, mau tanya paket grup/rombongan.")],
  ["Cek Jam Buka", "Tanya jam operasional hari ini", wa("Halo Daksa.Studio_, hari ini buka jam berapa saja?")]
].forEach(([t, sub, url]) => {
  const tile = el("a", "tile press");
  tile.href = url;
  tile.target = "_blank";
  tile.rel = "noopener noreferrer";
  tile.append(el("strong", "", t), el("small", "", sub));
  g2.appendChild(tile);
});
addPop(g2, 15);
addPop(el("div", "ft", "Contoh Konsep Link Bio oleh Soulmate Web Studio • Pekanbaru"), 16);

const dock = document.getElementById("dock");
[
  ["Rute", mapUrl, "dk press"],
  ["Booking WA", wa("Halo Kak/Admin Daksa.Studio_, saya mau booking jadwal sesi foto."), "dk main press"],
  ["Pricelist", wa("Halo Kak/Admin Daksa.Studio_, boleh kirim pricelist terbarunya?"), "dk press"]
].forEach(([lbl, href, cls]) => {
  const a = el("a", cls, lbl);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  dock.appendChild(a);
});
