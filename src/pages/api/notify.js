import { emailService } from '../../lib/modulify/email.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, garmentId } = req.body;
  await emailService.sendBackInStockAlert(email, garmentId);
  return res.status(200).json({ success: true, message: 'Alert registered.' });
}
