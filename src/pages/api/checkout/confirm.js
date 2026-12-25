export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { orderId } = req.body;
  return res.status(200).json({
    success: true,
    orderId,
    message: 'Payment confirmed. Garment dispatched to logistics queue.',
  });
}
