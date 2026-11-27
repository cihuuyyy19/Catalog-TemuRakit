/**
 * TemuRakit Catalog - Modern Futuristic Product Showcase
 * Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- CONSTANTS & CONFIGURATION ---
  const WA_ADMIN_NUMBER = '6285151200067';
  const WA_BASE_URL = 'https://wa.me/';

  // Product Database (Strict to specifications)
  const PRODUCTS_DATA = {
    'panel-1': {
      id: 'panel-1',
      name: 'Panel LED 1 Panel',
      price: 'Rp485.000',
      badge: 'Single Matrix',
      image: 'assets/images/panel-1.png',
      description: 'Panel LED dot matrix tunggal dengan pencahayaan merah presisi tinggi. Solusi ideal untuk jam digital IoT modern dan tampilan informasi yang ringkas serta elegan.',
      panelModes: [
        'Jam + teks berjalan',
        'Hanya jam',
        'Hanya teks berjalan',
        'Bergantian (flip: jam lalu teks)'
      ],
      advantages: [
        'Dapat dikontrol melalui website',
        'Pilihan casing alumunium, filament, atau kayu'
      ],
      specs: [
        'Konektivitas: Kontrol melalui Website (IoT)',
        'Opsi Material Casing: Alumunium, Filament, & Kayu',
        'Tampilan: Red Dot Matrix Display',
        'Fungsi: Jam Digital, Teks Berjalan, & Mode Flip'
      ],
      casingOptions: ['Alumunium', 'Filament', 'Kayu'],
      waMessage: 'Halo Admin TemuRakit, saya tertarik untuk memesan Panel LED 1 Panel dengan harga Rp485.000. Bisa minta informasi lebih lanjut?'
    },
    'panel-2': {
      id: 'panel-2',
      name: 'Panel LED 2 Panel',
      price: 'Rp735.000',
      badge: 'Jadwal Salat & Buzzer',
      image: 'assets/images/panel-2.png',
      description: 'Konfigurasi dua panel LED vertikal yang menghadirkan tampilan ganda informatif. Dilengkapi fitur jadwal salat otomatis dan buzzer pengingat waktu.',
      panelModes: [
        'Jam + teks berjalan',
        'Hanya jam',
        'Hanya teks berjalan',
        'Bergantian (flip: jam lalu teks)',
        'Mode mushola (jam + jadwal sholat)'
      ],
      advantages: [
        'Memiliki fitur jadwal salat & mode mushola',
        'Dilengkapi buzzer sebagai pengingat suara',
        'Dapat dikontrol melalui website',
        'Pilihan casing alumunium, filament, atau kayu'
      ],
      specs: [
        'Konfigurasi: 2 Panel LED Vertikal',
        'Fitur Utama: Jadwal Salat Otomatis & Mode Mushola',
        'Audio: Buzzer pengingat suara (Alarm/Pengingat)',
        'Konektivitas: Kontrol melalui Website (IoT)',
        'Opsi Material Casing: Alumunium, Filament, & Kayu'
      ],
      casingOptions: ['Alumunium', 'Filament', 'Kayu'],
      waMessage: 'Halo Admin TemuRakit, saya tertarik untuk memesan Panel LED 2 Panel dengan harga Rp735.000. Bisa minta informasi lebih lanjut?'
    },
    'panel-custom': {
      id: 'panel-custom',
      name: 'Panel LED Custom',
      price: 'Konsultasi',
      badge: 'Custom Order',
      image: 'assets/images/panel-custom.png',
      description: 'Layanan kustomisasi penuh untuk kebutuhan khusus instansi, masjid, kantor, maupun dekorasi personal dengan dimensi dan fungsionalitas yang disesuaikan.',
      panelModes: [
        'Mode tampilan dapat disesuaikan (Jam, Teks Berjalan, Mode Mushola, dll.)',
        'Konfigurasi layout matriks & animasi sesuai kebutuhan'
      ],
      advantages: [
        'Desain dapat disesuaikan dengan kebutuhan pelanggan',
        'Pilihan konfigurasi sesuai permintaan',
        'Pilihan casing dapat disesuaikan'
      ],
      specs: [
        'Desain: Kustomisasi sesuai permintaan',
        'Konfigurasi Matriks: Menyesuaikan kebutuhan proyek',
        'Konektivitas: Web IoT / Custom protocol',
        'Material Casing: Alumunium / Filament / Kayu / Kustom'
      ],
      casingOptions: ['Custom Request', 'Alumunium', 'Filament', 'Kayu'],
      waMessage: 'Halo Admin TemuRakit, saya tertarik untuk memesan Panel LED Custom. Saya ingin berkonsultasi mengenai desain dan spesifikasi yang bisa disesuaikan.'
    }
  };

  /**
   * Generates encoded WhatsApp direct URL
   * @param {string} message 
   * @returns {string}
   */
  function createWhatsAppUrl(message) {
    const encoded = encodeURIComponent(message);
    return `${WA_BASE_URL}${WA_ADMIN_NUMBER}?text=${encoded}`;
  }

  // --- NAVBAR SCROLL & ACTIVE STATE ---
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy for active link
    const scrollPos = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // --- MOBILE DRAWER NAVIGATION ---
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');
  const mobileOverlay = document.querySelector('.mobile-nav-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

  function openMobileMenu() {
    menuToggle.classList.add('active');
    mobileDrawer.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    menuToggle.classList.remove('active');
    mobileDrawer.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // --- MODAL DETAIL PRODUK ---
  const modalOverlay = document.getElementById('product-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalPrice = document.getElementById('modal-price');
  const modalDesc = document.getElementById('modal-desc');
  const modalPanelModesWrap = document.getElementById('modal-panel-modes-wrap');
  const modalPanelModes = document.getElementById('modal-panel-modes');
  const modalFeatures = document.getElementById('modal-features');
  const modalSpecs = document.getElementById('modal-specs');
  const modalCasings = document.getElementById('modal-casings');
  const modalWaBtn = document.getElementById('modal-wa-btn');

  function openProductModal(productId) {
    const product = PRODUCTS_DATA[productId];
    if (!product || !modalOverlay) return;

    // Populate data
    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalTitle.textContent = product.name;
    modalPrice.textContent = product.price;
    modalDesc.textContent = product.description;

    // Panel Modes list
    if (modalPanelModes && modalPanelModesWrap) {
      if (product.panelModes && product.panelModes.length > 0) {
        modalPanelModesWrap.style.display = 'block';
        modalPanelModes.innerHTML = product.panelModes.map(mode => `
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
            <span>${mode}</span>
          </li>
        `).join('');
      } else {
        modalPanelModesWrap.style.display = 'none';
      }
    }

    // Features list
    modalFeatures.innerHTML = product.advantages.map(adv => `
      <li>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${adv}</span>
      </li>
    `).join('');

    // Available specs list
    modalSpecs.innerHTML = product.specs.map(spec => `
      <li>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="4" y1="21" x2="4" y2="14"></line>
          <line x1="4" y1="10" x2="4" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12" y2="3"></line>
          <line x1="20" y1="21" x2="20" y2="16"></line>
          <line x1="20" y1="12" x2="20" y2="3"></line>
          <line x1="1" y1="14" x2="7" y2="14"></line>
          <line x1="9" y1="8" x2="15" y2="8"></line>
          <line x1="17" y1="16" x2="23" y2="16"></line>
        </svg>
        <span>${spec}</span>
      </li>
    `).join('');

    // Casing pills
    modalCasings.innerHTML = product.casingOptions.map(casing => `
      <span class="casing-pill highlight">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        ${casing}
      </span>
    `).join('');

    // WhatsApp Order Button
    const waUrl = createWhatsAppUrl(product.waMessage);
    modalWaBtn.href = waUrl;
    modalWaBtn.setAttribute('data-product', product.id);

    // Show modal & prevent background scrolling
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Bind "Lihat Detail" buttons
  const detailButtons = document.querySelectorAll('[data-action="view-detail"]');
  detailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productId = btn.getAttribute('data-product-id');
      openProductModal(productId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProductModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeProductModal();
      }
    });
  }

  // Keyboard accessibility: ESC key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeProductModal();
    }
  });

  // --- WHATSAPP DYNAMIC ATTR ENCODING ---
  const waButtons = document.querySelectorAll('[data-wa-type]');
  waButtons.forEach(btn => {
    const type = btn.getAttribute('data-wa-type');
    let message = '';

    if (PRODUCTS_DATA[type]) {
      message = PRODUCTS_DATA[type].waMessage;
    } else if (type === 'general') {
      message = 'Halo Admin TemuRakit, saya ingin bertanya seputar produk panel LED.';
    } else if (type === 'custom-consultation') {
      message = 'Halo Admin TemuRakit, saya tertarik untuk memesan Panel LED Custom. Saya ingin berkonsultasi mengenai desain dan spesifikasi yang bisa disesuaikan.';
    }

    if (message) {
      btn.href = createWhatsAppUrl(message);
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
    }
  });

  // --- BACK TO TOP BUTTON ---
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 350) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- SCROLL REVEAL ANIMATIONS (IntersectionObserver) ---
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('active'));
  }
});
