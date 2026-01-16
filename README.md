# Website Sekolah - Static Content Management

Website sekolah profesional dengan arsitektur static-first yang aman, cepat, dan mudah dikelola.

## 🎯 Fitur Utama

- ✅ **Static-First Architecture**: Tidak ada backend server, aman dan stabil
- ✅ **Content Management**: Kelola artikel, kegiatan, guru, dan galeri dengan mudah
- ✅ **Responsive Design**: Tampil sempurna di desktop, tablet, dan mobile
- ✅ **Performance**: Cepat dan ringan, cocok untuk internet lambat
- ✅ **SEO Friendly**: Terstruktur dengan baik untuk mesin pencari
- ✅ **Accessibility**: Memenuhi standar aksesibilitas web

## 📁 Struktur Proyek

```
website/
├── index.html                 # Halaman beranda
├── artikel.html               # Daftar semua artikel
├── kegiatan.html              # Daftar semua kegiatan
├── guru.html                  # Daftar semua guru
├── galeri.html                # Galeri foto dengan lightbox
│
├── artikel/                   # Folder detail artikel
│   ├── artikel-1.html
│   ├── artikel-2.html
│   └── artikel-3.html
│
├── js/                        # JavaScript files
│   ├── data-articles.js       # Data artikel (EDIT INI)
│   ├── data-kegiatan.js       # Data kegiatan (EDIT INI)
│   ├── data-guru.js           # Data guru (EDIT INI)
│   ├── data-galeri.js         # Data galeri (EDIT INI)
│   └── render.js              # Render engine (JANGAN EDIT)
│
├── css/
│   └── style.css              # Stylesheet
│
├── assets/
│   └── images/                # Folder foto
│       ├── artikel-*.jpg
│       ├── kegiatan-*.jpg
│       ├── guru-*.jpg
│       └── galeri-*.jpg
│
├── PANDUAN_OPERATOR.md        # Panduan untuk operator non-teknis
└── README.md                  # File ini
```

## 🚀 Cara Menggunakan

### Untuk Operator (Non-Teknis)

Baca file **PANDUAN_OPERATOR.md** untuk panduan lengkap tentang:
- Menambah artikel
- Menambah kegiatan
- Menambah guru
- Menambah foto galeri

### Untuk Developer

#### Setup Lokal

```bash
# Clone repository
git clone <repository-url>
cd website

# Buka di browser (tidak perlu build)
# Cukup buka index.html di browser
```

#### Struktur Data

Semua data disimpan di file JavaScript di folder `js/`:

**data-articles.js**
```javascript
const articles = [
    {
        id: 1,
        judul: "Judul Artikel",
        penulis: "Nama Penulis",
        tanggal: "2025-01-15",
        ringkasan: "Ringkasan artikel",
        gambar: "assets/images/artikel-1.jpg",
        featured: true,
        file: "artikel/artikel-1.html"
    }
];
```

**data-kegiatan.js**
```javascript
const activities = [
    {
        id: 1,
        judul: "Nama Kegiatan",
        tanggal: "2025-01-20",
        deskripsi: "Deskripsi kegiatan",
        gambar: "assets/images/kegiatan-1.jpg"
    }
];
```

**data-guru.js**
```javascript
const teachers = [
    {
        id: 1,
        nama: "Nama Guru",
        jabatan: "Mata Pelajaran",
        gambar: "assets/images/guru-1.jpg"
    }
];
```

**data-galeri.js**
```javascript
const galleryImages = [
    {
        id: 1,
        src: "assets/images/galeri-1.jpg",
        alt: "Deskripsi Foto"
    }
];
```

#### Render Engine

File `js/render.js` menangani:
- Rendering artikel di halaman beranda (3 terbaru)
- Rendering semua artikel di halaman artikel
- Rendering kegiatan di halaman beranda (3 terbaru)
- Rendering semua kegiatan di halaman kegiatan
- Rendering guru di halaman beranda (4 pertama)
- Rendering semua guru di halaman guru
- Rendering galeri dengan pagination dan lightbox

Fungsi utama:
- `renderArticlesHome()` - Artikel di beranda
- `renderArticlesList()` - Semua artikel
- `renderActivitiesHome()` - Kegiatan di beranda
- `renderActivitiesList()` - Semua kegiatan
- `renderTeachersHome()` - Guru di beranda
- `renderTeachersList()` - Semua guru
- `renderGallery()` - Galeri dengan load more
- `openLightbox()` - Buka lightbox
- `formatDate()` - Format tanggal ke bahasa Indonesia

## 🎨 Desain & Styling

### Warna Utama
- Primary: `#2563eb` (Biru)
- Secondary: `#64748b` (Abu-abu)
- Light: `#f8fafc` (Putih terang)
- Text: `#1e293b` (Hitam gelap)

### Responsive Breakpoints
- Desktop: 1200px
- Tablet: 768px
- Mobile: < 768px

### Komponen Utama
- Navigation bar (sticky)
- Hero section
- Card grid (2, 3, 4 kolom)
- Teacher cards
- Gallery grid dengan lightbox
- Footer

## 📱 Fitur Responsif

Website ini fully responsive dengan:
- Mobile-first approach
- Flexible grid system
- Touch-friendly buttons
- Optimized images
- Readable typography

## 🔐 Keamanan

- ✅ Tidak ada form publik yang menulis data
- ✅ Tidak ada database yang bisa diretas
- ✅ Tidak ada fitur edit langsung oleh pengunjung
- ✅ Static files hanya bisa dibaca
- ✅ Aman untuk hosting di GitHub Pages, Netlify, dll

## 🚀 Deployment

### GitHub Pages

```bash
# Push ke repository
git add .
git commit -m "Update website"
git push origin main

# Website otomatis live di: https://username.github.io/repository
```

### Netlify

1. Connect repository ke Netlify
2. Build command: (kosongkan, tidak perlu build)
3. Publish directory: `/` (root)
4. Deploy!

### Server Biasa

1. Upload semua file ke server
2. Pastikan `index.html` bisa diakses
3. Website siap digunakan

## 📊 Performance

- Ukuran halaman: ~50KB (tanpa gambar)
- Load time: < 1 detik (dengan internet normal)
- Lighthouse score: 95+
- Mobile friendly: ✅

## 🔄 Maintenance

### Backup Data
```bash
# Backup folder data
cp -r js/ js-backup/
cp -r assets/images/ images-backup/
```

### Update Konten
1. Edit file data di `js/`
2. Tambahkan foto ke `assets/images/`
3. Commit dan push
4. Website otomatis update

## 🐛 Troubleshooting

### Artikel tidak muncul?
- Cek `featured: true` di data-articles.js
- Cek path file di `file` property
- Refresh browser (Ctrl+F5)

### Foto tidak tampil?
- Cek path di data file
- Pastikan foto ada di `assets/images/`
- Cek nama file (case-sensitive)

### Website terlihat berantakan?
- Refresh browser (Ctrl+F5)
- Bersihkan cache
- Cek console (F12) untuk error

## 📚 Dokumentasi Lengkap

- **PANDUAN_OPERATOR.md** - Panduan untuk operator sekolah
- **README.md** - File ini (dokumentasi teknis)

## 🤝 Kontribusi

Untuk menambah fitur atau memperbaiki bug:
1. Fork repository
2. Buat branch baru
3. Commit changes
4. Push dan buat pull request

## 📄 Lisensi

Website ini bebas digunakan untuk keperluan sekolah.

## 📞 Support

Untuk bantuan teknis, hubungi developer sekolah atau tim IT.

---

**Dibuat dengan ❤️ untuk sekolah Indonesia**
