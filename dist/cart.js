const STORAGE_KEY = "mini-webshop-cart-v1";
export function loadCart() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw)
        return [];
    try {
        return JSON.parse(raw);
    }
    catch (_a) {
        return [];
    }
}
export function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}
export function addToCart(product, qty = 1) {
    const cart = loadCart();
    const idx = cart.findIndex((c) => c.id === product.id);
    if (idx >= 0) {
        cart[idx].qty += qty;
    }
    else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty,
            image: product.image,
        });
    }
    saveCart(cart);
}
export function updateQty(id, qty) {
    let cart = loadCart();
    cart = cart
        .map((item) => (item.id === id ? Object.assign(Object.assign({}, item), { qty }) : item))
        .filter((i) => i.qty > 0);
    saveCart(cart);
}
export function removeItem(id) {
    const cart = loadCart().filter((i) => i.id !== id);
    saveCart(cart);
}
export function cartTotal() {
    return loadCart().reduce((s, i) => s + i.price * i.qty, 0);
}
export function cartCount() {
    return loadCart().reduce((s, i) => s + i.qty, 0);
}
