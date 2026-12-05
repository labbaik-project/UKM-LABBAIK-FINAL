// Gerakan halaman Galeri: paginasi dan filter (tanpa pindah halaman)
const TOTAL = 3;                                                      // jumlah halaman foto
const grids = document.querySelectorAll('.grid-foto');                // 3 kumpulan kartu
const angka = document.querySelectorAll('.paginasi .angka');          // tombol 1, 2, 3
let sekarang = 1;                                                     // halaman yang sedang tampil

function tampil(n) {                                                  // tampilkan halaman ke-n
  sekarang = Math.min(Math.max(n, 1), TOTAL);                         // batasi antara 1 dan TOTAL
  grids.forEach(g => g.hidden = Number(g.dataset.halaman) !== sekarang);   // sembunyikan halaman lain
  angka.forEach(b => b.classList.toggle('aktif', Number(b.dataset.halaman) === sekarang)); // tandai angka aktif
}

document.querySelectorAll('.paginasi button').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.halaman) tampil(Number(btn.dataset.halaman));     // klik angka
    else if (btn.dataset.aksi === 'kembali') tampil(sekarang - 1);    // klik Kembali
    else if (btn.dataset.aksi === 'lanjut') tampil(sekarang + 1);     // klik Selanjutnya
    else if (btn.dataset.aksi === 'terakhir') tampil(TOTAL);          // klik Halaman terakhir
  });
});

document.querySelectorAll('.filter button').forEach(btn => {          // tombol filter: hanya pindah warna aktif
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter button').forEach(b => b.classList.remove('aktif'));
    btn.classList.add('aktif');
  });
});

// ===== Navbar: kotak kuning meluncur ke menu yang diklik =====
const menu = document.querySelector('.menu');                         // pil navbar
const indikator = document.createElement('span');                     // kotak kuning penanda menu aktif
indikator.className = 'indikator';
menu.prepend(indikator);                                              // taruh di dalam navbar

function posisi() {                                                   // letakkan kotak kuning tepat di menu aktif
  const aktif = menu.querySelector('a.aktif');
  const naik = parseFloat(getComputedStyle(menu).getPropertyValue('--naik')) || 0; // tinggi melayang
  indikator.style.left = (aktif.offsetLeft - 8) + 'px';
  indikator.style.top = (aktif.offsetTop - 5 - naik) + 'px';
  indikator.style.width = (aktif.offsetWidth + 16) + 'px';
  indikator.style.height = (aktif.offsetHeight + 10) + 'px';
}

menu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();                                               // tujuan masih kosong, jadi jangan loncat ke atas halaman
    menu.querySelector('a.aktif').classList.remove('aktif');          // lepas menu aktif lama
    a.classList.add('aktif');                                         // jadikan menu yang diklik aktif
    posisi();                                                         // luncurkan kotak kuning ke sana
  });
});

window.addEventListener('resize', posisi);                            // hitung ulang kalau ukuran layar berubah
window.addEventListener('load', posisi);                              // dan setelah font selesai dimuat
posisi();                                                             // posisi awal saat halaman dibuka
