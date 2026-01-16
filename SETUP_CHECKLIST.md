# ✅ Setup Checklist Website Sekolah

Gunakan checklist ini untuk memastikan website siap digunakan.

## 📋 Pre-Launch Checklist

### 1. Struktur Folder
- [ ] Folder `artikel/` ada dan berisi file HTML
- [ ] Folder `js/` ada dan berisi file data
- [ ] Folder `css/` ada dan berisi style.css
- [ ] Folder `assets/images/` ada dan berisi foto

### 2. File HTML Utama
- [ ] `index.html` ada
- [ ] `artikel.html` ada
- [ ] `kegiatan.html` ada
- [ ] `guru.html` ada
- [ ] `galeri.html` ada

### 3. File JavaScript Data
- [ ] `js/data-articles.js` ada dan berisi data artikel
- [ ] `js/data-kegiatan.js` ada dan berisi data kegiatan
- [ ] `js/data-guru.js` ada dan berisi data guru
- [ ] `js/data-galeri.js` ada dan berisi data galeri
- [ ] `js/render.js` ada (jangan diubah)

### 4. File CSS
- [ ] `css/style.css` ada dan lengkap

### 5. Dokumentasi
- [ ] `README.md` ada
- [ ] `PANDUAN_OPERATOR.md` ada
- [ ] `SETUP_CHECKLIST.md` ada (file ini)

---

## 🖼️ Persiapan Foto

### Foto Artikel
- [ ] Minimal 5 foto artikel di `assets/images/`
- [ ] Nama file: `artikel-1.jpg`, `artikel-2.jpg`, dst
- [ ] Ukuran: 600x400 pixel atau lebih
- [ ] Format: JPG atau PNG
- [ ] Kualitas: jelas dan profesional

### Foto Kegiatan
- [ ] Minimal 6 foto kegiatan di `assets/images/`
- [ ] Nama file: `kegiatan-1.jpg`, `kegiatan-2.jpg`, dst
- [ ] Ukuran: 600x400 pixel atau lebih
- [ ] Format: JPG atau PNG

### Foto Guru
- [ ] Minimal 8 foto guru di `assets/images/`
- [ ] Nama file: `guru-1.jpg`, `guru-2.jpg`, dst
- [ ] Ukuran: 300x400 pixel (portrait)
- [ ] Format: JPG atau PNG
- [ ] Gaya: foto profesional atau formal

### Foto Galeri
- [ ] Minimal 12 foto galeri di `assets/images/`
- [ ] Nama file: `galeri-1.jpg`, `galeri-2.jpg`, dst
- [ ] Ukuran: 400x400 pixel (square)
- [ ] Format: JPG atau PNG
- [ ] Konsisten: gunakan gaya foto yang sama

---

## 📝 Persiapan Data

### Data Artikel
- [ ] Minimal 5 artikel di `data-articles.js`
- [ ] Setiap artikel memiliki: id, judul, penulis, tanggal, ringkasan, gambar, featured, file
- [ ] 3 artikel pertama memiliki `featured: true`
- [ ] File detail artikel ada di folder `artikel/`
- [ ] Format tanggal: YYYY-MM-DD

### Data Kegiatan
- [ ] Minimal 6 kegiatan di `data-kegiatan.js`
- [ ] Setiap kegiatan memiliki: id, judul, tanggal, deskripsi, gambar
- [ ] Format tanggal: YYYY-MM-DD

### Data Guru
- [ ] Minimal 8 guru di `data-guru.js`
- [ ] Setiap guru memiliki: id, nama, jabatan, gambar
- [ ] Nama guru lengkap dan jelas

### Data Galeri
- [ ] Minimal 12 foto di `data-galeri.js`
- [ ] Setiap foto memiliki: id, src, alt
- [ ] Alt text deskriptif untuk aksesibilitas

---

## 🧪 Testing

### Test di Browser
- [ ] Buka `index.html` di browser
- [ ] Halaman beranda tampil dengan benar
- [ ] Navigasi menu berfungsi
- [ ] Artikel terbaru tampil di beranda
- [ ] Kegiatan terbaru tampil di beranda
- [ ] Guru tampil di beranda

### Test Halaman Artikel
- [ ] Klik "Lihat Semua" di artikel
- [ ] Halaman `artikel.html` terbuka
- [ ] Semua artikel tampil
- [ ] Klik artikel untuk membuka detail
- [ ] Detail artikel tampil dengan benar
- [ ] Tombol "Kembali" berfungsi

### Test Halaman Kegiatan
- [ ] Klik "Lihat Semua" di kegiatan
- [ ] Halaman `kegiatan.html` terbuka
- [ ] Semua kegiatan tampil

### Test Halaman Guru
- [ ] Klik "Lihat Semua" di guru
- [ ] Halaman `guru.html` terbuka
- [ ] Semua guru tampil

### Test Halaman Galeri
- [ ] Buka halaman `galeri.html`
- [ ] Foto galeri tampil
- [ ] Klik foto untuk membuka lightbox
- [ ] Lightbox berfungsi dengan benar
- [ ] Tombol next/prev di lightbox berfungsi
- [ ] Tombol "Muat Lebih Banyak" berfungsi

### Test Responsif
- [ ] Buka website di desktop (1920x1080)
- [ ] Buka website di tablet (768x1024)
- [ ] Buka website di mobile (375x667)
- [ ] Semua halaman tampil dengan baik di semua ukuran

### Test Foto
- [ ] Semua foto artikel tampil
- [ ] Semua foto kegiatan tampil
- [ ] Semua foto guru tampil
- [ ] Semua foto galeri tampil
- [ ] Tidak ada foto yang broken/tidak tampil

### Test Link
- [ ] Semua link navigasi berfungsi
- [ ] Semua link internal berfungsi
- [ ] Tidak ada link yang broken

---

## 🚀 Deployment

### Sebelum Deploy
- [ ] Semua test sudah dilakukan
- [ ] Tidak ada error di console (F12)
- [ ] Website tampil sempurna di semua browser
- [ ] Semua foto sudah dioptimasi

### Deploy ke GitHub Pages
- [ ] Repository sudah dibuat
- [ ] Semua file sudah di-push
- [ ] GitHub Pages sudah diaktifkan
- [ ] Website live di URL yang benar

### Deploy ke Netlify
- [ ] Repository sudah terhubung ke Netlify
- [ ] Build settings sudah dikonfigurasi
- [ ] Website live di URL yang benar

### Deploy ke Server Biasa
- [ ] Semua file sudah di-upload
- [ ] Permissions sudah diatur dengan benar
- [ ] Website bisa diakses dari internet

---

## 📚 Dokumentasi

### Untuk Operator
- [ ] Operator sudah membaca `PANDUAN_OPERATOR.md`
- [ ] Operator tahu cara menambah artikel
- [ ] Operator tahu cara menambah kegiatan
- [ ] Operator tahu cara menambah guru
- [ ] Operator tahu cara menambah foto galeri

### Untuk Developer
- [ ] Developer sudah membaca `README.md`
- [ ] Developer tahu struktur proyek
- [ ] Developer tahu cara memodifikasi website
- [ ] Developer tahu cara deploy

---

## 🔐 Keamanan

- [ ] Tidak ada form publik yang menulis data
- [ ] Tidak ada database yang bisa diretas
- [ ] Tidak ada fitur edit langsung oleh pengunjung
- [ ] File `.htaccess` sudah dikonfigurasi (jika perlu)
- [ ] HTTPS sudah diaktifkan (jika di server)

---

## 📊 Performance

- [ ] Website load time < 3 detik
- [ ] Lighthouse score > 90
- [ ] Mobile friendly score: 100
- [ ] Tidak ada console error
- [ ] Tidak ada console warning

---

## 🎯 Post-Launch

### Monitoring
- [ ] Monitor traffic website
- [ ] Monitor error di console
- [ ] Monitor performa website
- [ ] Monitor feedback dari pengguna

### Maintenance
- [ ] Update konten secara berkala
- [ ] Backup data secara rutin
- [ ] Update foto galeri
- [ ] Cek link yang broken

### Improvement
- [ ] Kumpulkan feedback dari pengguna
- [ ] Identifikasi area yang perlu improvement
- [ ] Implementasikan improvement
- [ ] Test sebelum deploy

---

## 📞 Kontak Support

Jika ada masalah:
1. Cek checklist ini
2. Baca dokumentasi (`README.md` dan `PANDUAN_OPERATOR.md`)
3. Hubungi developer sekolah
4. Hubungi hosting provider (jika masalah server)

---

**Selamat! Website siap digunakan! 🎉**
