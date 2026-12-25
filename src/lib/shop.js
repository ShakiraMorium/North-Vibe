import { storage } from './modulify/storage.js';

const CART_KEY = 'nv_shopping_bag_v1';

export const shop = {
  getCart() {
    return storage.get(CART_KEY) || [];
  },

  addItem(garment, size = 'M', color = 'Obsidian Black') {
    const current = this.getCart();
    const existingIndex = current.findIndex(
      (item) => item.garmentId === garment.id && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      current[existingIndex].quantity += 1;
    } else {
      current.push({
        id: `${garment.id}-${size}-${Date.now()}`,
        garmentId: garment.id,
        name: garment.name,
        price: garment.price,
        size,
        color,
        image: garment.images[0],
        quantity: 1,
      });
    }

    storage.set(CART_KEY, current);
    return current;
  },

  updateQuantity(itemId, quantity) {
    let current = this.getCart();
    if (quantity <= 0) {
      current = current.filter((item) => item.id !== itemId);
    } else {
      current = current.map((item) => (item.id === itemId ? { ...item, quantity } : item));
    }
    storage.set(CART_KEY, current);
    return current;
  },

  removeItem(itemId) {
    const current = this.getCart().filter((item) => item.id !== itemId);
    storage.set(CART_KEY, current);
    return current;
  },

  clearCart() {
    storage.remove(CART_KEY);
    return [];
  }
};
