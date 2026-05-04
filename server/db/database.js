const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'jackinet.db');

let db;

function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initSchema();
  }
  return db;
}

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS businesses (
      id TEXT PRIMARY KEY,
      osm_id TEXT,
      osm_type TEXT,
      name TEXT NOT NULL,
      category TEXT,
      subcategory TEXT,
      address TEXT,
      city TEXT,
      zip TEXT,
      phone TEXT,
      website TEXT,
      hours TEXT,
      description TEXT,
      lat REAL,
      lon REAL,
      yelp_id TEXT,
      yelp_rating REAL,
      yelp_review_count INTEGER,
      yelp_url TEXT,
      yelp_image_url TEXT,
      tags TEXT,
      source TEXT DEFAULT 'osm',
      fetched_at INTEGER,
      created_at INTEGER DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS overpass_cache (
      id INTEGER PRIMARY KEY,
      query_key TEXT UNIQUE NOT NULL,
      data TEXT NOT NULL,
      fetched_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pending_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT,
      address TEXT,
      city TEXT,
      zip TEXT,
      phone TEXT,
      website TEXT,
      hours TEXT,
      description TEXT,
      owner_email TEXT,
      status TEXT DEFAULT 'pending',
      submitted_at INTEGER DEFAULT (unixepoch())
    );

    CREATE INDEX IF NOT EXISTS idx_businesses_category ON businesses(category);
    CREATE INDEX IF NOT EXISTS idx_businesses_city ON businesses(city);
    CREATE INDEX IF NOT EXISTS idx_businesses_zip ON businesses(zip);
    CREATE INDEX IF NOT EXISTS idx_businesses_name ON businesses(name);
  `);
}

module.exports = { getDb };
