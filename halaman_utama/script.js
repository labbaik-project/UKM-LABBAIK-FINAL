/* ============================================================
   SCRIPT.JS - HALAMAN UTAMA UKM LABBAIK
   File ini mengatur: kembali ke paling atas, menu HP (hamburger),
   FAQ buka-tutup, dan efek memudar saat pindah halaman.
   Animasi pil dan lingkaran dekorasi memakai CSS (lihat style.css).
   ============================================================ */

// ============================================================
// BAGIAN 1: PENGATURAN AWAL
// ============================================================
const header = document.querySelector(".site-header");                      // mengambil elemen header dari HTML
const tombolMenu = document.getElementById("nav-toggle");                   // mengambil tombol hamburger lewat id-nya
const JEDA_PINDAH = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 250;  // lama menunggu efek memudar (ms), 0 jika pengguna mematikan animasi
const LEBAR_TABLET = 900;                                                   // batas lebar layar (px) di mana menu menjadi hamburger, sama dengan di style.css

// ============================================================
// BAGIAN 2: SELALU MULAI DARI PALING ATAS
// Saat kembali ke Halaman Utama dari halaman lain, tampilan
// langsung berada di foto masjid paling atas.
// ============================================================
if ("scrollRestoration" in history) {                                       // cek apakah browser mendukung pengaturan posisi gulir
    history.scrollRestoration = "manual";                                   // browser tidak boleh mengembalikan posisi gulir lama
}

window.addEventListener("pageshow", function () {                           // dijalankan setiap halaman ditampilkan (termasuk tombol Back)
    document.body.classList.remove("keluar");                               // hapus efek memudar agar halaman tampak normal
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });              // lompat langsung ke paling atas tanpa animasi
});

// ============================================================
// BAGIAN 3: LINK KE HALAMAN UTAMA
// Jika sudah berada di Halaman Utama, klik logo atau menu
// "Halaman Utama" menggulir halus ke paling atas.
// ============================================================
function sedangDiBeranda() {                                                // fungsi: apakah halaman yang dibuka sekarang adalah Halaman Utama?
    const namaFile = window.location.pathname.split("/").pop();             // mengambil nama file dari alamat halaman
    return namaFile === "" || namaFile === "index.html";                    // benar jika kosong (alamat folder) atau index.html
}

document.querySelectorAll("[data-home-link]").forEach(function (link) {     // mengulang untuk setiap link bertanda data-home-link
    link.addEventListener("click", function (event) {                       // saat link diklik
        if (!sedangDiBeranda()) return;                                     // jika bukan di Halaman Utama, biarkan link bekerja normal
        event.preventDefault();                                             // batalkan pindah halaman (karena sudah di sini)
        setMenu(false);                                                     // tutup menu hamburger jika sedang terbuka
        window.scrollTo({ top: 0, behavior: "smooth" });                    // gulir halus ke paling atas
    });
});

// ============================================================
// BAGIAN 4: MENU HAMBURGER (HP DAN TABLET)
// ============================================================
function setMenu(buka) {                                                    // fungsi membuka (true) atau menutup (false) menu
    header.classList.toggle("menu-terbuka", buka);                          // menambah atau menghapus class menu-terbuka pada header
    tombolMenu.setAttribute("aria-expanded", String(buka));                 // memberi tahu pembaca layar apakah menu terbuka
    tombolMenu.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");  // mengganti label tombol sesuai keadaan
}

tombolMenu.addEventListener("click", function () {                          // saat tombol hamburger diklik
    setMenu(!header.classList.contains("menu-terbuka"));                    // balikkan keadaan: terbuka jadi tertutup, begitu sebaliknya
});

document.addEventListener("keydown", function (event) {                     // saat ada tombol keyboard ditekan
    if (event.key === "Escape") setMenu(false);                             // tombol Esc menutup menu
});

document.addEventListener("click", function (event) {                       // saat ada klik di mana saja
    if (!header.contains(event.target)) setMenu(false);                     // klik di luar header menutup menu
});

window.addEventListener("resize", function () {                             // saat ukuran jendela berubah
    if (window.innerWidth > LEBAR_TABLET) setMenu(false);                   // jika layar sudah lebar, tutup menu hamburger
});


// ============================================================
// BAGIAN 4A: ANIMASI HOVER NAVIGASI
// Tombol kuning berpindah mengikuti menu yang disorot kursor.
// Ketika kursor keluar, tombol kembali ke halaman yang aktif.
// ============================================================

// --- Mengambil elemen navigasi ---
const navigasiUtama = document.querySelector(".main-nav");                    // mengambil wadah navigasi utama
const daftarLink = navigasiUtama ? navigasiUtama.querySelectorAll(".nav-link") : []; // mengambil semua menu navigasi
const linkHalamanAktif = navigasiUtama ? navigasiUtama.querySelector(".nav-link.active") : null; // menyimpan menu halaman yang aktif sejak awal

// --- Fungsi untuk memindahkan status menu aktif ---
function aturMenuAktif(link) {                                                // fungsi untuk menentukan menu yang berwarna kuning
    daftarLink.forEach(function (item) {                                      // mengulang semua menu navigasi
        item.classList.remove("active");                                      // menghapus status aktif dari setiap menu
    });

    if (link) link.classList.add("active");                                   // memberikan status aktif pada menu yang dipilih
}

// --- Efek ketika kursor memasuki menu ---
daftarLink.forEach(function (link) {                                          // mengulang semua menu navigasi
    link.addEventListener("mouseenter", function () {                         // mendeteksi kursor masuk ke menu
        if (window.innerWidth > LEBAR_TABLET) {                                // menjalankan efek hanya pada desktop
            aturMenuAktif(link);                                              // memindahkan tombol kuning ke menu yang disorot
        }
    });
});

// --- Mengembalikan tombol kuning saat kursor meninggalkan navigasi ---
if (navigasiUtama) {                                                          // memastikan elemen navigasi tersedia
    navigasiUtama.addEventListener("mouseleave", function () {                // mendeteksi kursor keluar dari navigasi
        if (window.innerWidth > LEBAR_TABLET && linkHalamanAktif) {            // memeriksa apakah perangkat menggunakan desktop
            aturMenuAktif(linkHalamanAktif);                                  // mengembalikan tombol kuning ke halaman awal
        }
    });
}

// ============================================================
// BAGIAN 4B: BAYANGAN HEADER SAAT HALAMAN DI-SCROLL
// Header mendapatkan bayangan ketika halaman digulir ke bawah.
// ============================================================

// --- Mengatur bayangan header ---
function aturBayanganHeader() {                                               // fungsi untuk mengatur bayangan header
    header.classList.toggle("scrolled", window.scrollY > 4);                  // menambahkan bayangan jika halaman digulir lebih dari 4px
}

// --- Menjalankan fungsi ketika halaman digulir ---
window.addEventListener("scroll", aturBayanganHeader, { passive: true });      // mendeteksi scroll tanpa menghambat guliran
aturBayanganHeader();                                                         // memeriksa posisi halaman saat pertama kali dibuka


// ============================================================
// BAGIAN 5: FAQ BUKA-TUTUP
// Semua pertanyaan boleh terbuka bersamaan.
// Efek membuka dan menutup halus diatur di style.css.
// ============================================================
document.querySelectorAll(".faq-pertanyaan").forEach(function (tombol) {    // mengulang untuk setiap tombol pertanyaan
    tombol.addEventListener("click", function () {                          // saat pertanyaan diklik
        const item = tombol.closest(".faq-item");                           // mencari kartu FAQ yang membungkus tombol ini
        const terbuka = item.classList.toggle("open");                      // menambah atau menghapus class open, hasilnya true jika kini terbuka
        tombol.setAttribute("aria-expanded", String(terbuka));              // memberi tahu pembaca layar status buka atau tutup
    });
});

// ============================================================
// BAGIAN 6: EFEK MEMUDAR SAAT PINDAH HALAMAN (CROSSFADE)
// Halaman memudar dulu, baru membuka halaman tujuan.
// ============================================================
document.querySelectorAll('a[href$=".html"]').forEach(function (link) {     // mengulang untuk setiap link menuju file .html
    link.addEventListener("click", function (event) {                       // saat link diklik
        if (event.defaultPrevented) return;                                 // lewati jika klik sudah ditangani bagian 3
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;  // lewati jika dibuka di tab baru (Ctrl, Cmd, Shift, klik tengah)
        event.preventDefault();                                             // tahan perpindahan sebentar agar efek memudar terlihat
        setMenu(false);                                                     // tutup menu hamburger
        document.body.classList.add("keluar");                              // mulai efek memudar (diatur di style.css)
        window.setTimeout(function () {                                     // menunggu sesaat
            window.location.href = link.href;                               // lalu pindah ke halaman tujuan
        }, JEDA_PINDAH);                                                    // lama menunggu sesuai JEDA_PINDAH
    });
});
