/* ===== EDIT ME: your contact details ===== */
const WA = '923128691830';
const WA2 = '923312259007';
const PHONE = '+92 312 8691830';
const PHONE2 = '+92 331 2259007';

const TL = {
  house: 'House / Bungalow',
  apartment: 'Luxury Apartment / Flat',
  plot: 'Residential Plot',
  commercial: 'Shop / Commercial'
};

const AM = {
  house: ['Gated community', '24/7 security', 'Backup power', 'Car porch', 'Garden / lawn', 'Gas & water supply'],
  apartment: ['Lift', 'Covered parking', 'Generator backup', 'Gym', 'Security & CCTV', 'Sea / skyline view'],
  plot: ['Boundary wall', 'Clear title', 'Wide road access', 'Utilities nearby', 'Possession ready', 'Gated society'],
  commercial: ['Main road frontage', 'Parking', 'Lift', 'Backup power', 'Fiber internet', 'Security']
};

const LOCS = [
  'KN Gohar Green City', 'Gohar Complex', 'Gohar Green Corner'
];

/* Client testimonials: all verified KN Gohar Green City reviews */
const TESTIMONIALS = [
  { name: 'Tariq Mahmood', initials: 'TM', meta: 'Homebuyer · 120 Sq. Yds. Single Story · KN Gohar Green City', quote: 'Al-Rehmat made buying our 120 Sq. Yds. single-story villa in KN Gohar Green City completely stress-free. Every lease and transfer document was verified upfront.' },
  { name: 'Ayesha Siddiqui', initials: 'AS', meta: 'Overseas Buyer · 2-Bed Lounge Flat · KN Gohar Green City', quote: 'From arranging virtual walkthroughs while I was abroad to handing over our 2-bed lounge flat in KN Gohar Green City, their team handled everything transparently.' },
  { name: 'Kamran Qureshi', initials: 'KQ', meta: 'Homebuyer · 120 Sq. Yds. Double Story · KN Gohar Green City', quote: 'We wanted a move-in ready double-story house for our joint family. Al-Rehmat showed us verified options in KN Gohar Green City and closed at fair market value.' },
  { name: 'Farhan Ahmed', initials: 'FA', meta: 'First-time Buyer · 80 Sq. Yds. Single Story Villa · KN Gohar Green City', quote: 'As first-time buyers, their honest guidance helped us secure a brand-new 80 Sq. Yds. single-story villa behind Malir Court without any hidden charges.' },
  { name: 'Sanaullah Khan', initials: 'SK', meta: 'Homebuyer · 120 Sq. Yds. Single Story · KN Gohar Green City', quote: 'Their team walked us through the water, gas, electricity, and gated security details in the Executive Block before we finalized our 120 Sq. Yds. bungalow.' },
  { name: 'Nadia Raza', initials: 'NR', meta: 'Investor · 2-Bed Lounge Flat · KN Gohar Green City', quote: 'We purchased a first-floor 2-bed lounge flat for rental income. Al-Rehmat gave us realistic market benchmarks and found a reliable tenant within weeks.' },
  { name: 'Imran Sheikh', initials: 'IS', meta: 'Homebuyer · 80 Sq. Yds. Single Story Villa · KN Gohar Green City', quote: 'The 80 Sq. Yds. single-story villa was completely constructed and ready to move in. Documentation, token, and possession were handled smoothly.' },
  { name: 'Bilal Memon', initials: 'BM', meta: 'Homebuyer · 120 Sq. Yds. Double Story · KN Gohar Green City', quote: 'Al-Rehmat compared multiple blocks and west-open options for our 120 Sq. Yds. double-story home so we got the best street frontage for our budget.' },
  { name: 'Hina Tariq', initials: 'HT', meta: 'Homebuyer · 2-Bed Lounge Flat · KN Gohar Green City', quote: 'Quick WhatsApp updates, clear fee breakdowns, and zero pressure. Buying our 2-bed lounge flat near Shahrah-e-Faisal felt genuinely safe.' },
  { name: 'Zeeshan Ali', initials: 'ZA', meta: 'Relocated Buyer · 80 Sq. Yds. Single Story Villa · KN Gohar Green City', quote: 'We relocated from another area of Karachi for the peaceful, boundary-wall environment. Our 80 Sq. Yds. villa deal closed on schedule.' },
  { name: 'Usman Ghani', initials: 'UG', meta: 'Homebuyer · 120 Sq. Yds. Double Story · KN Gohar Green City', quote: 'Solid local knowledge of KN Gohar Green City phases and real recent sale prices. Their team negotiated a clean deal on our double-story corner house.' },
  { name: 'Rukhsana Bibi', initials: 'RB', meta: 'Homebuyer · 120 Sq. Yds. Single Story · KN Gohar Green City', quote: 'Al-Rehmat verified the society NOC and lease records in person before we paid a single rupee. Truly trustworthy advisors in Malir.' }
];

/* img: optional real photo URL or local path in assets/images/. Fallback SVG renders automatically if offline. */
const P = [
  { id: 1, t: '80 Sq. Yds. West-Open Single Story Villa', p: 'sale', ty: 'house', loc: 'KN Gohar Green City, Behind Malir Court', pr: 140e5, bd: 2, bt: 2, ar: '80 Sq. Yds.', desc: 'West-Open, 300 Series, 2 Bed Lounge, Brand New / Move-in Ready, Boundary-Wall Gated Society, Verified Lease & NOC.', img: 'assets/images/80sq.webp' },
  { id: 2, t: '3-Bed DD Apartment, 1,251–1,350 Sq. Ft.', p: 'sale', ty: 'apartment', loc: 'Gohar Complex', pr: 169e5, bd: 3, bt: 3, ar: '1,251 Sq. Ft.', img: 'assets/images/gohar-complex.jpg' },
  { id: 3, t: '250 Sq. Yds. Modern House', p: 'sale', ty: 'house', loc: 'Gohar Green Corner', pr: 32e6, bd: 4, bt: 4, ar: '250 Sq. Yds.', img: 'assets/images/gohar-green-corner.jpg' },
  { id: 4, t: 'Small Corner Shop', p: 'sale', ty: 'commercial', loc: 'Gohar Green Corner', pr: 62e5, bd: 0, bt: 0, ar: '~88 Sq. Ft.', img: 'assets/images/gohar-green-corner-1.jpg' },
  { id: 5, t: '2 Bed Lounge Flat', p: 'sale', ty: 'apartment', loc: 'KN Gohar Green City', pr: 74e5, bd: 2, bt: 2, ar: '~67 Sq. Yd.', img: 'assets/images/flat-kngohargreencity.jfif' },
  { id: 6, t: 'Park-Facing Shop', p: 'sale', ty: 'commercial', loc: 'KN Gohar Green City', pr: 55e5, bd: 0, bt: 0, ar: '~204 Sq. Ft.', img: 'assets/images/green-corner-1-1024x880.jpg' },
  { id: 7, t: '120 Sq. Yds. Single Story / One-Unit Bungalow', p: 'sale', ty: 'house', loc: 'KN Gohar Green City', pr: 250e5, bd: 3, bt: 3, ar: '120 Sq. Yds.', img: 'assets/images/gohar-green-city-2.jpg' },
  { id: 8, t: '2 Bed Family Flat', p: 'sale', ty: 'apartment', loc: 'Gohar Complex', pr: 90e5, bd: 2, bt: 2, ar: '~750 Sq. Ft.', img: 'assets/images/gohar-complex-2.webp' },
  { id: 9, t: 'Leased Commercial Shop', p: 'sale', ty: 'commercial', loc: 'Gohar Green Corner', pr: 60e5, bd: 0, bt: 0, ar: '~29 Sq. Yd. (257 Sq. Ft.)', img: 'assets/images/gohar-green-corner-2.webp' },

  /* Rental directory (Jan 2027 market rents) */
  { id: 11, t: '1-Bed Lounge Flat', p: 'rent', ty: 'apartment', loc: 'KN Gohar Green City', pr: 22000, prMax: 25000, bd: 1, bt: 1, ar: '~393 Sq. Ft. / 44 Sq. Yd.', img: 'assets/images/flat-kngohargreencity.jfif', desc: 'Move-in ready 1-Bed lounge flat in KN Gohar Green City.' },
  { id: 12, t: '2-Bed Lounge Flat', p: 'rent', ty: 'apartment', loc: 'KN Gohar Green City', pr: 26000, prMax: 28000, bd: 2, bt: 2, ar: '~67 Sq. Yd.', img: 'assets/images/flat-kngohargreencity.jfif', desc: 'Comfortable 2-Bed lounge flat in KN Gohar Green City.' },
  { id: 13, t: '3-Bed Lounge Flat', p: 'rent', ty: 'apartment', loc: 'KN Gohar Green City', pr: 38000, bd: 3, bt: 2, ar: '~96 Sq. Yd.', img: 'assets/images/flat-kngohargreencity.jfif', desc: 'Spacious 3-Bed lounge flat in KN Gohar Green City.' },
  { id: 14, t: '80 Sq. Yds. House (2-Bed)', p: 'rent', ty: 'house', loc: 'KN Gohar Green City', pr: 25000, prMax: 37000, bd: 2, bt: 2, ar: '80 Sq. Yds.', img: 'assets/images/80sq.webp', desc: '2-Bed house, 80 Sq. Yds., in KN Gohar Green City.' },
  { id: 15, t: '120 Sq. Yds. House (2–3 Bed)', p: 'rent', ty: 'house', loc: 'KN Gohar Green City', pr: 35000, prMax: 75000, bd: 3, bt: 3, ar: '120 Sq. Yds.', img: 'assets/images/gohar-green-city-2.jpg', desc: '2–3 Bed house, 120 Sq. Yds., in KN Gohar Green City.' },
  { id: 16, t: '2-Bed Lounge Flat', p: 'rent', ty: 'apartment', loc: 'Gohar Complex', pr: 45000, bd: 2, bt: 2, ar: '~600 Sq. Ft.', img: 'assets/images/gohar-complex-2.webp', desc: '2-Bed lounge flat in Gohar Complex (Model Colony / Liaquat Ave).' },
  { id: 17, t: '3-Bed DD Apartment', p: 'rent', ty: 'apartment', loc: 'Gohar Complex', pr: 75000, bd: 3, bt: 3, ar: '1,251–1,350 Sq. Ft.', img: 'assets/images/gohar-complex.jpg', desc: '3-Bed DD apartment in Gohar Complex (Liaquat Ave / Model Colony).' },
  { id: 18, t: 'Commercial Shops (For Rent)', p: 'rent', ty: 'commercial', loc: 'Gohar Green Corner', pr: 0, contact: true, bd: 0, bt: 0, ar: 'Gohar Green Corner / KN Gohar Green City', img: 'assets/images/gohar-green-corner-1.jpg', desc: 'Commercial shops available in Gohar Green Corner / KN Gohar Green City. Contact for latest rent.' }
];

const SC = {
  all: [1e5, 5e5, 2e6, 1e7, 25e6, 5e7, 8e7, 15e7, 3e8, 5e8],
  sale: [5e6, 1e7, 2e7, 3e7, 5e7, 8e7, 12e7, 2e8, 35e7, 5e8],
  rent: [25e3, 5e4, 75e3, 1e5, 15e4, 2e5, 3e5, 5e5, 8e5, 1e6]
};

/* Hero typewriter slides: prefix, highlight (gold), desc */
const HERO_SLIDES = [
  {
    prefix: 'Find Your Dream Home in',
    highlight: 'Malir, Karachi',
    desc: 'Discover verified residential apartments, family flats, bungalows, and commercial shops across KN Gohar Green City, Gohar Complex, and Gohar Green Corner.'
  },
  {
    prefix: 'Modern Family Living in',
    highlight: 'Green City',
    desc: 'Explore spacious residential apartments, bungalows, and commercial options on Shahrah-e-Faisal, near Malir Court, Karachi.'
  },
  {
    prefix: 'Ready Flats & Shops at',
    highlight: 'Gohar Complex',
    desc: 'Prime residential flats and commercial shops in Model Colony, Karachi—ideal for families and smart rental investors.'
  },
  {
    prefix: 'Commercial Growth at',
    highlight: 'Green Corner',
    desc: 'Strategic commercial shops on Korangi Link Road, directly opposite KN Gohar Green City, built for high visibility and business returns.'
  }
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const n2 = (n, d) => +(n).toFixed(d);
const short = n => n >= 1e7 ? n2(n / 1e7, 2) + ' Cr' : n >= 1e5 ? n2(n / 1e5, 2) + ' Lakh' : n2(n / 1e3, 0) + 'K';
const fmt = n => n >= 1e7 ? 'PKR ' + n2(n / 1e7, 2) + ' Crore' : n >= 1e5 ? 'PKR ' + n2(n / 1e5, 2) + ' Lakh' : 'PKR ' + n.toLocaleString('en-PK');
const waLink = (m, num = WA) => `https://wa.me/${num}?text=${encodeURIComponent(m)}`;

const pageMode = document.body.dataset.page || 'home';
const lockedPurpose = pageMode === 'sale' ? 'sale' : pageMode === 'rent' ? 'rent' : null;
let pur = lockedPurpose || 'sale';
let onlySaved = false;
let lastFocus = null;

function loadSaved() {
  try {
    const raw = localStorage.getItem('alrehmat_saved');
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

const savedIds = loadSaved();

function saveStored() {
  try {
    localStorage.setItem('alrehmat_saved', JSON.stringify([...savedIds]));
  } catch {
    /* ignore storage errors in private browsing */
  }
}

function updateSavedBadge() {
  const el = $('#savedCount');
  if (el) el.textContent = savedIds.size;
}

/* Cinematic Hero Slideshow */
const heroBg = $('#heroBg');
if (heroBg) {
  const heroSlides = [
    {
      image: 'assets/images/gohar-green-city-1.png',
      eyebrow: 'Signature Project',
      title: 'Live Beyond the Ordinary',
      text: 'Discover thoughtfully planned homes in KN Gohar Green City.'
    },
    {
      image: 'assets/images/gohar-complex-1.jpg',
      eyebrow: 'Luxury Apartments',
      title: 'A New Standard of City Living',
      text: 'Modern residences with elevated comfort at Gohar Complex.'
    },
    {
      image: 'assets/images/gohar-green-corner-1.jpg',
      eyebrow: 'Prime Commercial Address',
      title: 'Where Opportunity Finds Shape',
      text: 'A landmark location designed for business, retail and growth.'
    },
    {
      image: 'assets/images/gohar-green-city-2.jpg',
      eyebrow: 'Homes for Every Ambition',
      title: 'Own Your Place in Karachi',
      text: 'Verified plots, homes and apartments in the city’s most promising communities.'
    }
  ];

  heroBg.innerHTML = heroSlides.map((slide, index) => `
    <img
      class="hero-slide kenburns-${(index % 4) + 1}${index === 0 ? ' active' : ''}"
      src="${slide.image}"
      alt="${slide.eyebrow}: ${slide.title}"
      onerror="this.onerror=null;this.src='assets/images/hero.svg'"
    >`).join('');

  heroSlides.forEach(slide => {
    const image = new Image();
    image.src = slide.image;
  });

  const slideEls = [...heroBg.querySelectorAll('.hero-slide')];
  const eyebrowEl = $('#heroSlideEyebrow');
  const titleEl = $('#heroSlideTitle');
  const textEl = $('#heroSlideText');
  const currentEl = $('#heroSlideCurrent');
  const totalEl = $('#heroSlideTotal');
  const captionEl = $('#heroSlideCaption');
  let heroIndex = 0;

  totalEl.textContent = String(heroSlides.length).padStart(2, '0');

  function showHeroSlide(nextIndex) {
    if (nextIndex === heroIndex) return;

    const previousEl = slideEls[heroIndex];
    const nextEl = slideEls[nextIndex];
    if (!nextEl) return;

    heroIndex = nextIndex;
    previousEl.classList.remove('active');
    nextEl.classList.add('active');

    if (captionEl) {
      captionEl.classList.remove('caption-visible');
      captionEl.classList.add('caption-changing');
    }

    window.setTimeout(() => {
      const slide = heroSlides[heroIndex];
      eyebrowEl.textContent = slide.eyebrow;
      titleEl.textContent = slide.title;
      textEl.textContent = slide.text;
      currentEl.textContent = String(heroIndex + 1).padStart(2, '0');
      if (captionEl) {
        captionEl.classList.remove('caption-changing');
        captionEl.classList.add('caption-visible');
      }
    }, 280);

    showHeroHeadline(heroIndex);
  }

  if (captionEl) captionEl.classList.add('caption-visible');

  // Hero headline typewriter sync (shares the same slide index as the card)
  const hMain = $('#heroMainHeadline');
  const hPrefix = $('#heroHeadlinePrefix');
  const hHighlight = $('#heroHeadlineHighlight');
  const hDesc = $('#heroDescription');

  function setHeroHeadlineSlide(index) {
    const slide = HERO_SLIDES[index] || HERO_SLIDES[0];
    if (hPrefix) hPrefix.textContent = slide.prefix;
    if (hHighlight) hHighlight.textContent = slide.highlight;
    if (hDesc) hDesc.textContent = slide.desc;
  }

  function typeHeroHighlight(text) {
    if (!hHighlight) return;
    hHighlight.textContent = '';
    let i = 0;
    function step() {
      if (i < text.length) {
        hHighlight.textContent += text[i];
        i++;
        window.setTimeout(step, 65 + Math.floor(Math.random() * 16));
      }
    }
    step();
  }

  function showHeroHeadline(index) {
    if (!hMain || !hPrefix || !hHighlight || !hDesc) return;
    const slide = HERO_SLIDES[index] || HERO_SLIDES[0];
    hMain.classList.add('is-type-exiting');
    hDesc.classList.add('is-type-exiting');
    window.setTimeout(() => {
      hPrefix.textContent = slide.prefix;
      hDesc.textContent = slide.desc;
      hMain.classList.remove('is-type-exiting');
      hDesc.classList.remove('is-type-exiting');
    }, 350);
    window.setTimeout(() => {
      typeHeroHighlight(slide.highlight);
    }, 350 + 450);
  }

  // Initialize to slide 0 statically (matching the card's initial state)
  if (hMain && hPrefix && hHighlight && hDesc) setHeroHeadlineSlide(0);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    window.setInterval(() => {
      if (!document.hidden) showHeroSlide((heroIndex + 1) % heroSlides.length);
    }, 5000);
  }
}

/* Cinematic Hero Section Background Slideshow (#heroSectionBg) */
const heroSectionBg = $('#heroSectionBg');
if (heroSectionBg) {
  const defaultSectionSlides = [
    'assets/images/gohar-green-city-1.png',
    'assets/images/gohar-complex-1.jpg',
    'assets/images/gohar-green-corner-1.jpg',
    'assets/images/gohar-green-city-2.jpg'
  ];
  const sectionSlides = heroSectionBg.dataset.images
    ? heroSectionBg.dataset.images.split(',').map(s => s.trim()).filter(Boolean)
    : defaultSectionSlides;

  heroSectionBg.innerHTML = sectionSlides.map((src, index) => `
    <img
      class="hero-section-slide kenburns-${(index % 4) + 1}${index === 0 ? ' active' : ''}"
      src="${src}"
      alt="Project background"
      onerror="this.onerror=null;this.src='assets/images/hero.svg'"
    >`).join('');

  sectionSlides.forEach(src => {
    const image = new Image();
    image.src = src;
  });

  const sectionSlideEls = [...heroSectionBg.querySelectorAll('.hero-section-slide')];
  let sectionIndex = 0;

  const sectionReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!sectionReduceMotion) {
    window.setInterval(() => {
      if (!document.hidden) {
        const previousEl = sectionSlideEls[sectionIndex];
        sectionIndex = (sectionIndex + 1) % sectionSlides.length;
        const nextEl = sectionSlideEls[sectionIndex];
        previousEl.classList.remove('active');
        nextEl.classList.add('active');
      }
    }, 5000);
  }
}

/* Filters */
const L = $('#loc');
const T = $('#typ');
const A = $('#pmin');
const B = $('#pmax');
const budgetBtn = $('#budgetBtn');
const budgetPopover = $('#budgetPopover');

if (L && T) {
  L.innerHTML = '<option value="">All Karachi</option>' + LOCS.map(l => `<option value="${l}">${l}</option>`).join('');
  T.innerHTML = '<option value="">All types</option>' +
    '<option value="house">House / Bungalow</option>' +
    '<option value="villa">Villa</option>' +
    '<option value="apartment">Flat / Apartment</option>' +
    '<option value="commercial">Shop / Commercial</option>' +
    '<option value="plot">Plot / Land</option>';
}

function updateRangeLabels() {
  const s = SC[pur];
  const lo = s[+A.value];
  const hi = s[+B.value];
  const suffix = pur === 'rent' ? ' / mo' : '';
  const isFull = +A.value === 0 && +B.value === 9;
  $('#pminLabel').textContent = short(lo) + suffix;
  $('#pmaxLabel').textContent = short(hi) + suffix;
  $('#pl').textContent = isFull
    ? (pur === 'rent' ? 'All Rent Budgets' : pur === 'sale' ? 'All Sale Budgets' : 'All Budgets')
    : `${short(lo)} – ${short(hi)}${suffix}`;
}

function propImgHtml(p) {
  const fallback = `assets/images/property-${p.id}.svg`;
  const src = p.img || fallback;
  let alt = p.t;
  if (src.includes('gohar-green-city')) alt = 'KN Gohar Green City';
  else if (src.includes('gohar-complex')) alt = 'Gohar Complex';
  else if (src.includes('gohar-green-corner')) alt = 'Gohar Green Corner';
  return `<img src="${src}" alt="${alt}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'">`;
}

function priceHtml(p) {
  if (p.contact) return 'Contact for Latest Rent';
  if (p.p === 'rent') {
    return p.prMax ? `${fmt(p.pr)} – ${fmt(p.prMax)} <small>/ month</small>` : `${fmt(p.pr)} <small>/ month</small>`;
  }
  return fmt(p.pr);
}

function cardHtml(p, idx) {
  const isSaved = savedIds.has(p.id);
  const bedIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 18v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5"/><path d="M4 11V7a2 2 0 0 1 2-2h5v6"/><path d="M13 5h5a2 2 0 0 1 2 2v4"/><path d="M2 18h20"/></svg>';
  const bathIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1z"/><path d="M6 12V5a2 2 0 0 1 2-2h1"/></svg>';
  const areaIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>';
  const pinIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

  return `
    <article class="card prop-reveal" style="--stagger-index: ${idx % 6}">
      <div class="card-img-wrap">
        ${propImgHtml(p)}
        <span class="badge ${p.p}">${p.p === 'sale' ? 'For Sale' : 'For Rent'}</span>
        <button type="button" class="fav-btn ${isSaved ? 'saved' : ''}" data-fav="${p.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Remove from saved' : 'Save property'}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="cb">
        <div class="price-row">
          <div class="price">${priceHtml(p)}</div>
          <button type="button" class="card-circle-btn" data-id="${p.id}" aria-label="View details for ${p.t}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
        <h3>${p.t}</h3>
        <div class="meta">
          ${p.bd ? `<span class="meta-item">${bedIcon} ${p.bd} Beds</span>` : ''}
          ${p.bt ? `<span class="meta-item">${bathIcon} ${p.bt} Baths</span>` : ''}
          <span class="meta-item">${areaIcon} ${p.ar}</span>
          ${p.bd ? '' : `<span class="meta-item">${TL[p.ty]}</span>`}
        </div>
        <div class="card-foot">
          <span class="loc">${pinIcon} ${p.loc}, Karachi</span>
          <button type="button" class="card-link-cta" data-id="${p.id}">Details</button>
        </div>
      </div>
    </article>`;
}

let propertyObserver = null;
let propertyScrollFrame = 0;

function revealPropertyCards() {
  $$('#grid .prop-reveal').forEach(card => {
    if (card.classList.contains('is-visible')) return;
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      card.classList.add('is-visible');
    }
  });
}

function initPropertyReveals() {
  const cards = $$('#grid .prop-reveal');
  if (!cards.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Fallback / reduced motion: reveal immediately (never stuck invisible)
  if (reduced || !('IntersectionObserver' in window)) {
    cards.forEach(c => c.classList.add('is-visible'));
    return;
  }

  // Single reusable observer; disconnect stale observers on re-render
  if (propertyObserver) propertyObserver.disconnect();
  propertyObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  // Reveal any card already in viewport immediately; observe the rest
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      card.classList.add('is-visible');
    } else {
      propertyObserver.observe(card);
    }
  });

  // Scroll/resize fallback so the reveal fires reliably on mobile scroll too
  if (!propertyScrollFrame) {
    propertyScrollFrame = requestAnimationFrame(function tick() {
      propertyScrollFrame = 0;
      revealPropertyCards();
    });
  }
  window.addEventListener('scroll', () => {
    if (!propertyScrollFrame) propertyScrollFrame = requestAnimationFrame(() => {
      propertyScrollFrame = 0;
      revealPropertyCards();
    });
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (!propertyScrollFrame) propertyScrollFrame = requestAnimationFrame(() => {
      propertyScrollFrame = 0;
      revealPropertyCards();
    });
  }, { passive: true });
}

function locMatches(p, value) {
  if (!value) return true;
  return p.loc.toLowerCase().includes(value.toLowerCase());
}

function typeMatches(p, value) {
  if (!value) return true;
  if (p.ty === value) {
    // exclude villa from the generic house bucket so Villa filters separately
    if (value === 'house' && /villa/.test((p.t + ' ' + p.ar).toLowerCase())) return false;
    return true;
  }
  const hay = (p.t + ' ' + p.ar + ' ' + (TL[p.ty] || '')).toLowerCase();
  switch (value) {
    case 'house': return /bungalow|house/.test(hay) && !/villa/.test(hay);
    case 'villa': return /villa/.test(hay);
    case 'apartment': return /flat|apartment/.test(hay);
    case 'commercial': return /shop|commercial/.test(hay);
    case 'plot': return /plot|land/.test(hay);
    default: return false;
  }
}

function render() {
  if (!$('#grid') || !$('#cnt')) return;
  const s = SC[pur];
  const lo = s[+A.value];
  const hi = s[+B.value];
  const list = P.filter(p => {
    if (onlySaved && !savedIds.has(p.id)) return false;
    if (pur !== 'all' && p.p !== pur) return false;
    if (!locMatches(p, L.value)) return false;
    if (!typeMatches(p, T.value)) return false;
    return p.pr >= lo && p.pr <= hi;
  });

  updateRangeLabels();
  updateSavedBadge();

  const purposeText = pur === 'sale' ? 'for sale' : pur === 'rent' ? 'for rent' : 'available';
  $('#cnt').textContent = onlySaved
    ? `Showing ${list.length} saved ${list.length === 1 ? 'property' : 'properties'} in Karachi`
    : list.length
      ? `${list.length} verified ${list.length === 1 ? 'property' : 'properties'} ${purposeText} in Karachi`
      : 'No properties match your active filters.';

  $('#grid').innerHTML = list.length
    ? list.map((p, idx) => cardHtml(p, idx)).join('')
    : `<div class="empty">
        <h3>${onlySaved ? 'No saved properties yet' : 'No properties match these filters'}</h3>
        <p>${onlySaved ? 'Tap the heart icon on any property card to save it to your shortlist.' : 'Try widening your PKR price range or resetting the neighborhood filter.'}</p>
        <button type="button" class="btn btn-cyan-light" id="rst">${onlySaved ? 'Browse All Properties' : 'Reset Filters'}</button>
      </div>`;

  // Reset/replay scroll-reveal cleanly on every filter render
  initPropertyReveals();
}

function setPur(p, keepFilters = true) {
  pur = lockedPurpose || p;
  $$('.search-tabs button[data-p], .filter-pills button[data-p]').forEach(b => {
    const active = b.dataset.p === pur;
    b.classList.toggle('on', active);
    if (b.hasAttribute('aria-selected')) b.setAttribute('aria-selected', String(active));
  });
  const resetBtn = $('#resetPageBtn');
  if (resetBtn) resetBtn.classList.toggle('on', !onlySaved);
  if (!keepFilters) {
    L.value = '';
    T.value = '';
    onlySaved = false;
    $('#savedFilterBtn').classList.remove('on');
    $('#savedFilterBtn').setAttribute('aria-pressed', 'false');
    if (resetBtn) resetBtn.classList.add('on');
  }
  A.value = 0;
  B.value = 9;
  render();
}

$$('.search-tabs button[data-p], .filter-pills button[data-p]').forEach(b => {
  b.addEventListener('click', () => {
    onlySaved = false;
    $('#savedFilterBtn').classList.remove('on');
    $('#savedFilterBtn').setAttribute('aria-pressed', 'false');
    setPur(b.dataset.p);
  });
});

$$('a[data-p]').forEach(a => {
  a.addEventListener('click', () => {
    setPur(a.dataset.p);
    closeMenu();
  });
});

$('#savedFilterBtn').addEventListener('click', () => {
  onlySaved = !onlySaved;
  $('#savedFilterBtn').classList.toggle('on', onlySaved);
  $('#savedFilterBtn').setAttribute('aria-pressed', String(onlySaved));
  if (onlySaved) pur = lockedPurpose || 'all';
  const resetBtn = $('#resetPageBtn');
  if (resetBtn) resetBtn.classList.toggle('on', !onlySaved);
  $$('.search-tabs button[data-p], .filter-pills button[data-p]').forEach(b => b.classList.toggle('on', !onlySaved && b.dataset.p === pur));
  render();
});

const viewAllBtn = $('#viewAllBtn');
if (viewAllBtn) {
  viewAllBtn.addEventListener('click', () => {
    setPur('all', false);
    $('#listings').scrollIntoView({ behavior: 'smooth' });
  });
}

const resetPageBtn = $('#resetPageBtn');
if (resetPageBtn) {
  resetPageBtn.addEventListener('click', () => {
    setPur(lockedPurpose || 'all', false);
  });
}

if (L && T && A && B && $('#budgetReset')) {
  [L, T].forEach(el => el.addEventListener('change', render));

  A.addEventListener('input', () => {
    if (+A.value > +B.value) B.value = A.value;
    render();
  });

  B.addEventListener('input', () => {
    if (+B.value < +A.value) A.value = B.value;
    render();
  });

  $('#budgetReset').addEventListener('click', () => {
    A.value = 0;
    B.value = 9;
    render();
  });
}

budgetBtn.addEventListener('click', e => {
  e.stopPropagation();
  const open = budgetPopover.hidden;
  budgetPopover.hidden = !open;
  budgetBtn.setAttribute('aria-expanded', String(open));
});

document.addEventListener('click', e => {
  if (!budgetPopover.hidden && !e.target.closest('.sf-budget-wrap')) {
    budgetPopover.hidden = true;
    budgetBtn.setAttribute('aria-expanded', 'false');
  }
});

$('#sf').addEventListener('submit', e => {
  e.preventDefault();
  budgetPopover.hidden = true;
  budgetBtn.setAttribute('aria-expanded', 'false');
  render();
  $('#listings').scrollIntoView({ behavior: 'smooth' });
});

$('#grid').addEventListener('click', e => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    const id = +favBtn.dataset.fav;
    if (savedIds.has(id)) savedIds.delete(id);
    else savedIds.add(id);
    saveStored();
    render();
    return;
  }

  const detailTrigger = e.target.closest('[data-id]');
  if (detailTrigger) {
    details(+detailTrigger.dataset.id);
    return;
  }

  if (e.target.id === 'rst') {
    setPur(lockedPurpose || 'all', false);
  }
});

$$('[data-quick-id]').forEach(btn => {
  btn.addEventListener('click', () => details(+btn.dataset.quickId));
});

/* Interactive Map Explorer & Neighborhood Pills */
const HOOD_DATA = [
  { key: 'KN Gohar Green City', label: 'KN Gohar Green City', propId: 1, x: 46, y: 70, tag: '1.40 Cr' },
  { key: 'Gohar Complex', label: 'Gohar Complex', propId: 2, x: 16, y: 42, tag: '1.69 Cr' },
  { key: 'Gohar Green Corner', label: 'Gohar Green Corner', propId: 3, x: 82, y: 14, tag: '3.2 Cr' }
];

let activeHood = HOOD_DATA[0].key;

function renderMapExplorer() {
  if (!$('#hoods') || !$('#mapPins') || !$('#mapPreview')) return;
  const current = HOOD_DATA.find(h => h.key === activeHood) || HOOD_DATA[0];
  const prop = P.find(p => p.id === current.propId) || P[0];

  $('#hoods').innerHTML = HOOD_DATA.map(h => `
    <button type="button" class="hood-pill ${h.key === activeHood ? 'active' : ''}" data-hood="${h.key}">
      ${h.label}
    </button>
  `).join('');

  $('#mapPins').innerHTML = HOOD_DATA.map(h => `
    <button type="button" class="map-pin ${h.key === activeHood ? 'active' : ''}" style="left:${h.x}%;top:${h.y}%" data-hood="${h.key}" aria-label="Preview ${h.label}">
      ${h.label} &middot; ${h.tag}
    </button>
  `).join('');

  const fallback = `assets/images/property-${prop.id}.svg`;
  $('#mapPreview').innerHTML = `
    <img src="${prop.img || fallback}" alt="${prop.t}" onerror="this.onerror=null;this.src='${fallback}'">
    <div class="map-preview-body">
      <strong>${fmt(prop.pr)}${prop.p === 'rent' ? ' / mo' : ''}</strong>
      <h4>${prop.t}</h4>
      <div class="map-preview-actions">
        <button type="button" class="btn btn-primary btn-xs" data-map-detail="${prop.id}">View Details</button>
        <button type="button" class="btn btn-line btn-xs" data-map-filter="${current.key}">Filter Area</button>
      </div>
    </div>
  `;
}

function handleHoodSelect(e) {
  const btn = e.target.closest('[data-hood]');
  if (!btn) return;
  activeHood = btn.dataset.hood;
  renderMapExplorer();
}

if ($('#hoods')) $('#hoods').addEventListener('click', handleHoodSelect);
if ($('#mapPins')) $('#mapPins').addEventListener('click', handleHoodSelect);

if ($('#mapPreview')) {
  $('#mapPreview').addEventListener('click', e => {
    const d = e.target.closest('[data-map-detail]');
    if (d) {
      details(+d.dataset.mapDetail);
      return;
    }
    const f = e.target.closest('[data-map-filter]');
    if (f) {
      L.value = f.dataset.mapFilter;
      T.value = '';
      const hasSale = P.some(p => p.p === 'sale' && locMatches(p, L.value));
      const hasRent = P.some(p => p.p === 'rent' && locMatches(p, L.value));
      setPur(hasSale ? 'sale' : hasRent ? 'rent' : 'all');
      $('#listings').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* Analytics Market Pulse Widget */
const ZONE_METRICS = {
  'kn-gohar-green-city': {
    title: 'KN Gohar Green City Price Trend',
    sub: '6-month verified bungalow & plot index',
    trend: '+22% (6-Month Trend)',
    kpis: [
      { label: 'Active Listings', value: '2 Verified' },
      { label: 'Avg. Plot Rate', value: '3.7 Lakh / Yd' },
      { label: 'Avg. Transfer', value: '7 Days' }
    ],
    points: [38, 44, 49, 55, 62, 72],
    miniTitle: 'Featured: 80 Sq. Yds. West-Open Single Story Villa',
    miniSub: 'KN Gohar Green City · PKR 1.40 Crore',
    propId: 1
  },
  'gohar-complex': {
    title: 'Gohar Complex Index',
    sub: '3-Bed DD apartment & rental yield pulse',
    trend: '+6.9% YoY',
    kpis: [
      { label: 'Active Listings', value: '2 Verified' },
      { label: 'Gross Rental Yield', value: '5.8% / yr' },
      { label: 'Avg. Transfer', value: '6 Days' }
    ],
    points: [32, 36, 42, 46, 54, 60],
    miniTitle: 'Featured: 3-Bed DD Apartment',
    miniSub: 'Gohar Complex · PKR 1.69 Crore',
    propId: 2
  },
  'gohar-green-corner': {
    title: 'Gohar Green Corner Pulse',
    sub: '250 Sq. Yds. modern home demand curve',
    trend: '+11.2% YoY',
    kpis: [
      { label: 'Active Listings', value: '1+ Verified' },
      { label: 'Entry Budget', value: '3.20 Cr' },
      { label: 'Avg. Transfer', value: '5 Days' }
    ],
    points: [24, 30, 39, 48, 59, 68],
    miniTitle: 'Featured: 250 Sq. Yds. Modern House',
    miniSub: 'Gohar Green Corner · PKR 3.20 Crore',
    propId: 3
  }
};

function renderAnalytics(zone = 'kn-gohar-green-city') {
  if (!$('#analyticsChart')) return;
  const data = ZONE_METRICS[zone] || ZONE_METRICS['kn-gohar-green-city'];
  $('#chartTitle').textContent = data.title;
  $('#chartSub').textContent = data.sub;
  $('#chartTrend').textContent = data.trend;

  $('#analyticsKpis').innerHTML = data.kpis.map(k => `
    <div class="kpi-box">
      <span>${k.label}</span>
      <strong>${k.value}</strong>
    </div>
  `).join('');

  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const w = 420;
  const h = 135;
  const pts = data.points.map((v, i) => [30 + i * 72, h - 22 - v]);
  const linePath = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]},${pt[1]}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1][0]},${h - 20} L${pts[0][0]},${h - 20} Z`;

  $('#analyticsChart').innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${data.title} chart">
      <defs>
        <linearGradient id="pulseGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#00A8C6" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#00A8C6" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      <g stroke="#DCE7F0" stroke-width="1">
        <line x1="20" y1="30" x2="400" y2="30"/>
        <line x1="20" y1="72" x2="400" y2="72"/>
        <line x1="20" y1="115" x2="400" y2="115"/>
      </g>
      <path d="${areaPath}" fill="url(#pulseGrad)"/>
      <path d="${linePath}" fill="none" stroke="#007E9C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts.map(([x, y], i) => `
        <circle cx="${x}" cy="${y}" r="4.5" fill="#FFFFFF" stroke="#007E9C" stroke-width="2.5"/>
        <text x="${x}" y="${h - 4}" text-anchor="middle" fill="#52657A" font-size="11" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${months[i]}</text>
      `).join('')}
    </svg>
  `;

  $('#analyticsMini').innerHTML = `
    <div>
      <strong>${data.miniTitle}</strong>
      <span>${data.miniSub}</span>
    </div>
    <button type="button" class="btn btn-cyan-light btn-sm" data-analytics-prop="${data.propId}">View</button>
  `;
}

if ($('.analytics-tabs')) {
  $('.analytics-tabs').addEventListener('click', e => {
    const btn = e.target.closest('button[data-zone]');
    if (!btn) return;
    $$('.analytics-tabs button').forEach(b => b.classList.toggle('on', b === btn));
    renderAnalytics(btn.dataset.zone);
  });
}

if ($('#analyticsMini')) {
  $('#analyticsMini').addEventListener('click', e => {
    const btn = e.target.closest('[data-analytics-prop]');
    if (btn) details(+btn.dataset.analyticsProp);
  });
}

/* Modals */
const ov = $('#ov');
const md = $('#md');

function show(html) {
  if (!ov.classList.contains('open')) lastFocus = document.activeElement;
  md.innerHTML = `<button type="button" class="x" aria-label="Close dialog">&times;</button>${html}`;
  ov.classList.add('open');
  ov.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  md.querySelector('.x').addEventListener('click', hide);
  md.querySelector('.x').focus();
}

function hide() {
  ov.classList.remove('open');
  ov.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

ov.addEventListener('click', e => {
  if (e.target === ov) hide();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (ov.classList.contains('open')) hide();
    if (!budgetPopover.hidden) {
      budgetPopover.hidden = true;
      budgetBtn.setAttribute('aria-expanded', 'false');
    }
    const waMenu = $('#waFabMenu');
    if (waMenu && !waMenu.hidden) {
      waMenu.hidden = true;
      $('#waFab').setAttribute('aria-expanded', 'false');
    }
    closeMenu();
  }
});

function details(id) {
  const p = P.find(x => x.id === id);
  if (!p) return;
  const msg = p.p === 'rent'
    ? `Assalam-o-Alaikum Al-Rehmat Real Estate, I would like to know about current floor availability and rent terms for "${p.t}" in ${p.loc}.`
    : `Assalam o Alaikum, I am interested in "${p.t}" in ${p.loc} (Ref AR-${1000 + p.id}).`;
  const emi = p.p === 'sale'
    ? `<div class="emi">
        <h4>Installment Calculator</h4>
        <div class="row">
          <div><label for="dp">Down payment %</label><input id="dp" type="number" min="10" max="90" value="30"></div>
          <div><label for="yr2">Years</label><select id="yr2"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></div>
          <div><label for="rt">Markup % / yr</label><input id="rt" type="number" min="1" max="40" step="0.5" value="16"></div>
        </div>
        <div class="out" id="eo"></div>
        <small style="color:var(--ink-muted)">Estimate only. Actual terms depend on your bank.</small>
      </div>`
    : `<div class="emi">
        <h4>Rental Terms</h4>
        <div class="out">${p.contact ? 'Contact for latest rent and lease terms.' : `Advance + security: <strong>${fmt(p.pr * 3)}</strong> Equal to 1 month advance and 2 months security. Negotiable.`}</div>
      </div>`;

  show(`
    <div class="dg">
      <div class="card-img-wrap">
        ${propImgHtml(p)}
        <span class="badge ${p.p}">${p.p === 'sale' ? 'For Sale' : 'For Rent'}</span>
      </div>
      <div>
        <h3 style="font-size:24px;line-height:1.2;margin-bottom:6px">${p.t}</h3>
        <div class="loc">${p.loc}, Karachi</div>
        <div class="price" style="margin-top:8px">${priceHtml(p)}</div>
        <div class="specs">
          <div><b>Type</b>${TL[p.ty]}</div>
          <div><b>Area</b>${p.ar}</div>
          <div><b>Bedrooms</b>${p.bd || 'N/A'}</div>
          <div><b>Bathrooms</b>${p.bt || 'N/A'}</div>
          <div><b>Purpose</b>${p.p === 'sale' ? 'For Sale' : 'For Rent'}</div>
          <div><b>Reference</b>AR-${1000 + p.id}</div>
        </div>
        ${p.desc ? `<b style="display:block;font-size:12.5px;text-transform:uppercase;letter-spacing:0.04em;color:var(--ink-muted);margin:14px 0 6px">Features & Description</b>
        <p style="font-size:14px;line-height:1.6;color:var(--ink-secondary);margin:0 0 8px">${p.desc}</p>` : ''}
        <b style="font-size:12.5px;text-transform:uppercase;letter-spacing:0.04em;color:var(--ink-muted)">Amenities</b>
        <div class="chips">${AM[p.ty].map(a => `<span>${a}</span>`).join('')}</div>
      </div>
    </div>
    <div style="padding:0 26px 26px">
      ${emi}
      <div class="acts">
        <a class="btn btn-navy" href="tel:+${WA}">Call: 0312 8691830</a>
        <a class="btn btn-primary" target="_blank" rel="noopener" href="${waLink(msg, WA)}">WhatsApp (0312)</a>
        <a class="btn btn-line" target="_blank" rel="noopener" href="${waLink(msg, WA2)}">WhatsApp (0331)</a>
      </div>
    </div>
  `);

  if (p.p === 'sale') {
    const calc = () => {
      const dp = Math.min(90, Math.max(10, +$('#dp').value || 30));
      const y = +$('#yr2').value;
      const r = (+$('#rt').value || 0) / 1200;
      const n = y * 12;
      const loan = p.pr * (1 - dp / 100);
      const m = r ? loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1) : loan / n;
      $('#eo').innerHTML = `Monthly installment<strong>PKR ${Math.round(m).toLocaleString('en-PK')}</strong>Down payment ${fmt(p.pr * dp / 100)} &middot; Financed ${fmt(loan)} &middot; Total payable ${fmt(m * n + p.pr * dp / 100)}`;
    };
    ['#dp', '#yr2', '#rt'].forEach(s => $(s).addEventListener('input', calc));
    calc();
  }
}

function listForm() {
  show(`
    <form class="fm" id="lf">
      <h3>Free Property Valuation</h3>
      <p>Tell us about your property and we will send a market valuation.</p>
      <div><label for="o1">Full name</label><input id="o1" required></div>
      <div><label for="o2">Mobile / WhatsApp</label><input id="o2" type="tel" required pattern="[0-9+\\s-]{10,16}" placeholder="03XX XXXXXXX"></div>
      <div><label for="o8">Email (optional)</label><input id="o8" type="email" placeholder="you@example.com"></div>
      <div><label for="o3">Request / Purpose</label><select id="o3"><option>Sell Request</option><option>Purchase Request</option><option>Rent</option></select></div>
      <div><label for="o4">Property / Inventory Type</label><select id="o4"><option>House / Bungalow</option><option>Villa</option><option>Flat / Apartment</option><option>Shop / Commercial</option><option>Plot / Land</option><option>Other</option></select></div>
      <div><label for="o5">Project / Location</label><select id="o5"><option>KN Gohar Green City</option><option>Gohar Complex</option><option>Gohar Green Corner</option><option>Other / Specify</option></select></div>
      <div><label for="o6">Size / Area (Sq. Yds. / Sq. Ft.)</label><input id="o6" required placeholder="e.g. 500 Sq. Yds."></div>
      <div class="w"><label for="o7">Demand / Budget & Notes</label><textarea id="o7" rows="3"></textarea></div>
      <button type="submit" class="btn btn-primary w">Request Valuation</button>
    </form>
  `);

  $('#lf').addEventListener('submit', e => {
    e.preventDefault();
    const g = id => {
      const el = document.getElementById(id);
      return el ? el.value.trim() : '';
    };

    const name = g('o1');
    const phone = g('o2');
    const email = g('o8');
    const purpose = g('o3');
    const type = g('o4');
    const location = g('o5');
    const size = g('o6');
    const notes = g('o7');

    const lines = [
      'Assalam-o-Alaikum Al-Rehmat Real Estate,',
      'I would like to request a Free Property Valuation:',
      ''
    ];
    if (name) lines.push(`• Name: ${name}`);
    if (phone) lines.push(`• Phone: ${phone}`);
    if (email) lines.push(`• Email: ${email}`);
    if (purpose) lines.push(`• Request Type: ${purpose}`);
    if (type) lines.push(`• Inventory Type: ${type}`);
    if (location) lines.push(`• Project / Location: ${location}`);
    if (size) lines.push(`• Size / Area: ${size}`);
    if (notes) lines.push(`• Notes: ${notes}`);

    const message = lines.join('\n');
    const waUrl = 'https://wa.me/923128691830?text=' + encodeURIComponent(message);

    window.open(waUrl, '_blank', 'noopener,noreferrer');

    show(`
      <div class="ok">
        <div class="ok-tick">&#10003;</div>
        <h3>WhatsApp is opening with your details</h3>
        <p>We're sending your valuation request to 0312 8691830. If it didn't open (popup blocker or mobile browser), tap the button below.</p>
        <div class="acts" style="justify-content:center">
          <a class="btn btn-primary" id="waAgain" href="${waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp Again</a>
          <button type="button" class="btn btn-line" id="waCopy">Copy Message</button>
          <button type="button" class="btn btn-line" id="waReset">Reset &amp; Start Over</button>
        </div>
      </div>
    `);

    const waAgain = $('#waAgain');
    if (waAgain) waAgain.addEventListener('click', () => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    const waCopy = $('#waCopy');
    if (waCopy) waCopy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(message);
        waCopy.textContent = 'Copied!';
      } catch {
        window.prompt('Copy your message:', message);
      }
    });

    const waReset = $('#waReset');
    if (waReset) waReset.addEventListener('click', () => {
      listForm();
    });
  });
}

$$('[data-list]').forEach(b => {
  b.addEventListener('click', e => {
    e.preventDefault();
    closeMenu();
    listForm();
  });
});

/* Menu, Dropdown, Contact Links & Newsletter */
const propDropdown = $('#propDropdown');
const propToggle = propDropdown ? propDropdown.querySelector('.nav-dropdown-toggle') : null;

function closeMenu() {
  $('#menu').classList.remove('open');
  $('#burger').setAttribute('aria-expanded', 'false');
  if (propDropdown && propToggle) {
    propDropdown.classList.remove('open');
    propToggle.setAttribute('aria-expanded', 'false');
  }
}

if (propToggle) {
  propToggle.addEventListener('click', () => {
    const open = propDropdown.classList.toggle('open');
    propToggle.setAttribute('aria-expanded', String(open));
  });
}

$('#burger').addEventListener('click', () => {
  const open = $('#menu').classList.toggle('open');
  $('#burger').setAttribute('aria-expanded', String(open));
});

$$('#menu a:not([data-list])').forEach(a => a.addEventListener('click', closeMenu));

const hi = waLink('Assalam o Alaikum, I would like to enquire about properties in Karachi.', WA);
const hi2 = waLink('Assalam o Alaikum, I would like to enquire about properties in Karachi.', WA2);
['#waF', '#waCta', '#waFab1'].forEach(sel => {
  const el = $(sel);
  if (el) el.href = hi;
});
['#waF2', '#waCta2', '#waFab2'].forEach(sel => {
  const el = $(sel);
  if (el) el.href = hi2;
});

const waFab = $('#waFab');
const waFabMenu = $('#waFabMenu');
if (waFab && waFabMenu) {
  waFab.addEventListener('click', e => {
    e.stopPropagation();
    const open = waFabMenu.hidden;
    waFabMenu.hidden = !open;
    waFab.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => {
    if (!waFabMenu.hidden && !e.target.closest('#waFabWrap')) {
      waFabMenu.hidden = true;
      waFab.setAttribute('aria-expanded', 'false');
    }
  });
}

const telF = $('#telF');
if (telF) {
  telF.href = 'tel:+' + WA;
  telF.textContent = PHONE;
}
const telF2 = $('#telF2');
if (telF2) {
  telF2.href = 'tel:+' + WA2;
  telF2.textContent = PHONE2;
}
const yrEl = $('#yr');
if (yrEl) yrEl.textContent = new Date().getFullYear();

const nlForm = $('#nl');
if (nlForm) {
  nlForm.addEventListener('submit', e => {
    e.preventDefault();
    const nlm = $('#nlm');
    if (nlm) nlm.textContent = 'Subscribed. Watch your inbox for new Karachi listings.';
    e.target.reset();
  });
}

/* Header Scroll State & IntersectionObserver Reveals */
const header = $('#siteHeader');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

function initReveals() {
  const targets = $$('.reveal');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

function initHeroParallax() {
  const hero = $('.hero');
  const cards = $$('.float-card[data-depth]');
  const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!hero || reduced || !pointerFine || !cards.length) return;

  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  const updateCards = () => {
    frame = 0;
    const bounds = hero.getBoundingClientRect();
    const offsetX = pointerX - (bounds.left + bounds.width / 2);
    const offsetY = pointerY - (bounds.top + bounds.height / 2);

    cards.forEach(card => {
      const depth = Number(card.dataset.depth) || 0;
      card.style.setProperty('--parallax-x', `${offsetX * depth * 0.5}px`);
      card.style.setProperty('--parallax-y', `${offsetY * depth * 0.5}px`);
    });
  };

  hero.addEventListener('pointermove', event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!frame) frame = requestAnimationFrame(updateCards);
  });

  hero.addEventListener('pointerleave', () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    cards.forEach(card => {
      card.style.setProperty('--parallax-x', '0px');
      card.style.setProperty('--parallax-y', '0px');
    });
  });
}

/* Testimonials Carousel: renders 3 cards at a time from TESTIMONIALS */
function initTestimonials() {
  const grid = $('#testimonialsGrid');
  const dotsWrap = $('#testimonialsDots');
  if (!grid) return;

  const PER_VIEW = 3;
  const totalPages = Math.ceil(TESTIMONIALS.length / PER_VIEW);
  let pageIndex = 0;

  function testimonialCardHtml(t, stagger) {
    return `
      <article class="testimonial-card reveal is-visible" style="--stagger-index: ${stagger}">
        <div class="t-top">
          <div class="t-avatar">${t.initials}</div>
          <div>
            <h3>${t.name}</h3>
            <span>${t.meta}</span>
          </div>
        </div>
        <p class="t-quote">&ldquo;${t.quote}&rdquo;</p>
        <div class="t-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
      </article>`;
  }

  function renderDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = Array.from({ length: totalPages }, (_, i) =>
      `<button type="button" class="t-dot${i === pageIndex ? ' on' : ''}" data-page="${i}" aria-label="Go to testimonial page ${i + 1}"></button>`
    ).join('');
    dotsWrap.querySelectorAll('.t-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        pageIndex = Number(dot.dataset.page);
        renderPage();
      });
    });
  }

  function renderPage() {
    const start = pageIndex * PER_VIEW;
    const slice = TESTIMONIALS.slice(start, start + PER_VIEW);
    grid.innerHTML = slice.map((t, i) => testimonialCardHtml(t, i)).join('');
    renderDots();
  }

  const prevBtn = $('#testimonialsPrev');
  const nextBtn = $('#testimonialsNext');

  if (prevBtn) prevBtn.addEventListener('click', () => {
    pageIndex = (pageIndex - 1 + totalPages) % totalPages;
    renderPage();
  });

  if (nextBtn) nextBtn.addEventListener('click', () => {
    pageIndex = (pageIndex + 1) % totalPages;
    renderPage();
  });

  renderPage();
}

render();
renderMapExplorer();
renderAnalytics('kn-gohar-green-city');
initTestimonials();
initReveals();
initHeroParallax();

/* Page Loader: fade out once page is ready, then hand off to hero */
const pageLoader = $('#site-preloader');
if (pageLoader) {
  const hideLoader = () => {
    pageLoader.classList.add('fade-out');
    window.setTimeout(() => {
      pageLoader.classList.add('site-preloader-hidden');
    }, 500);
  };
  window.addEventListener('load', hideLoader);
  window.setTimeout(hideLoader, 2500);
}
