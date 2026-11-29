
const money = n => n == null ? "Liên hệ" : new Intl.NumberFormat("vi-VN").format(n) + "đ";

const grid = document.getElementById("productGrid");
const categoryFilter = document.getElementById("categoryFilter");
const sourceFilter = document.getElementById("sourceFilter");
const tabs = [...document.querySelectorAll(".tab")];

let currentFilter = "all";
let currentProductImages = [];
let currentImageIndex = 0;

const categories = [...new Set(PRODUCTS.map(p => p.category))];
categories.forEach(c => categoryFilter.add(new Option(c, c)));

function productImages(p) {
  const images = Array.isArray(p.images) ? p.images.filter(Boolean) : [];
  if (images.length) return images;
  return p.image ? [p.image] : [];
}

function sourceLabel(type) {
  return type === "curated" ? "CURATED SELECTION" : "NEW ARRIVAL";
}

function productCard(p) {
  const el = document.createElement("article");
  el.className = "product-card";

  const typeLabel = sourceLabel(p.sourceType);
  const images = productImages(p);
  const photo = document.createElement("div");
  photo.className = "product-photo";

  if (images[0]) {
    photo.style.backgroundImage = `url("${images[0]}")`;
  }

  photo.innerHTML = `
    <span class="product-tag">${p.canRent && p.canBuy ? "RENT & BUY" : p.canRent ? "RENT" : "SHOP"}</span>
    <span class="source-tag">${typeLabel}</span>
  `;

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = p.name;

  const prices = document.createElement("div");
  prices.className = "product-prices";
  prices.innerHTML = `
    ${p.canRent ? `<span>Thuê <strong>${money(p.rentalPrice)}/${p.rentalUnit || "ngày"}</strong></span>` : ""}
    ${p.canBuy ? `<span>Mua <strong>${money(p.salePrice)}</strong></span>` : ""}
  `;

  const code = document.createElement("div");
  code.className = "product-code";
  code.textContent = p.code;

  el.append(photo, name, prices, code);
  el.addEventListener("click", () => showProduct(p));

  return el;
}

function render() {
  const category = categoryFilter.value;
  const source = sourceFilter.value;

  const list = PRODUCTS.filter(p =>
    (currentFilter === "all" || (currentFilter === "rent" ? p.canRent : p.canBuy)) &&
    (category === "all" || p.category === category) &&
    (source === "all" || (p.sourceType || "new") === source)
  );

  grid.replaceChildren(...list.map(productCard));
  document.getElementById("emptyState").hidden = list.length > 0;
}

tabs.forEach(t => t.addEventListener("click", () => {
  currentFilter = t.dataset.filter;
  tabs.forEach(x => x.classList.toggle("active", x === t));
  render();
}));

categoryFilter.addEventListener("change", render);
sourceFilter.addEventListener("change", render);

// ALBUM ẢNH SẢN PHẨM
function updateGallery() {
  const photo = document.getElementById("modalPhoto");
  const image = photo.querySelector(".gallery-image");
  const counter = photo.querySelector(".gallery-counter");
  const dots = photo.querySelector(".gallery-dots");

  if (!image) return;

  image.src = currentProductImages[currentImageIndex];
  image.alt = `Ảnh sản phẩm ${currentImageIndex + 1}`;
  counter.textContent = `${currentImageIndex + 1}/${currentProductImages.length}`;

  dots.replaceChildren();

  currentProductImages.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "gallery-dot" + (index === currentImageIndex ? " active" : "");
    dot.setAttribute("aria-label", `Xem ảnh ${index + 1}`);
    dot.addEventListener("click", e => {
      e.stopPropagation();
      currentImageIndex = index;
      updateGallery();
    });
    dots.append(dot);
  });

  const previous = photo.querySelector(".gallery-prev");
  const next = photo.querySelector(".gallery-next");

  previous.hidden = currentProductImages.length <= 1;
  next.hidden = currentProductImages.length <= 1;
  counter.hidden = currentProductImages.length <= 1;
  dots.hidden = currentProductImages.length <= 1;
}

function changeGalleryImage(direction) {
  if (currentProductImages.length <= 1) return;

  currentImageIndex =
    (currentImageIndex + direction + currentProductImages.length) %
    currentProductImages.length;

  updateGallery();
}

function showProduct(p) {
  currentProductImages = productImages(p);
  currentImageIndex = 0;

  const photo = document.getElementById("modalPhoto");
  photo.innerHTML = "";
  photo.classList.remove("gallery-zoomed");

  const image = document.createElement("img");
  image.className = "gallery-image";
  image.alt = p.name;
  image.addEventListener("click", () => {
    photo.classList.toggle("gallery-zoomed");
  });

  const counter = document.createElement("span");
  counter.className = "gallery-counter";

  const dots = document.createElement("div");
  dots.className = "gallery-dots";

  const previous = document.createElement("button");
  previous.className = "gallery-arrow gallery-prev";
  previous.type = "button";
  previous.textContent = "‹";
  previous.setAttribute("aria-label", "Ảnh trước");
  previous.addEventListener("click", e => {
    e.stopPropagation();
    changeGalleryImage(-1);
  });

  const next = document.createElement("button");
  next.className = "gallery-arrow gallery-next";
  next.type = "button";
  next.textContent = "›";
  next.setAttribute("aria-label", "Ảnh tiếp theo");
  next.addEventListener("click", e => {
    e.stopPropagation();
    changeGalleryImage(1);
  });

  photo.append(image, counter, dots, previous, next);
  updateGallery();

  document.getElementById("modalCode").textContent =
    `${p.code} · ${p.category.toUpperCase()} · ${sourceLabel(p.sourceType)}`;

  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDescription").textContent =
    p.description || "Liên hệ Chuuerale để biết thêm chi tiết.";

  document.getElementById("modalPrices").innerHTML = `
    ${p.canRent ? `<div>Giá thuê: <strong>${money(p.rentalPrice)}/${p.rentalUnit || "ngày"}</strong></div>` : ""}
    ${p.canBuy ? `<div>Giá mua: <strong>${money(p.salePrice)}</strong></div>` : ""}
  `;

  document.getElementById("modalMeta").textContent =
    `Size: ${(p.sizes || []).join(", ") || "Liên hệ"} · Màu: ${(p.colors || []).join(", ") || "Liên hệ"} · ${p.status || ""}`;

  document.getElementById("modalOrder").href = CONTACT_URL;

  const modal = document.getElementById("productModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  const modal = document.getElementById("productModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-close]").forEach(x =>
  x.addEventListener("click", closeModal)
);

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();

  const modal = document.getElementById("productModal");
  if (!modal.classList.contains("open")) return;

  if (e.key === "ArrowLeft") changeGalleryImage(-1);
  if (e.key === "ArrowRight") changeGalleryImage(1);
});

// Vuốt ảnh trên điện thoại
const galleryArea = document.getElementById("modalPhoto");
let touchStartX = 0;
let touchStartY = 0;

galleryArea.addEventListener("touchstart", e => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

galleryArea.addEventListener("touchend", e => {
  const deltaX = e.changedTouches[0].screenX - touchStartX;
  const deltaY = e.changedTouches[0].screenY - touchStartY;

  if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
    changeGalleryImage(deltaX < 0 ? 1 : -1);
  }
}, { passive: true });

document.getElementById("contactButton").href = CONTACT_URL;

// FEEDBACK
const feedbackFiles = window.FEEDBACK_IMAGES || [];
const feedbackGrid = document.getElementById("feedbackGrid");
const feedbackEmpty = document.getElementById("feedbackEmpty");

if (feedbackFiles.length) {
  feedbackFiles.forEach(f => {
    const d = document.createElement("div");
    d.className = "feedback-photo";
    d.style.backgroundImage = `url('${f.image}')`;
    d.setAttribute("role", "img");
    d.setAttribute("aria-label", f.caption || "Khách hàng Chuuerale");

    if (f.caption) {
      const caption = document.createElement("span");
      caption.textContent = f.caption;
      d.append(caption);
    }

    feedbackGrid.append(d);
  });

  feedbackEmpty.hidden = true;
} else {
  feedbackGrid.hidden = true;
  feedbackEmpty.hidden = false;
}

document.getElementById("year").textContent = new Date().getFullYear();
render();
