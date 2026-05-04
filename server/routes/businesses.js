const express = require('express');
const router = express.Router();
const { getDb } = require('../db/database');
const { getBusinesses } = require('../services/overpass');
const { enrichBusinessWithYelp } = require('../services/yelp');

const PAGE_SIZE = 20;

// Ensure DB is seeded with fresh data
async function ensureData() {
  try {
    await getBusinesses();
  } catch (err) {
    console.error('[ensureData] Overpass fetch failed:', err.message);
  }
}

// GET /api/businesses
router.get('/', async (req, res) => {
  try {
    await ensureData();

    const db = getDb();
    const { category, search, zip, city, page = 1 } = req.query;
    const offset = (parseInt(page, 10) - 1) * PAGE_SIZE;

    let where = ['1=1'];
    const params = [];

    if (category && category !== 'All') {
      where.push('category = ?');
      params.push(category);
    }
    if (zip) {
      where.push('zip = ?');
      params.push(zip);
    }
    if (city) {
      where.push('LOWER(city) LIKE ?');
      params.push(`%${city.toLowerCase()}%`);
    }
    if (search) {
      where.push('(LOWER(name) LIKE ? OR LOWER(description) LIKE ? OR LOWER(subcategory) LIKE ?)');
      const term = `%${search.toLowerCase()}%`;
      params.push(term, term, term);
    }

    const whereClause = where.join(' AND ');

    const total = db.prepare(`SELECT COUNT(*) as count FROM businesses WHERE ${whereClause}`).get(...params);
    const rows = db.prepare(
      `SELECT * FROM businesses WHERE ${whereClause} ORDER BY name ASC LIMIT ? OFFSET ?`
    ).all(...params, PAGE_SIZE, offset);

    res.json({
      businesses: rows,
      total: total.count,
      page: parseInt(page, 10),
      pageSize: PAGE_SIZE,
      totalPages: Math.ceil(total.count / PAGE_SIZE),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch businesses' });
  }
});

// GET /api/businesses/categories
router.get('/categories', async (req, res) => {
  try {
    await ensureData();
    const db = getDb();
    const rows = db.prepare(
      'SELECT category, COUNT(*) as count FROM businesses GROUP BY category ORDER BY count DESC'
    ).all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// GET /api/businesses/map — all businesses with lat/lon for map view
router.get('/map', async (req, res) => {
  try {
    await ensureData();
    const db = getDb();
    const rows = db.prepare(
      'SELECT id, name, category, subcategory, address, lat, lon FROM businesses WHERE lat IS NOT NULL AND lon IS NOT NULL'
    ).all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch map data' });
  }
});

// GET /api/businesses/:id
router.get('/:id', async (req, res) => {
  try {
    const db = getDb();
    let business = db.prepare('SELECT * FROM businesses WHERE id = ?').get(req.params.id);

    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    // Try to enrich with Yelp data if key is available
    if (process.env.YELP_API_KEY) {
      business = await enrichBusinessWithYelp(business);
    }

    res.json(business);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch business' });
  }
});

module.exports = router;
