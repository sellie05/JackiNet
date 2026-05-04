require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

const express = require('express');
const cors = require('cors');

const businessRoutes = require('./routes/businesses');
const submitRoutes = require('./routes/submit');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/businesses', businessRoutes);
app.use('/api/submit', submitRoutes);

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`JackiNet server running on http://localhost:${PORT}`);
});
