const adminData = loadStoreData();
const form = document.getElementById("product-form");
const adminList = document.getElementById("admin-list");

function renderAdminList() {
  adminList.innerHTML = adminData.products
    .map(
      (item) => `
      <div class="admin-item">
        <div>
          <strong>${item.title}</strong> — ${formatCOP(item.price)}
        </div>
        <button class="btn-sm" onclick="deleteProduct('${item.id}')">Eliminar</button>
      </div>
    `
    )
    .join("");
}

function deleteProduct(id) {
  adminData.products = adminData.products.filter((p) => p.id !== id);
  saveStoreData(adminData);
  renderAdminList();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const newProduct = {
    id: String(Date.now()),
    title: document.getElementById("prod-title").value.trim(),
    price: Number(document.getElementById("prod-price").value),
    image: document.getElementById("prod-image").value.trim(),
    description: document.getElementById("prod-desc").value.trim()
  };
  adminData.products.unshift(newProduct);
  saveStoreData(adminData);
  form.reset();
  renderAdminList();
});

renderAdminList();