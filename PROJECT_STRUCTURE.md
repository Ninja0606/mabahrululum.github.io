# 📁 Struktur Proyek Website Sekolah

Dokumentasi lengkap struktur folder dan file website.

---

## 🗂️ Struktur Folder Lengkap

```
website-sekolah/
│
├── 📄 index.html                    ← Halaman Beranda
├── 📄 artikel.html                  ← Halaman Daftar Artikel
├── 📄 kegiatan.html                 ← Halaman Daftar Kegiatan
├── 📄 guru.html                     ← Halaman Daftar Guru
├── 📄 galeri.html                   ← Halaman Galeri Foto
│
├── 📁 artikel/                      ← Folder Detail Artikel
│   ├── artikel-1.html               ← Detail Artikel 1
│   ├── artikel-2.html               ← Detail Artikel 2
│   ├── artikel-3.html               ← Detail Artikel 3
│   ├── artikel-4.html               ← Detail Artikel 4
│   └── artikel-5.html               ← Detail Artikel 5
│
├── 📁 js/                           ← Folder JavaScript (DATA)
│   ├── data-articles.js             ← Data Artikel (EDIT INI)
│   ├── data-kegiatan.js             ← Data Kegiatan (EDIT INI)
│   ├── data-guru.js                 ← Data Guru (EDIT INI)
│   ├── data-galeri.js               ← Data Galeri (EDIT INI)
│   └── render.js                    ← Render Engine (JANGAN EDIT)
│
├── 📁 css/                          ← Folder Stylesheet
│   └── style.css                    ← Desain Website (JANGAN EDIT)
│
├── 📁 assets/                       ← Folder Asset
│   └── 📁 images/                   ← Folder Foto
│       ├── artikel-1.jpg
│       ├── artikel-2.jpg
│       ├── artikel-3.jpg
│       ├── artikel-4.jpg
│       ├── artikel-5.jpg
│       ├── kegiatan-1.jpg
│       ├── kegiatan-2.jpg
│       ├── kegiatan-3.jpg
│       ├── kegiatan-4.jpg
│       ├── kegiatan-5.jpg
│       ├── kegiatan-6.jpg
│       ├── guru-1.jpg
│       ├── guru-2.jpg
│       ├── guru-3.jpg
│       ├── guru-4.jpg
│       ├── guru-5.jpg
│       ├── guru-6.jpg
│       ├── guru-7.jpg
│       ├── guru-8.jpg
│       ├── galeri-1.jpg
│       ├── galeri-2.jpg
│       ├── ... (hingga galeri-12.jpg)
│
├── 📄 README.md                     ← Dokumentasi Teknis
├── 📄 PANDUAN_OPERATOR.md           ← Panduan Operator
├── 📄 QUICK_START.md                ← Panduan Cepat
├── 📄 SETUP_CHECKLIST.md            ← Checklist Setup
├── 📄 PROJECT_STRUCTURE.md          ← File Ini
├── 📄 TEMPLATE_ARTIKEL.html         ← Template Artikel Baru
└── 📄 .gitignore                    ← Git Ignore (opsional)
```

---

## 📄 Penjelasan File HTML

### index.html
**Fungsi**: Halaman beranda website
**Konten**:
- Navigation bar
- Hero section
- 3 artikel terbaru
- 3 kegiatan terbaru
- 4 guru unggulan
- Footer

**Edit**: Jangan edit kecuali perlu mengubah layout

---

### artikel.html
**Fungsi**: Halaman daftar semua artikel
**Konten**:
- Navigation bar
- Page header
- Grid artikel (2 kolom)
- Footer

**Edit**: Jangan edit

---

### kegiatan.html
**Fungsi**: Halaman daftar semua kegiatan
**Konten**:
- Navigation bar
- Page header
- Grid kegiatan (2 kolom)
- Footer

**Edit**: Jangan edit

---

### guru.html
**Fungsi**: Halaman daftar semua guru
**Konten**:
- Navigation bar
- Page header
- Grid guru (4 kolom)
- Footer

**Edit**: Jangan edit

---

### galeri.html
**Fungsi**: Halaman galeri foto dengan lightbox
**Konten**:
- Navigation bar
- Page header
- Grid galeri (8 foto per halaman)
- Tombol "Muat Lebih Banyak"
- Lightbox modal
- Footer

**Edit**: Jangan edit

---

### artikel/artikel-X.html
**Fungsi**: Halaman detail artikel
**Konten**:
- Navigation bar
- Judul artikel
- Meta (tanggal, penulis)
- Gambar artikel
- Konten artikel (paragraf, heading, list)
- Tombol kembali
- Footer

**Edit**: BOLEH edit konten artikel

---

## 📁 Penjelasan Folder

### /artikel/
**Fungsi**: Menyimpan file HTML detail artikel
**File**: artikel-1.html, artikel-2.html, dst
**Edit**: BOLEH edit konten di dalam file

---

### /js/
**Fungsi**: Menyimpan file JavaScript data dan render
**File**:
- `data-articles.js` - Data artikel (EDIT INI)
- `data-kegiatan.js` - Data kegiatan (EDIT INI)
- `data-guru.js` - Data guru (EDIT INI)
- `data-galeri.js` - Data galeri (EDIT INI)
- `render.js` - Render engine (JANGAN EDIT)

**Edit**: BOLEH edit file data-*.js, JANGAN edit render.js

---

### /css/
**Fungsi**: Menyimpan file stylesheet
**File**: style.css
**Edit**: JANGAN edit kecuali tahu CSS

---

### /assets/images/
**Fungsi**: Menyimpan semua foto website
**File**: artikel-*.jpg, kegiatan-*.jpg, guru-*.jpg, galeri-*.jpg
**Edit**: BOLEH tambah/ganti foto

---

## 📊 Data Structure

### data-articles.js
```javascript
const articles = [
    {
        id: 1,                                    // Nomor unik
        judul: "Judul Artikel",                   // Judul artikel
        penulis: "Nama Penulis",                  // Nama penulis
        tanggal: "2025-01-15",                    // Tanggal (YYYY-MM-DD)
        ringkasan: "Ringkasan singkat...",        // Ringkasan 2-3 kalimat
        gambar: "assets/images/artikel-1.jpg",   // Path foto
        featured: true,                           // Tampil di beranda? (true/false)
        file: "artikel/artikel-1.html"            // Path file detail
    }
];
```

### data-kegiatan.js
```javascript
const activities = [
    {
        id: 1,                                    // Nomor unik
        judul: "Nama Kegiatan",                   // Judul kegiatan
        tanggal: "2025-01-20",                    // Tanggal (YYYY-MM-DD)
        deskripsi: "Deskripsi singkat...",        // Deskripsi 2-3 kalimat
        gambar: "assets/images/kegiatan-1.jpg"   // Path foto
    }
];
```

### data-guru.js
```javascript
const teachers = [
    {
        id: 1,                                    // Nomor unik
        nama: "Nama Guru Lengkap",                // Nama lengkap
        jabatan: "Mata Pelajaran",                // Mata pelajaran atau jabatan
        gambar: "assets/images/guru-1.jpg"       // Path foto
    }
];
```

### data-galeri.js
```javascript
const galleryImages = [
    {
        id: 1,                                    // Nomor unik
        src: "assets/images/galeri-1.jpg",       // Path foto
        alt: "Deskripsi Foto"                     // Deskripsi untuk aksesibilitas
    }
];
```

---

## 🔄 Alur Data

```
data-articles.js
       ↓
   render.js
       ↓
   index.html (3 artikel terbaru)
   artikel.html (semua artikel)
   artikel/artikel-X.html (detail artikel)
```

```
data-kegiatan.js
       ↓
   render.js
       ↓
   index.html (3 kegiatan terbaru)
   kegiatan.html (semua kegiatan)
```

```
data-guru.js
       ↓
   render.js
       ↓
   index.html (4 guru pertama)
   guru.html (semua guru)
```

```
data-galeri.js
       ↓
   render.js
       ↓
   galeri.html (dengan pagination & lightbox)
```

---

## 📝 Naming Convention

### File Artikel
- Format: `artikel-X.html` (X = nomor)
- Contoh: `artikel-1.html`, `artikel-2.html`

### File Kegiatan
- Format: `kegiatan-X.jpg` (X = nomor)
- Contoh: `kegiatan-1.jpg`, `kegiatan-2.jpg`

### File Guru
- Format: `guru-X.jpg` (X = nomor)
- Contoh: `guru-1.jpg`, `guru-2.jpg`

### File Galeri
- Format: `galeri-X.jpg` (X = nomor)
- Contoh: `galeri-1.jpg`, `galeri-2.jpg`

---

## 🎨 CSS Classes

### Layout
- `.container` - Container utama (max-width: 1200px)
- `.section` - Section dengan padding
- `.grid` - Grid container
- `.grid-2` - Grid 2 kolom
- `.grid-3` - Grid 3 kolom
- `.grid-4` - Grid 4 kolom

### Navigation
- `.navbar` - Navigation bar
- `.nav-brand` - Brand/logo
- `.nav-menu` - Menu list

### Cards
- `.card` - Card container
- `.card-image` - Gambar card
- `.card-content` - Konten card

### Teachers
- `.teacher-card` - Teacher card
- `.teacher-image` - Gambar guru
- `.jabatan` - Jabatan guru

### Gallery
- `.gallery-grid` - Gallery grid
- `.gallery-item` - Gallery item
- `.gallery-image` - Gambar galeri
- `.gallery-overlay` - Overlay saat hover
- `.lightbox` - Lightbox modal

### Buttons
- `.btn-primary` - Tombol utama (biru)
- `.btn-secondary` - Tombol sekunder (abu-abu)
- `.btn-link` - Tombol link

### Typography
- `.meta` - Meta information (tanggal, penulis)
- `.jabatan` - Jabatan guru

---

## 🔐 File yang BOLEH Diedit

✅ **BOLEH DIEDIT**:
- `js/data-articles.js` - Tambah/edit artikel
- `js/data-kegiatan.js` - Tambah/edit kegiatan
- `js/data-guru.js` - Tambah/edit guru
- `js/data-galeri.js` - Tambah/edit galeri
- `artikel/artikel-X.html` - Edit konten artikel
- `assets/images/*` - Tambah/ganti foto

❌ **JANGAN DIEDIT**:
- `js/render.js` - Mesin rendering
- `css/style.css` - Desain (kecuali tahu CSS)
- `index.html` - Layout utama
- `artikel.html` - Layout artikel
- `kegiatan.html` - Layout kegiatan
- `guru.html` - Layout guru
- `galeri.html` - Layout galeri

---

## 📊 Ukuran File

| File | Ukuran |
|------|--------|
| index.html | ~3 KB |
| artikel.html | ~2 KB |
| kegiatan.html | ~2 KB |
| guru.html | ~2 KB |
| galeri.html | ~3 KB |
| artikel/artikel-X.html | ~4 KB |
| js/data-articles.js | ~1 KB |
| js/data-kegiatan.js | ~1 KB |
| js/data-guru.js | ~1 KB |
| js/data-galeri.js | ~1 KB |
| js/render.js | ~5 KB |
| css/style.css | ~8 KB |
| **Total (tanpa foto)** | **~38 KB** |

---

## 🚀 Deployment

### File yang Perlu Di-Upload

Semua file di root directory:
- ✅ index.html
- ✅ artikel.html
- ✅ kegiatan.html
- ✅ guru.html
- ✅ galeri.html
- ✅ Folder artikel/
- ✅ Folder js/
- ✅ Folder css/
- ✅ Folder assets/

### File yang Tidak Perlu Di-Upload

- ❌ README.md (opsional)
- ❌ PANDUAN_OPERATOR.md (opsional)
- ❌ QUICK_START.md (opsional)
- ❌ SETUP_CHECKLIST.md (opsional)
- ❌ PROJECT_STRUCTURE.md (opsional)
- ❌ TEMPLATE_ARTIKEL.html (opsional)
- ❌ .gitignore (opsional)

---

## 📞 Support

Jika ada pertanyaan tentang struktur proyek:
1. Baca dokumentasi yang relevan
2. Hubungi developer sekolah
3. Cek file yang sesuai

---

**Dokumentasi Struktur Proyek Selesai! 🎉**
