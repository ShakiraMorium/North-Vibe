import { db } from '../../lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  db.addSubscriber(email);
  return res.status(200).json({ success: true, message: 'Subscribed to North Vibe drops.' });
}
