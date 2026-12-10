const express = require('express');
const router = express.Router();

module.exports = (db) => {
  // GET all tickets joined with site details (3NF JOIN)
  router.get('/tickets', async (req, res) => {
    try {
      const rows = await db.all(`
        SELECT t.ticket_id, t.site_id, s.site_name, s.region, s.link_type,
               t.severity, t.status, t.summary, t.opened_at
        FROM incident_tickets t
        JOIN network_sites s ON t.site_id = s.site_id
        ORDER BY t.ticket_id DESC
      `);
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: 'Database query failed' });
    }
  });

  // POST new ticket using parameterized placeholders (?) to block SQL injection
  router.post('/tickets', async (req, res) => {
    const { site_id, severity, summary } = req.body;
    if (!site_id || !severity || !summary) {
      return res.status(400).json({ error: 'site_id, severity, and summary are required' });
    }
    try {
      const result = await db.run(
        'INSERT INTO incident_tickets (site_id, severity, summary) VALUES (?, ?, ?)',
        [site_id.trim(), severity.toUpperCase(), summary.trim()]
      );
      res.status(201).json({ ticket_id: result.lastID, message: 'Incident logged' });
    } catch (err) {
      res.status(400).json({ error: 'Invalid site_id or severity constraint violated' });
    }
  });

  return router;
};
