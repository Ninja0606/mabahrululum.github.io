// Data Konfigurasi Sekolah
// Operator: Edit informasi sekolah di sini

const sekolahConfig = {
    // Informasi Dasar
    nama: "MA Bahrul Ulum",
    namaLengkap: "Madrasah Aliyah Bahrul Ulum",
    tagline: "Membangun generasi cerdas, berkarakter, dan berprestasi",
    logo: "assets/images/logo.png",
    
    // Deskripsi
    deskripsi: "MA Bahrul Ulum adalah lembaga pendidikan Islam yang berkomitmen untuk mencetak generasi muda yang unggul dalam ilmu pengetahuan, berakhlak mulia, dan siap menghadapi tantangan masa depan. Dengan kurikulum yang mengintegrasikan pendidikan umum dan keagamaan, kami membentuk siswa yang seimbang antara dunia dan akhirat.",
    
    // Sejarah
    sejarah: [
        {
            tahun: "1985",
            judul: "Pendirian",
            deskripsi: "MA Bahrul Ulum didirikan oleh para tokoh masyarakat dan ulama setempat dengan semangat mencerdaskan anak bangsa melalui pendidikan Islam."
        },
        {
            tahun: "1995",
            judul: "Akreditasi Pertama",
            deskripsi: "Sekolah mendapatkan akreditasi B dari pemerintah dan mulai mengembangkan fasilitas pembelajaran."
        },
        {
            tahun: "2010",
            judul: "Renovasi Besar",
            deskripsi: "Pembangunan gedung baru dengan fasilitas modern termasuk laboratorium komputer dan perpustakaan."
        },
        {
            tahun: "2020",
            judul: "Akreditasi A",
            deskripsi: "Berhasil meraih akreditasi A dan menjadi salah satu madrasah unggulan di kabupaten."
        },
        {
            tahun: "2024",
            judul: "Era Digital",
            deskripsi: "Implementasi pembelajaran berbasis teknologi dan pengembangan website sekolah untuk pelayanan informasi yang lebih baik."
        }
    ],
    
    // Visi & Misi
    visi: "Mewujudkan Madrasah Aliyah yang unggul dalam prestasi akademik dan non-akademik, berakhlak mulia, berwawasan luas, dan berdaya saing global berdasarkan nilai-nilai Islami",
    
    misi: [
        "Menyelenggarakan pendidikan berkualitas berbasis Al-Qur'an dan Sunnah",
        "Mengembangkan potensi siswa secara optimal",
        "Menciptakan lingkungan belajar yang kondusif",
        "Membangun karakter islami yang kuat",
    ],
    
    // Kontak
    kontak: {
        alamat: "Jl. Lingkar Pulau Tello, Desa Rapa-Rapa Melayu, Kec. Pulau-Pulau Batu, Kab. Nias Selatan - SUMUT",
        telepon: "0822-9982-7285",
        whatsapp: "0822-9982-7285",
        email: "bu978231@gmail.com",
        jamOperasional: "Senin - Sabtu: 07.00 - 15.00 WIB, Sabtu: 07.00 - 12.00 WIB"
    },
    
    // Media Sosial
    mediaSosial: {
        facebook: "https://facebook.com/mabahrululum",
        instagram: "https://instagram.com/mabahrululum",
        youtube: "https://youtube.com/@mabahrululum",
        whatsapp: "https://wa.me/082299827285"
    },
    
    // Google Maps Embed URL
    googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8138852613015!2d98.28599307515401!3d-0.08543029968537597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd7da17b4c9c99f%3A0xcc0044d12aac5d01!2sM.A.%20Bahrul%20Ulum!5e0!3m2!1sid!2sid!4v1766261774876!5m2!1sid!2sid",
    
    // Link Pendaftaran (Google Form)
    linkPendaftaran: "https://forms.gle/gv3H47t2tqoqqZyB6",
    
    // Informasi Pendaftaran
    pendaftaran: {
        tahunAjaran: "2025/2026",
        gelombang: "Gelombang 1",
        periodePendaftaran: "1 Januari - 31 Maret 2025",
        biayaPendaftaran: "Gratis",
        syarat: [
            "Fotokopi Ijazah SMP/MTs atau Surat Keterangan Lulus",
            "Fotokopi SKHUN atau nilai rapor semester terakhir",
            "Fotokopi Kartu Keluarga (KK)",
            "Fotokopi Akta Kelahiran",
            "Pas foto 3x4 sebanyak 4 lembar (latar merah)",
            "Fotokopi KTP Orang Tua/Wali"
        ],
        alurPendaftaran: [
            "Isi formulir pendaftaran online melalui Google Form",
            "Upload dokumen persyaratan yang diminta",
            "Bagi pendaftar manual, silahkan datang ke Madrasah Aliyah Bahrul Ulum",
            "Tunggu konfirmasi dari panitia via WhatsApp/Email",
            "Daftar Ulang",
        ]
    }
};

// Fungsi helper
function getSekolahInfo() {
    return sekolahConfig;
}

function getKontak() {
    return sekolahConfig.kontak;
}

function getMediaSosial() {
    return sekolahConfig.mediaSosial;
}

function getPendaftaranInfo() {
    return sekolahConfig.pendaftaran;
}
