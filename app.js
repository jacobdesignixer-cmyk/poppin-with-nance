/* ==========================================================================
   Poppin With Nance — Interactive E-Commerce & Balloon Animations
   ========================================================================== */

const PALETTES = [
  { name: 'Signature Pop', colors: ['#f40088', '#00a6f4', '#66c800', '#ff9a00'] },
  { name: 'Blush & Gold', colors: ['#ff9ed2', '#ffd6e7', '#fff5f8', '#d4a64a'] },
  { name: 'Sky & Mint', colors: ['#00a6f4', '#7ce0ff', '#009c99', '#e6fffd'] },
  { name: 'Custom Theme', colors: ['#5a1572', '#f40088', '#ffffff', '#ff9a00'] }
];

const PRODUCTS = [
  {
    id: 'org-rainbow-garland',
    title: 'Poppin’ Organic Garland Arch',
    category: 'garlands',
    categoryLabel: 'Garlands & Arches',
    price: 195,
    image: 'assets/product-garland.jpg',
    badge: 'Bestseller',
    badgeClass: 'hot',
    desc: 'Lush layered organic balloon garland with custom foil accents—perfect behind cake tables, photo booths & entryways.',
    tiers: [
      { label: '8ft Standard', add: 0 },
      { label: '12ft Statement', add: 65 },
      { label: '16ft Deluxe', add: 130 }
    ]
  },
  {
    id: 'bloom-flower-bouquet',
    title: 'Sculpted Balloon Flower Bouquet',
    category: 'bouquets',
    categoryLabel: 'Bouquets & Flowers',
    price: 68,
    image: 'assets/product-flower-bouquet.jpg',
    badge: 'Trending',
    badgeClass: 'new',
    desc: 'Hand-twisted glossy balloon tulips & daisies wrapped with a satin bow—lasts way longer than fresh flowers!',
    tiers: [
      { label: 'Mini (9 stems)', add: 0 },
      { label: 'Classic (15 stems)', add: 22 },
      { label: 'Grand (21 stems)', add: 42 }
    ]
  },
  {
    id: 'grab-go-bundle',
    title: 'Grab ’n’ Go Helium Bundle',
    category: 'grabngo',
    categoryLabel: 'Grab ’n’ Go',
    price: 55,
    image: 'assets/product-helium-bundle.jpg',
    badge: 'Easy Pickup',
    badgeClass: '',
    desc: 'Ready-to-gift helium bunch with glossy heart foil, confetti bubble & chrome latex balloons tied on a chic weight.',
    tiers: [
      { label: '7-Balloon Bunch', add: 0 },
      { label: '12-Balloon Deluxe', add: 28 },
      { label: 'Room Fill (25+)', add: 70 }
    ]
  },
  {
    id: 'baby-bridal-arch',
    title: 'Luxe Baby & Bridal Arch Setup',
    category: 'garlands',
    categoryLabel: 'Garlands & Arches',
    price: 265,
    image: 'assets/product-event-arch.jpg',
    badge: 'Fan Favorite',
    badgeClass: '',
    desc: 'Dreamy pearl, blush, sky & champagne organic columns flanking a sleek round pedestal for showers and milestones.',
    tiers: [
      { label: 'Arch + 1 Column', add: 0 },
      { label: 'Full Backdrop Set', add: 85 },
      { label: 'Add Floral Sprigs', add: 55 }
    ]
  },
  {
    id: 'heart-surprise-bouquet',
    title: 'Giant Heart Surprise Cluster',
    category: 'bouquets',
    categoryLabel: 'Bouquets & Flowers',
    price: 95,
    image: 'assets/product-heart-surprise.jpg',
    badge: 'Gift Ready',
    badgeClass: 'hot',
    desc: 'Oversized glossy pink heart foils, iridescent bubble orbs & confetti sparkles for birthdays, anniversaries & love notes.',
    tiers: [
      { label: 'Single Statement', add: 0 },
      { label: 'Double Heart Trio', add: 40 },
      { label: 'Add Custom Name', add: 20 }
    ]
  },
  {
    id: 'party-rental-suite',
    title: 'Tent, Tables & Linen Rental Suite',
    category: 'rentals',
    categoryLabel: 'Event Rentals',
    price: 299,
    image: 'assets/product-rentals.jpg',
    badge: 'Rental',
    badgeClass: 'new',
    desc: 'Event-ready canopy tent, crisp white linens, gold charger plates, tables & chairs—styled seamlessly with your balloons.',
    tiers: [
      { label: 'Up to 20 Guests', add: 0 },
      { label: 'Up to 40 Guests', add: 150 },
      { label: 'Up to 60 Guests', add: 290 }
    ]
  },
  {
    id: 'pkg-grab-pop',
    title: 'Grab ’n’ Go Pop Package',
    category: 'packages',
    categoryLabel: 'Packages',
    price: 85,
    image: 'assets/product-helium-bundle.jpg',
    badge: 'Bundle Deal',
    badgeClass: '',
    desc: 'Pre-made 6ft organic garland OR bouquet in up to 3 custom colors with hanging kit for easy Nanuet/Garnerville pickup.',
    tiers: [
      { label: 'Standard Bundle', add: 0 },
      { label: '+ Mini Bouquet', add: 35 }
    ]
  },
  {
    id: 'pkg-signature',
    title: 'Signature Poppin’ Package',
    category: 'packages',
    categoryLabel: 'Packages',
    price: 245,
    image: 'assets/product-garland.jpg',
    badge: 'Most Popular',
    badgeClass: 'hot',
    desc: '12ft custom organic garland, foil heart/orb accents & full local delivery and installation.',
    tiers: [
      { label: 'Signature Setup', add: 0 },
      { label: '+ Shimmer Wall', add: 120 }
    ]
  },
  {
    id: 'pkg-grand-event',
    title: 'Grand Event & Rentals Package',
    category: 'packages',
    categoryLabel: 'Packages',
    price: 495,
    image: 'assets/product-rentals.jpg',
    badge: 'All-In-One',
    badgeClass: 'new',
    desc: 'Custom backdrop arch, dual balloon columns, pedestal stands & rental add-ons with complete setup & breakdown.',
    tiers: [
      { label: 'Full Event Bundle', add: 0 },
      { label: '+ Tent & Linens', add: 220 }
    ]
  }
];

/* State */
let activeCategory = 'all';
let searchQuery = '';
let cart = JSON.parse(localStorage.getItem('pwn_cart') || '[]');
let promoApplied = false;
let currentProduct = null;
let selectedPalette = PALETTES[0].name;
let selectedTierIndex = 0;

/* DOM */
const productsGrid = document.getElementById('productsGrid');
const filterPills = document.getElementById('filterPills');
const searchInput = document.getElementById('searchInput');
const productModal = document.getElementById('productModal');
const cartDrawer = document.getElementById('cartDrawer');
const mobileDrawer = document.getElementById('mobileDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const cartCountEl = document.getElementById('cartCount');
const toastEl = document.getElementById('toast');

/* Utilities */
function money(num) {
  return '$' + num.toFixed(2).replace(/\.00$/, '');
}

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function saveCart() {
  localStorage.setItem('pwn_cart', JSON.stringify(cart));
}

function confettiBurst(x, y, count = 18) {
  const colors = ['#f40088', '#00a6f4', '#66c800', '#ff9a00', '#009c99', '#ffe370'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 48 + Math.random() * 78;
    piece.style.left = `${x}px`;
    piece.style.top = `${y}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    piece.style.setProperty('--dy', `${Math.sin(angle) * dist + 25}px`);
    piece.style.setProperty('--rot', `${Math.random() * 540 - 270}deg`);
    if (i % 3 === 0) piece.style.borderRadius = '50%';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 950);
  }
}

/* ==========================================================================
   Floating Poppable Balloons Generator
   ========================================================================== */
function createBalloonSVG(color, isHeart) {
  if (isHeart) {
    return `<svg viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 96 C40 82, 43 74, 38 66" stroke="rgba(255,255,255,0.72)" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M40 67 C18 52, 6 38, 6 24 C6 12, 16 4, 27 4 C33 4, 38 8, 40 13 C42 8, 47 4, 53 4 C64 4, 74 12, 74 24 C74 38, 62 52, 40 67 Z" fill="${color}"/>
      <ellipse cx="23" cy="21" rx="6" ry="10" transform="rotate(-28 23 21)" fill="rgba(255,255,255,0.42)"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 70 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M35 98 C33 84, 39 76, 35 66" stroke="rgba(255,255,255,0.72)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M31 64 L39 64 L35 69 Z" fill="${color}"/>
    <ellipse cx="35" cy="34" rx="28" ry="31" fill="${color}"/>
    <ellipse cx="24" cy="21" rx="6.5" ry="12" transform="rotate(24 24 21)" fill="rgba(255,255,255,0.42)"/>
  </svg>`;
}

function spawnFloatingBalloons() {
  const sky = document.getElementById('balloonSky');
  if (!sky || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const specs = [
    { left: '4%', size: 54, color: '#f40088', heart: true, dur: 19, delay: 0, sway: 24 },
    { left: '16%', size: 46, color: '#00a6f4', heart: false, dur: 22, delay: -6, sway: -20 },
    { left: '29%', size: 42, color: '#ff9a00', heart: false, dur: 24, delay: -12, sway: 26 },
    { left: '48%', size: 38, color: '#66c800', heart: false, dur: 26, delay: -4, sway: -18 },
    { left: '72%', size: 48, color: '#00a6f4', heart: false, dur: 21, delay: -10, sway: 22 },
    { left: '86%', size: 56, color: '#f40088', heart: true, dur: 18, delay: -3, sway: -26 },
    { left: '93%', size: 44, color: '#ff9a00', heart: false, dur: 23, delay: -14, sway: -16 },
    { left: '61%', size: 40, color: '#009c99', heart: false, dur: 25, delay: -8, sway: 20 }
  ];

  specs.forEach((s) => {
    const el = document.createElement('div');
    el.className = 'floating-balloon';
    el.style.left = s.left;
    el.style.setProperty('--b-size', `${s.size}px`);
    el.style.setProperty('--b-dur', `${s.dur}s`);
    el.style.setProperty('--b-delay', `${s.delay}s`);
    el.style.setProperty('--b-sway', `${s.sway}px`);
    el.style.setProperty('--b-opacity', s.size > 48 ? '0.82' : '0.68');
    el.innerHTML = createBalloonSVG(s.color, s.heart);
    el.title = 'Pop me!';

    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (el.classList.contains('popped')) return;
      el.classList.add('popped');
      confettiBurst(e.clientX, e.clientY, 16);
      showToast('POP! 🎉 Making every occasion poppin!');
      setTimeout(() => {
        el.classList.remove('popped');
      }, 4200);
    });

    sky.appendChild(el);
  });
}

/* ==========================================================================
   Scroll Reveal Observer (Side-entry animations)
   ========================================================================== */
function initScrollReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Catalog Rendering & Filtering
   ========================================================================== */
function renderProducts() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchQuery = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (!filtered.length) {
    productsGrid.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 2rem; margin: 0 0 0.5rem;">🎈</p>
        <h3 style="margin: 0 0 0.4rem;">No balloons matched "${searchQuery}"</h3>
        <p style="margin: 0 0 1rem; color: var(--ink-soft);">Try another keyword or clear filters to see everything we offer.</p>
        <button type="button" class="btn btn-primary btn-sm" id="resetFilterBtn">Show All Items</button>
      </div>`;
    document.getElementById('resetFilterBtn')?.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      searchInput.value = '';
      syncFilterPills();
      renderProducts();
    });
    return;
  }

  productsGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-media" data-open-id="${p.id}">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          ${p.badge ? `<span class="product-tag ${p.badgeClass}">${p.badge}</span>` : ''}
          <button type="button" class="quick-view-fab" data-open-id="${p.id}">Customize ✨</button>
        </div>
        <div class="product-body">
          <span class="product-cat-label">${p.categoryLabel}</span>
          <h3 class="product-title">${p.title}</h3>
          <p class="product-excerpt">${p.desc}</p>
          <div class="swatch-row" aria-label="Color options">
            ${PALETTES[0].colors.map((c) => `<span class="swatch-dot" style="background:${c}"></span>`).join('')}
            <span class="swatch-more">+ Custom colors</span>
          </div>
          <div class="product-footer">
            <div class="product-price">
              <small>Starting at</small>
              <strong>${money(p.price)}</strong>
            </div>
            <button type="button" class="add-btn" data-quick-add="${p.id}">+ Add</button>
          </div>
        </div>
      </article>`
    )
    .join('');

  productsGrid.querySelectorAll('[data-open-id]').forEach((btn) => {
    btn.addEventListener('click', () => openCustomizeModal(btn.dataset.openId));
  });

  productsGrid.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const p = PRODUCTS.find((item) => item.id === btn.dataset.quickAdd);
      if (!p) return;
      addToCart({
        key: `${p.id}|Signature Pop|${p.tiers[0].label}|Nanuet Pickup (Free)`,
        id: p.id,
        title: p.title,
        image: p.image,
        price: p.price,
        palette: 'Signature Pop',
        tier: p.tiers[0].label,
        fulfillment: 'Nanuet Pickup (Free)',
        deliveryFee: 0,
        note: '',
        qty: 1
      });
      const r = e.currentTarget.getBoundingClientRect();
      confettiBurst(r.left + r.width / 2, r.top + r.height / 2, 12);
    });
  });
}

function syncFilterPills() {
  filterPills.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.cat === activeCategory);
  });
}

/* ==========================================================================
   Quick-View / Customize Modal
   ========================================================================== */
function openCustomizeModal(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;
  currentProduct = p;
  selectedPalette = PALETTES[0].name;
  selectedTierIndex = 0;

  document.getElementById('modalImg').src = p.image;
  document.getElementById('modalImg').alt = p.title;
  document.getElementById('modalCat').textContent = p.categoryLabel;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('customNoteInput').value = '';

  const paletteWrap = document.getElementById('paletteOptions');
  paletteWrap.innerHTML = PALETTES.map(
    (pal, i) => `
      <button type="button" class="choice-chip ${i === 0 ? 'selected' : ''}" data-pal="${pal.name}">
        ${pal.name}
      </button>`
  ).join('');

  paletteWrap.querySelectorAll('[data-pal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPalette = btn.dataset.pal;
      paletteWrap.querySelectorAll('.choice-chip').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  const tierWrap = document.getElementById('tierOptions');
  tierWrap.innerHTML = p.tiers
    .map(
      (t, i) => `
      <button type="button" class="choice-chip ${i === 0 ? 'selected' : ''}" data-tier="${i}">
        ${t.label}${t.add ? ` (+$${t.add})` : ''}
      </button>`
    )
    .join('');

  tierWrap.querySelectorAll('[data-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTierIndex = Number(btn.dataset.tier);
      tierWrap.querySelectorAll('.choice-chip').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      updateModalPrice();
    });
  });

  updateModalPrice();
  productModal.showModal();
}

function updateModalPrice() {
  if (!currentProduct) return;
  const tier = currentProduct.tiers[selectedTierIndex];
  document.getElementById('modalPrice').textContent = money(currentProduct.price + tier.add);
}

/* ==========================================================================
   Cart Logic & Slide-Over Drawer
   ========================================================================== */
function addToCart(entry) {
  const existing = cart.find((i) => i.key === entry.key);
  if (existing) {
    existing.qty += entry.qty;
  } else {
    cart.push(entry);
  }
  saveCart();
  updateCartUI(true);
  showToast(`Added "${entry.title}" to your bag! 🎈`);
}

function getDeliveryFee() {
  let fee = 0;
  cart.forEach((item) => {
    if (item.deliveryFee > fee) fee = item.deliveryFee;
  });
  return fee;
}

function updateCartUI(bump = false) {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCountEl.textContent = count;
  if (bump) {
    cartCountEl.classList.remove('bump');
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('bump');
  }

  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');

  if (!cart.length) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem;">
        <p style="font-size: 2.8rem; margin: 0 0 0.6rem;">🎈</p>
        <h4 style="font-family: var(--font-display); font-size: 1.25rem; margin: 0 0 0.4rem;">Your bag is floating empty!</h4>
        <p style="color: var(--ink-soft); font-size: 0.9rem; margin: 0 0 1.25rem;">Add garlands, flower bouquets, Grab ’n’ Go bundles or rentals to get started.</p>
        <button type="button" class="btn btn-primary btn-sm" id="shopFromCartBtn">Start Shopping</button>
      </div>`;
    footer.style.display = 'none';
    document.getElementById('shopFromCartBtn')?.addEventListener('click', () => {
      closeDrawers();
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  footer.style.display = 'block';
  container.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="cart-item-info">
          <h4>${item.title}</h4>
          <div class="cart-item-meta">${item.palette} • ${item.tier}<br>${item.fulfillment}${item.date ? ` • ${item.date}` : ''}</div>
          <div class="cart-item-controls">
            <div class="qty-stepper">
              <button type="button" data-qty-idx="${idx}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-idx="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <strong>${money(item.price * item.qty)}</strong>
            <button type="button" class="remove-btn" data-remove-idx="${idx}">Remove</button>
          </div>
        </div>
      </div>`
    )
    .join('');

  container.querySelectorAll('[data-qty-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.qtyIdx);
      const delta = Number(btn.dataset.delta);
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      saveCart();
      updateCartUI();
    });
  });

  container.querySelectorAll('[data-remove-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cart.splice(Number(btn.dataset.removeIdx), 1);
      saveCart();
      updateCartUI();
    });
  });

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const delivery = getDeliveryFee();
  const total = subtotal - discount + delivery;

  document.getElementById('subtotalText').textContent = money(subtotal);
  document.getElementById('discountRow').style.display = promoApplied ? 'flex' : 'none';
  document.getElementById('discountText').textContent = '-' + money(discount);
  document.getElementById('deliveryText').textContent = delivery ? money(delivery) : 'Free';
  document.getElementById('totalText').textContent = money(total);
}

function openCart() {
  closeDrawers();
  cartDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
}

function openMobileMenu() {
  closeDrawers();
  mobileDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
}

function closeDrawers() {
  cartDrawer.classList.remove('open');
  mobileDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  spawnFloatingBalloons();
  initScrollReveals();
  renderProducts();
  updateCartUI();

  // Category filter pills
  filterPills.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCategory = pill.dataset.cat;
      syncFilterPills();
      renderProducts();
    });
  });

  // Quick category cards & links
  document.querySelectorAll('[data-quick-cat], [data-jump-cat]').forEach((el) => {
    el.addEventListener('click', () => {
      activeCategory = el.dataset.quickCat || el.dataset.jumpCat;
      syncFilterPills();
      renderProducts();
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Live search
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  // Package buttons
  document.querySelectorAll('[data-add-pkg]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const p = PRODUCTS.find((item) => item.id === btn.dataset.addPkg);
      if (!p) return;
      addToCart({
        key: `${p.id}|Signature Pop|${p.tiers[0].label}|Nanuet Pickup (Free)`,
        id: p.id,
        title: p.title,
        image: p.image,
        price: p.price,
        palette: 'Signature Pop',
        tier: p.tiers[0].label,
        fulfillment: 'Nanuet Pickup (Free)',
        deliveryFee: 0,
        note: '',
        qty: 1
      });
      const r = e.currentTarget.getBoundingClientRect();
      confettiBurst(r.left + r.width / 2, r.top, 20);
      openCart();
    });
  });

  // Modal controls
  document.getElementById('closeModalBtn').addEventListener('click', () => productModal.close());
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) productModal.close();
  });

  document.getElementById('customizeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!currentProduct) return;
    const tier = currentProduct.tiers[selectedTierIndex];
    const fulfillment = document.getElementById('fulfillmentSelect').value;
    const deliveryFee = fulfillment.includes('$55') ? 55 : fulfillment.includes('$35') ? 35 : 0;
    const date = document.getElementById('eventDateInput').value;
    const note = document.getElementById('customNoteInput').value.trim();

    addToCart({
      key: `${currentProduct.id}|${selectedPalette}|${tier.label}|${fulfillment}|${date}`,
      id: currentProduct.id,
      title: currentProduct.title,
      image: currentProduct.image,
      price: currentProduct.price + tier.add,
      palette: selectedPalette,
      tier: tier.label,
      fulfillment,
      deliveryFee,
      date,
      note,
      qty: 1
    });

    productModal.close();
    openCart();
  });

  // Drawers
  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeDrawers);
  document.getElementById('openMenuBtn').addEventListener('click', openMobileMenu);
  document.getElementById('closeMenuBtn').addEventListener('click', closeDrawers);
  drawerBackdrop.addEventListener('click', closeDrawers);
  mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawers));

  // Promo code
  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'POPPIN10') {
      promoApplied = true;
      updateCartUI();
      showToast('Code POPPIN10 applied! 10% off unlocked 🎉');
    } else {
      showToast('Try promo code POPPIN10 for 10% off!');
    }
  });

  // Checkout confirmation
  document.getElementById('checkoutBtn').addEventListener('click', (e) => {
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const total = subtotal - (promoApplied ? subtotal * 0.1 : 0) + getDeliveryFee();
    const r = e.currentTarget.getBoundingClientRect();
    confettiBurst(r.left + r.width / 2, r.top, 28);

    const container = document.getElementById('cartItemsContainer');
    container.innerHTML = `
      <div style="text-align: center; padding: 2.5rem 1rem;">
        <p style="font-size: 3.2rem; margin: 0 0 0.5rem;">🎉</p>
        <h3 style="font-family: var(--font-display); color: var(--pink); margin: 0 0 0.5rem;">Booking Request Ready!</h3>
        <p style="font-size: 0.92rem; color: var(--ink-soft); margin: 0 0 1.2rem;">
          Estimated total: <strong>${money(total)}</strong><br><br>
          This is a storefront preview. To confirm your date with Nancy, call <strong>(845) 303-2142</strong>, email <strong>info@poppinwithnance.design</strong>, or DM <strong>@poppinwithnance</strong>.
        </p>
        <a href="tel:8453032142" class="btn btn-primary btn-sm" style="margin-bottom: 0.6rem; width: 100%;">Call Nancy (845) 303-2142</a>
        <a href="https://www.instagram.com/poppinwithnance" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm" style="width: 100%;">DM @poppinwithnance</a>
      </div>`;
    document.getElementById('cartFooter').style.display = 'none';
    cart = [];
    promoApplied = false;
    saveCart();
    cartCountEl.textContent = '0';
  });

  // Newsletter
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Welcome to the Poppin’ List! Use POPPIN10 for 10% off 🎈');
    e.target.reset();
  });
});
