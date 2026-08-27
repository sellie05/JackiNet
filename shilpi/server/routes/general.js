const express = require('express');
const router = express.Router();

const fallback = require('../data/general-fallback.json');

const PEERTUBE_INSTANCE = process.env.PEERTUBE_INSTANCE || 'https://peertube.tv';

// The "general" tier is a thin window into the wider PeerTube fediverse:
// try a live instance first, and fall back to a static sample set so the
// tier still demos correctly when the instance is unreachable (offline dev,
// sandboxed network, instance downtime, etc).
router.get('/videos', async (_req, res) => {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const r = await fetch(`${PEERTUBE_INSTANCE}/api/v1/videos?count=12&sort=-publishedAt`, {
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!r.ok) throw new Error(`Upstream returned ${r.status}`);
    const data = await r.json();
    const videos = (data.data || []).map((v) => ({
      id: `pt-${v.id}`,
      title: v.name,
      channel: v.channel?.displayName || v.account?.displayName || 'unknown',
      instance: new URL(v.url || PEERTUBE_INSTANCE).host,
      duration: formatDuration(v.duration),
      views: v.views ?? 0,
      thumbUrl: v.thumbnailPath ? `${PEERTUBE_INSTANCE}${v.thumbnailPath}` : null,
    }));
    res.json({ source: 'live', instance: PEERTUBE_INSTANCE, videos });
  } catch (err) {
    res.json({ source: 'fallback', instance: PEERTUBE_INSTANCE, reason: err.message, videos: fallback });
  }
});

function formatDuration(seconds) {
  if (!seconds && seconds !== 0) return '--:--';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

module.exports = router;
