const BASE = '/api';

async function getJSON(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`Request failed: ${path}`);
  return res.json();
}

export const api = {
  creators: () => getJSON('/curated/creators'),
  creator: (id) => getJSON(`/curated/creators/${id}`),
  curatedVideos: () => getJSON('/curated/videos'),
  video: (id) => getJSON(`/curated/videos/${id}`),
  ledger: () => getJSON('/curated/ledger'),
  generalVideos: () => getJSON('/general/videos'),
  subscribe: (plan) =>
    fetch(`${BASE}/curated/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan }),
    }).then((r) => r.json()),
};
