# 🚀 Quick Start Guide - Website Sekolah

Panduan cepat untuk memulai website sekolah Anda dalam 5 menit!

---

## 📦 Apa yang Sudah Ada?

Website ini sudah dilengkapi dengan:
- ✅ 5 artikel contoh
- ✅ 6 kegiatan contoh
- ✅ 8 guru contoh
- ✅ 12 foto galeri contoh
- ✅ Desain modern dan responsif
- ✅ Semua halaman sudah terhubung

---

## 🎯 Langkah 1: Buka Website

1. Buka file `index.html` di browser Anda
2. Website akan tampil dengan konten contoh
3. Coba klik semua menu untuk melihat halaman lain

---

## 📝 Langkah 2: Ganti Data Sekolah

### Edit Nama Sekolah

Buka file `index.html` dan cari:
```html
<h1>Sekolah Kami</h1>
```

Ganti dengan nama sekolah Anda:
```html
<h1>SMA Negeri 1 Jakarta</h1>
```

Lakukan hal yang sama di semua file HTML (artikel.html, kegiatan.html, guru.html, galeri.html).

---

## 🖼️ Langkah 3: Ganti Foto

### Siapkan Foto Anda

1. Buat folder `assets/images/` (jika belum ada)
2. Siapkan foto dengan nama:
   - `artikel-1.jpg`, `artikel-2.jpg`, dst
   - `kegiatan-1.jpg`, `kegiatan-2.jpg`, dst
   - `guru-1.jpg`, `guru-2.jpg`, dst
   - `galeri-1.jpg`, `galeri-2.jpg`, dst

### Ukuran Foto yang Disarankan

- **Artikel**: 600x400 pixel
- **Kegiatan**: 600x400 pixel
- **Guru**: 300x400 pixel (portrait)
- **Galeri**: 400x400 pixel (square)

---

## 📚 Langkah 4: Edit Data Artikel

### Buka File: `js/data-articles.js`

Anda akan melihat:
```javascript
const articles = [
    {
        id: 1,
        judul: "Peluncuran Program Beasiswa Tahun 2025",
        penulis: "Admin",
        tanggal: "2025-01-15",
        ringkasan: "Sekolah kami dengan bangga mengumumkan...",
        gambar: "assets/images/artikel-1.jpg",
        featured: true,
        file: "artikel/artikel-1.html"
    },
    // ... artikel lainnya
];
```

### Cara Mengedit

1. Ganti `judul` dengan judul artikel Anda
2. Ganti `penulis` dengan nama penulis
3. Ganti `tanggal` dengan tanggal publikasi (format: YYYY-MM-DD)
4. Ganti `ringkasan` dengan ringkasan artikel
5. Ganti `gambar` dengan nama file foto Anda
6. Ganti `file` dengan path file detail artikel

### Contoh:
```javascript
{
    id: 1,
    judul: "Peluncuran Program Beasiswa",
    penulis: "Ibu Siti",
    tanggal: "2025-01-15",
    ringkasan: "Program beasiswa untuk siswa berprestasi",
    gambar: "assets/images/artikel-1.jpg",
    featured: true,
    file: "artikel/artikel-1.html"
}
```

---

## 📅 Langkah 5: Edit Data Kegiatan

### Buka File: `js/data-kegiatan.js`

```javascript
const activities = [
    {
        id: 1,
        judul: "Upacara Bendera Hari Senin",
        tanggal: "2025-01-20",
        deskripsi: "Upacara bendera rutin setiap hari Senin...",
        gambar: "assets/images/kegiatan-1.jpg"
    },
    // ... kegiatan lainnya
];
```

### Cara Mengedit

1. Ganti `judul` dengan nama kegiatan
2. Ganti `tanggal` dengan tanggal kegiatan
3. Ganti `deskripsi` dengan deskripsi kegiatan
4. Ganti `gambar` dengan nama file foto

---

## 👨‍🏫 Langkah 6: Edit Data Guru

### Buka File: `js/data-guru.js`

```javascript
const teachers = [
    {
        id: 1,
        nama: "Ibu Siti Nurhaliza",
        jabatan: "Kepala Sekolah",
        gambar: "assets/images/guru-1.jpg"
    },
    // ... guru lainnya
];
```

### Cara Mengedit

1. Ganti `nama` dengan nama guru
2. Ganti `jabatan` dengan mata pelajaran atau jabatan
3. Ganti `gambar` dengan nama file foto

---

## 🖼️ Langkah 7: Edit Data Galeri

### Buka File: `js/data-galeri.js`

```javascript
const galleryImages = [
    {
        id: 1,
        src: "assets/images/galeri-1.jpg",
        alt: "Suasana Kelas"
    },
    // ... foto lainnya
];
```

### Cara Mengedit

1. Ganti `src` dengan nama file foto
2. Ganti `alt` dengan deskripsi foto

---

## 📄 Langkah 8: Edit Detail Artikel

### Buka File: `artikel/artikel-1.html`

Anda akan melihat struktur HTML. Edit bagian berikut:

```html
<h1>Peluncuran Program Beasiswa Tahun 2025</h1>
<div class="article-meta">
    <span>15 Januari 2025</span>
    <span>•</span>
    <span>Admin</span>
</div>

<img src="../assets/images/artikel-1.jpg" alt="Program Beasiswa" class="article-image">

<div class="article-body">
    <p>Konten artikel Anda di sini...</p>
    <h2>Judul Section</h2>
    <p>Isi section...</p>
</div>
```

### Tips:
- Ganti judul, tanggal, penulis
- Ganti path gambar
- Tulis konten artikel di bagian `<div class="article-body">`
- Gunakan `<h2>` untuk sub-judul
- Gunakan `<p>` untuk paragraf
- Gunakan `<ul>` untuk list

---

## ✅ Langkah 9: Test Website

1. Refresh browser (Ctrl+F5)
2. Cek halaman beranda - apakah data sudah berubah?
3. Cek halaman artikel - apakah semua artikel tampil?
4. Cek halaman kegiatan - apakah semua kegiatan tampil?
5. Cek halaman guru - apakah semua guru tampil?
6. Cek halaman galeri - apakah semua foto tampil?
7. Cek di mobile - apakah tampil dengan baik?

---

## 🚀 Langkah 10: Deploy Website

### Opsi 1: GitHub Pages (Gratis)

1. Buat akun GitHub
2. Buat repository baru
3. Upload semua file ke repository
4. Aktifkan GitHub Pages di settings
5. Website live di: `https://username.github.io/repository`

### Opsi 2: Netlify (Gratis)

1. Buka https://netlify.com
2. Drag & drop folder website
3. Website live dalam hitungan detik

### Opsi 3: Server Sendiri

1. Upload semua file ke server
2. Pastikan `index.html` bisa diakses
3. Website siap digunakan

---

## 🎯 Checklist Selesai

- [ ] Nama sekolah sudah diganti
- [ ] Foto sudah disiapkan
- [ ] Data artikel sudah diedit
- [ ] Data kegiatan sudah diedit
- [ ] Data guru sudah diedit
- [ ] Data galeri sudah diedit
- [ ] Detail artikel sudah diedit
- [ ] Website sudah di-test
- [ ] Website sudah di-deploy

---

## 📞 Butuh Bantuan?

1. Baca **PANDUAN_OPERATOR.md** untuk panduan lengkap
2. Baca **README.md** untuk dokumentasi teknis
3. Baca **SETUP_CHECKLIST.md** untuk checklist lengkap
4. Hubungi developer sekolah

---

## 🎉 Selamat!

Website sekolah Anda sudah siap! Sekarang Anda bisa:
- ✅ Menambah artikel baru
- ✅ Menambah kegiatan baru
- ✅ Menambah guru baru
- ✅ Menambah foto galeri
- ✅ Mengedit konten kapan saja

**Happy managing! 🚀**
