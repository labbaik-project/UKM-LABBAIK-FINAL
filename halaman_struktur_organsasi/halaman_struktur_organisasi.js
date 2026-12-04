"use strict";
const SITE = {
  org: {
    name: "UKM Labbaik",
    tagline: "Unit Kegiatan Mahasiswa",
    slogan: "Berkarya · Berkarakter · Berdampak",
    logo: "d:\\KAMPUS\\Worskshop Apps Design\\image\\Logo Labbaik.png",
  },

  nav: [
    { label: "Halaman Utama", href: "halaman_utama.html" },
    { label: "Struktur Organisasi", href: "halaman_struktur_organisasi.html" },
    { label: "Keuangan", href: "halaman_infaq.html" },
    { label: "Kompetisi", href: "halaman_kompetisi.html" },
    { label: "Galeri", href: "halaman_galeri(1).html" },
    { label: "Aspirasi", href: "halaman_aspirasi.html" },
  ],

  footer: {
    address: ["Jl. Mastrip PO BOX 164,", "Jember - Jawa Timur", "Indonesia"],
    socials: [
      { name: "Instagram", handle: "ukmlabbaik", href: "https://instagram.com/ukmlabbaik",
        icon: "assets/icon-instagram.svg", rgb: "225, 48, 108" },
      { name: "WhatsApp", handle: "083835371950", href: "https://wa.me/6283835371950",
        icon: "assets/icon-message-circle.svg", rgb: "37, 211, 102" },
      { name: "YouTube", handle: "UKM LABBAIK Official", href: "#", 
        icon: "assets/icon-youtube.svg", rgb: "255, 0, 0" },
      { name: "Email", handle: "ukm.labaik@polije.ac.id", href: "mailto:ukm.labaik@polije.ac.id",
        icon: "assets/icon-mail.svg", rgb: "59, 130, 246" },
    ],
    credit: "Development by BaksoTech",
  },
};

document.addEventListener("error", (e) => {
  if (e.target && e.target.tagName === "IMG") e.target.style.visibility = "hidden";
}, true);

function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children.flat().filter((c) => c != null));
  return node;
}

function Header(active) {
  const { org, nav } = SITE;

  const links = nav.map((item) => {
    const isActive = item.label === active;
    return h("li", {}, h("a", {
      class: "nav__link" + (isActive ? " is-active" : ""),
      href: item.href,
      "aria-current": isActive ? "page" : null,
    }, item.label));
  });

  return h("header", { class: "site-header" },
    h("a", { class: "brand", href: nav[0].href },
      h("span", { class: "brand__mark" }, h("img", { src: org.logo, alt: "" })),
      h("span", { class: "brand__text" },
        h("span", { class: "brand__name" }, "UKM Labbaik"),
        h("span", { class: "brand__tag" }, org.tagline))),
    h("nav", { class: "nav", "aria-label": "Navigasi utama" },
      h("span", { class: "nav__bar", "aria-hidden": "true" }),
      h("ul", { class: "nav__list" }, links)));
}

function Hero(title, subtitle) {
  return h("section", { class: "hero" }, h("h1", {}, title), h("p", {}, subtitle));
}

function Footer(active) {
  const { org, nav } = SITE;
  const activeNav = active;
  const f = SITE.footer;

  const address = h("address", {});
  f.address.forEach((line, i) => {
    if (i) address.append(h("br"));
    address.append(line);
  });

  const socials = f.socials.map((s) => h("li", {},
    h("a", {
      class: "social", href: s.href,
      target: s.href.startsWith("http") ? "_blank" : null,
      rel: s.href.startsWith("http") ? "noopener noreferrer" : null,
    },
      h("span", {
        class: "social__icon",
        style: `--brand-bg: rgba(${s.rgb}, .1); --brand-border: rgba(${s.rgb}, .2)`,
      }, h("img", { src: s.icon, alt: "" })),
      h("span", { class: "social__text" },
        h("span", { class: "social__name" }, s.name),
        h("span", { class: "social__handle" }, s.handle)))));

  return h("footer", { class: "footer" },
    h("div", { class: "footer__content" },
      h("div", { class: "footer__brand" },
        h("div", { class: "footer__logo" },
          h("span", { class: "footer__mark" }, h("img", { src: org.logo, alt: "" })),
          h("div", {},
            h("div", { class: "footer__name" }, org.name),
            h("div", { class: "footer__slogan" }, org.slogan))),
        h("div", { class: "footer__address" },
          h("div", { class: "footer__address-label" },
            h("img", { src: "assets/icon-map-pin.svg", alt: "" }), "Alamat"),
          address)),
      h("div", {},
        h("h2", { class: "footer__heading" }, "Navigasi"),
        h("ul", { class: "footer__links" }, nav.map((item) => h("li", {},
          h("a", { href: item.href, "aria-current": item.label === activeNav ? "page" : null }, item.label))))),
      h("div", {},
        h("h2", { class: "footer__heading" }, "Ikuti Kami"),
        h("ul", { class: "socials" }, socials))),
    h("div", { class: "footer__bottom" },
      h("p", { style: "margin:0" }, "© Copyright ", h("strong", {}, org.name), "."),
      h("p", { style: "margin:0" }, f.credit)));
}

function mountPage({ active, hero, content }) {
  document.getElementById("app").replaceChildren(
    Header(active),
    Hero(hero.title, hero.subtitle),
    content,
    Footer(active),
  );
}

const PAGE = {
  hero: {
    title: "Struktur Organisasi",
    subtitle: "Kenali pengurus dan struktur organisasi UKM Labbaik periode aktif.",
  },
  singleOpen: false,  // true = membuka satu divisi otomatis menutup yang lain
};

// ---------------------------------------------------------
// FOTO ANGGOTA (kamu yang menambahkan sendiri)
// Taruh semua foto di folder  assets/members/  dengan nama:
//     <id-divisi>-<nomor>.jpg
// Nomor = urutan anggota di divisinya (1 = anggota pertama di daftar).
// Contoh: bph-1.jpg (Ketua Umum), bph-2.jpg, psdm-1.jpg, minat-bakat-3.jpg
// Daftar lengkap nama file ada di file daftar-foto.txt.
//
// Kalau fotomu berformat png, ubah PHOTO_EXT jadi "png".
// Kalau ada satu foto yang namanya beda, tambahkan field photo di baris anggota itu:
//     { ..., photo: "assets/members/nama-lain.png" }
// Kalau photo diisi "" atau file-nya belum ada, otomatis tampil siluet abu-abu.
// ---------------------------------------------------------
const PHOTO_EXT = "jpg";

// ---------------------------------------------------------
// DATA ANGGOTA — TAMBAH / UBAH DATA DI SINI
// Satu divisi = satu blok { id, title, members: [...] }.
// Satu anggota = satu baris:
//   { role, name, batch (angkatan), major (prodi), born (tanggal lahir), motto }
// Isi "-" kalau datanya kosong. Untuk menambah anggota: salin satu baris,
// tempel di dalam `members` divisi yang sesuai, lalu ubah isinya.
// ---------------------------------------------------------
const DIVISIONS = [
  {
    id: "bph",
    title: "Badan Pengurus Harian (BPH)",
    members: [
      { role: "Ketua Umum", name: "Ahmad Dendy Kurniawan", batch: "2024", major: "Akuntansi Sektor Publik", born: "17 Oktober 2005",
        motto: "Kebahagiaan sejati bukan hanya menjadi hebat, tetapi menjadi manusia yang bermanfaat." },
      { role: "Wakil Ketua Umum", name: "Akhmad Kafi Rizal", batch: "2024", major: "Manajemen Informatika", born: "25 Desember 2005",
        motto: "خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ “Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia (orang lain).” -Kafi2026" },
      { role: "Bendahara I", name: "Tanaya Viorella Meriza Eka Wulandari", batch: "2024", major: "Gizi Klinik", born: "27 Agustus 2006",
        motto: "Setiap kesulitan pasti ada kemudahan" },
      { role: "Sekretaris I", name: "Angellina Navella Kumalasari", batch: "2025", major: "Manajemen informasi kesehatan", born: "29 Januari 2007",
        motto: "Lakukan sekarang atau tidak sama sekali" },
      { role: "Bendahara II", name: "Rizka Yulia Nurhayati", batch: "2025", major: "Manajemen Pemasaran Internasional", born: "20 Juli 2006",
        motto: "Menghargai setiap langkah yang telah dilalui dan terus berusaha menjadi lebih baik" },
      { role: "Sekretaris II", name: "Dini Rofikoh", batch: "2025", major: "Manajemen Pemasaran Internasional", born: "24 Agustus 2007",
        motto: "Janganlah engkau berduka atas apa yang telah terjadi, karena tidak ada apapun di dunia ini yang abadi. (Imam Syafi’i)" },
    ],
  },
  {
    id: "psdm",
    title: "Departemen PSDM",
    members: [
      { role: "Kepala Departemen PSDM", name: "Abdullah Ikhsan Khaqiqi", batch: "2024", major: "Teknik energi terbarukan", born: "18 Juli 2006",
        motto: "Menyalakan harapan dengan ilmu, menguatkan langkah dengan iman, dan menghadirkan manfaat bagi peradaban." },
      { role: "Anggota Departemen PSDM", name: "Indri Maulana Apriliani", batch: "2024", major: "Destinasi Pariwisata", born: "02 April 2006",
        motto: "tetaplah jadi manusia yang bermanfaat bagi manusia lainnya meskipun hanya dimanfaatkan sebutuhnya🥴🦕" },
      { role: "Anggota Departemen PSDM", name: "Fairuznissa Azmi Celesta", batch: "2024", major: "Gizi Klinik", born: "20 Februari 2005",
        motto: "Tidak ada kata terlambat untuk belajar, selama kamu masih memiliki niat untuk meraih kesuksesan" },
      { role: "Anggota Departemen PSDM", name: "Hari Suhartono", batch: "2024", major: "Teknik Energi Terbarukan", born: "08 Mei 2006",
        motto: "GOD NUMBER 1" },
      { role: "Anggota Departemen PSDM", name: "Ferdiansyah Al Fariq", batch: "2024", major: "Teknik Produksi Benih", born: "-",
        motto: "-" },
      { role: "Anggota Departemen PSDM", name: "Tazkiya Khalisilviani Arziyanur", batch: "2025", major: "Gizi Klinik", born: "-",
        motto: "-" },
    ],
  },
  {
    id: "syiar",
    title: "Departemen Syiar",
    members: [
      { role: "Kepala Departemen Syi’ar", name: "Sayyid Firmansyah", batch: "2024", major: "Teknologi Pakan Ternak", born: "-",
        motto: "-" },
      { role: "Anggota Departemen Syi’ar", name: "Gabriel Putra Syahbani Hidayahtullah", batch: "2025", major: "Teknik informatika", born: "-",
        motto: "-" },
      { role: "Anggota Departemen Syi’ar", name: "Elok Putri Wijayanti", batch: "2025", major: "Bahasa Inggris", born: "02 Juli 2007",
        motto: "Doa menguatkan harapan, ikhtiar mewujudkan impian." },
      { role: "Anggota Departemen Syi’ar", name: "Moh. Risal", batch: "2024", major: "Destinasi Pariwisata", born: "13 Juli 2004",
        motto: "sesungguhnya diwajibkan bagi umat muslim untuk menuntut ilmu, sebagaimana kata pepatah “TUNTUTLAH SAMPAI KE NEGERI CHINA”" },
      { role: "Anggota Departemen Syi’ar", name: "Siti Nurholisah", batch: "2025", major: "Akuntansi Sektor Publik", born: "29 Juli 2007",
        motto: "Jadilah cahaya, bahkan ketika berada dalam kegelapan." },
    ],
  },
  {
    id: "kewirausahaan",
    title: "Departemen Kewirausahaan",
    members: [
      { role: "Kepala Departemen Kewirausahaan", name: "Reyhan Respati", batch: "2024", major: "Teknologi Pakan Ternak", born: "-",
        motto: "-" },
      { role: "Anggota Departemen Kewirausahaan", name: "Bustanul Arifin", batch: "2024", major: "Keteknikan Pertanian", born: "-",
        motto: "-" },
      { role: "Anggota Departemen Kewirausahaan", name: "Izza Masruroh", batch: "2024", major: "Gizi Klinik", born: "22 Mei 2005",
        motto: "life can be heavy especially if you try to carry it all at once. part of growing up and moving into new chapters of your life is about catch and release. what i mean by that is knowing what things to keep and what things to release. you cant carry all things." },
      { role: "Anggota Departemen Kewirausahaan", name: "Dea Indah Fajari Ugwa", batch: "2024", major: "Teknologi Produksi Tanaman Pangan", born: "09 Maret 2006",
        motto: "sekreatif apapun kata-kata motivasi, tidak akan pernah merubah diri jika hanya diam tanpa sebuah aksi" },
    ],
  },
  {
    id: "kemuslimahan",
    title: "Departemen Kemuslimahan",
    members: [
      { role: "Kepala Departemen Kemuslimahan", name: "Indah Cahyani Putri Salsabila", batch: "2023", major: "Promosi Kesehatan", born: "14 Mei 2005",
        motto: "Jadikan kegagalan sebagai wujud perubahan pribadi lebih baik" },
      { role: "Anggota Departemen Kemuslimahan", name: "Jamiatus Soleha", batch: "2024", major: "Promosi kesehatan", born: "30 Mei 2006",
        motto: "Be Your Self" },
      { role: "Anggota Departemen Kemuslimahan", name: "Safira Nurdiana", batch: "2025", major: "Teknologi produksi tanaman pangan", born: "09 Agustus 2007",
        motto: "kamu bisa kalau kamu punya fikiran bahwa kamu bisa!!" },
      { role: "Anggota Departemen Kemuslimahan", name: "Rifatul Fitriah", batch: "2024", major: "Akuntansi Sektor Publik", born: "21 Desember 2005",
        motto: "Lakukan yang terbaik, sekecil apa pun itu" },
      { role: "Anggota Departemen Kemuslimahan", name: "Agnas Aulia Atala", batch: "2024", major: "Teknologi Produksi Tanaman Pangan", born: "14 Juni 2005",
        motto: "Jadilah versi terbaik dari dirimu, bukan salinan orang lain" },
    ],
  },
  {
    id: "minat-bakat",
    title: "Departemen Minat & Bakat",
    members: [
      { role: "Kepala Departemen Minat & Bakat", name: "Moh. Fadil Mustofa", batch: "2024", major: "Teknologi Produksi Benih", born: "20 September 2006",
        motto: "Jika jalanmu terlalu mudah, mungkin kamu berada di jalan yang salah" },
      { role: "Anggota Departemen Minat & Bakat", name: "Najla’ Achmal Kharidah", batch: "2025", major: "Manajemen Informatika", born: "05 Februari 2007",
        motto: "tabrakin aja. bagaimana mau sakses, kalau terlalu banyak ah tapi" },
      { role: "Anggota Departemen Minat & Bakat", name: "Febri Dwi Hardiyono", batch: "2025", major: "Teknik informatika", born: "-",
        motto: "-" },
    ],
  },
  {
    id: "kominfo",
    title: "Departemen Kominfo",
    members: [
      { role: "Kepala Departemen Kominfo", name: "Adinda Riski Maulida", batch: "2024", major: "Manajemen Informatika", born: "12 April 2006",
        motto: "And nothing lasts forever - VICTIM | AVENGED SEVENFOLD 🖤" },
      { role: "Anggota Departemen Kominfo", name: "Beril Khoiriyatul Hasanah", batch: "2024", major: "Bisnis Digital", born: "20 Juli 2005",
        motto: "hanya tidak mudah, bukan berarti tidak mungkin" },
      { role: "Anggota Departemen Kominfo", name: "Didan fahrozi", batch: "2023", major: "Teknik Energi Terbarukan", born: "-",
        motto: "-" },
      { role: "Anggota Departemen Kominfo", name: "Ahmad Rizal Afandi", batch: "2025", major: "Manajemen Agroindustri", born: "-",
        motto: "-" },
      { role: "Anggota Departemen Kominfo", name: "M. Rizki Niamuddin", batch: "2025", major: "Teknik informatika", born: "-",
        motto: "-" },
    ],
  },
];

function Field(label, values, role = false) {
  return h("div", { class: "member__field" + (role ? " member__field--role" : "") },
    h("span", { class: "member__label" }, label),
    h("div", { class: "member__chips" }, values.map((v) => h("span", { class: "chip" }, v))));
}

function MemberCard(m, i, divId) {
  const src = m.photo !== undefined ? m.photo : `assets/members/${divId}-${i + 1}.${PHOTO_EXT}`;

  const info = [
    Field("Jabatan", [m.role], true),
    Field("Nama", [m.name]),
    Field("Jurusan / Prodi", [m.major]),
    Field("Angkatan", [m.batch]),
  ];

  return h("article", { class: "member" + (i === 0 ? " member--featured" : "") },
    h("div", { class: "member__photo" },
      src ? h("img", { src, alt: "Foto " + m.name, loading: "lazy" }) : null),
    h("div", { class: "member__info" }, info));
}

function setOpen(item, open) {
  item.classList.toggle("is-open", open);
  item.querySelector(".acc__head").setAttribute("aria-expanded", String(open));
}

function Accordion(div) {
  const headId = "acc-head-" + div.id;
  const panelId = "acc-panel-" + div.id;

  const head = h("button", {
    class: "acc__head", type: "button", id: headId,
    "aria-expanded": "false", "aria-controls": panelId,
  },
    h("span", { class: "acc__title" }, div.title),
    h("span", { class: "acc__arrow", "aria-hidden": "true" }));

  const panel = h("div", { class: "acc__panel", id: panelId, role: "region", "aria-labelledby": headId },
    h("div", { class: "acc__inner" },
      h("div", { class: "acc__content" },
        h("div", { class: "members" }, div.members.map((m, i) => MemberCard(m, i, div.id))))));

  return h("section", { class: "acc", "data-id": div.id }, head, panel);
}

function OrgList() {
  const items = DIVISIONS.map(Accordion);

  items.forEach((item) => {
    item.querySelector(".acc__head").addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      if (PAGE.singleOpen) items.forEach((other) => setOpen(other, false));
      setOpen(item, willOpen);
    });
  });

  const fromHash = items.find((it) => "#" + it.dataset.id === location.hash);
  if (fromHash) setOpen(fromHash, true);

  return h("main", { class: "org" }, items);
}

function start() {
  mountPage({ active: "Struktur Organisasi", hero: PAGE.hero, content: OrgList() });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
