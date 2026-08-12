export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    created_at: new Date().toISOString()
  };

  // If MongoDB URI is set, save to MongoDB
  if (process.env.MONGODB_URI) {
    try {
      const { MongoClient } = await import('mongodb');
      const client = new MongoClient(process.env.MONGODB_URI);
      await client.connect();
      const db = client.db(process.env.MONGODB_DB || 'portfolio');
      await db.collection('messages').insertOne(newMessage);
      await client.close();
    } catch (error) {
      console.error('MongoDB save error:', error);
      // Don't fail the request — still return success to user
    }
  }

  console.log('Contact form submission:', newMessage);
  return res.status(200).json({ message: 'Thank you! Your message has been received.' });
}
