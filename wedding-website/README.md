# Wedding Website

A simple, elegant wedding website with a name + yes/no RSVP form.

## Structure

```
wedding-website/
  server.js            Express server (serves the site + RSVP API)
  package.json
  public/
    index.html          Page content — edit names, date, venue, dress code here
    styles.css
    app.js               Handles the RSVP form submission
    images/              Put the couple photos here (see images/README.md)
    guests.html          Private guest-list view (name, attending, timestamp)
  data/
    rsvps.json           <-- RSVP responses are stored here
```

## Where RSVP data is stored

Every RSVP submission is appended to **`data/rsvps.json`** as a plain
JSON array, e.g.:

```json
[
  { "name": "Jane Doe", "attending": true,  "submittedAt": "2026-08-21T10:15:00.000Z" },
  { "name": "John Smith", "attending": false, "submittedAt": "2026-08-21T10:20:00.000Z" }
]
```

This file lives on the server's disk. You can:
- Open it directly to see all responses,
- Visit `GET /api/rsvp` in a browser while the server is running to see
  the same data as raw JSON, or
- Visit `/guests.html` for a readable table with attending/not-attending
  counts — this page isn't linked from the main site (it's for the two
  of you, not guests), but anyone with the URL can view it since there's
  no login. Don't share the link publicly.

This is intentionally simple (a flat file, no database setup required)
so it's easy to inspect and back up. If you outgrow it — lots of guests,
multiple people editing at once, or you deploy somewhere with an
ephemeral filesystem (e.g. most serverless hosts wipe local files on
each deploy) — swap `readRsvps`/`writeRsvps` in `server.js` for a real
database (SQLite, Postgres, Airtable, Google Sheets, etc.) or a managed
form service.

## Running it

```bash
cd wedding-website
npm install
npm start
```

Then open http://localhost:3000.

## Adding your photos

See `public/images/README.md` — drop your photos in as `photo-1.jpg`
through `photo-4.jpg` and they'll appear in the hero, gallery, and
footer automatically.

## Customizing

Edit `public/index.html` to set:
- The couple's names (currently "Partner One & Partner Two")
- Wedding date and location — also update the `data-wedding-datetime`
  attribute on the `#countdown` section so the live countdown matches
- Ceremony/reception times and venue
- Dress code
- RSVP deadline

## Deploying

This is a plain Node/Express app, so it runs on any Node host (Render,
Railway, Fly.io, a VPS, etc.):

```bash
npm install
npm start   # respects the PORT environment variable
```

The one thing to watch: `data/rsvps.json` is a local file. On hosts with
an ephemeral or read-only filesystem (most serverless platforms), RSVP
writes will be lost on redeploy or restart — pick a host with a
persistent disk (or a persistent volume), or swap in a real database as
noted above.
