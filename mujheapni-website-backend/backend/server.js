import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import portfolioData from './data/portfolioData.js';
import { saveMessage } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/api/portfolio', (req, res) => {
  res.json(portfolioData);
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  try {
    const saved = await saveMessage({ name, email, message });
    console.log('Contact form submitted:', { id: saved.id, name, email, message });
    res.json({ message: 'Thank you! Your message has been received.' });
  } catch (error) {
    console.error('Unable to save contact message:', error);
    res.status(500).json({ error: 'Unable to save your message at this time.' });
  }
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  });
}

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
