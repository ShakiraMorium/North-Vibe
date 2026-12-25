import { GARMENTS } from '../constants/garments.js';

export function checkStock(garmentId) {
  const product = GARMENTS.find((g) => g.id === garmentId);
  if (!product) return { status: 'out_of_stock', count: 0 };
  
  if (product.stock <= 0) return { status: 'out_of_stock', count: 0 };
  if (product.stock <= 8) return { status: 'low_stock', count: product.stock };
  return { status: 'in_stock', count: product.stock };
}
