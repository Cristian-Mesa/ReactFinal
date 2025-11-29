import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data.json');

export function readDB() {
  try {
    if (!fs.existsSync(dbPath)) {
      const initial = { users: [], favorites: [] };
      fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2));
      return initial;
    }
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
  } catch {
    return { users: [], favorites: [] };
  }
}

export function writeDB(data: any) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}
