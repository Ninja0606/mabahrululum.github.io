// Data Artikel Sekolah
// Operator: Edit artikel di sini, jangan di file HTML

const articles = [
    {
        id: 1,
        judul: "Stop Pergaulan Bebas: Hentikan Sebelum Terlambat",
        authorId: "Airin Syahputri",
        tanggal: "2026-01-15",
        ringkasan: "Pergaulan bebas merupakan istilah yang sering kita dengar, namun tak sedikit yang masih menyalahartikan maknanya.",
        gambar: "assets/images/Airin1.jpg",
        kategori: "Berita",
        featured: true,
        file: "artikel/artikel-1.html"
    },
    {
        id: 2,
        judul: "Orangtuaku Berjubah Penat",
        authorId: "Anggun Fitria",
        tanggal: "2026-01-10",
        ringkasan: "Ibu adalah seorang wanita yang berhati mulia, yang memiliki cinta dan sayang yang tak terbatas. Do'anya yang selalu mencakar langit untuk anak-anak dan keluarganya.",
        gambar: "assets/images/Salsa.jpg",
        kategori: "Prestasi",
        featured: true,
        file: "artikel/artikel-2.html"
    },
    {
        id: 3,
        judul: "Islam dan Jalan Menuju Kesempurnaan Diri",
        authorId: "Pretty Salsa Harefa",
        tanggal: "2026-01-05",
        ringkasan: "Islam, agama yang dianut lebih dari satu miliyar umat yang ada di seluruh dunia, mengajarkan jalan menuju kesempurnaan diri (tazkiyatun nafs) melalui berbagai aspek kehidupan.",
        gambar: "assets/images/Salsa1.jpg",
        kategori: "Fasilitas",
        featured: true,
        file: "artikel/artikel-3.html"
    },
    {
        id: 4,
        judul: "Cinta dan Pengorbanan Yang Tak Tergantikan",
        authorId: "Marlian Bugis",
        tanggal: "2026-2-28",
        ringkasan: "Orang tua adalah sosok yang paling kita cintai. Mereka adalah orang yang telah merawat dan membesarkan kita sejak kecil hingga menjadi seperti sekarang ini. Dengan penuh kasih sayang, ",
        gambar: "assets/images/logo.png",
        kategori: "Kegiatan",
        featured: false,
        file: "artikel/artikel-4.html"
    },
    {
        id: 5,
        judul: "Riba dan Bahayanya",
        authorId: "Siti Mutia Zahra",
        tanggal: "2026-02-20",
        ringkasan: "Riba adalah salah satu dosa besar yang sangat dilarang dalam agama Islam. Riba adalah praktik memberikan pinjaman dengan bunga yang tinggi dan tidak adil yang dapat menyebabkan orang lain jatuh",
        gambar: "assets/images/Mutia.jpg",
        kategori: "Kajian Islam",
        featured: false,
        file: "artikel/artikel-5.html"
    }
];

// Fungsi helper untuk artikel
function getArticleById(id) {
    return articles.find(a => a.id === parseInt(id));
}

function getRelatedArticles(currentId, maxCount = 5) {
    return articles
        .filter(a => a.id !== parseInt(currentId))
        .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
        .slice(0, maxCount);
}

function getArticlesByAuthor(authorId) {
    return articles.filter(a => a.authorId === authorId);
}
