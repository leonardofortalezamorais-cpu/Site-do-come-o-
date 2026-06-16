let currentUser  = null;
let cart         = [];
let favorites    = [];
let orders       = [];
let currentProduct = null;
let currentQty   = 1;
let currentPayment = 'pix';
let currentPage  = 'home';
let visibleCount = 8;
let bannerIndex  = 0;
let bannerTimer  = null;
let catalogProducts = [];
let searchQuery  = '';
let selectedCat  = 'all';

const PRODUCTS = [
  { id:1, name:'Notebook Gamer UltraBook Pro 15"', category:'Eletrônicos', price:4299, oldPrice:5999, discount:28, rating:4.8, reviews:1240, img:'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400', description:'Processador Intel Core i7, 16GB RAM, SSD 512GB, Placa de vídeo RTX 4060. Performance para jogos e trabalho pesado.', deal:true, featured:true },
  { id:2, name:'Smartphone Samsung Galaxy S24 Ultra', category:'Eletrônicos', price:6499, oldPrice:7999, discount:19, rating:4.9, reviews:3400, img:'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Tela Dynamic AMOLED 6.8", câmera 200MP, S Pen inclusa, bateria 5000mAh.', deal:true, featured:true },
  { id:3, name:'Headphone Sony WH-1000XM5', category:'Eletrônicos', price:1699, oldPrice:2299, discount:26, rating:4.7, reviews:890, img:'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Cancelamento de ruído líder da indústria, 30h de bateria, conexão multipoint.', deal:false, featured:true },
  { id:4, name:'Smart TV LG OLED 55" 4K', category:'Eletrônicos', price:5299, oldPrice:6999, discount:24, rating:4.8, reviews:567, img:'https://images.pexels.com/photos/6976103/pexels-photo-6976103.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Painel OLED, resolução 4K UHD, webOS, Dolby Vision, Dolby Atmos.', deal:true, featured:false },
  { id:5, name:'Tablet iPad 10ª geração', category:'Eletrônicos', price:3499, oldPrice:4199, discount:17, rating:4.6, reviews:720, img:'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Chip A14 Bionic, tela Liquid Retina 10.9", Wi-Fi 6, 256GB.', deal:false, featured:true },
  { id:6, name:'Console PlayStation 5 + 2 Controles', category:'Games', price:4299, oldPrice:4999, discount:14, rating:4.9, reviews:2100, img:'https://images.pexels.com/photos/12719733/pexels-photo-12719733.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Disco de estado sólido ultrarrápido, ray-tracing, 4K nativo, DualSense incluído.', deal:false, featured:true },
  // Moda
  { id:7, name:'Tênis Nike Air Max 270 Masculino', category:'Moda', price:589, oldPrice:799, discount:26, rating:4.7, reviews:2300, img:'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Amortecimento Air Max no calcanhar, cabedal em mesh respirável, disponível em várias cores.', deal:true, featured:true },
  { id:8, name:'Bolsa Feminina Couro Premium', category:'Moda', price:299, oldPrice:499, discount:40, rating:4.5, reviews:445, img:'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Couro genuíno, forro interno, alça ajustável, compartimentos organizados.', deal:true, featured:false },
  { id:9, name:'Jaqueta Corta-Vento Adidas Running', category:'Moda', price:249, oldPrice:349, discount:29, rating:4.6, reviews:312, img:'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Tecido leve e impermeável, capuz ajustável, bolsos laterais com zíper.', deal:false, featured:true },
  { id:10, name:'Óculos de Sol Ray-Ban Aviador', category:'Moda', price:649, oldPrice:899, discount:28, rating:4.8, reviews:780, img:'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Armação de metal, lentes polarizadas UV400, clássico e atemporal.', deal:false, featured:false },
  // Casa
  { id:11, name:'Sofá 3 Lugares Veludo Premium', category:'Casa', price:2199, oldPrice:2999, discount:27, rating:4.6, reviews:340, img:'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Tecido veludo macio, estrutura em madeira maciça, pés de metal, fácil limpeza.', deal:true, featured:true },
  { id:12, name:'Cafeteira Expresso Nespresso Vertuo', category:'Casa', price:799, oldPrice:1099, discount:27, rating:4.7, reviews:1100, img:'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Tecnologia Centrifusion, 5 tamanhos de xícara, capsulas variadas, silenciosa.', deal:true, featured:false },
  { id:13, name:'Kit Panelas Tramontina 5 Peças Inox', category:'Casa', price:649, oldPrice:899, discount:28, rating:4.8, reviews:2200, img:'https://images.pexels.com/photos/5779167/pexels-photo-5779167.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Aço inoxidável 18/10, fundo triplo, cabo ergonômico, compatível com indução.', deal:false, featured:true },
  { id:14, name:'Luminária de Mesa LED Articulada', category:'Casa', price:189, oldPrice:259, discount:27, rating:4.5, reviews:560, img:'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Luz LED 10W, temperatura de cor ajustável, USB de carregamento, braço articulado.', deal:false, featured:false },
  // Esportes
  { id:15, name:'Bicicleta Mountain Bike Caloi 29"', category:'Esportes', price:1899, oldPrice:2499, discount:24, rating:4.7, reviews:430, img:'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Aro 29, câmbio Shimano 21 velocidades, freio a disco, quadro em alumínio.', deal:true, featured:true },
  { id:16, name:'Esteira Elétrica Dobrável 12km/h', category:'Esportes', price:2299, oldPrice:2999, discount:23, rating:4.5, reviews:287, img:'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Velocidade 1-12km/h, inclinação elétrica, monitor cardíaco, dobrável para guardar.', deal:false, featured:true },
  // Beleza
  { id:17, name:'Kit Skincare Facial Completo La Roche', category:'Beleza', price:299, oldPrice:429, discount:30, rating:4.8, reviews:1800, img:'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Sérum vitamina C, hidratante FPS 50, tônico facial, mousse de limpeza.', deal:true, featured:false },
  { id:18, name:'Perfume Importado Chanel Nº5 100ml', category:'Beleza', price:899, oldPrice:1199, discount:25, rating:4.9, reviews:3200, img:'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Fragrância floral-aldeídica, Eau de Parfum, 100ml, clássico e sofisticado.', deal:false, featured:true },
  // Livros
  { id:19, name:'Box Harry Potter — Edição Especial', category:'Livros', price:189, oldPrice:249, discount:24, rating:4.9, reviews:5600, img:'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=400', description:'7 volumes da saga, capa dura, ilustrações exclusivas, box colecionador.', deal:true, featured:true },
  { id:20, name:'Curso Python + Data Science (livro)', category:'Livros', price:79, oldPrice:119, discount:34, rating:4.7, reviews:920, img:'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Do básico ao avançado, projetos práticos, machine learning, pandas, matplotlib.', deal:false, featured:false },
  // Alimentos
  { id:21, name:'Cesta Gourmet Premium 15 itens', category:'Alimentos', price:219, oldPrice:299, discount:27, rating:4.6, reviews:340, img:'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Azeite premium, queijos importados, embutidos finos, chocolates belgas, vinagre balsâmico.', deal:true, featured:false },
  // Bebês
  { id:22, name:'Carrinho de Bebê 3 em 1 Maxi-Cosi', category:'Bebês', price:1899, oldPrice:2499, discount:24, rating:4.8, reviews:450, img:'https://images.pexels.com/photos/35537/child-children-girl-happy.jpg?auto=compress&cs=tinysrgb&w=400', description:'Sistema travel system, bebê conforto incluso, moisés, estrutura em alumínio leve.', deal:false, featured:false },
  // Pets
  { id:23, name:'Ração Premium Golden para Cães 15kg', category:'Pets', price:189, oldPrice:249, discount:24, rating:4.7, reviews:1200, img:'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Fórmula completa, frango como 1° ingrediente, sem corantes, para cães adultos.', deal:true, featured:false },
  // Games
  { id:24, name:'Cadeira Gamer X-Rocker Pro RGB', category:'Games', price:1299, oldPrice:1799, discount:28, rating:4.6, reviews:670, img:'https://images.pexels.com/photos/7915437/pexels-photo-7915437.jpeg?auto=compress&cs=tinysrgb&w=400', description:'Suporte lombar e cervical, iluminação RGB, reclinável 180°, couro PU premium.', deal:false, featured:true },
];
(function initSplash() {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * 1920,
      y: Math.random() * 1080,
      r: Math.random() * 2.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      a: Math.random(),
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,140,0,${p.a * 0.6})`;
      ctx.fill();
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  // Loader progress
  let pct = 0;
  const fill = document.querySelector('.loader-fill');
  const pctEl = document.getElementById('loader-pct');
  const iv = setInterval(() => {
    pct += Math.random() * 18;
    if (pct >= 100) { pct = 100; clearInterval(iv); }
    fill.style.width = pct + '%';
    pctEl.textContent = Math.floor(pct) + '%';
    if (pct === 100) setTimeout(launchSite, 400);
  }, 120);
})();

function launchSite() {
  const splash = document.getElementById('splash-screen');
  const site   = document.getElementById('site-wrapper');
  splash.classList.add('fade-out');
  site.classList.remove('hidden');
  setTimeout(() => {
    site.classList.add('visible');
    splash.style.display = 'none';
    loadState();
    initBanners();
    renderDeals();
    renderFeatured();
    renderAllProducts();
    initCountdown();
  }, 700);
}

function loadState() {
  cart      = JSON.parse(localStorage.getItem('nm_cart')      || '[]');
  favorites = JSON.parse(localStorage.getItem('nm_favorites') || '[]');
  orders    = JSON.parse(localStorage.getItem('nm_orders')    || '[]');
  const saved = localStorage.getItem('nm_user');
  if (saved) { currentUser = JSON.parse(saved); updateUserUI(); }
  updateBadges();
}
function saveState() {
  localStorage.setItem('nm_cart',      JSON.stringify(cart));
  localStorage.setItem('nm_favorites', JSON.stringify(favorites));
  localStorage.setItem('nm_orders',    JSON.stringify(orders));
}
function saveUser(u) {
  currentUser = u;
  localStorage.setItem('nm_user', JSON.stringify(u));
}
function updateUserUI() {
  document.getElementById('user-label').textContent = currentUser ? currentUser.name.split(' ')[0] : 'Entrar';
  if (currentUser) {
    document.getElementById('account-name-display').textContent = currentUser.name;
    document.getElementById('account-email-display').textContent = currentUser.email;
    const nameIn = document.getElementById('acc-name');
    const emailIn = document.getElementById('acc-email');
    if (nameIn) nameIn.value = currentUser.name;
    if (emailIn) emailIn.value = currentUser.email;
  }
}
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (!target) return;
  target.classList.add('active');
  currentPage = name;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (name === 'cart')      renderCart();
  if (name === 'checkout')  renderCheckout();
  if (name === 'favorites') renderFavorites();
  if (name === 'orders')    renderOrders();
  if (name === 'account')   updateUserUI();
}
function initBanners() {
  const slides = document.querySelectorAll('.banner-slide');
  const dotsEl = document.getElementById('banner-dots');
  dotsEl.innerHTML = '';
  slides.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'banner-dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goToSlide(i);
    dotsEl.appendChild(d);
  });
  document.getElementById('banner-prev').onclick = () => { goToSlide(bannerIndex - 1); };
  document.getElementById('banner-next').onclick = () => { goToSlide(bannerIndex + 1); };
  startAutoSlide();
}
function goToSlide(n) {
  const slides = document.querySelectorAll('.banner-slide');
  bannerIndex = (n + slides.length) % slides.length;
  document.getElementById('banner-track').style.transform = `translateX(-${bannerIndex * 100}%)`;
  document.querySelectorAll('.banner-dot').forEach((d, i) =>
    d.classList.toggle('active', i === bannerIndex));
  resetAutoSlide();
}
function startAutoSlide() {
  bannerTimer = setInterval(() => goToSlide(bannerIndex + 1), 5000);
}
function resetAutoSlide() {
  clearInterval(bannerTimer);
  startAutoSlide();
}
function initCountdown() {
  const end = new Date();
  end.setHours(23, 59, 59, 0);
  function tick() {
    const now  = new Date();
    const diff = end - now;
    if (diff <= 0) { document.getElementById('countdown').textContent = '00:00:00'; return; }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('countdown').textContent =
      `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }
  tick();
  setInterval(tick, 1000);
}

function buildCard(p) {
  const isFav = favorites.includes(p.id);
  const pixPrice = (p.price * 0.95).toFixed(2).replace('.',',');
  return `
    <div class="product-card" onclick="openProduct(${p.id})">
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        ${p.deal ? '<span class="card-badge deal">⚡ Oferta</span>' : ''}
        <button class="card-fav-btn ${isFav ? 'active' : ''}"
          onclick="event.stopPropagation(); toggleFav(${p.id}, this)">
          <i class="fa${isFav ? 's' : 'r'} fa-heart"></i>
        </button>
      </div>
      <div class="card-body">
        <div class="card-cat">${p.category}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-stars">${stars(p.rating)} <span>(${p.reviews.toLocaleString('pt-BR')})</span></div>
        <div class="card-price-block">
          <span class="card-old-price">R$ ${p.oldPrice.toLocaleString('pt-BR')}</span>
          <span class="card-price">R$ ${p.price.toLocaleString('pt-BR')}</span>
          <span class="card-discount">-${p.discount}%</span>
        </div>
        <div class="card-pix"><i class="fas fa-qrcode"></i> R$ ${pixPrice} no PIX</div>
        <button class="card-add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">
          <i class="fas fa-cart-plus"></i> Adicionar
        </button>
      </div>
    </div>`;
}
function stars(r) {
  let s = '';
  for (let i = 1; i <= 5; i++) s += i <= Math.round(r) ? '★' : '☆';
  return s + ` ${r}`;
}
function renderDeals() {
  const grid = document.getElementById('deals-grid');
  const deals = PRODUCTS.filter(p => p.deal).slice(0, 4);
  grid.innerHTML = deals.map(buildCard).join('');
}
function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  const feat = PRODUCTS.filter(p => p.featured).slice(0, 4);
  grid.innerHTML = feat.map(buildCard).join('');
}
function renderAllProducts() {
  const grid = document.getElementById('all-products-grid');
  const slice = PRODUCTS.slice(0, visibleCount);
  grid.innerHTML = slice.map(buildCard).join('');
  document.getElementById('load-more-btn').style.display =
    visibleCount >= PRODUCTS.length ? 'none' : 'inline-flex';
}
function loadMore() {
  visibleCount = Math.min(visibleCount + 8, PRODUCTS.length);
  renderAllProducts();
}
const searchInput = document.getElementById('search-input');
const suggestEl   = document.getElementById('search-suggestions');

searchInput.addEventListener('input', function () {
  const q = this.value.trim().toLowerCase();
  if (!q) { suggestEl.innerHTML = ''; return; }
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  ).slice(0, 6);
  if (!matches.length) { suggestEl.innerHTML = ''; return; }
  suggestEl.innerHTML = matches.map(p => `
    <div class="suggestion-item" onclick="openProduct(${p.id})">
      <i class="fas fa-search"></i>
      <span>${p.name}</span>
      <small style="margin-left:auto;color:#ff4f00;font-weight:700">R$ ${p.price.toLocaleString('pt-BR')}</small>
    </div>`).join('');
});

searchInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    const q = this.value.trim();
    if (q) { searchQuery = q; runSearch(q); suggestEl.innerHTML = ''; }
  }
});
document.getElementById('search-btn').addEventListener('click', function () {
  const q = searchInput.value.trim();
  if (q) { searchQuery = q; runSearch(q); suggestEl.innerHTML = ''; }
});
document.addEventListener('click', e => {
  if (!e.target.closest('.search-wrapper')) suggestEl.innerHTML = '';
});

function runSearch(q) {
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.category.toLowerCase().includes(q.toLowerCase()) ||
    p.description.toLowerCase().includes(q.toLowerCase())
  );
  openCatalog(results, `Resultados para "${q}"`);
}
function filterCategory(cat) {
  let results;
  if (cat === 'all') {
    results = [...PRODUCTS];
    openCatalog(results, 'Todos os Produtos');
  } else {
    results = PRODUCTS.filter(p => p.category === cat);
    openCatalog(results, cat);
  }
}
function openCatalog(products, title) {
  catalogProducts = [...products];
  document.getElementById('catalog-title').textContent = title + ` (${products.length})`;
  renderCatalog();
  buildCatFilters();
  showPage('catalog');
}
function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  const noR  = document.getElementById('no-results');
  if (!catalogProducts.length) {
    grid.innerHTML = '';
    noR.classList.remove('hidden');
  } else {
    noR.classList.add('hidden');
    grid.innerHTML = catalogProducts.map(buildCard).join('');
  }
}
function buildCatFilters() {
  const el = document.getElementById('cat-filter-options');
  const cats = ['all', ...new Set(PRODUCTS.map(p => p.category))];
  el.innerHTML = cats.map(c => `
    <label>
      <input type="radio" name="catFilter" value="${c}"
        ${c === 'all' ? 'checked' : ''}
        onchange="if(this.checked) { ${c === 'all' ? 'filterCategory(\'all\')' : `filterCategory('${c}')`} }"/>
      ${c === 'all' ? 'Todas' : c}
    </label>`).join('');
}
function filterByPrice(val) {
  document.getElementById('price-display').textContent = val;
  catalogProducts = PRODUCTS.filter(p => p.price <= val);
  renderCatalog();
}
function filterByRating(min) { /* simplified */ }
function sortProducts(val) {
  if (val === 'price-asc')  catalogProducts.sort((a,b) => a.price - b.price);
  if (val === 'price-desc') catalogProducts.sort((a,b) => b.price - a.price);
  if (val === 'rating')     catalogProducts.sort((a,b) => b.rating - a.rating);
  if (val === 'relevance')  catalogProducts.sort((a,b) => a.id - b.id);
  renderCatalog();
}

function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;
  currentQty = 1;

  document.getElementById('prod-cat').textContent = p.category;
  document.getElementById('prod-name').textContent = p.name;
  document.getElementById('prod-stars').innerHTML  = stars(p.rating) + ` — <span style="color:#666">${p.reviews.toLocaleString('pt-BR')} avaliações</span>`;
  document.getElementById('prod-price').textContent   = `R$ ${p.price.toLocaleString('pt-BR')}`;
  document.getElementById('prod-old-price').textContent = `R$ ${p.oldPrice.toLocaleString('pt-BR')}`;
  document.getElementById('prod-discount').textContent  = `-${p.discount}%`;
  document.getElementById('prod-description').textContent = p.description;
  document.getElementById('prod-installments').textContent =
    `Ou 12x de R$ ${(p.price/12).toFixed(2).replace('.',',')} sem juros no cartão`;

  const pixVal = (p.price * 0.95);
  document.getElementById('pix-value').textContent  = `R$ ${pixVal.toFixed(2).replace('.',',')}`;
  document.getElementById('pix-savings').textContent = `R$ ${(p.price - pixVal).toFixed(2).replace('.',',')}`;

  document.getElementById('prod-main-img').src = p.img;
  document.getElementById('qty-display').textContent = 1;

  const thumbs = document.getElementById('prod-thumbs');
  thumbs.innerHTML = [p.img, p.img, p.img].map((src, i) => `
    <div class="prod-thumb ${i===0?'active':''}" onclick="swapImg('${src}', this)">
      <img src="${src}" alt=""/>
    </div>`).join('');

  const favBtn = document.getElementById('btn-fav-prod');
  const isFav  = favorites.includes(p.id);
  favBtn.classList.toggle('active', isFav);
  favBtn.innerHTML = `<i class="${isFav?'fas':'far'} fa-heart"></i>`;

  const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  document.getElementById('related-grid').innerHTML = related.map(buildCard).join('');

  showPage('product');
}
function swapImg(src, el) {
  document.getElementById('prod-main-img').src = src;
  document.querySelectorAll('.prod-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}
function changeQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById('qty-display').textContent = currentQty;
}
function addCurrentToCart() {
  if (!currentProduct) return;
  addToCart(currentProduct.id, currentQty);
}
function buyNow() {
  if (!currentProduct) return;
  addToCart(currentProduct.id, currentQty);
  showPage('checkout');
}
function toggleFavProduct() {
  if (!currentProduct) return;
  toggleFav(currentProduct.id, null);
  const btn = document.getElementById('btn-fav-prod');
  const isFav = favorites.includes(currentProduct.id);
  btn.classList.toggle('active', isFav);
  btn.innerHTML = `<i class="${isFav?'fas':'far'} fa-heart"></i>`;
}
function addToCart(id, qty = 1) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  saveState();
  updateBadges();
  showToast(`✅ ${p.name.substring(0,30)}… adicionado!`, 'success');
}
function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  saveState(); updateBadges(); renderCart();
}
function changeCartQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveState(); renderCart();
}

function renderCart() {
  const list   = document.getElementById('cart-list');
  const empty  = document.getElementById('cart-empty');
  if (!cart.length) {
    list.innerHTML = ''; empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    list.innerHTML = cart.map(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <div class="cart-item-img"><img src="${p.img}" alt="${p.name}"/></div>
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">R$ ${(p.price * item.qty).toLocaleString('pt-BR')}</div>
            <div class="cart-item-controls">
              <div class="qty-control">
                <button onclick="changeCartQty(${p.id},-1)">−</button>
                <span>${item.qty}</span>
                <button onclick="changeCartQty(${p.id},1)">+</button>
              </div>
            </div>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${p.id})">
            <i class="fas fa-trash"></i> Remover
          </button>
        </div>`;
    }).join('');
  }
  updateCartSummary();
}

function getCartTotals() {
  let sub = 0;
  cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (p) sub += p.price * item.qty;
  });
  const pixDisc = sub * 0.05;
  return { sub, pixDisc, total: sub - pixDisc };
}

function updateCartSummary() {
  const { sub, pixDisc } = getCartTotals();
  document.getElementById('cart-subtotal').textContent = `R$ ${sub.toFixed(2).replace('.',',')}`;
  document.getElementById('pix-discount-total').textContent = `- R$ ${pixDisc.toFixed(2).replace('.',',')}`;
  document.getElementById('cart-total').textContent = `R$ ${(sub - pixDisc).toFixed(2).replace('.',',')}`;
}

function updateBadges() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-badge').textContent = total;
  document.getElementById('fav-badge').textContent  = favorites.length;
}
function toggleFav(id, btnEl) {
  const idx = favorites.indexOf(id);
  if (idx === -1) {
    favorites.push(id);
    showToast('❤️ Adicionado aos favoritos!', 'success');
  } else {
    favorites.splice(idx, 1);
    showToast('💔 Removido dos favoritos.', '');
  }
  saveState(); updateBadges();
  if (btnEl) {
    const isFav = favorites.includes(id);
    btnEl.classList.toggle('active', isFav);
    btnEl.innerHTML = `<i class="fa${isFav?'s':'r'} fa-heart"></i>`;
  }
}
function renderFavorites() {
  const grid  = document.getElementById('favorites-grid');
  const empty = document.getElementById('fav-empty');
  if (!favorites.length) {
    grid.innerHTML = ''; empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    const prods = PRODUCTS.filter(p => favorites.includes(p.id));
    grid.innerHTML = prods.map(buildCard).join('');
  }
}
function renderCheckout() {
  const { sub, pixDisc, total } = getCartTotals();
  const itemsList = document.getElementById('checkout-items-list');
  itemsList.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    return `
      <div class="checkout-item">
        <img src="${p.img}" alt="${p.name}"/>
        <span class="checkout-item-name">${p.name} ×${item.qty}</span>
        <span class="checkout-item-price">R$ ${(p.price*item.qty).toFixed(2).replace('.',',')}</span>
      </div>`;
  }).join('');

  document.getElementById('ck-subtotal').textContent  = `R$ ${sub.toFixed(2).replace('.',',')}`;
  document.getElementById('ck-pix-disc').textContent  = `- R$ ${pixDisc.toFixed(2).replace('.',',')}`;
  document.getElementById('ck-total').textContent     = `R$ ${total.toFixed(2).replace('.',',')}`;
  document.getElementById('pix-final-value').textContent = `R$ ${total.toFixed(2).replace('.',',')}`;
  document.getElementById('pix-random-key').textContent = generatePixKey();

  const sel = document.getElementById('installments-select');
  sel.innerHTML = Array.from({length:12},(_,i)=> {
    const n = i + 1;
    const val = (sub/n).toFixed(2).replace('.',',');
    return `<option value="${n}">${n}x de R$ ${val} ${n<=6?'sem juros':'com juros'}</option>`;
  }).join('');

  goStep(1);
}

function generatePixKey() {
  const s = () => Math.random().toString(36).substr(2,8).toUpperCase();
  return `${s()}-${s()}-${s()}-${s()}`;
}
function copyPixKey() {
  const key = document.getElementById('pix-random-key').textContent;
  navigator.clipboard.writeText(key).then(() => showToast('✅ Chave PIX copiada!', 'success'));
}

function goStep(n) {
  document.querySelectorAll('.checkout-step').forEach(s => s.classList.remove('active'));
  document.getElementById(`checkout-step-${n}`).classList.add('active');
  document.querySelectorAll('.step').forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i + 1 < n) s.classList.add('done');
    if (i + 1 === n) s.classList.add('active');
  });
  if (n === 3) finalizeOrder();
}

function selectPayment(val) {
  currentPayment = val;
  document.getElementById('pix-panel').classList.toggle('hidden',   val !== 'pix');
  document.getElementById('card-panel').classList.toggle('hidden',  val !== 'card');
  document.getElementById('boleto-panel').classList.toggle('hidden',val !== 'boleto');
  document.getElementById('ck-pix-row').style.display = val === 'pix' ? 'flex' : 'none';
}

function finalizeOrder() {
  const { total, sub } = getCartTotals();
  const orderId = 'NM' + Date.now().toString().slice(-8);
  const order = {
    id: orderId,
    date: new Date().toLocaleDateString('pt-BR'),
    items: [...cart],
    total: currentPayment === 'pix' ? total : sub,
    payment: currentPayment,
    status: 'processing',
  };
  orders.unshift(order);
  cart = [];
  saveState();
  updateBadges();
  document.getElementById('order-number').textContent = `Pedido #${orderId}`;
}

function renderOrders() {
  const list  = document.getElementById('orders-list');
  const empty = document.getElementById('orders-empty');
  if (!orders.length) {
    list.innerHTML = ''; empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    const statusMap  = { processing:'Em processamento', shipped:'Enviado', delivered:'Entregue' };
    const statusCls  = { processing:'status-processing', shipped:'status-shipped', delivered:'status-delivered' };
    const steps      = ['Pedido','Pago','Enviado','Entregue'];
    list.innerHTML = orders.map(order => {
      const progress = order.status === 'processing' ? 1 : order.status === 'shipped' ? 2 : 3;
      const pct = (progress / 3) * 100;
      const itemsPreview = order.items.slice(0,3).map(item => {
        const p = PRODUCTS.find(x => x.id === item.id);
        return p ? `<img src="${p.img}" style="width:40px;height:40px;border-radius:6px;object-fit:cover;border:1.5px solid #f0f0f0"/>` : '';
      }).join('');
      return `
        <div class="order-card">
          <div class="order-card-header">
            <div>
              <div class="order-id">Pedido #${order.id}</div>
              <div class="order-date">${order.date}</div>
            </div>
            <span class="order-status ${statusCls[order.status]}">${statusMap[order.status]}</span>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:8px">${itemsPreview}</div>
          <div class="order-total">Total: R$ ${order.total.toFixed(2).replace('.',',')}</div>
          <div class="order-progress">
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%"></div>
              ${steps.map((s,i) => `
                <div class="progress-step">
                  <div class="progress-dot ${i < progress ? 'done' : i === progress ? 'active' : ''}">${i < progress ? '✓' : i+1}</div>
                  <div class="progress-label">${s}</div>
                </div>`).join('')}
            </div>
          </div>
        </div>`;
    }).join('');
  }
}

function toggleLoginModal() {
  const modal = document.getElementById('login-modal');
  if (currentUser) { showPage('account'); return; }
  modal.classList.toggle('hidden');
}
function switchAuthTab(tab) {
  document.getElementById('form-login').classList.toggle('active',    tab === 'login');
  document.getElementById('form-register').classList.toggle('active', tab === 'register');
  document.getElementById('tab-login-btn').classList.toggle('active',    tab === 'login');
  document.getElementById('tab-register-btn').classList.toggle('active', tab === 'register');
}

function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;
  const errEl = document.getElementById('login-error');
  errEl.classList.add('hidden');
  if (!email || !pass) { errEl.textContent = 'Preencha e-mail e senha.'; errEl.classList.remove('hidden'); return; }
  const users = JSON.parse(localStorage.getItem('nm_users') || '[]');
  const found = users.find(u => u.email === email && u.pass === pass);
  if (!found) { errEl.textContent = 'E-mail ou senha incorretos.'; errEl.classList.remove('hidden'); return; }
  saveUser(found);
  updateUserUI();
  document.getElementById('login-modal').classList.add('hidden');
  showToast(`👋 Bem-vindo, ${found.name.split(' ')[0]}!`, 'success');
}
function doRegister() {
  const name  = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass  = document.getElementById('reg-pass').value;
  const pass2 = document.getElementById('reg-pass2').value;
  const errEl = document.getElementById('reg-error');
  errEl.classList.add('hidden');
  if (!name || !email || !pass) { errEl.textContent = 'Preencha todos os campos.'; errEl.classList.remove('hidden'); return; }
  if (pass.length < 6) { errEl.textContent = 'Senha deve ter ao menos 6 caracteres.'; errEl.classList.remove('hidden'); return; }
  if (pass !== pass2)  { errEl.textContent = 'As senhas não coincidem.'; errEl.classList.remove('hidden'); return; }
  const users = JSON.parse(localStorage.getItem('nm_users') || '[]');
  if (users.find(u => u.email === email)) { errEl.textContent = 'E-mail já cadastrado.'; errEl.classList.remove('hidden'); return; }
  const newUser = { name, email, pass };
  users.push(newUser);
  localStorage.setItem('nm_users', JSON.stringify(users));
  saveUser(newUser);
  updateUserUI();
  document.getElementById('login-modal').classList.add('hidden');
  showToast(`🎉 Conta criada! Bem-vindo, ${name.split(' ')[0]}!`, 'success');
}
function logout() {
  currentUser = null;
  localStorage.removeItem('nm_user');
  document.getElementById('user-label').textContent = 'Entrar';
  showPage('home');
  showToast('Até logo! 👋', '');
}
function saveProfile() {
  if (!currentUser) return;
  const name  = document.getElementById('acc-name').value.trim();
  const phone = document.getElementById('acc-phone').value.trim();
  const cpf   = document.getElementById('acc-cpf').value.trim();
  currentUser = { ...currentUser, name, phone, cpf };
  saveUser(currentUser);
  updateUserUI();
  showToast('✅ Perfil atualizado!', 'success');
}
function switchAccountTab(tab) {
  document.querySelectorAll('.account-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(`tab-${tab}`).classList.add('active');
  document.querySelectorAll('.acc-nav-btn').forEach(b => b.classList.remove('active'));
  event.currentTarget && event.currentTarget.classList.add('active');
}

let toastTimer;
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show ' + (type || '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 3000);
}
document.getElementById('login-modal').addEventListener('click', function(e) {
  if (e.target === this) this.classList.add('hidden');
});