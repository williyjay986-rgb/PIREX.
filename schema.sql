PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK(role IN ('user','admin')), salt TEXT NOT NULL, hash TEXT NOT NULL,
  favorites_json TEXT NOT NULL DEFAULT '[]', progress_json TEXT NOT NULL DEFAULT '{}', history_json TEXT NOT NULL DEFAULT '[]'
);
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires);
CREATE TABLE IF NOT EXISTS catalog (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, type TEXT NOT NULL, year INTEGER,
  description TEXT NOT NULL DEFAULT '', poster TEXT NOT NULL DEFAULT '', licensed INTEGER NOT NULL DEFAULT 0,
  media_url TEXT, media_type TEXT, seasons_json TEXT NOT NULL DEFAULT '[]', created_at TEXT, updated_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_catalog_type ON catalog(type);
CREATE TABLE IF NOT EXISTS ads (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, body TEXT NOT NULL, placement TEXT NOT NULL,
  image_url TEXT NOT NULL DEFAULT '', target_url TEXT NOT NULL DEFAULT '', active INTEGER NOT NULL DEFAULT 1,
  impressions INTEGER NOT NULL DEFAULT 0, clicks INTEGER NOT NULL DEFAULT 0, created_at TEXT
);


-- V18: paramètres, notifications et signalements.
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL, body TEXT NOT NULL, read_at TEXT, created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_notifications_user_created ON notifications(user_id, created_at DESC);
CREATE TABLE IF NOT EXISTS content_reports (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content_id TEXT NOT NULL, reason TEXT NOT NULL, details TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','resolved','rejected')),
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_reports_status_created ON content_reports(status, created_at DESC);
