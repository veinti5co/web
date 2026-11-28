const storeData = loadStoreData();

document.getElementById("brand-name").textContent = storeData.brand;
document.getElementById("banner-title").textContent = storeData.bannerTitle;
document.getElementById("banner-subtitle").textContent = storeData.bannerSubtitle;

const promosGrid = document.getElementById("promos-grid");
promosGrid.innerHTML = storeData.promotions
  .map(
    (p) => `
    <article class="card">
      <div class="card-body">
        <small>${p.tag}</small>
        <h3>${p.title}</h3>
      </div>
    </article>
  `
  )
  .join("");

const catalogGrid = document.getElementById("catalog-grid");
const searchInput = document.getElementById("search-input");

function renderCatalog(filterText = "") {
  const q = filterText.trim().toLowerCase();
  const filtered = storeData.products.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
  );

  catalogGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <p class="price">${formatCOP(item.price)}</p>
          <button class="btn" onclick="openModal('${item.id}')">Ver detalle</button>
        </div>
      </article>
    `
    )
    .join("");
}

searchInput.addEventListener("input", (e) => renderCatalog(e.target.value));
renderCatalog();

// Modal y WhatsApp
const modal = document.getElementById("product-modal");
const closeModalBtn = document.getElementById("close-modal");

function openModal(id) {
  const item = storeData.products.find((p) => p.id === id);
  if (!item) return;

  document.getElementById("modal-img").src = item.image;
  document.getElementById("modal-img").alt = item.title;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-desc").textContent = item.description;
  document.getElementById("modal-price").textContent = formatCOP(item.price);

  const msg = encodeURIComponent(
    `Hola, quiero pedir: ${item.title} (${formatCOP(item.price)}).`
  );
  document.getElementById("modal-whatsapp").href =
    `https://wa.me/${storeData.whatsappNumber}?text=${msg}`;

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
});

// Reproductor visual simple
let trackIndex = 0;
let playing = false;
const trackTitle = document.getElementById("track-title");

function updateTrackLabel() {
  const status = playing ? "▶" : "❚❚";
  trackTitle.textContent = `${status} ${storeData.tracks[trackIndex] || "Track"}`;
}

document.getElementById("toggle-play").addEventListener("click", () => {
  playing = !playing;
  updateTrackLabel();
});

document.getElementById("next-track").addEventListener("click", () => {
  trackIndex = (trackIndex + 1) % storeData.tracks.length;
  updateTrackLabel();
});
updateTrackLabel();

// Splash
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("splash").classList.add("hide");
  }, 250);
});