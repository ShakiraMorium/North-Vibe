export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  console.log('[Stripe Webhook] Event received:', req.body);
  return res.status(200).json({ received: true });
}
