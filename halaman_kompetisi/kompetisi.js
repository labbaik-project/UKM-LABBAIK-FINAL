/* ============================================================
   KOMPETISI.JS - HALAMAN KOMPETISI UKM LABBAIK
   File ini mengatur: kembali ke paling atas, menu HP (hamburger), efek memudar saat pindah halaman,
   poster diperbesar, isian tanggal (cukup ketik angka), kalender yang bisa diklik, dan filter pencarian.
   Semua JavaScript halaman ini ada di file ini saja.
   ============================================================ */

// ============================================================
// BAGIAN 1: PENGATURAN AWAL
// ============================================================
const header = document.querySelector(".site-header");                      // mengambil elemen header dari HTML
const tombolMenu = document.getElementById("nav-toggle");                   // mengambil tombol hamburger lewat id-nya
const JEDA_PINDAH = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 250;  // lama menunggu efek memudar (ms), 0 jika pengguna mematikan animasi
const LEBAR_TABLET = 900;                                                   // batas lebar layar (px) di mana menu menjadi hamburger, sama dengan di kompetisi.css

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
// BAGIAN 3: MENU HAMBURGER (HP DAN TABLET)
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
// BAGIAN 3A: ANIMASI HOVER NAVIGASI
// Tombol kuning berpindah mengikuti menu yang disorot kursor.
// Ketika kursor keluar, tombol kembali ke menu Kompetisi.
// ============================================================

// --- Mengambil elemen navigasi ---
const navigasiKompetisi = document.querySelector(".main-nav");                // mengambil wadah navigasi utama
const semuaLinkNavigasi = navigasiKompetisi ? navigasiKompetisi.querySelectorAll(".nav-link") : []; // mengambil semua menu
const linkAktifAwal = navigasiKompetisi ? navigasiKompetisi.querySelector(".nav-link.active") : null; // menyimpan menu aktif awal

// --- Fungsi untuk mengatur menu yang aktif ---
function aturNavigasiAktif(link) {                                            // fungsi untuk memindahkan tombol kuning
    semuaLinkNavigasi.forEach(function (item) {                               // mengulang semua menu navigasi
        item.classList.remove("active");                                     // menghapus status aktif dari setiap menu
    });

    if (link) link.classList.add("active");                                   // memberikan status aktif pada menu yang dipilih
}

// --- Efek ketika kursor memasuki menu ---
semuaLinkNavigasi.forEach(function (link) {                                   // mengulang setiap menu navigasi
    link.addEventListener("mouseenter", function () {                         // mendeteksi kursor masuk ke menu
        if (window.innerWidth > LEBAR_TABLET) {                                // menjalankan efek hanya pada desktop
            aturNavigasiAktif(link);                                          // memindahkan tombol kuning ke menu yang disorot
        }
    });
});

// --- Mengembalikan tombol kuning ke menu Kompetisi ---
if (navigasiKompetisi) {                                                      // memastikan elemen navigasi tersedia
    navigasiKompetisi.addEventListener("mouseleave", function () {            // mendeteksi kursor keluar dari navigasi
        if (window.innerWidth > LEBAR_TABLET && linkAktifAwal) {               // memeriksa ukuran layar dan menu aktif awal
            aturNavigasiAktif(linkAktifAwal);                                 // mengembalikan tombol kuning ke menu Kompetisi
        }
    });
}


// ============================================================
// BAGIAN 3B: BAYANGAN HEADER SAAT HALAMAN DI-SCROLL
// Header mendapatkan bayangan ketika halaman digulir ke bawah.
// ============================================================

// --- Fungsi untuk mengatur bayangan header ---
function aturBayanganHeader() {                                               // fungsi untuk memeriksa posisi gulir halaman
    header.classList.toggle("scrolled", window.scrollY > 4);                  // memberikan class scrolled jika halaman digulir lebih dari 4px
}

// --- Menjalankan fungsi ketika halaman digulir ---
window.addEventListener("scroll", aturBayanganHeader, { passive: true });      // mendeteksi gerakan scroll halaman
aturBayanganHeader();                                                         // memeriksa posisi halaman saat pertama kali dibuka


// ============================================================
// BAGIAN 4: EFEK MEMUDAR SAAT PINDAH HALAMAN (CROSSFADE)
// Halaman memudar dulu, baru membuka halaman tujuan.
// ============================================================
document.querySelectorAll('a[href$=".html"]').forEach(function (link) {     // mengulang untuk setiap link menuju file .html
    link.addEventListener("click", function (event) {                       // saat link diklik
        if (event.defaultPrevented) return;                                 // lewati jika klik sudah ditangani bagian 3
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;  // lewati jika dibuka di tab baru (Ctrl, Cmd, Shift, klik tengah)
        event.preventDefault();                                             // tahan perpindahan sebentar agar efek memudar terlihat
        setMenu(false);                                                     // tutup menu hamburger
        document.body.classList.add("keluar");                              // mulai efek memudar (diatur di kompetisi.css)
        window.setTimeout(function () {                                     // menunggu sesaat
            window.location.href = link.href;                               // lalu pindah ke halaman tujuan
        }, JEDA_PINDAH);                                                    // lama menunggu sesuai JEDA_PINDAH
    });
});

// ============================================================
// BAGIAN 5: PENGATURAN AWAL
// ============================================================
const NAMA_BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];  // daftar nama bulan (urutan 0 sampai 11)
const NAMA_HARI = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];        // singkatan nama hari, dimulai dari Senin
const form = document.getElementById("form-filter");                        // mengambil formulir filter
const inputKata = document.getElementById("kata-kunci");                    // mengambil kolom kata kunci
const inputDari = document.getElementById("tgl-dari");                      // mengambil kolom tanggal mulai
const inputSampai = document.getElementById("tgl-sampai");                  // mengambil kolom tanggal akhir
const pesanFilter = document.getElementById("pesan-filter");                // mengambil tempat pesan kesalahan
const penandaFilter = document.getElementById("filter-aktif-angka");        // mengambil tulisan "Filter Aktif"
const penandaJumlah = document.getElementById("jumlah-kompetisi");          // mengambil badge jumlah kompetisi
const pesanKosong = document.getElementById("kosong");                      // mengambil pesan hasil kosong
const daftarKartu = document.querySelectorAll(".kartu-kompetisi");          // mengambil semua kartu kompetisi

// ============================================================
// BAGIAN 6: POSTER DIPERBESAR (LIGHTBOX)
// ============================================================
const lightbox = document.getElementById("lightbox");                       // mengambil lapisan gelap poster besar
let tombolAsal = null;                                                      // menyimpan tombol yang diklik, agar fokus bisa dikembalikan

function bukaPoster(tombol) {                                               // fungsi membuka poster besar
    tombolAsal = tombol;                                                    // ingat tombol asal
    lightbox.hidden = false;                                                // tampilkan lapisan gelap
    document.body.style.overflow = "hidden";                                // halaman di belakang tidak bisa digulir
    document.getElementById("lightbox-tutup").focus();                      // fokus ke tombol X
}

function tutupPoster() {                                                    // fungsi menutup poster besar
    lightbox.hidden = true;                                                 // sembunyikan lapisan gelap
    document.body.style.overflow = "";                                      // halaman bisa digulir lagi
    if (tombolAsal) tombolAsal.focus();                                     // kembalikan fokus ke poster kecil
}

document.querySelectorAll("[data-zoom]").forEach(function (tombol) {        // mengulang untuk setiap poster kecil
    tombol.addEventListener("click", function () { bukaPoster(tombol); });  // saat poster diklik, buka versi besar
});

document.getElementById("lightbox-tutup").addEventListener("click", tutupPoster);  // tombol X menutup poster
lightbox.addEventListener("click", function (event) {                       // saat lapisan gelap diklik
    if (event.target === lightbox) tutupPoster();                           // klik di area gelap (bukan poster) menutup
});

// ============================================================
// BAGIAN 7: FUNGSI BANTU TANGGAL
// Format yang diketik: gg/bb/tttt, contoh 15/01/2026.
// ============================================================
function dua(angka) {                                                       // fungsi: angka 5 menjadi "05"
    return String(angka).padStart(2, "0");                                  // menambah nol di depan jika hanya satu digit
}

function formatTanggal(tgl) {                                               // fungsi: objek Date menjadi teks gg/bb/tttt
    return dua(tgl.getDate()) + "/" + dua(tgl.getMonth() + 1) + "/" + tgl.getFullYear();  // gabungkan tanggal, bulan, tahun
}

function bacaTanggal(teks) {                                                // fungsi: teks gg/bb/tttt menjadi objek Date (null jika tidak valid)
    const cocok = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(teks.trim());          // cek bentuknya harus dua digit / dua digit / empat digit
    if (!cocok) return null;                                                // bentuk salah, hasilnya tidak valid
    const hari = Number(cocok[1]);                                          // angka tanggal
    const bulan = Number(cocok[2]);                                         // angka bulan
    const tahun = Number(cocok[3]);                                         // angka tahun
    const tgl = new Date(tahun, bulan - 1, hari);                           // buat tanggal (bulan dihitung mulai 0)
    const nyata = tgl.getFullYear() === tahun && tgl.getMonth() === bulan - 1 && tgl.getDate() === hari;  // cek tanggal benar-benar ada (misal 31/02 tidak ada)
    return nyata && tahun >= 1900 ? tgl : null;                             // kembalikan tanggal jika nyata dan tahun masuk akal
}

function bacaTanggalData(teks) {                                            // fungsi: teks tttt-bb-hh dari data-mulai menjadi Date
    const bagian = teks.split("-").map(Number);                             // pecah teks menjadi tahun, bulan, hari
    return new Date(bagian[0], bagian[1] - 1, bagian[2]);                   // buat objek Date
}

// ============================================================
// BAGIAN 8: ISIAN TANGGAL (CUKUP KETIK ANGKA)
// Garis miring ditambahkan otomatis: 15012026 menjadi 15/01/2026.
// ============================================================
document.querySelectorAll("[data-tanggal]").forEach(function (kolom) {      // mengulang untuk setiap kolom tanggal
    kolom.addEventListener("input", function () {                           // saat isi kolom berubah
        const angka = kolom.value.replace(/\D/g, "").slice(0, 8);           // buang semua selain angka, maksimal 8 angka
        let hasil = angka;                                                  // mulai dari angka murni
        if (angka.length > 2) hasil = angka.slice(0, 2) + "/" + angka.slice(2);  // sisipkan garis miring setelah tanggal
        if (angka.length > 4) hasil = hasil.slice(0, 5) + "/" + angka.slice(4);  // sisipkan garis miring setelah bulan
        kolom.value = hasil;                                                // tulis kembali hasil yang sudah rapi
        tandaiKolom(kolom, false);                                          // hapus tanda merah saat sedang mengetik
    });

    kolom.addEventListener("blur", function () {                            // saat kolom ditinggalkan
        if (kolom.value !== "" && !bacaTanggal(kolom.value)) tandaiKolom(kolom, true);  // jika terisi tapi tidak valid, beri tanda merah
    });
});

function tandaiKolom(kolom, salah) {                                        // fungsi memberi atau menghapus tanda merah
    kolom.classList.toggle("salah", salah);                                 // tambah atau hapus class salah
    kolom.setAttribute("aria-invalid", String(salah));                      // memberi tahu pembaca layar
}

// ============================================================
// BAGIAN 9: KALENDER
// Tiga tampilan: hari (tanggal), bulan, dan tahun. Klik nama bulan
// atau angka tahun di bagian atas untuk berpindah tampilan.
// ============================================================
const kalender = document.getElementById("kalender");                       // mengambil wadah kalender
const kal = { kolom: null, mode: "hari", bulan: 0, tahun: 2026, awalTahun: 2020 };  // menyimpan keadaan kalender: kolom tujuan, tampilan, bulan, tahun

function bukaKalender(idKolom, tombol) {                                    // fungsi membuka kalender untuk satu kolom
    kal.kolom = document.getElementById(idKolom);                           // kolom yang akan diisi
    const terpilih = bacaTanggal(kal.kolom.value);                          // tanggal yang sudah diketik (jika ada)
    const acuan = terpilih || new Date();                                   // jika kosong, pakai hari ini
    kal.bulan = acuan.getMonth();                                           // bulan yang ditampilkan
    kal.tahun = acuan.getFullYear();                                        // tahun yang ditampilkan
    kal.mode = "hari";                                                      // mulai dari tampilan tanggal
    gambarKalender();                                                       // isi kalender
    kalender.hidden = false;                                                // tampilkan kalender
    const kotak = tombol.closest(".input-kotak").getBoundingClientRect();   // posisi kolom di layar
    const kiri = Math.min(kotak.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - 300);  // geser ke kiri jika hampir keluar layar
    kalender.style.left = Math.max(8, kiri) + "px";                         // pasang posisi kiri
    kalender.style.top = (kotak.bottom + window.scrollY + 6) + "px";        // pasang posisi atas, tepat di bawah kolom
}

function tutupKalender() {                                                  // fungsi menutup kalender
    kalender.hidden = true;                                                 // sembunyikan kalender
}

function buatTombol(teks, kelas, aksi) {                                    // fungsi pembuat satu tombol kalender
    const b = document.createElement("button");                             // buat elemen tombol
    b.type = "button";                                                      // bukan tombol kirim formulir
    b.className = kelas;                                                    // pasang class
    b.textContent = teks;                                                   // isi tulisan
    b.addEventListener("click", aksi);                                      // pasang aksi saat diklik
    return b;                                                               // kembalikan tombol
}

function gambarKalender() {                                                 // fungsi menggambar isi kalender sesuai tampilan
    kalender.innerHTML = "";                                                // kosongkan isi lama
    const kepala = document.createElement("div");                           // baris atas kalender
    kepala.className = "kal-kepala";                                        // pasang class
    const geser = function (arah) {                                         // fungsi pergeseran saat panah diklik
        if (kal.mode === "hari") { kal.bulan += arah; if (kal.bulan < 0) { kal.bulan = 11; kal.tahun--; } if (kal.bulan > 11) { kal.bulan = 0; kal.tahun++; } }  // tampilan hari: geser satu bulan
        else if (kal.mode === "bulan") { kal.tahun += arah; }               // tampilan bulan: geser satu tahun
        else { kal.awalTahun += arah * 12; }                                // tampilan tahun: geser 12 tahun
        gambarKalender();                                                   // gambar ulang
    };
    kepala.appendChild(buatTombol("‹", "kal-panah", function () { geser(-1); }));  // panah kiri (sebelumnya)
    if (kal.mode === "tahun") {                                             // jika sedang di tampilan tahun
        kepala.appendChild(buatTombol(kal.awalTahun + " – " + (kal.awalTahun + 11), "kal-pilih", function () { kal.mode = "hari"; gambarKalender(); }));  // tampilkan rentang tahun
    } else {                                                                // jika tampilan hari atau bulan
        kepala.appendChild(buatTombol(NAMA_BULAN[kal.bulan], "kal-pilih", function () { kal.mode = kal.mode === "bulan" ? "hari" : "bulan"; gambarKalender(); }));  // tombol nama bulan, klik untuk memilih bulan
        kepala.appendChild(buatTombol(String(kal.tahun), "kal-pilih", function () { kal.awalTahun = kal.tahun - 4; kal.mode = "tahun"; gambarKalender(); }));  // tombol tahun, klik untuk memilih tahun
    }
    const spasi = document.createElement("span");                           // pendorong ke kanan
    spasi.className = "kal-spasi";                                          // pasang class
    kepala.appendChild(spasi);                                              // masukkan pendorong
    kepala.appendChild(buatTombol("›", "kal-panah", function () { geser(1); }));  // panah kanan (berikutnya)
    kalender.appendChild(kepala);                                           // masukkan baris atas ke kalender

    const grid = document.createElement("div");                             // kisi isi kalender
    grid.className = "kal-grid" + (kal.mode === "hari" ? "" : " tiga");     // kisi 7 kolom untuk hari, 3 kolom untuk bulan dan tahun
    if (kal.mode === "hari") isiHari(grid);                                 // isi tampilan tanggal
    else if (kal.mode === "bulan") isiBulan(grid);                          // isi tampilan bulan
    else isiTahun(grid);                                                    // isi tampilan tahun
    kalender.appendChild(grid);                                             // masukkan kisi ke kalender

    const kaki = document.createElement("div");                             // baris bawah kalender
    kaki.className = "kal-kaki";                                            // pasang class
    kaki.appendChild(buatTombol("Hapus", "", function () { kal.kolom.value = ""; tandaiKolom(kal.kolom, false); tutupKalender(); }));  // tombol Hapus mengosongkan kolom
    kaki.appendChild(buatTombol("Hari ini", "", function () { pilihTanggal(new Date()); }));  // tombol Hari ini mengisi tanggal sekarang
    kalender.appendChild(kaki);                                             // masukkan baris bawah
}

function isiHari(grid) {                                                    // fungsi mengisi kotak tanggal satu bulan
    NAMA_HARI.forEach(function (n) {                                        // mengulang untuk setiap nama hari
        const s = document.createElement("span");                           // buat label hari
        s.className = "kal-nama-hari";                                      // pasang class
        s.textContent = n;                                                  // isi singkatan hari
        grid.appendChild(s);                                                // masukkan ke kisi
    });
    const pertama = new Date(kal.tahun, kal.bulan, 1);                      // tanggal 1 bulan ini
    const geserAwal = (pertama.getDay() + 6) % 7;                           // berapa kotak kosong di awal (Senin = 0)
    const terpilih = bacaTanggal(kal.kolom.value);                          // tanggal yang sedang terpilih
    const hariIni = new Date();                                             // tanggal hari ini
    for (let i = 0; i < 42; i++) {                                          // 42 kotak (6 baris x 7 kolom)
        const tgl = new Date(kal.tahun, kal.bulan, 1 - geserAwal + i);      // tanggal untuk kotak ke-i
        let kelas = "kal-sel";                                              // class dasar kotak
        if (tgl.getMonth() !== kal.bulan) kelas += " luar";                 // beda warna jika bukan bulan ini
        if (tgl.toDateString() === hariIni.toDateString()) kelas += " hari-ini";  // beri garis jika hari ini
        if (terpilih && tgl.toDateString() === terpilih.toDateString()) kelas += " dipilih";  // beri warna kuning jika terpilih
        grid.appendChild(buatTombol(String(tgl.getDate()), kelas, function () { pilihTanggal(tgl); }));  // tombol tanggal, klik untuk memilih
    }
}

function isiBulan(grid) {                                                   // fungsi mengisi kotak 12 bulan
    NAMA_BULAN.forEach(function (nama, i) {                                 // mengulang untuk setiap bulan
        const kelas = "kal-sel" + (i === kal.bulan ? " dipilih" : "");      // tandai bulan yang sedang tampil
        grid.appendChild(buatTombol(nama.slice(0, 3), kelas, function () { kal.bulan = i; kal.mode = "hari"; gambarKalender(); }));  // klik bulan, kembali ke tampilan tanggal
    });
}

function isiTahun(grid) {                                                   // fungsi mengisi kotak 12 tahun
    for (let t = kal.awalTahun; t < kal.awalTahun + 12; t++) {              // 12 tahun berurutan
        const kelas = "kal-sel" + (t === kal.tahun ? " dipilih" : "");      // tandai tahun yang sedang tampil
        grid.appendChild(buatTombol(String(t), kelas, function () { kal.tahun = t; kal.mode = "bulan"; gambarKalender(); }));  // klik tahun, lanjut memilih bulan
    }
}

function pilihTanggal(tgl) {                                                // fungsi mengisi kolom dengan tanggal yang dipilih
    kal.kolom.value = formatTanggal(tgl);                                   // tulis tanggal ke kolom
    tandaiKolom(kal.kolom, false);                                          // hapus tanda merah
    tutupKalender();                                                        // tutup kalender
    kal.kolom.focus();                                                      // kembalikan fokus ke kolom
}

document.querySelectorAll("[data-kalender]").forEach(function (tombol) {    // mengulang untuk setiap ikon kalender
    tombol.addEventListener("click", function (event) {                     // saat ikon kalender diklik
        event.stopPropagation();                                            // cegah klik ini langsung menutup kalender
        const sama = !kalender.hidden && kal.kolom && kal.kolom.id === tombol.dataset.kalender;  // apakah kalender yang sama sedang terbuka
        if (sama) tutupKalender(); else bukaKalender(tombol.dataset.kalender, tombol);  // tutup jika sama, buka jika belum
    });
});

kalender.addEventListener("click", function (event) {                       // saat ada klik di dalam kalender
    event.stopPropagation();                                                // jangan dianggap klik di luar kalender
});

document.addEventListener("click", tutupKalender);                          // klik di mana pun di luar kalender menutupnya

document.addEventListener("keydown", function (event) {                     // saat ada tombol keyboard ditekan
    if (event.key !== "Escape") return;                                     // hanya tombol Esc yang diproses
    tutupKalender();                                                        // Esc menutup kalender
    if (!lightbox.hidden) tutupPoster();                                    // Esc juga menutup poster besar
});

// ============================================================
// BAGIAN 10: FILTER PENCARIAN
// Kata kunci dicocokkan dengan seluruh tulisan di kartu (huruf besar atau kecil sama saja).
// Tanggal dicocokkan dengan rentang data-mulai sampai data-selesai di kartu.
// ============================================================
function tampilkanPesan(teks) {                                             // fungsi menampilkan atau menyembunyikan pesan kesalahan
    pesanFilter.textContent = teks;                                         // isi pesan
    pesanFilter.hidden = teks === "";                                       // sembunyikan jika pesan kosong
}

function jalankanFilter() {                                                 // fungsi utama pencarian
    tampilkanPesan("");                                                     // bersihkan pesan lama
    const kata = inputKata.value.trim().toLowerCase();                      // kata kunci tanpa spasi tepi, huruf kecil semua
    const dari = inputDari.value === "" ? null : bacaTanggal(inputDari.value);  // tanggal mulai (null jika kosong atau salah)
    const sampai = inputSampai.value === "" ? null : bacaTanggal(inputSampai.value);  // tanggal akhir (null jika kosong atau salah)
    const dariSalah = inputDari.value !== "" && !dari;                      // apakah isi tanggal mulai tidak valid
    const sampaiSalah = inputSampai.value !== "" && !sampai;                // apakah isi tanggal akhir tidak valid
    tandaiKolom(inputDari, dariSalah);                                      // beri tanda merah jika salah
    tandaiKolom(inputSampai, sampaiSalah);                                  // beri tanda merah jika salah
    if (dariSalah || sampaiSalah) { tampilkanPesan("Tanggal belum benar. Tulis angka dengan format gg/bb/tttt, contoh 15/01/2026."); return; }  // hentikan jika ada tanggal tidak valid
    if (dari && sampai && dari > sampai) { tandaiKolom(inputSampai, true); tampilkanPesan("Tanggal akhir tidak boleh lebih awal dari tanggal mulai."); return; }  // hentikan jika urutan tanggal terbalik

    let tampil = 0;                                                         // penghitung kartu yang cocok
    daftarKartu.forEach(function (kartu) {                                  // mengulang untuk setiap kartu
        const mulai = bacaTanggalData(kartu.dataset.mulai);                 // tanggal mulai lomba dari data-mulai
        const selesai = bacaTanggalData(kartu.dataset.selesai);             // tanggal selesai lomba dari data-selesai
        const cocokKata = kata === "" || kartu.textContent.toLowerCase().includes(kata);  // kata kunci ada di tulisan kartu
        const cocokDari = !dari || selesai >= dari;                         // lomba belum selesai sebelum tanggal mulai pencarian
        const cocokSampai = !sampai || mulai <= sampai;                     // lomba sudah dimulai sebelum tanggal akhir pencarian
        const cocok = cocokKata && cocokDari && cocokSampai;                // kartu cocok jika ketiganya terpenuhi
        kartu.hidden = !cocok;                                              // tampilkan atau sembunyikan kartu
        if (cocok) tampil++;                                                // tambah hitungan jika cocok
    });

    const aktif = [kata !== "", !!dari, !!sampai].filter(Boolean).length;   // hitung berapa isian yang dipakai
    penandaFilter.textContent = "Filter Aktif: " + aktif;                   // tampilkan jumlah filter aktif
    penandaJumlah.textContent = tampil + " kompetisi";                      // tampilkan jumlah kompetisi yang cocok
    pesanKosong.hidden = tampil !== 0;                                      // tampilkan pesan kosong jika tidak ada yang cocok
}

form.addEventListener("submit", function (event) {                          // saat tombol Cari ditekan atau Enter
    event.preventDefault();                                                 // cegah halaman dimuat ulang
    jalankanFilter();                                                       // jalankan pencarian
});

form.addEventListener("reset", function () {                                // saat tombol Reset ditekan
    window.setTimeout(function () {                                         // tunggu sampai isian dikosongkan browser
        tandaiKolom(inputDari, false);                                      // hapus tanda merah tanggal mulai
        tandaiKolom(inputSampai, false);                                    // hapus tanda merah tanggal akhir
        tutupKalender();                                                    // tutup kalender jika terbuka
        jalankanFilter();                                                   // tampilkan kembali semua kompetisi
    }, 0);
});
