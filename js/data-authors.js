// Data Penulis Artikel
// Operator: Tambah/edit data penulis di sini

const authors = {
    "admin": {
        id: "admin",
        name: "Airin Syahputri",
        role: "Siswa Kelas XI",
        photo: "assets/images/Airin1.jpg",
        quote: "Belajar dulu, lalu belajar terus....",
        bio: "Siswi Kelas XI MIPA Madrasah Aliyah Bahrul Ulum."
    },
    "ibu-siti": {
        id: "ibu-siti",
        name: "Ibu Siti Rahayu",
        role: "Guru Bahasa Indonesia",
        photo: "assets/images/authors/siti.jpg",
        quote: "Menulis adalah jendela jiwa yang terbuka lebar.",
        bio: "Guru Bahasa Indonesia dengan pengalaman 15 tahun mengajar. Aktif menulis artikel pendidikan dan sastra."
    },
    "pak-budi": {
        id: "pak-budi",
        name: "Pretty Salsa Harefa",
        role: "Siswi Kelas XI",
        photo: "assets/images/Salsa.jpg",
        quote: "Tak ada yang lebih berharga selain Agama.",
        bio: "Pendiam bukan berarti Tak Berprestasi."
    },
    "kepala-sekolah": {
        id: "kepala-sekolah",
        name: "Drs. Ahmad Hidayat, M.Pd",
        role: "Kepala Sekolah",
        photo: "assets/images/authors/kepala.jpg",
        quote: "Bersama kita wujudkan generasi unggul dan berakhlak mulia.",
        bio: "Kepala Sekolah yang berdedikasi memajukan kualitas pendidikan dan karakter siswa."
    },
    "arin-syahputri": {
        id: "arin-syahputri",
        name: "Siti Mutia Zahra",
        role: "Siswa Kelas XI",
        photo: "assets/images/Mutia.jpg",
        quote: "Menulis adalah cara belajar yang paling jujur.",
        bio: "Siswa aktif yang gemar menulis tentang kegiatan sekolah dan literasi. Anggota OSIS bidang Humas."
    }
};

// Fungsi helper untuk mendapatkan author
function getAuthor(authorId) {
    return authors[authorId] || authors["admin"];
}

// Fungsi untuk mendapatkan semua author
function getAllAuthors() {
    return Object.values(authors);
}
