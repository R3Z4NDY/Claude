# UAS Web Design - Website Pemesanan Risol

Starter project akademik untuk latihan UAS Web Design. Website ini dibuat
menggunakan **HTML, CSS, dan JavaScript murni (vanilla)**, tanpa backend,
tanpa framework, dan tanpa npm — sehingga dapat langsung dibuka lewat
browser dan mudah dimodifikasi saat mengerjakan soal di laboratorium.

## 1. Tujuan Project

- Menjadi fondasi (starter) generik yang mudah diubah tema, field form,
  kolom tabel, warna, teks, dan logikanya sesuai soal UAS.
- Menerapkan materi kuliah Web Design (HTML, CSS, JavaScript dasar,
  localStorage, dan CRUD sederhana) dalam satu studi kasus: pemesanan risol.
- Bukan produk bisnis final — hanya contoh penerapan materi.

## 2. Struktur Folder

```
uas-web-design/
├── index.html
├── layanan.html
├── riwayat.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       └── .gitkeep
└── README.md
```

## 3. Fungsi Setiap Halaman

| Halaman        | Fungsi                                                        |
|----------------|-----------------------------------------------------------------|
| `index.html`   | Beranda: hero section dan daftar produk (card).                 |
| `layanan.html` | Form pemesanan risol, termasuk mode edit lewat `?edit=ID`.      |
| `riwayat.html` | Tabel riwayat pesanan, tombol edit/hapus/hapus semua.           |

## 4. Cara Menjalankan Project

1. Buka folder `uas-web-design`.
2. Klik dua kali file `index.html`, atau buka lewat browser
   (Chrome/Edge/Firefox).
3. Tidak perlu instalasi apa pun. Semua fitur berjalan sepenuhnya di
   sisi browser (offline).

Opsional: gunakan ekstensi **Live Server** di VS Code agar perubahan kode
langsung terlihat tanpa refresh manual.

## 5. Cara Melakukan Clone

```
git clone URL_REPOSITORY
```

Ganti `URL_REPOSITORY` dengan alamat repository GitHub Anda sendiri.

## 6. Cara Melakukan Commit dan Push

```
git init
git status
git add .
git commit -m "Create initial UAS starter project"
git branch -M main
git remote add origin URL_REPOSITORY
git push -u origin main
```

Penjelasan singkat:

- `git init` — membuat repository Git baru di folder project.
- `git status` — melihat perubahan file yang belum di-commit.
- `git add .` — menambahkan seluruh perubahan ke staging area.
- `git commit -m "pesan"` — menyimpan perubahan dengan pesan tertentu.
- `git branch -M main` — mengganti nama branch utama menjadi `main`.
- `git remote add origin URL_REPOSITORY` — menghubungkan repository lokal
  ke repository di GitHub.
- `git push -u origin main` — mengirim perubahan ke GitHub.

## 7. Cara Melakukan Pull di Komputer Laboratorium

```
git clone URL_REPOSITORY
```

Jika repository sudah pernah di-clone sebelumnya, cukup jalankan:

```
git pull origin main
```

`git pull` — mengambil dan menggabungkan perubahan terbaru dari GitHub
ke komputer lokal.

## 8. Cara Membuat Backup ZIP

1. Klik kanan folder `uas-web-design`.
2. Pilih "Compress" atau "Send to > Compressed (zipped) folder".
3. Simpan hasil ZIP sebagai backup terpisah dari Git, misalnya di flashdisk
   atau Google Drive.

## 9. Daftar Fitur

- Navigasi 3 halaman dengan penanda halaman aktif (`class="active"`).
- Hero section dan daftar produk (card) di beranda.
- Form pemesanan dengan `fieldset`, `legend`, `label`, `select`, `textarea`.
- Validasi form dengan JavaScript (bukan hanya `required`).
- Penyimpanan data ke `localStorage` dengan key `risol_orders`.
- CRUD sederhana: tambah, tampilkan, ubah, hapus satu, hapus semua.
- Mode edit lewat query parameter `layanan.html?edit=ID`.
- Tabel riwayat responsif dengan zebra striping dan hover row.
- Perhitungan total harga otomatis (harga produk × jumlah).
- Desain responsif untuk tampilan mobile.

## 10. Mapping Materi Kuliah Terhadap Bagian Kode

| Materi Kuliah                  | Lokasi di Kode                                              |
|---------------------------------|---------------------------------------------------------------|
| Semantic HTML                   | `<header>`, `<nav>`, `<main>`, `<footer>`, `<article>` di semua halaman |
| Class dan ID selector            | `css/style.css` — hampir seluruh selector                    |
| Box model                       | `* { box-sizing: border-box; }` di `style.css`                |
| Card                             | `.card` di `index.html` dan `style.css`                      |
| Navigasi                        | `.navbar`, `.nav-list`, `class="active"`                     |
| Flexbox                         | `.card`, `.form-actions`, `.riwayat-toolbar` di `style.css`   |
| Grid                             | `.card-grid` di `style.css`                                  |
| Responsive design                | `@media (max-width: 600px)` di `style.css`                   |
| Forms                            | `layanan.html` (fieldset, legend, label, input, select)      |
| Tables                           | `riwayat.html` (table, thead, tbody, caption)                |
| JavaScript dasar & function      | `js/script.js` — seluruh fungsi                               |
| Validasi form                    | Fungsi `initForm()` bagian FORM HANDLING                     |
| DOM manipulation                 | `createElement`, `appendChild`, `textContent` di `renderTable()` |
| Event handling                   | `addEventListener` di seluruh `script.js`                    |
| localStorage                     | `getData()`, `saveData()` di bagian DATA LAYER                |
| JSON.parse / JSON.stringify      | `getData()` dan `saveData()`                                  |
| Operasi CRUD sederhana           | `initForm()`, `renderTable()`, `editData()`, `hapusData()`    |
| Git dan GitHub                   | Bagian 5-7 README ini                                         |

*Catatan: project ini menggunakan mode HTML/CSS/JavaScript vanilla karena
belum ada soal yang secara eksplisit meminta React.js atau Tailwind CSS.
Materi React.js, Vite, dan Tailwind CSS belum diterapkan pada starter ini.*

## 11. Checklist Pengujian

- [ ] HTML valid (tidak ada tag yang tidak tertutup).
- [ ] `style.css` terhubung dengan benar ke semua halaman.
- [ ] `script.js` terhubung dan tidak ada error di console.
- [ ] Navbar berpindah halaman dengan benar, `class="active"` sesuai halaman.
- [ ] Form pemesanan dapat diisi dan disubmit.
- [ ] Validasi menampilkan pesan error saat data tidak valid.
- [ ] Data pesanan tersimpan di localStorage (`risol_orders`).
- [ ] Tabel riwayat menampilkan seluruh data yang tersimpan.
- [ ] Tombol Edit membuka form dengan data lama terisi.
- [ ] Tombol Hapus dan Hapus Semua berfungsi dengan konfirmasi.
- [ ] Tampilan tetap rapi di layar kecil (mobile).
- [ ] Website dapat dijalankan tanpa koneksi internet.

## 12. Bagian yang Paling Mudah Diubah Saat UAS

1. **Nama tema/produk** — ubah objek `DAFTAR_HARGA` di `js/script.js`
   (bagian DATA LAYER) untuk mengganti produk dan harga.
2. **Judul dan teks** — cari komentar `<!-- TODO UAS: ubah judul -->` dan
   `<!-- TODO UAS: ubah isi card -->` di `index.html`.
3. **Field form** — tambah/ubah `<div class="form-group">` baru di
   `layanan.html`, lalu sesuaikan validasi di `initForm()`
   (`js/script.js`, bagian FORM HANDLING).
4. **Kolom tabel** — tambah `<th>` di `riwayat.html` dan tambahkan `<td>`
   baru pada fungsi `renderTable()` (bagian TABLE RENDERING).
5. **Validasi** — cari komentar `// TODO UAS: ubah validasi di sini` di
   `js/script.js`.
6. **Warna tampilan** — ubah variabel CSS di bagian `:root` pada
   `css/style.css`.
7. **Struktur data pesanan** — sesuaikan object pesanan pada fungsi
   `initForm()` bila field baru ditambahkan.

Dengan struktur ini, tema "Risol" dapat diganti menjadi tema lain
(misalnya sistem akademik, toko, data mahasiswa, pendaftaran acara,
inventaris, form pengajuan, atau sistem reservasi) hanya dengan mengubah
data produk, field form, kolom tabel, dan teks — tanpa mengubah struktur
inti aplikasi.
