const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'rsvps.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function readRsvps() {
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeRsvps(rsvps) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(rsvps, null, 2));
}

// Submit an RSVP: { name: string, attending: boolean }
app.post('/api/rsvp', (req, res) => {
  const { name, attending } = req.body || {};

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Name is required.' });
  }
  if (typeof attending !== 'boolean') {
    return res.status(400).json({ error: 'Attending must be yes or no.' });
  }

  const rsvps = readRsvps();
  rsvps.push({
    name: name.trim(),
    attending,
    submittedAt: new Date().toISOString(),
  });
  writeRsvps(rsvps);

  res.status(201).json({ ok: true });
});

// List all RSVPs so far (simple guest-list view for the couple).
app.get('/api/rsvp', (req, res) => {
  res.json(readRsvps());
});

app.listen(PORT, () => {
  console.log(`Wedding website running at http://localhost:${PORT}`);
});
