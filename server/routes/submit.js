const express = require('express');
const router = express.Router();
const { getDb } = require('../db/database');

function validateSubmission(body) {
  const errors = [];
  if (!body.name || !body.name.trim()) errors.push('Business name is required');
  if (!body.address || !body.address.trim()) errors.push('Address is required');
  if (body.owner_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.owner_email)) {
    errors.push('Invalid email address');
  }
  return errors;
}

// POST /api/submit
router.post('/', (req, res) => {
  const errors = validateSubmission(req.body);
  if (errors.length) {
    return res.status(400).json({ errors });
  }

  const {
    name, category, address, city, zip,
    phone, website, hours, description, owner_email,
  } = req.body;

  try {
    const db = getDb();
    const result = db.prepare(`
      INSERT INTO pending_submissions
        (name, category, address, city, zip, phone, website, hours, description, owner_email)
      VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      name?.trim(), category?.trim(), address?.trim(), city?.trim(), zip?.trim(),
      phone?.trim(), website?.trim(), hours?.trim(), description?.trim(), owner_email?.trim()
    );

    res.status(201).json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save submission' });
  }
});

module.exports = router;
