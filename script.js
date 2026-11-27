const money = n => n == null ? "Liên hệ" : new Intl.NumberFormat("vi-VN").format(n) + "đ";
const grid = document.getElementById("productGrid");
const categoryFilter = document.getElementById("categoryFilter");
const sourceFilter = document.getElementById("sourceFilter");
const tabs = [...document.querySelectorAll(".tab")];
let currentFilter = "all";

const categories = [...new Set(PRODUCTS.map(p => p.category))];
categories.forEach(c => categoryFilter.add(new Option(c, c)));

function sourceLabel(type) {
  return type === "curated" ? "CURATED SELECTION" : "NEW ARRIVAL";
}

function productCard(p) {
  const el = document.createElement("article");
  el.className = "product-card";
  const typeLabel = sourceLabel(p.sourceType);
  el.innerHTML = `
    <div class="product-photo" style="background-image:url('${p.image}')">
      <span class="product-tag">${p.canRent && p.canBuy ? "RENT & BUY" : p.canRent ? "RENT" : "SHOP"}</span>
      <span class="source-tag">${typeLabel}</span>
    </div>
    <h3 class="product-name">${p.name}</h3>
    <div class="product-prices">
      ${p.canRent ? `<span>Thuê <strong>${money(p.rentalPrice)}/${p.rentalUnit || "ngày"}</strong></span>` : ""}
      ${p.canBuy ? `<span>Mua <strong>${money(p.salePrice)}</strong></span>` : ""}
    </div>
    <div class="product-code">${p.code}</div>`;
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

function showProduct(p) {
  document.getElementById("modalPhoto").style.backgroundImage = `url('${p.image}')`;
  document.getElementById("modalCode").textContent = `${p.code} · ${p.category.toUpperCase()} · ${sourceLabel(p.sourceType)}`;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDescription").textContent = p.description || "Liên hệ Chuuerale để biết thêm chi tiết.";
  document.getElementById("modalPrices").innerHTML = `
    ${p.canRent ? `<div>Giá thuê: <strong>${money(p.rentalPrice)}/${p.rentalUnit || "ngày"}</strong></div>` : ""}
    ${p.canBuy ? `<div>Giá mua: <strong>${money(p.salePrice)}</strong></div>` : ""}`;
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
document.querySelectorAll("[data-close]").forEach(x => x.addEventListener("click", closeModal));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

document.getElementById("contactButton").href = CONTACT_URL;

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
