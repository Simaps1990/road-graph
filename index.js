const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

// /snap retourne juste le point demandé (stub)
app.get('/snap', (req, res) => {
  const lng = Number(req.query.lng);
  const lat = Number(req.query.lat);
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) {
    return res.status(400).json({ error: 'invalid lng/lat' });
  }
  res.json({ lng, lat });
});

// /tile retourne une liste d’edges vide (stub)
app.get('/tile', (req, res) => {
  const z = Number(req.query.z);
  const x = Number(req.query.x);
  const y = Number(req.query.y);
  if (!Number.isFinite(z) || !Number.isFinite(x) || !Number.isFinite(y)) {
    return res.status(400).json({ error: 'invalid z/x/y' });
  }
  res.json({ z, x, y, edges: [] });
});

app.listen(port, () => {
  console.log(`road-graph listening on port ${port}`);
});