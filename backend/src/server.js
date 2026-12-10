const express = require('express');
const cors = require('cors');
const { initDB } = require('./db');
const ticketRoutes = require('./routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

initDB().then((db) => {
  app.use('/api', ticketRoutes(db));
  app.listen(PORT, () => {
    console.log(`✅ Telecom SLA API running on http://localhost:${PORT}/api/tickets`);
  });
}).catch((err) => {
  console.error('❌ Failed to initialize database:', err);
});
