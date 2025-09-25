import { Product } from "./products.js";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
};

const STORAGE_KEY = "mini-webshop-cart-v1";

export function loadCart(): CartItem[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function addToCart(product: Product, qty = 1) {
  const cart = loadCart();
  const idx = cart.findIndex((c) => c.id === product.id);
  if (idx >= 0) {
    cart[idx].qty += qty;
  } else {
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

export function updateQty(id: string, qty: number) {
  let cart = loadCart();
  cart = cart
    .map((item) => (item.id === id ? { ...item, qty } : item))
    .filter((i) => i.qty > 0);
  saveCart(cart);
}

export function removeItem(id: string) {
  const cart = loadCart().filter((i) => i.id !== id);
  saveCart(cart);
}

export function cartTotal(): number {
  return loadCart().reduce((s, i) => s + i.price * i.qty, 0);
}

export function cartCount(): number {
  return loadCart().reduce((s, i) => s + i.qty, 0);
}
