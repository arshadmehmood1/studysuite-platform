import Database from 'better-sqlite3';
import { app } from 'electron';
import path from 'path';

const dbPath = path.join(app.getPath('userData'), 'market_intel.sqlite');
const db = new Database(dbPath);

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      url TEXT,
      source TEXT,
      tags TEXT,
      mis_score REAL,
      search_volume INTEGER,
      competition_difficulty INTEGER,
      trend_coefficient REAL,
      complexity INTEGER,
      track TEXT DEFAULT 'Standalone',
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS scans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT,
      status TEXT,
      duration INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Migration: Add new columns if they don't exist
  const tableInfo = db.prepare("PRAGMA table_info(projects)").all() as any[];
  const columns = tableInfo.map(c => c.name);
  
  if (!columns.includes('complexity')) {
    db.exec("ALTER TABLE projects ADD COLUMN complexity INTEGER");
  }
  if (!columns.includes('track')) {
    db.exec("ALTER TABLE projects ADD COLUMN track TEXT DEFAULT 'Standalone'");
  }

  // Seed data if empty
  const count = db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number };
  if (count.count === 0) {
    const seed = db.prepare(`
      INSERT INTO projects (name, description, url, source, tags, mis_score, search_volume, competition_difficulty, trend_coefficient, complexity, track)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    seed.run('Logic Gate Sim', 'Interactive online circuit simulator for computer science students.', 'https://producthunt.com/post/logic-sim', 'ProductHunt', 'Education,SaaS', 88.5, 12500, 15, 1.2, 7, 'StudySuite');
    seed.run('AI Citation Pro', 'Automatic BibTeX generator from PDF abstracts using GPT-4o.', 'https://github.com/citational/ai-cite', 'GitHub', 'AI,Research', 72.1, 8900, 45, 1.1, 5, 'StudySuite');
    seed.run('Simple Markdown Ads', 'Privacy-first ad network for developer documentation.', 'https://news.ycombinator.com/item?id=123', 'HackerNews', 'Ads,SaaS', 92.4, 25000, 10, 1.4, 2, 'Standalone');
    seed.run('Mood Pomodoro', 'A pomodoro timer that suggests background music based on your mood.', 'https://twitter.com/mood-pomo', 'Twitter', 'Productivity', 81.2, 12000, 15, 1.3, 3, 'Standalone');
  }
}

export default db;
