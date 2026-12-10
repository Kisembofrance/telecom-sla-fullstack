const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

async function initDB() {
  const db = await open({
    filename: path.join(__dirname, '..', 'telecom_ops.db'),
    driver: sqlite3.Database
  });

  await db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS network_sites (
      site_id TEXT PRIMARY KEY,
      site_name TEXT NOT NULL,
      region TEXT NOT NULL,
      link_type TEXT NOT NULL,
      capacity_mbps INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS incident_tickets (
      ticket_id INTEGER PRIMARY KEY AUTOINCREMENT,
      site_id TEXT NOT NULL REFERENCES network_sites(site_id),
      severity TEXT NOT NULL CHECK (severity IN ('CRITICAL', 'MAJOR', 'MINOR')),
      status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED')),
      summary TEXT NOT NULL,
      opened_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const siteCount = await db.get('SELECT COUNT(*) AS count FROM network_sites');
  if (siteCount.count === 0) {
    await db.run("INSERT INTO network_sites VALUES ('KLA-001','Kololo Core Hub','Central','Fiber',10000), ('MBR-014','Mbarara Hill Relay','Western','Microwave',500)");
    await db.run("INSERT INTO incident_tickets (site_id, severity, status, summary) VALUES ('MBR-014','CRITICAL','OPEN','Microwave RSL degraded below -65 dBm')");
  }
  return db;
}

module.exports = { initDB };
