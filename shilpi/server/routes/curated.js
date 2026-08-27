const express = require('express');
const router = express.Router();

const creators = require('../data/creators.json');
const videos = require('../data/videos.json');
const ledger = require('../data/ledger.json');

router.get('/creators', (_req, res) => {
  res.json(creators);
});

router.get('/creators/:id', (req, res) => {
  const creator = creators.find((c) => c.id === req.params.id);
  if (!creator) return res.status(404).json({ error: 'Creator not found' });
  const creatorVideos = videos.filter((v) => v.creatorId === creator.id);
  res.json({ ...creator, videos: creatorVideos });
});

router.get('/videos', (_req, res) => {
  const withCreator = videos.map((v) => ({
    ...v,
    creator: creators.find((c) => c.id === v.creatorId),
  }));
  res.json(withCreator);
});

router.get('/videos/:id', (req, res) => {
  const video = videos.find((v) => v.id === req.params.id);
  if (!video) return res.status(404).json({ error: 'Video not found' });
  const creator = creators.find((c) => c.id === video.creatorId);
  res.json({ ...video, creator });
});

router.get('/ledger', (_req, res) => {
  res.json(ledger);
});

// Mock subscribe endpoint: MVP has no real payments, just models the flow.
router.post('/subscribe', (req, res) => {
  const { plan } = req.body || {};
  const plans = { monthly: 12, annual: 108 };
  if (!plan || !plans[plan]) {
    return res.status(400).json({ error: 'plan must be "monthly" or "annual"' });
  }
  res.json({
    ok: true,
    plan,
    price: plans[plan],
    message: `Subscribed (mock). ${Math.round(plans[plan] * 0.7)} of every $${plans[plan]} goes straight into the creator pool.`,
  });
});

module.exports = router;
