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
