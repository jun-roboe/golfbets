# Golfbets API

Express + MongoDB backend responsible for player management, wagers, and scorecards.

## Development

```bash
cp .env.example .env
npm install
npm run dev
```

By default the API listens on `http://localhost:4000`.

## TODO

- Define MongoDB schemas for `Player`, `Round`, and `Wager`.
- Add authentication middleware (JWT).
- Implement REST endpoints for score submission and wager settlement.
