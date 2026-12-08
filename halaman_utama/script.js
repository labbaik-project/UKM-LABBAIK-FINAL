/* ============================================================
   SCRIPT.JS - HALAMAN UTAMA UKM LABBAIK
   File ini mengatur: kembali ke paling atas, menu HP (hamburger),
   FAQ buka-tutup, dan efek memudar saat pindah halaman.
   Animasi pil dan lingkaran dekorasi memakai CSS (lihat style.css).
   ============================================================ */

// ============================================================
// BAGIAN 1: PENGATURAN AWAL
// ============================================================
const JEDA_PINDAH = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 250;  // lama menunggu efek memudar (ms), 0 jika pengguna mematikan animasi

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
        if (window.UKMNavbar) window.UKMNavbar.close();                                                     // tutup menu hamburger jika sedang terbuka
        window.scrollTo({ top: 0, behavior: "smooth" });                    // gulir halus ke paling atas
    });
});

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
        if (window.UKMNavbar) window.UKMNavbar.close();                                                     // tutup menu hamburger
        document.body.classList.add("keluar");                              // mulai efek memudar (diatur di style.css)
        window.setTimeout(function () {                                     // menunggu sesaat
            window.location.href = link.href;                               // lalu pindah ke halaman tujuan
        }, JEDA_PINDAH);                                                    // lama menunggu sesuai JEDA_PINDAH
    });
});
