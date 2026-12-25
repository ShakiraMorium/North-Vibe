/**
 * @typedef {Object} Garment
 * @property {string} id
 * @property {string} name
 * @property {string} category
 * @property {number} price
 * @property {string} currency
 * @property {string} description
 * @property {string[]} images
 * @property {string[]} sizes
 * @property {string[]} colors
 * @property {number} stock
 * @property {boolean} isDrop
 * @property {string} printId
 * @property {string[]} details
 */

/**
 * @typedef {Object} CartItem
 * @property {string} id
 * @property {string} garmentId
 * @property {string} name
 * @property {number} price
 * @property {string} size
 * @property {string} color
 * @property {string} image
 * @property {number} quantity
 */

/**
 * @typedef {Object} DropRelease
 * @property {string} id
 * @property {string} title
 * @property {string} releaseDate
 * @property {string} status - 'upcoming' | 'live' | 'archived'
 * @property {string} description
 * @property {Garment[]} items
 */

export const ItemCategories = ['Outerwear', 'Bottoms', 'Tops', 'Accessories'];
