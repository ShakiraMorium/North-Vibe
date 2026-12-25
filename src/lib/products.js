import { GARMENTS } from '../constants/garments.js';

export function getProductById(id) {
  return GARMENTS.find((g) => g.id === id) || null;
}

export function getProductsByCategory(category) {
  if (!category || category === 'All') return GARMENTS;
  return GARMENTS.filter((g) => g.category.toLowerCase() === category.toLowerCase());
}

export function getDropProducts() {
  return GARMENTS.filter((g) => g.isDrop);
}
