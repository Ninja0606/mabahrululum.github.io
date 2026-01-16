// Article Page Renderer
// Menampilkan Author Box dan Related Articles secara dinamis

document.addEventListener('DOMContentLoaded', function() {
    initArticlePage();
});

function initArticlePage() {
    const articleId = document.body.dataset.articleId;
    if (!articleId) return;
    
    const article = getArticleById(articleId);
    if (!article) return;
    
    renderAuthorBox(article.authorId);
    renderRelatedArticles(articleId);
}

// Render Author Box
function renderAuthorBox(authorId) {
    const container = document.getElementById('author-box');
    if (!container) return;
    
    const author = getAuthor(authorId);
    if (!author) return;
    
    container.innerHTML = `
        <div class="author-box-header">
            <img src="../${author.photo}" alt="${author.name}" class="author-photo" 
                 onerror="this.src='../assets/images/authors/default.svg'">
            <div class="author-info">
                <h4>${author.name}</h4>
                <span class="author-role">${author.role}</span>
            </div>
        </div>
        <div class="author-quote">
            <p>${author.quote}</p>
        </div>
        <div class="author-bio-section">
            <h5>Tentang Penulis</h5>
            <p class="author-bio">${author.bio}</p>
        </div>
    `;
}

// Render Related Articles
function renderRelatedArticles(currentId) {
    const container = document.getElementById('related-articles-list');
    if (!container) return;
    
    const relatedArticles = getRelatedArticles(currentId, 5);
    
    if (relatedArticles.length === 0) {
        container.innerHTML = '<p class="no-related">Belum ada artikel lainnya.</p>';
        return;
    }
    
    container.innerHTML = relatedArticles.map(article => `
        <li class="related-item">
            <a href="${article.file.replace('artikel/', '')}" class="related-link">
                <img src="../${article.gambar}" alt="${article.judul}" class="related-thumbnail"
                     onerror="this.style.display='none'">
                <div class="related-content">
                    <h5 class="related-title">${article.judul}</h5>
                    <span class="related-date">${formatDateShort(article.tanggal)}</span>
                </div>
            </a>
        </li>
    `).join('');
}

// Format tanggal singkat
function formatDateShort(dateString) {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}
