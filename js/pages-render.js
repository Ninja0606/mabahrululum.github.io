// Pages Renderer - Untuk halaman Pendaftaran dan Tentang Kami
// Mengisi konten dari data-sekolah.js

document.addEventListener('DOMContentLoaded', function() {
    renderPendaftaranPage();
    renderTentangPage();
    renderFooter();
});

// ===== PENDAFTARAN PAGE =====

function renderPendaftaranPage() {
    const info = sekolahConfig.pendaftaran;
    const kontak = sekolahConfig.kontak;
    const sosmed = sekolahConfig.mediaSosial;
    
    // Update link pendaftaran
    const btnDaftarHero = document.getElementById('btn-daftar-hero');
    const btnDaftarMain = document.getElementById('btn-daftar-main');
    
    if (btnDaftarHero) btnDaftarHero.href = sekolahConfig.linkPendaftaran;
    if (btnDaftarMain) btnDaftarMain.href = sekolahConfig.linkPendaftaran;
    
    // Info cards
    const periode = document.getElementById('periode-pendaftaran');
    const biaya = document.getElementById('biaya-pendaftaran');
    const gelombang = document.getElementById('gelombang-pendaftaran');
    
    if (periode) periode.textContent = info.periodePendaftaran;
    if (biaya) biaya.textContent = info.biayaPendaftaran;
    if (gelombang) gelombang.textContent = info.gelombang;
    
    // Alur pendaftaran
    const alurContainer = document.getElementById('alur-pendaftaran');
    if (alurContainer && info.alurPendaftaran) {
        alurContainer.innerHTML = info.alurPendaftaran.map((step, index) => `
            <div class="timeline-item">
                <span class="timeline-step">${index + 1}</span>
                <h4>${step}</h4>
            </div>
        `).join('');
    }
    
    // Syarat pendaftaran
    const syaratContainer = document.getElementById('syarat-pendaftaran');
    if (syaratContainer && info.syarat) {
        syaratContainer.innerHTML = info.syarat.map(item => `
            <li>${item}</li>
        `).join('');
    }
    
    // Kontak
    const kontakWa = document.getElementById('kontak-whatsapp');
    const kontakTelp = document.getElementById('kontak-telepon');
    const kontakEmail = document.getElementById('kontak-email');
    const nomorTelp = document.getElementById('nomor-telepon');
    const alamatEmail = document.getElementById('alamat-email');
    
    if (kontakWa) kontakWa.href = sosmed.whatsapp;
    if (kontakTelp) kontakTelp.href = `tel:${kontak.telepon.replace(/[^0-9]/g, '')}`;
    if (kontakEmail) kontakEmail.href = `mailto:${kontak.email}`;
    if (nomorTelp) nomorTelp.textContent = kontak.telepon;
    if (alamatEmail) alamatEmail.textContent = kontak.email;
}

// ===== TENTANG PAGE =====

function renderTentangPage() {
    const config = sekolahConfig;
    
    // Profil
    const logoImg = document.getElementById('logo-sekolah');
    const namaSekolah = document.getElementById('nama-sekolah');
    const tagline = document.getElementById('tagline-sekolah');
    const deskripsi = document.getElementById('deskripsi-sekolah');
    
    if (logoImg) logoImg.src = config.logo;
    if (namaSekolah) namaSekolah.textContent = config.namaLengkap;
    if (tagline) tagline.textContent = config.tagline;
    if (deskripsi) deskripsi.textContent = config.deskripsi;
    
    // Visi
    const visi = document.getElementById('visi-sekolah');
    if (visi) visi.textContent = config.visi;
    
    // Misi
    const misiContainer = document.getElementById('misi-sekolah');
    if (misiContainer && config.misi) {
        misiContainer.innerHTML = config.misi.map(item => `
            <li>${item}</li>
        `).join('');
    }
    
    // Sejarah
    const sejarahContainer = document.getElementById('sejarah-sekolah');
    if (sejarahContainer && config.sejarah) {
        sejarahContainer.innerHTML = config.sejarah.map(item => `
            <div class="sejarah-item">
                <div class="sejarah-year">${item.tahun}</div>
                <div class="sejarah-content">
                    <h4>${item.judul}</h4>
                    <p>${item.deskripsi}</p>
                </div>
            </div>
        `).join('');
    }
    
    // Kontak
    const alamat = document.getElementById('alamat-sekolah');
    const telepon = document.getElementById('telepon-sekolah');
    const email = document.getElementById('email-sekolah');
    const jam = document.getElementById('jam-sekolah');
    const maps = document.getElementById('google-maps');
    
    if (alamat) alamat.textContent = config.kontak.alamat;
    if (telepon) telepon.textContent = config.kontak.telepon;
    if (email) email.textContent = config.kontak.email;
    if (jam) jam.textContent = config.kontak.jamOperasional;
    if (maps) maps.src = config.googleMapsEmbed;
    
    // Media Sosial
    const sosmedContainer = document.getElementById('sosmed-sekolah');
    if (sosmedContainer) {
        const sosmedItems = [];
        
        if (config.mediaSosial.facebook) {
            sosmedItems.push(`
                <a href="${config.mediaSosial.facebook}" class="sosmed-item facebook" target="_blank" rel="noopener noreferrer">
                    <span class="sosmed-icon">📘</span>
                    <span class="sosmed-name">Facebook</span>
                </a>
            `);
        }
        
        if (config.mediaSosial.instagram) {
            sosmedItems.push(`
                <a href="${config.mediaSosial.instagram}" class="sosmed-item instagram" target="_blank" rel="noopener noreferrer">
                    <span class="sosmed-icon">📷</span>
                    <span class="sosmed-name">Instagram</span>
                </a>
            `);
        }
        
        if (config.mediaSosial.youtube) {
            sosmedItems.push(`
                <a href="${config.mediaSosial.youtube}" class="sosmed-item youtube" target="_blank" rel="noopener noreferrer">
                    <span class="sosmed-icon">🎬</span>
                    <span class="sosmed-name">YouTube</span>
                </a>
            `);
        }
        
        if (config.mediaSosial.whatsapp) {
            sosmedItems.push(`
                <a href="${config.mediaSosial.whatsapp}" class="sosmed-item whatsapp" target="_blank" rel="noopener noreferrer">
                    <span class="sosmed-icon">💬</span>
                    <span class="sosmed-name">WhatsApp</span>
                </a>
            `);
        }
        
        sosmedContainer.innerHTML = sosmedItems.join('');
    }
}

// ===== FOOTER =====

function renderFooter() {
    const config = sekolahConfig;
    
    // Footer alamat
    const footerAlamat = document.getElementById('footer-alamat');
    const footerKontak = document.getElementById('footer-kontak');
    
    if (footerAlamat) {
        // Ambil bagian awal alamat saja
        const alamatPendek = config.kontak.alamat.split(',').slice(0, 2).join(',');
        footerAlamat.textContent = alamatPendek;
    }
    
    if (footerKontak) {
        footerKontak.textContent = `📞 ${config.kontak.telepon}`;
    }
    
    // Footer social icons
    const footerSocial = document.getElementById('footer-social');
    if (footerSocial) {
        const socialIcons = [];
        
        if (config.mediaSosial.facebook) {
            socialIcons.push(`<a href="${config.mediaSosial.facebook}" class="social-icon" target="_blank" rel="noopener noreferrer" title="Facebook">📘</a>`);
        }
        if (config.mediaSosial.instagram) {
            socialIcons.push(`<a href="${config.mediaSosial.instagram}" class="social-icon" target="_blank" rel="noopener noreferrer" title="Instagram">📷</a>`);
        }
        if (config.mediaSosial.youtube) {
            socialIcons.push(`<a href="${config.mediaSosial.youtube}" class="social-icon" target="_blank" rel="noopener noreferrer" title="YouTube">🎬</a>`);
        }
        if (config.mediaSosial.whatsapp) {
            socialIcons.push(`<a href="${config.mediaSosial.whatsapp}" class="social-icon" target="_blank" rel="noopener noreferrer" title="WhatsApp">💬</a>`);
        }
        
        footerSocial.innerHTML = socialIcons.join('');
    }
}
