import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '../../data/cards.json');
const BACKUP_DIR = path.join(__dirname, '../../data/backup');

class DataStore {
  constructor() {
    this.isWriting = false;
    this.writeQueue = [];
    this.ensureDataFile();
  }

  async ensureDataFile() {
    try {
      await fs.access(DATA_FILE);
    } catch {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.mkdir(BACKUP_DIR, { recursive: true });
      await this.writeCards({ cards: [], lastModified: new Date().toISOString() });
    }
  }

  async readCards() {
    try {
      const data = await fs.readFile(DATA_FILE, 'utf8');
      const parsed = JSON.parse(data);
      return {
        cards: parsed.cards || [],
        lastModified: parsed.lastModified || new Date().toISOString()
      };
    } catch (error) {
      console.error('Error reading cards:', error);
      return { cards: [], lastModified: new Date().toISOString() };
    }
  }

  async writeCards(data) {
    if (this.isWriting) {
      return new Promise((resolve, reject) => {
        this.writeQueue.push({ data, resolve, reject });
      });
    }

    this.isWriting = true;
    try {
      // Create backup before writing
      await this.backupData();
      
      const dataToWrite = {
        ...data,
        lastModified: new Date().toISOString()
      };
      
      await fs.writeFile(DATA_FILE, JSON.stringify(dataToWrite, null, 2));
      
      // Process queue
      while (this.writeQueue.length > 0) {
        const { data: queuedData, resolve } = this.writeQueue.shift();
        await fs.writeFile(DATA_FILE, JSON.stringify({
          ...queuedData,
          lastModified: new Date().toISOString()
        }, null, 2));
        resolve();
      }
    } catch (error) {
      throw error;
    } finally {
      this.isWriting = false;
    }
  }

  async backupData() {
    try {
      const data = await fs.readFile(DATA_FILE, 'utf8');
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupFile = path.join(BACKUP_DIR, `cards-${timestamp}.json`);
      await fs.writeFile(backupFile, data);
    } catch (error) {
      console.warn('Failed to create backup:', error);
    }
  }
}

export const dataStore = new DataStore();