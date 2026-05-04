const fetch = require('node-fetch');
const { getDb } = require('../db/database');

const YELP_API_BASE = 'https://api.yelp.com/v3';
const CACHE_TTL = 24 * 60 * 60; // 24 hours

function getApiKey() {
  return process.env.YELP_API_KEY;
}

async function matchBusiness(name, address, lat, lon) {
  const apiKey = getApiKey();
  if (!apiKey) return null;

  const params = new URLSearchParams({
    name,
    address1: address || '',
    city: 'Jacksonville',
    state: 'NC',
    country: 'US',
  });

  try {
    const response = await fetch(`${YELP_API_BASE}/businesses/matches?${params}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      timeout: 10000,
    });

    if (!response.ok) return null;
    const data = await response.json();
    return data.businesses?.[0] || null;
  } catch {
    return null;
  }
}

async function enrichBusinessWithYelp(business) {
  const apiKey = getApiKey();
  if (!apiKey) return business;

  const db = getDb();
  const now = Math.floor(Date.now() / 1000);

  // Already has fresh Yelp data
  if (business.yelp_id && business.fetched_at && now - business.fetched_at < CACHE_TTL) {
    return business;
  }

  const match = await matchBusiness(business.name, business.address, business.lat, business.lon);
  if (!match) return business;

  const updates = {
    yelp_id: match.id,
    yelp_rating: match.rating,
    yelp_review_count: match.review_count,
    yelp_url: match.url,
    yelp_image_url: match.image_url,
  };

  db.prepare(`
    UPDATE businesses SET
      yelp_id = @yelp_id,
      yelp_rating = @yelp_rating,
      yelp_review_count = @yelp_review_count,
      yelp_url = @yelp_url,
      yelp_image_url = @yelp_image_url
    WHERE id = ?
  `).run({ ...updates }, business.id);

  return { ...business, ...updates };
}

module.exports = { enrichBusinessWithYelp };
