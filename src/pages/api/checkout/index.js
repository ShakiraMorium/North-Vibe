import { db } from '../../../lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { items, customer } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  const order = db.createOrder(items, customer || {});
  return res.status(200).json({
    success: true,
    orderId: order.id,
    checkoutUrl: `/checkout/confirm?orderId=${order.id}`,
  });
}
