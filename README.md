# Realtime Weather App

Live: https://sahilmore06.github.io/realtime-weather-app/

Weather app built with React, Vite, Material UI, and the OpenWeatherMap API. Search any city or pick one of the regional cities to see temperature, feels-like, min/max, humidity, wind speed, and sky condition.

- **Saved preferences**: remembers your last searched city and `°C` / `°F` unit in `localStorage`.
- **Unit toggle**: switches temperatures (`°C` / `°F`) and wind speed (`m/s` / `mph`).
- **Refresh**: click the refresh icon next to `Last updated` to re-fetch the current city.

## Run locally

```bash
npm install
cp .env.example .env.local
```

Put your OpenWeatherMap API key in `.env.local`:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Then start the app:

```bash
npm run dev
```

Build and lint: `npm run build`, `npm run lint`.

Note: `.env.local` is gitignored. For GitHub Pages, the key is read from the `VITE_OPENWEATHER_API_KEY` Actions secret.
