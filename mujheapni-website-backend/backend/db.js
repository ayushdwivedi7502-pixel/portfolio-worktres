import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, 'data', 'contactMessages.json');
let writeLock = Promise.resolve();

async function ensureDatabaseFile() {
  try {
    await fs.access(filePath);
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify({ messages: [] }, null, 2), 'utf8');
  }
}

async function readDatabase() {
  await ensureDatabaseFile();
  const content = await fs.readFile(filePath, 'utf8');
  return JSON.parse(content);
}

async function writeDatabase(data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

export async function saveMessage({ name, email, message }) {
  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    created_at: new Date().toISOString()
  };

  writeLock = writeLock.then(async () => {
    const db = await readDatabase();
    db.messages.push(newMessage);
    await writeDatabase(db);
  });

  await writeLock;
  return newMessage;
}
