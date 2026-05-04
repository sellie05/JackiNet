const fetch = require('node-fetch');
const { getDb } = require('../db/database');

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
const CACHE_TTL = 24 * 60 * 60; // 24 hours in seconds
const CACHE_KEY = 'onslow_county_businesses';

const CATEGORY_MAP = {
  // amenity values
  restaurant: 'Food',
  cafe: 'Food',
  fast_food: 'Food',
  bar: 'Food',
  pub: 'Food',
  food_court: 'Food',
  ice_cream: 'Food',
  bakery: 'Food',
  // shop values
  supermarket: 'Retail',
  convenience: 'Retail',
  clothes: 'Retail',
  shoes: 'Retail',
  electronics: 'Retail',
  hardware: 'Retail',
  furniture: 'Retail',
  books: 'Retail',
  jewelry: 'Retail',
  gift: 'Retail',
  florist: 'Retail',
  mall: 'Retail',
  department_store: 'Retail',
  // health/medical
  pharmacy: 'Health',
  hospital: 'Health',
  clinic: 'Health',
  doctors: 'Health',
  dentist: 'Health',
  optician: 'Health',
  veterinary: 'Health',
  // services
  bank: 'Services',
  post_office: 'Services',
  laundry: 'Services',
  dry_cleaning: 'Services',
  hairdresser: 'Services',
  beauty: 'Services',
  car_wash: 'Services',
  car_repair: 'Services',
  gas_station: 'Services',
  fuel: 'Services',
  // entertainment
  cinema: 'Entertainment',
  theatre: 'Entertainment',
  nightclub: 'Entertainment',
  bowling_alley: 'Entertainment',
  gym: 'Entertainment',
  fitness_centre: 'Entertainment',
  sports_centre: 'Entertainment',
  // tourism
  hotel: 'Accommodation',
  motel: 'Accommodation',
  guest_house: 'Accommodation',
  hostel: 'Accommodation',
};

function mapCategory(tags) {
  const keys = ['amenity', 'shop', 'tourism', 'leisure'];
  for (const key of keys) {
    if (tags[key]) {
      const val = tags[key];
      if (CATEGORY_MAP[val]) return CATEGORY_MAP[val];
      // Capitalize unknown values
      if (key === 'shop') return 'Retail';
      if (key === 'amenity') return 'Services';
      if (key === 'tourism') return 'Accommodation';
      if (key === 'leisure') return 'Entertainment';
    }
  }
  return 'Other';
}

function mapSubcategory(tags) {
  const keys = ['amenity', 'shop', 'tourism', 'leisure'];
  for (const key of keys) {
    if (tags[key]) return tags[key].replace(/_/g, ' ');
  }
  return null;
}

function buildAddress(tags) {
  const parts = [];
  if (tags['addr:housenumber']) parts.push(tags['addr:housenumber']);
  if (tags['addr:street']) parts.push(tags['addr:street']);
  return parts.join(' ') || null;
}

function normalizeElement(el) {
  const tags = el.tags || {};
  const lat = el.lat ?? el.center?.lat ?? null;
  const lon = el.lon ?? el.center?.lon ?? null;
  const osmId = String(el.id);
  const osmType = el.type;

  return {
    id: `osm-${osmType}-${osmId}`,
    osm_id: osmId,
    osm_type: osmType,
    name: tags.name || '',
    category: mapCategory(tags),
    subcategory: mapSubcategory(tags),
    address: buildAddress(tags),
    city: tags['addr:city'] || null,
    zip: tags['addr:postcode'] || null,
    phone: tags.phone || tags['contact:phone'] || null,
    website: tags.website || tags['contact:website'] || null,
    hours: tags.opening_hours || null,
    description: tags.description || null,
    lat,
    lon,
    tags: JSON.stringify(tags),
    source: 'osm',
    fetched_at: Math.floor(Date.now() / 1000),
  };
}

async function fetchFromOverpass() {
  const query = `
[out:json][timeout:25];
(
  node["name"]["shop"](34.5,-77.6,34.9,-77.1);
  node["name"]["amenity"](34.5,-77.6,34.9,-77.1);
  node["name"]["tourism"](34.5,-77.6,34.9,-77.1);
  way["name"]["shop"](34.5,-77.6,34.9,-77.1);
  way["name"]["amenity"](34.5,-77.6,34.9,-77.1);
);
out center;
  `.trim();

  const response = await fetch(OVERPASS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `data=${encodeURIComponent(query)}`,
    timeout: 30000,
  });

  if (!response.ok) {
    throw new Error(`Overpass API error: ${response.status}`);
  }

  return response.json();
}

async function getBusinesses() {
  const db = getDb();
  const now = Math.floor(Date.now() / 1000);

  // Check cache
  const cached = db.prepare(
    'SELECT data, fetched_at FROM overpass_cache WHERE query_key = ?'
  ).get(CACHE_KEY);

  if (cached && now - cached.fetched_at < CACHE_TTL) {
    console.log('[Overpass] Using cached data');
    return JSON.parse(cached.data);
  }

  console.log('[Overpass] Fetching fresh data...');
  const data = await fetchFromOverpass();
  const elements = (data.elements || []).filter(el => el.tags && el.tags.name);

  // Upsert into cache
  db.prepare(`
    INSERT INTO overpass_cache (query_key, data, fetched_at)
    VALUES (?, ?, ?)
    ON CONFLICT(query_key) DO UPDATE SET data = excluded.data, fetched_at = excluded.fetched_at
  `).run(CACHE_KEY, JSON.stringify(elements), now);

  // Upsert businesses
  const upsert = db.prepare(`
    INSERT INTO businesses (
      id, osm_id, osm_type, name, category, subcategory, address, city, zip,
      phone, website, hours, description, lat, lon, tags, source, fetched_at
    ) VALUES (
      @id, @osm_id, @osm_type, @name, @category, @subcategory, @address, @city, @zip,
      @phone, @website, @hours, @description, @lat, @lon, @tags, @source, @fetched_at
    ) ON CONFLICT(id) DO UPDATE SET
      name = excluded.name,
      category = excluded.category,
      subcategory = excluded.subcategory,
      address = excluded.address,
      city = excluded.city,
      zip = excluded.zip,
      phone = excluded.phone,
      website = excluded.website,
      hours = excluded.hours,
      description = excluded.description,
      lat = excluded.lat,
      lon = excluded.lon,
      tags = excluded.tags,
      fetched_at = excluded.fetched_at
  `);

  const insertMany = db.transaction((rows) => {
    for (const row of rows) upsert.run(row);
  });

  const normalized = elements.map(normalizeElement).filter(b => b.name);
  insertMany(normalized);

  console.log(`[Overpass] Stored ${normalized.length} businesses`);
  return elements;
}

module.exports = { getBusinesses };
