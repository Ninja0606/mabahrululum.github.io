// Render Engine - Menampilkan data ke halaman
// Jangan edit file ini kecuali ada bug

document.addEventListener('DOMContentLoaded', function() {
    renderArticlesHome();
    renderActivitiesHome();
    renderTeachersHome();
    renderArticlesList();
    renderActivitiesList();
    renderTeachersList();
    renderGallery();
});

// ===== ARTIKEL =====

function getAuthorName(authorId) {
    // Cek apakah data authors tersedia
    if (typeof authors !== 'undefined' && authors[authorId]) {
        return authors[authorId].name;
    }
    // Fallback ke authorId jika data tidak tersedia
    return authorId || 'Admin';
}

function renderArticlesHome() {
    const container = document.getElementById('articles-home');
    if (!container) return;
    
    const featured = articles.slice(0, 3);
    container.innerHTML = featured.map(article => `
        <div class="card">
            <img src="${article.gambar}" alt="${article.judul}" class="card-image">
            <div class="card-content">
                <h3>${article.judul}</h3>
                <p class="meta">${formatDate(article.tanggal)} • ${getAuthorName(article.authorId)}</p>
                <p>${article.ringkasan}</p>
                <a href="${article.file}" class="btn-link">Baca Selengkapnya →</a>
            </div>
        </div>
    `).join('');
}

function renderArticlesList() {
    const container = document.getElementById('articles-list');
    if (!container) return;
    
    container.innerHTML = articles.map(article => `
        <div class="card">
            <img src="${article.gambar}" alt="${article.judul}" class="card-image">
            <div class="card-content">
                <h3>${article.judul}</h3>
                <p class="meta">${formatDate(article.tanggal)} • ${getAuthorName(article.authorId)}</p>
                <p>${article.ringkasan}</p>
                <a href="${article.file}" class="btn-link">Baca Selengkapnya →</a>
            </div>
        </div>
    `).join('');
}

// ===== KEGIATAN =====

function renderActivitiesHome() {
    const container = document.getElementById('activities-home');
    if (!container) return;
    
    const latest = activities.slice(0, 3);
    container.innerHTML = latest.map(activity => `
        <div class="card">
            <img src="${activity.gambar}" alt="${activity.judul}" class="card-image">
            <div class="card-content">
                <h3>${activity.judul}</h3>
                <p class="meta">${formatDate(activity.tanggal)}</p>
                <p>${activity.deskripsi}</p>
            </div>
        </div>
    `).join('');
}

function renderActivitiesList() {
    const container = document.getElementById('activities-list');
    if (!container) return;
    
    container.innerHTML = activities.map(activity => `
        <div class="card">
            <img src="${activity.gambar}" alt="${activity.judul}" class="card-image">
            <div class="card-content">
                <h3>${activity.judul}</h3>
                <p class="meta">${formatDate(activity.tanggal)}</p>
                <p>${activity.deskripsi}</p>
            </div>
        </div>
    `).join('');
}

// ===== GURU =====

function renderTeachersHome() {
    const container = document.getElementById('teachers-home');
    if (!container) return;
    
    const featured = teachers.slice(0, 4);
    container.innerHTML = featured.map(teacher => `
        <div class="teacher-card">
            <img src="${teacher.gambar}" alt="${teacher.nama}" class="teacher-image">
            <h3>${teacher.nama}</h3>
            <p class="jabatan">${teacher.jabatan}</p>
        </div>
    `).join('');
}

function renderTeachersList() {
    const container = document.getElementById('teachers-list');
    if (!container) return;
    
    container.innerHTML = teachers.map(teacher => `
        <div class="teacher-card">
            <img src="${teacher.gambar}" alt="${teacher.nama}" class="teacher-image">
            <h3>${teacher.nama}</h3>
            <p class="jabatan">${teacher.jabatan}</p>
        </div>
    `).join('');
}

// ===== GALERI =====

let currentGalleryPage = 1;
const imagesPerPage = 8;

function renderGallery() {
    const container = document.getElementById('gallery-grid');
    if (!container) return;
    
    const start = 0;
    const end = currentGalleryPage * imagesPerPage;
    const visibleImages = galleryImages.slice(start, end);
    
    container.innerHTML = visibleImages.map((img, index) => `
        <div class="gallery-item" onclick="openLightbox(${index})">
            <img src="${img.src}" alt="${img.alt}" class="gallery-image">
            <div class="gallery-overlay">
                <span class="gallery-icon">🔍</span>
            </div>
        </div>
    `).join('');
    
    // Sembunyikan tombol jika semua gambar sudah ditampilkan
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        if (end >= galleryImages.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
            loadMoreBtn.onclick = function() {
                currentGalleryPage++;
                renderGallery();
            };
        }
    }
}

// ===== LIGHTBOX =====

let currentLightboxIndex = 0;

function openLightbox(index) {
    currentLightboxIndex = index;
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    
    if (lightbox && img) {
        img.src = galleryImages[index].src;
        img.alt = galleryImages[index].alt;
        lightbox.style.display = 'block';
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
    }
}

function nextLightboxImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % galleryImages.length;
    const img = document.getElementById('lightbox-img');
    if (img) {
        img.src = galleryImages[currentLightboxIndex].src;
        img.alt = galleryImages[currentLightboxIndex].alt;
    }
}

function prevLightboxImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + galleryImages.length) % galleryImages.length;
    const img = document.getElementById('lightbox-img');
    if (img) {
        img.src = galleryImages[currentLightboxIndex].src;
        img.alt = galleryImages[currentLightboxIndex].alt;
    }
}

// Event listeners untuk lightbox
document.addEventListener('DOMContentLoaded', function() {
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightbox = document.getElementById('lightbox');
    
    if (lightboxClose) lightboxClose.onclick = closeLightbox;
    if (lightboxPrev) lightboxPrev.onclick = prevLightboxImage;
    if (lightboxNext) lightboxNext.onclick = nextLightboxImage;
    
    if (lightbox) {
        lightbox.onclick = function(event) {
            if (event.target === lightbox) closeLightbox();
        };
    }
});

// ===== UTILITY =====

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}
