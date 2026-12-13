CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'da',
  pay TEXT NOT NULL DEFAULT 'pending',
  paid_at TEXT,
  mp_ref TEXT,
  status TEXT NOT NULL DEFAULT 'ny',
  type TEXT NOT NULL,
  day TEXT NOT NULL,
  slot TEXT,
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  sender_phone TEXT NOT NULL,
  items TEXT NOT NULL,
  fee INTEGER NOT NULL DEFAULT 0,
  zone INTEGER,
  total INTEGER NOT NULL,
  recipient TEXT,
  door TEXT,
  note TEXT,
  card TEXT,
  ceremony TEXT,
  invoice_no TEXT UNIQUE,
  printed_at TEXT,
  wiped_at TEXT
);
CREATE INDEX IF NOT EXISTS orders_day ON orders(day);
CREATE INDEX IF NOT EXISTS orders_created ON orders(created_at);
CREATE INDEX IF NOT EXISTS orders_pay ON orders(pay);
CREATE TABLE IF NOT EXISTS weddings (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  names TEXT NOT NULL,
  phone TEXT NOT NULL,
  wedding_day TEXT NOT NULL,
  message TEXT,
  sms_first INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'ny'
);
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
INSERT OR IGNORE INTO settings (key, value) VALUES ('caps', '{"def":10,"pick":false,"days":{},"lab":{}}');
CREATE TABLE IF NOT EXISTS counters (
  name TEXT PRIMARY KEY,
  value INTEGER NOT NULL
);
INSERT OR IGNORE INTO counters (name, value) VALUES ('order', 1000);
