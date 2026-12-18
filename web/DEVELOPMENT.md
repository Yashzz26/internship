# Day 2 setup

1. Open a terminal in `web`.
2. Copy `.env.example` to `.env`.
3. Set `GEMINI_API_KEY` in `.env` if you want Gemini AI intake. Keep that value private.
4. Run `npm install` once, then `npm run dev`.
5. Open `http://127.0.0.1:5173`.

AI intake also needs a configured `DATABASE_URL` for its daily budget ledger. Without a key or database, intake returns a manual-entry message; the calculator and manual form remain available. Never commit `.env` or put the key in browser code.
