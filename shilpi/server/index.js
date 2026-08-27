const express = require('express');
const cors = require('cors');
const curatedRoutes = require('./routes/curated');
const generalRoutes = require('./routes/general');

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

app.use('/api/curated', curatedRoutes);
app.use('/api/general', generalRoutes);

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'shilpi-server' }));

app.listen(PORT, () => {
  console.log(`Shilpi API listening on port ${PORT}`);
});
