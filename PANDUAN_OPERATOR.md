# 📖 Panduan Operator Website Sekolah

Selamat datang! Dokumen ini menjelaskan cara mengelola website sekolah dengan mudah, tanpa perlu keahlian teknis.

---

## 🎯 Apa itu Website Ini?

Website ini adalah **Static Content Management Website** - artinya:
- ✅ Aman dan stabil (tidak ada database yang bisa diretas)
- ✅ Cepat dan ringan (cocok untuk internet lambat)
- ✅ Mudah dikelola (cukup edit file teks)
- ✅ Bisa di-host gratis (GitHub Pages, Netlify)

---

## 📁 Struktur Folder

```
website/
├── index.html              ← Halaman Beranda
├── tentang.html            ← Halaman Tentang Kami (BARU!)
├── pendaftaran.html        ← Halaman Pendaftaran (BARU!)
├── artikel.html            ← Halaman Daftar Artikel
├── kegiatan.html           ← Halaman Daftar Kegiatan
├── guru.html               ← Halaman Daftar Guru
├── galeri.html             ← Halaman Galeri Foto
├── TEMPLATE_ARTIKEL.html   ← Template untuk artikel baru
│
├── artikel/                ← Folder Detail Artikel
│   ├── artikel-1.html
│   ├── artikel-2.html
│   └── ...
│
├── js/                     ← Folder Data (YANG PALING PENTING)
│   ├── data-sekolah.js     ← Data Sekolah & Pendaftaran (BARU!)
│   ├── data-authors.js     ← Data Penulis
│   ├── data-articles.js    ← Data Artikel
│   ├── data-kegiatan.js    ← Data Kegiatan
│   ├── data-guru.js        ← Data Guru
│   ├── data-galeri.js      ← Data Foto Galeri
│   ├── render.js           ← Jangan disentuh!
│   ├── article-render.js   ← Jangan disentuh!
│   └── pages-render.js     ← Jangan disentuh!
│
├── css/
│   ├── style.css           ← Desain utama
│   ├── article.css         ← Desain halaman artikel
│   └── pages.css           ← Desain halaman Tentang & Pendaftaran
│
└── assets/
    └── images/
        ├── authors/        ← Foto Penulis
        ├── Galeri/         ← Foto Galeri
        └── ...
```

---

## 🚀 Cara Menambah Artikel (SISTEM BARU)

### Langkah 1: Tambahkan Data Penulis (Jika Penulis Baru)

Buka `js/data-authors.js` dan tambahkan penulis baru:

```javascript
"nama-penulis": {
    id: "nama-penulis",
    name: "Nama Lengkap Penulis",
    role: "Jabatan / Kelas",
    photo: "assets/images/authors/nama-penulis.jpg",
    quote: "Kutipan motivasi penulis",
    bio: "Deskripsi singkat tentang penulis (2-3 kalimat)"
}
```

### Langkah 2: Tambahkan Data Artikel

Buka `js/data-articles.js` dan tambahkan artikel baru:

```javascript
{
    id: 6,
    judul: "Judul Artikel Baru",
    authorId: "nama-penulis",  // Harus sesuai dengan id di data-authors.js
    tanggal: "2025-01-20",
    ringkasan: "Ringkasan singkat artikel (2-3 kalimat)",
    gambar: "assets/images/artikel-6.jpg",
    kategori: "Berita",  // Berita/Prestasi/Kegiatan/Fasilitas/Kerjasama
    featured: false,
    file: "artikel/artikel-6.html"
}
```

### Langkah 3: Buat File Artikel

1. Copy file `TEMPLATE_ARTIKEL.html`
2. Rename menjadi `artikel-6.html`
3. Pindahkan ke folder `artikel/`
4. Edit placeholder berikut:
   - `[ID_ARTIKEL]` → `6`
   - `[JUDUL ARTIKEL]` → Judul artikel
   - `[KATEGORI]` → Kategori artikel
   - `[TANGGAL]` → Tanggal (format: 20 Januari 2025)
   - `[NAMA PENULIS]` → Nama penulis
   - `[PATH_GAMBAR]` → Path gambar
   - Isi konten artikel

### Langkah 4: Upload Foto

1. Foto artikel → `assets/images/artikel-6.jpg`
2. Foto penulis (jika baru) → `assets/images/authors/nama-penulis.jpg`

### ✨ Fitur Baru: Author Box & Related Articles

Setiap halaman artikel sekarang memiliki:
- **Author Box** di sidebar: Menampilkan foto, nama, jabatan, quote, dan bio penulis
- **Related Articles**: Daftar 5 artikel lainnya dengan thumbnail

Kedua fitur ini **otomatis tampil** berdasarkan data di JavaScript!

---

## 👤 Cara Mengelola Data Penulis

### Menambah Penulis Baru

Buka `js/data-authors.js`:

```javascript
const authors = {
    // Penulis yang sudah ada...
    
    "penulis-baru": {
        id: "penulis-baru",
        name: "Nama Lengkap",
        role: "Guru Matematika",
        photo: "assets/images/authors/penulis-baru.jpg",
        quote: "Matematika adalah bahasa alam semesta.",
        bio: "Guru matematika dengan pengalaman 10 tahun mengajar."
    }
};
```

### Spesifikasi Foto Penulis
- Ukuran: minimal 200x200 pixel
- Format: JPG atau PNG
- Rasio: 1:1 (persegi) untuk hasil terbaik
- Lokasi: `assets/images/authors/`

---

## 📅 Cara Menambah Kegiatan

### Langkah 1: Buka File `js/data-kegiatan.js`

### Langkah 2: Tambahkan Kegiatan Baru

```javascript
{
    id: 7,
    judul: "Nama Kegiatan Baru",
    tanggal: "2025-01-25",
    deskripsi: "Deskripsi singkat kegiatan (2-3 kalimat)",
    gambar: "assets/images/kegiatan-7.jpg"
}
```

### Langkah 3: Siapkan Foto

1. Letakkan foto di `assets/images/`
2. Beri nama: `kegiatan-7.jpg`
3. Ukuran: minimal 600x400 pixel

---

## 👨‍🏫 Cara Menambah Guru

### Langkah 1: Buka File `js/data-guru.js`

### Langkah 2: Tambahkan Guru Baru

```javascript
{
    id: 9,
    nama: "Nama Guru Lengkap",
    jabatan: "Guru Mata Pelajaran / Jabatan",
    gambar: "assets/images/guru-9.jpg"
}
```

### Langkah 3: Siapkan Foto

1. Letakkan foto di `assets/images/`
2. Beri nama: `guru-9.jpg`
3. Ukuran: minimal 300x400 pixel (portrait)

---

## 🖼️ Cara Menambah Foto Galeri

### Langkah 1: Buka File `js/data-galeri.js`

### Langkah 2: Tambahkan Foto Baru

```javascript
{
    id: 13,
    src: "assets/images/galeri-13.jpg",
    alt: "Deskripsi Foto"
}
```

### Langkah 3: Siapkan Foto

1. Letakkan foto di `assets/images/`
2. Beri nama: `galeri-13.jpg`
3. Ukuran: minimal 400x400 pixel (square)

---

## ⚠️ Hal-Hal Penting

### ✅ BOLEH DIEDIT:
- `js/data-sekolah.js` - Data sekolah, kontak, pendaftaran
- `js/data-authors.js` - Data penulis
- `js/data-articles.js` - Data artikel
- `js/data-kegiatan.js` - Data kegiatan
- `js/data-guru.js` - Data guru
- `js/data-galeri.js` - Data galeri
- File HTML di folder `artikel/` - Konten detail artikel
- Foto di folder `assets/images/`

### ❌ JANGAN DIEDIT:
- `js/render.js` - Mesin rendering (bisa rusak)
- `js/article-render.js` - Mesin artikel (bisa rusak)
- `js/pages-render.js` - Mesin halaman (bisa rusak)
- `css/style.css` - Desain utama (kecuali tahu CSS)
- `css/article.css` - Desain artikel (kecuali tahu CSS)
- `css/pages.css` - Desain halaman (kecuali tahu CSS)
- File HTML utama (`index.html`, `tentang.html`, `pendaftaran.html`, dll)

---

## 🐛 Troubleshooting

### Artikel tidak muncul di beranda?
- Pastikan `featured: true` di data-articles.js
- Pastikan hanya 3 artikel pertama yang `featured: true`

### Author Box tidak tampil?
- Pastikan `authorId` di artikel sesuai dengan `id` di data-authors.js
- Pastikan `data-article-id` di body HTML sesuai dengan id artikel

### Foto penulis tidak tampil?
- Cek path foto di data-authors.js
- Pastikan foto ada di folder `assets/images/authors/`
- Jika tidak ada foto, akan tampil gambar default

### Related Articles tidak tampil?
- Pastikan ada lebih dari 1 artikel di data-articles.js
- Pastikan `data-article-id` di body HTML benar

### Foto tidak tampil?
- Cek path foto di data file
- Pastikan nama file sesuai (case-sensitive)
- Pastikan foto ada di folder yang benar

### Website terlihat berantakan?
- Refresh halaman (Ctrl+F5)
- Bersihkan cache browser

---

## 📝 Format Tanggal

Selalu gunakan format: **YYYY-MM-DD**

Contoh:
- ✅ `2025-01-15` (benar)
- ❌ `15-01-2025` (salah)
- ❌ `15 Januari 2025` (salah)

---

## 🎨 Tips Desain

### Foto Artikel
- Ukuran: 600x400 pixel atau lebih
- Format: JPG atau PNG
- Kualitas: jelas dan profesional

### Foto Penulis
- Ukuran: 200x200 pixel (square)
- Format: JPG atau PNG
- Gaya: foto profesional atau formal

### Foto Guru
- Ukuran: 300x400 pixel (portrait)
- Format: JPG atau PNG
- Gaya: foto profesional atau formal

### Foto Galeri
- Ukuran: 400x400 pixel (square)
- Format: JPG atau PNG
- Konsisten: gunakan gaya foto yang sama

---

## 🔄 Workflow Menambah Artikel

1. **Cek Penulis**: Apakah penulis sudah ada di `data-authors.js`?
   - Jika belum, tambahkan dulu
2. **Tambah Data**: Edit `data-articles.js` dengan data artikel baru
3. **Buat File**: Copy template, rename, dan edit konten
4. **Upload Foto**: Letakkan foto artikel dan penulis (jika baru)
5. **Test**: Buka artikel di browser dan cek:
   - Konten artikel tampil dengan benar
   - Author Box tampil di sidebar
   - Related Articles tampil dengan benar
6. **Publish**: Upload ke server/hosting

---

## 🏫 Cara Mengelola Data Sekolah

### Mengganti Link Google Form Pendaftaran

Buka `js/data-sekolah.js` dan cari bagian:

```javascript
// Link Pendaftaran (Google Form)
linkPendaftaran: "https://forms.google.com/your-form-id",
```

Ganti URL dengan link Google Form Anda.

### Mengubah Informasi Pendaftaran

Di file yang sama, edit bagian `pendaftaran`:

```javascript
pendaftaran: {
    tahunAjaran: "2025/2026",
    gelombang: "Gelombang 1",
    periodePendaftaran: "1 Januari - 31 Maret 2025",
    biayaPendaftaran: "Rp 150.000",
    syarat: [...],
    alurPendaftaran: [...]
}
```

### Mengubah Informasi Kontak

Edit bagian `kontak`:

```javascript
kontak: {
    alamat: "Alamat lengkap sekolah",
    telepon: "(021) 1234-5678",
    whatsapp: "6281234567890",
    email: "info@sekolah.sch.id",
    jamOperasional: "Senin - Jumat: 07.00 - 15.00 WIB"
}
```

### Mengubah Media Sosial

Edit bagian `mediaSosial`:

```javascript
mediaSosial: {
    facebook: "https://facebook.com/sekolah",
    instagram: "https://instagram.com/sekolah",
    youtube: "https://youtube.com/@sekolah",
    whatsapp: "https://wa.me/6281234567890"
}
```

### Mengubah Visi & Misi

Edit bagian `visi` dan `misi`:

```javascript
visi: "Visi sekolah Anda...",
misi: [
    "Misi pertama",
    "Misi kedua",
    ...
]
```

### Mengubah Sejarah Sekolah

Edit bagian `sejarah`:

```javascript
sejarah: [
    {
        tahun: "1985",
        judul: "Pendirian",
        deskripsi: "Deskripsi singkat..."
    },
    ...
]
```

### Mengubah Google Maps

1. Buka Google Maps
2. Cari lokasi sekolah
3. Klik "Bagikan" → "Sematkan peta"
4. Copy URL dari atribut `src` di kode embed
5. Paste ke `googleMapsEmbed` di data-sekolah.js

---

## 📞 Bantuan Teknis

Jika ada masalah teknis:
1. Cek kembali format data (tanda koma, kurung, dll)
2. Refresh browser (Ctrl+F5)
3. Buka Developer Tools (F12) untuk melihat error
4. Hubungi developer jika masih bermasalah

---

## ✨ Selamat Mengelola Website!

Website ini dirancang untuk mudah digunakan dengan fitur Author Box dan Related Articles yang profesional. Jika ada pertanyaan, jangan ragu untuk bertanya kepada tim teknis sekolah.

**Happy managing! 🎉**
