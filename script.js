

/* ---- Image Data (using picsum with deterministic seeds) ---- */
const ALL_IMAGES = [
  /* Nature */
  { id: 1,  title: "Morning Mist Valley",      cat: "nature",       w: 1600, h: 1067, seed: 10  },
  { id: 2,  title: "Alpine Meadow Bloom",      cat: "nature",       w: 1600, h: 1067, seed: 20  },
  { id: 3,  title: "Coastal Cliffs at Dawn",   cat: "nature",       w: 1600, h: 1200, seed: 30  },
  { id: 4,  title: "River Delta Aerial",       cat: "nature",       w: 1600, h: 900,  seed: 40  },
  { id: 5,  title: "Autumn Forest Path",       cat: "nature",       w: 1600, h: 1067, seed: 50  },
  { id: 6,  title: "Northern Lights",          cat: "nature",       w: 1600, h: 1067, seed: 60  },
  /* Animals */
  { id: 7,  title: "Majestic Snow Leopard",    cat: "animals",      w: 1600, h: 1067, seed: 70  },
  { id: 8,  title: "Humpback Whale Breach",    cat: "animals",      w: 1600, h: 1200, seed: 80  },
  { id: 9,  title: "Eagle in Flight",          cat: "animals",      w: 1600, h: 1067, seed: 90  },
  { id: 10, title: "Red Fox in Snow",          cat: "animals",      w: 1600, h: 900,  seed: 100 },
  { id: 11, title: "Butterfly on Lavender",    cat: "animals",      w: 1600, h: 1067, seed: 110 },
  { id: 12, title: "Cheetah at Sunset",        cat: "animals",      w: 1600, h: 1067, seed: 120 },
  /* Travel */
  { id: 13, title: "Santorini Sunset",         cat: "travel",       w: 1600, h: 1067, seed: 130 },
  { id: 14, title: "Kyoto Bamboo Grove",       cat: "travel",       w: 1600, h: 1200, seed: 140 },
  { id: 15, title: "Moroccan Medina Streets",  cat: "travel",       w: 1600, h: 1067, seed: 150 },
  { id: 16, title: "Iceland Waterfall Hike",   cat: "travel",       w: 1600, h: 900,  seed: 160 },
  { id: 17, title: "Havana Vintage Cars",      cat: "travel",       w: 1600, h: 1067, seed: 170 },
  { id: 18, title: "Patagonian Glaciers",      cat: "travel",       w: 1600, h: 1067, seed: 180 },
  /* Architecture */
  { id: 19, title: "Steel & Glass Tower",      cat: "architecture", w: 1600, h: 1200, seed: 190 },
  { id: 20, title: "Ancient Roman Columns",    cat: "architecture", w: 1600, h: 1067, seed: 200 },
  { id: 21, title: "Bauhaus Interior",         cat: "architecture", w: 1600, h: 900,  seed: 210 },
  { id: 22, title: "Bridge at Blue Hour",      cat: "architecture", w: 1600, h: 1067, seed: 220 },
  { id: 23, title: "Japanese Temple Gate",     cat: "architecture", w: 1600, h: 1200, seed: 230 },
  { id: 24, title: "Spiral Staircase Study",   cat: "architecture", w: 1600, h: 1067, seed: 240 },
  /* Food */
  { id: 25, title: "Artisan Sourdough",        cat: "food",         w: 1600, h: 1067, seed: 250 },
  { id: 26, title: "Kyoto Ramen Bowl",         cat: "food",         w: 1600, h: 1067, seed: 260 },
  { id: 27, title: "Harvest Cheese Board",     cat: "food",         w: 1600, h: 900,  seed: 270 },
  { id: 28, title: "Coastal Seafood Platter",  cat: "food",         w: 1600, h: 1067, seed: 280 },
  { id: 29, title: "Patisserie Window",        cat: "food",         w: 1600, h: 1200, seed: 290 },
  { id: 30, title: "Morning Espresso",         cat: "food",         w: 1600, h: 1067, seed: 300 },
  /* Technology */
  { id: 31, title: "Circuit Board Close-up",   cat: "technology",   w: 1600, h: 1067, seed: 310 },
  { id: 32, title: "Data Centre Aisle",        cat: "technology",   w: 1600, h: 1200, seed: 320 },
  { id: 33, title: "Robotic Assembly Line",    cat: "technology",   w: 1600, h: 900,  seed: 330 },
  { id: 34, title: "Fibre Optic Threads",      cat: "technology",   w: 1600, h: 1067, seed: 340 },
  { id: 35, title: "Drone Fleet Testing",      cat: "technology",   w: 1600, h: 1067, seed: 350 },
  { id: 36, title: "Holographic Interface",    cat: "technology",   w: 1600, h: 1067, seed: 360 },
  /* People */
  { id: 37, title: "Street Musician, Lisbon",  cat: "people",       w: 1600, h: 1067, seed: 370 },
  { id: 38, title: "Fisherman at Dawn",        cat: "people",       w: 1600, h: 1200, seed: 380 },
  { id: 39, title: "Artisan at the Wheel",     cat: "people",       w: 1600, h: 1067, seed: 390 },
  { id: 40, title: "Children Playing, Oaxaca", cat: "people",       w: 1600, h: 900,  seed: 400 },
  { id: 41, title: "Elderly Painter, Florence",cat: "people",       w: 1600, h: 1067, seed: 410 },
  { id: 42, title: "Ballet Rehearsal",         cat: "people",       w: 1600, h: 1200, seed: 420 },
];

/* ---- State ---- */
let currentCat  = "all";
let searchQuery = "";
let favorites   = new Set(JSON.parse(localStorage.getItem("lum_favs") || "[]"));
let visibleCount = 12;
const BATCH      = 12;
let filtered     = [];
let lbIndex      = 0;
let slideshowTimer = null;
let viewMode     = "grid"; // grid | masonry

/* ---- DOM Refs ---- */
const grid        = document.getElementById("galleryGrid");
const noResults   = document.getElementById("noResults");
const loadMoreWrap= document.getElementById("loadMoreWrap");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const galleryCount= document.getElementById("galleryCount");
const searchInput = document.getElementById("searchInput");
const searchInputM= document.getElementById("searchInputMobile");
const searchClear = document.getElementById("searchClear");
const filterBtns  = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");
const navbar      = document.getElementById("navbar");
const scrollTopBtn= document.getElementById("scrollTop");
const viewGridBtn = document.getElementById("viewGrid");
const viewMsnBtn  = document.getElementById("viewMasonry");

/* Lightbox */
const lightbox    = document.getElementById("lightbox");
const lbImg       = document.getElementById("lbImg");
const lbLoading   = document.getElementById("lbLoading");
const lbClose     = document.getElementById("lbClose");
const lbPrev      = document.getElementById("lbPrev");
const lbNext      = document.getElementById("lbNext");
const lbTitle     = document.getElementById("lbTitle");
const lbCategory  = document.getElementById("lbCategory");
const lbDims      = document.getElementById("lbDims");
const lbFav       = document.getElementById("lbFav");
const lbSlide     = document.getElementById("lbSlide");
const lbDownload  = document.getElementById("lbDownload");
const lbCounter   = document.getElementById("lbCounter");
const lbBackdrop  = document.getElementById("lightboxBackdrop");

/* Upload */
const uploadBtn   = document.getElementById("uploadBtn");
const uploadModal = document.getElementById("uploadModal");
const uploadClose = document.getElementById("uploadClose");
const uploadZone  = document.getElementById("uploadZone");
const fileInput   = document.getElementById("fileInput");
const uploadFields= document.getElementById("uploadFields");
const uploadConfirm= document.getElementById("uploadConfirm");
const uploadPreviews = document.getElementById("uploadPreviews");
const uploadTitle = document.getElementById("uploadTitle");
const uploadCat   = document.getElementById("uploadCat");

/* ---- Helpers ---- */
function imgSrc(seed, w, h) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}
function thumbSrc(seed) {
  return `https://picsum.photos/seed/${seed}/600/400`;
}

function getFiltered() {
  return ALL_IMAGES.filter(img => {
    const matchCat  = currentCat === "all" || img.cat === currentCat;
    const q         = searchQuery.toLowerCase();
    const matchSearch = !q || img.title.toLowerCase().includes(q) || img.cat.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
}

function saveFavs() {
  localStorage.setItem("lum_favs", JSON.stringify([...favorites]));
}

/* ---- Render Gallery ---- */
function renderGallery(append = false) {
  filtered = getFiltered();
  const slice = filtered.slice(0, visibleCount);

  if (!append) {
    grid.innerHTML = "";
  }

  const existing = grid.querySelectorAll(".card").length;
  const toRender = append ? filtered.slice(existing, visibleCount) : slice;

  if (filtered.length === 0) {
    noResults.style.display = "flex";
    loadMoreWrap.style.display = "none";
    galleryCount.textContent = "0 images";
    return;
  }
  noResults.style.display = "none";

  galleryCount.textContent = `${filtered.length} image${filtered.length !== 1 ? "s" : ""}`;

  toRender.forEach((img, i) => {
    const card = createCard(img, i);
    grid.appendChild(card);
  });

  loadMoreWrap.style.display = visibleCount < filtered.length ? "block" : "none";

  // Apply view mode
  applyViewMode();

  // Lazy load
  initLazyLoad();

  // Scroll reveal
  initReveal();
}

function createCard(img, animIndex) {
  const card = document.createElement("div");
  card.className = "card reveal";
  card.style.animationDelay = `${(animIndex % BATCH) * 0.04}s`;
  card.dataset.id = img.id;

  const favClass = favorites.has(img.id) ? "fav-btn fav-active" : "fav-btn";

  card.innerHTML = `
    <div class="card-img-wrap">
      <img
        class="card-img"
        data-src="${thumbSrc(img.seed)}"
        alt="${img.title}"
        width="${img.w}"
        height="${img.h}"
        loading="lazy"
      />
      <div class="card-skeleton"></div>
      <div class="card-overlay">
        <span class="card-cat-badge">${img.cat}</span>
        <span class="card-title-overlay">${img.title}</span>
      </div>
    </div>
    <div class="card-body">
      <span class="card-title">${img.title}</span>
      <div class="card-actions">
        <button class="card-action ${favClass}" data-id="${img.id}" aria-label="Favourite">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
    </div>
  `;

  /* Open lightbox on card image click */
  card.querySelector(".card-img-wrap").addEventListener("click", () => {
    const globalIndex = filtered.findIndex(f => f.id === img.id);
    openLightbox(globalIndex);
  });

  /* Fav toggle */
  card.querySelector(".fav-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleFav(img.id);
    const btn = card.querySelector(".fav-btn");
    btn.classList.toggle("fav-active", favorites.has(img.id));
  });

  return card;
}

/* ---- View Mode ---- */
function applyViewMode() {
  grid.classList.remove("masonry-fallback");
  if (viewMode === "masonry") {
    grid.classList.add("masonry-fallback");
    // Remove fixed aspect-ratio from img wraps for masonry
    grid.querySelectorAll(".card-img-wrap").forEach(w => {
      w.style.aspectRatio = "";
      w.style.height = "";
    });
    grid.querySelectorAll(".card-img").forEach(img => {
      img.style.height = "auto";
      img.style.maxHeight = "none";
    });
  } else {
    grid.querySelectorAll(".card-img-wrap").forEach(w => {
      w.style.aspectRatio = "4/3";
    });
    grid.querySelectorAll(".card-img").forEach(img => {
      img.style.height = "";
      img.style.maxHeight = "";
    });
  }
}

viewGridBtn.addEventListener("click", () => {
  viewMode = "grid";
  viewGridBtn.classList.add("active");
  viewMsnBtn.classList.remove("active");
  renderGallery();
});

viewMsnBtn.addEventListener("click", () => {
  viewMode = "masonry";
  viewMsnBtn.classList.add("active");
  viewGridBtn.classList.remove("active");
  renderGallery();
});

/* ---- Lazy Loading ---- */
function initLazyLoad() {
  const imgs = grid.querySelectorAll(".card-img[data-src]");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          img.onload = () => img.classList.add("loaded");
          img.onerror = () => img.classList.add("loaded"); // hide skeleton on error too
          o.unobserve(img);
        }
      });
    }, { rootMargin: "200px 0px" });
    imgs.forEach(img => obs.observe(img));
  } else {
    imgs.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
      img.onload = () => img.classList.add("loaded");
    });
  }
}

/* ---- Scroll Reveal ---- */
function initReveal() {
  const reveals = document.querySelectorAll(".reveal:not(.visible)");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(el => obs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("visible"));
  }
}

/* ---- Filter ----- */
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCat = btn.dataset.cat;
    visibleCount = BATCH;
    renderGallery();
  });
});

/* ---- Search ---- */
function handleSearch(q) {
  searchQuery = q.trim();
  searchClear.style.display = q ? "flex" : "none";
  visibleCount = BATCH;
  renderGallery();
}

searchInput.addEventListener("input", e => {
  handleSearch(e.target.value);
  if (searchInputM) searchInputM.value = e.target.value;
});

if (searchInputM) {
  searchInputM.addEventListener("input", e => {
    handleSearch(e.target.value);
    searchInput.value = e.target.value;
  });
}

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  if (searchInputM) searchInputM.value = "";
  handleSearch("");
});

window.resetFilters = function() {
  searchQuery = "";
  currentCat = "all";
  searchInput.value = "";
  if (searchInputM) searchInputM.value = "";
  filterBtns.forEach(b => b.classList.remove("active"));
  filterBtns[0].classList.add("active");
  visibleCount = BATCH;
  renderGallery();
};

/* ---- Load More ---- */
loadMoreBtn.addEventListener("click", () => {
  visibleCount += BATCH;
  renderGallery(true);
  // After load more, trigger lazy load and reveal for new cards
  initLazyLoad();
  initReveal();
});

/* ---- Lightbox ---- */
function openLightbox(index) {
  lbIndex = index;
  lightbox.style.display = "block";
  document.body.style.overflow = "hidden";
  updateLightbox();
}

function closeLightbox() {
  lightbox.style.display = "none";
  document.body.style.overflow = "";
  stopSlideshow();
}

function updateLightbox() {
  const img = filtered[lbIndex];
  if (!img) return;

  lbLoading.classList.add("visible");
  lbImg.style.opacity = "0";

  lbTitle.textContent    = img.title;
  lbCategory.textContent = img.cat;
  lbDims.textContent     = `${img.w} × ${img.h} px`;
  lbCounter.textContent  = `${lbIndex + 1} / ${filtered.length}`;

  const src = imgSrc(img.seed, img.w, img.h);
  lbDownload.href = src;
  lbDownload.setAttribute("download", `lumiere-${img.title.toLowerCase().replace(/\s+/g, "-")}.jpg`);

  /* Update fav state */
  lbFav.classList.toggle("fav-active", favorites.has(img.id));

  /* Load image */
  const tempImg = new Image();
  tempImg.onload = () => {
    lbImg.src = src;
    lbImg.alt = img.title;
    lbImg.style.opacity = "1";
    lbLoading.classList.remove("visible");
  };
  tempImg.onerror = () => {
    lbImg.src = thumbSrc(img.seed);
    lbImg.style.opacity = "1";
    lbLoading.classList.remove("visible");
  };
  tempImg.src = src;

  /* Nav buttons */
  lbPrev.style.display = filtered.length < 2 ? "none" : "flex";
  lbNext.style.display = filtered.length < 2 ? "none" : "flex";
}

function lbNavigate(dir) {
  lbIndex = (lbIndex + dir + filtered.length) % filtered.length;
  updateLightbox();
}

lbClose.addEventListener("click", closeLightbox);
lbBackdrop.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => lbNavigate(-1));
lbNext.addEventListener("click", () => lbNavigate(1));

lbFav.addEventListener("click", () => {
  const img = filtered[lbIndex];
  if (!img) return;
  toggleFav(img.id);
  lbFav.classList.toggle("fav-active", favorites.has(img.id));
  /* Sync card */
  const card = grid.querySelector(`.card[data-id="${img.id}"] .fav-btn`);
  if (card) card.classList.toggle("fav-active", favorites.has(img.id));
});

/* Slideshow */
lbSlide.addEventListener("click", () => {
  if (slideshowTimer) {
    stopSlideshow();
  } else {
    startSlideshow();
  }
});

function startSlideshow() {
  lbSlide.classList.add("playing");
  lbSlide.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
  slideshowTimer = setInterval(() => lbNavigate(1), 3500);
}

function stopSlideshow() {
  lbSlide.classList.remove("playing");
  lbSlide.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
  clearInterval(slideshowTimer);
  slideshowTimer = null;
}

/* Touch swipe */
let touchStartX = 0;
lightbox.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) lbNavigate(dx < 0 ? 1 : -1);
}, { passive: true });

/* Keyboard */
document.addEventListener("keydown", e => {
  if (lightbox.style.display !== "none") {
    if (e.key === "Escape")      closeLightbox();
    if (e.key === "ArrowLeft")   lbNavigate(-1);
    if (e.key === "ArrowRight")  lbNavigate(1);
  }
});

/* ---- Favourites ---- */
function toggleFav(id) {
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  saveFavs();
}

/* ---- Dark Mode ---- */
function setTheme(dark) {
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  localStorage.setItem("lum_theme", dark ? "dark" : "light");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  setTheme(!isDark);
});

/* Persist theme */
const savedTheme = localStorage.getItem("lum_theme");
if (savedTheme) setTheme(savedTheme === "dark");
else if (window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme(true);

/* ---- Scroll ----- */
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 10);

  /* Scroll-to-top */
  const show = y > 400;
  scrollTopBtn.style.opacity = show ? "1" : "0";
  scrollTopBtn.style.pointerEvents = show ? "auto" : "none";
}, { passive: true });

scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---- Upload Modal ---- */
let uploadedFiles = [];

uploadBtn.addEventListener("click", () => {
  uploadModal.style.display = "flex";
});

uploadClose.addEventListener("click", closeUploadModal);

uploadModal.addEventListener("click", e => {
  if (e.target === uploadModal) closeUploadModal();
});

function closeUploadModal() {
  uploadModal.style.display = "none";
  uploadedFiles = [];
  uploadPreviews.innerHTML = "";
  uploadFields.style.display = "none";
  uploadTitle.value = "";
  uploadCat.value = "";
}

uploadZone.addEventListener("click", () => fileInput.click());

uploadZone.addEventListener("dragover", e => {
  e.preventDefault();
  uploadZone.classList.add("drag-over");
});

uploadZone.addEventListener("dragleave", () => uploadZone.classList.remove("drag-over"));

uploadZone.addEventListener("drop", e => {
  e.preventDefault();
  uploadZone.classList.remove("drag-over");
  handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener("change", e => handleFiles(e.target.files));

function handleFiles(files) {
  uploadedFiles = Array.from(files).filter(f => f.type.startsWith("image/"));
  uploadPreviews.innerHTML = "";

  uploadedFiles.forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      const div = document.createElement("div");
      div.className = "preview-thumb";
      div.innerHTML = `<img src="${e.target.result}" alt="${file.name}" />`;
      uploadPreviews.appendChild(div);
    };
    reader.readAsDataURL(file);
  });

  if (uploadedFiles.length > 0) {
    uploadFields.style.display = "flex";
    uploadTitle.value = uploadedFiles[0].name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
  }
}

uploadConfirm.addEventListener("click", () => {
  if (uploadedFiles.length === 0) return;
  const title = uploadTitle.value.trim() || "My Photo";
  const cat   = uploadCat.value || "nature";

  /* Add each uploaded file as a new entry using object URL */
  uploadedFiles.forEach(file => {
    const url = URL.createObjectURL(file);
    const newImg = {
      id: Date.now() + Math.random(),
      title,
      cat,
      w: 1600,
      h: 1067,
      seed: null,
      uploadUrl: url,
    };
    ALL_IMAGES.unshift(newImg);
  });

  closeUploadModal();
  visibleCount = BATCH;
  renderGallery();
});

/* Override imgSrc/thumbSrc to handle uploaded images */
const _origCreate = createCard;
/* Patch: card img src uses uploadUrl when seed is null */
function thumbSrcFor(img) {
  if (img.uploadUrl) return img.uploadUrl;
  return thumbSrc(img.seed);
}
function fullSrcFor(img) {
  if (img.uploadUrl) return img.uploadUrl;
  return imgSrc(img.seed, img.w, img.h);
}

/* ---- Patch renderGallery to use srcFor helpers ---- */
/* Redefine createCard to use correct src helpers */
const createCardBase = createCard;

/* We need to re-patch createCard since it uses thumbSrc internally.
   Re-declare it here to shadow the above. */
window._createCard = function(img, animIndex) {
  const card = document.createElement("div");
  card.className = "card reveal";
  card.style.animationDelay = `${(animIndex % BATCH) * 0.04}s`;
  card.dataset.id = img.id;

  const favClass = favorites.has(img.id) ? "fav-btn fav-active" : "fav-btn";

  card.innerHTML = `
    <div class="card-img-wrap">
      <img
        class="card-img"
        data-src="${thumbSrcFor(img)}"
        alt="${img.title}"
        width="${img.w}"
        height="${img.h}"
        loading="lazy"
      />
      <div class="card-skeleton"></div>
      <div class="card-overlay">
        <span class="card-cat-badge">${img.cat}</span>
        <span class="card-title-overlay">${img.title}</span>
      </div>
    </div>
    <div class="card-body">
      <span class="card-title">${img.title}</span>
      <div class="card-actions">
        <button class="card-action ${favClass}" data-id="${img.id}" aria-label="Favourite">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
    </div>
  `;

  card.querySelector(".card-img-wrap").addEventListener("click", () => {
    const globalIndex = filtered.findIndex(f => f.id === img.id);
    openLightbox(globalIndex);
  });

  card.querySelector(".fav-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleFav(img.id);
    const btn = card.querySelector(".fav-btn");
    btn.classList.toggle("fav-active", favorites.has(img.id));
  });

  return card;
};

/* Patch renderGallery to use _createCard */
function renderGallery(append = false) {
  filtered = getFiltered();
  const existing = append ? grid.querySelectorAll(".card").length : 0;
  const toRender = filtered.slice(existing, visibleCount);

  if (!append) grid.innerHTML = "";

  if (filtered.length === 0) {
    noResults.style.display = "flex";
    loadMoreWrap.style.display = "none";
    galleryCount.textContent = "0 images";
    return;
  }
  noResults.style.display = "none";
  galleryCount.textContent = `${filtered.length} image${filtered.length !== 1 ? "s" : ""}`;

  toRender.forEach((img, i) => {
    const card = window._createCard(img, i);
    grid.appendChild(card);
  });

  loadMoreWrap.style.display = visibleCount < filtered.length ? "block" : "none";
  applyViewMode();
  initLazyLoad();
  initReveal();
}

/* Patch updateLightbox to use fullSrcFor */
function updateLightbox() {
  const img = filtered[lbIndex];
  if (!img) return;

  lbLoading.classList.add("visible");
  lbImg.style.opacity = "0";

  lbTitle.textContent    = img.title;
  lbCategory.textContent = img.cat;
  lbDims.textContent     = `${img.w} × ${img.h} px`;
  lbCounter.textContent  = `${lbIndex + 1} / ${filtered.length}`;

  const src = fullSrcFor(img);
  lbDownload.href = src;
  lbDownload.setAttribute("download", `lumiere-${img.title.toLowerCase().replace(/\s+/g, "-")}.jpg`);
  lbFav.classList.toggle("fav-active", favorites.has(img.id));

  const tempImg = new Image();
  tempImg.onload = () => {
    lbImg.src = src;
    lbImg.alt = img.title;
    lbImg.style.opacity = "1";
    lbLoading.classList.remove("visible");
  };
  tempImg.onerror = () => {
    lbImg.src = thumbSrcFor(img);
    lbImg.style.opacity = "1";
    lbLoading.classList.remove("visible");
  };
  tempImg.src = src;

  lbPrev.style.display = filtered.length < 2 ? "none" : "flex";
  lbNext.style.display = filtered.length < 2 ? "none" : "flex";
}

/* ---- Hamburger (mobile) ---- */
const hamburger = document.getElementById("hamburger");
const mobileSearch = document.querySelector(".mobile-search");
hamburger.addEventListener("click", () => {
  const open = hamburger.getAttribute("aria-expanded") === "true";
  hamburger.setAttribute("aria-expanded", !open);
  mobileSearch.style.display = open ? "none" : "block";
});

/* ---- Init ---- */
renderGallery();

/* Hero CTA smooth scroll */
document.querySelector(".hero-cta").addEventListener("click", e => {
  e.preventDefault();
  document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
});
