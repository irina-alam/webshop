import { products } from "./products.js";
import { addToCart, cartCount } from "./cart.js";
function renderProducts() {
    const container = document.getElementById("products");
    if (!container)
        return;
    container.innerHTML = "";
    products.forEach((p) => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price} SEK</p>
      <button data-id="${p.id}">Add to Cart</button>
    `;
        container.appendChild(div);
    });
    container.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const product = products.find((p) => p.id === id);
            if (product) {
                addToCart(product);
                updateCartBadge();
            }
        });
    });
}
function updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if (badge) {
        badge.textContent = String(cartCount());
    }
}
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    updateCartBadge();
});
