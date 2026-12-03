# Realtime Weather App

Live demo: https://sahilmore06.github.io/realtime-weather-app/

A frontend weather app built with React, Vite, Material UI, and the OpenWeatherMap API as part of the SapphireIQ Frontend Development Internship. Search any city or pick one of the regional quick cities to check current temperature, feels-like temp, min/max, humidity, wind speed, and sky conditions.

## Features

- Controlled city search with live validation (blocks blank/whitespace input and shows helper text under 2 characters)
- Regional default and quick-pick cities chosen from the browser timezone
- Weather card built with MUI (`Card`, `CardMedia`, `CardContent`, `Typography`) showing red text above 30°C and blue text below 10°C
- Winter frost styling and icon when temperature is at or below 0°C
- Celsius / Fahrenheit toggle switch (keeps wind in `m/s`)
- `Last updated` timestamp that updates on each successful fetch
- Loading skeleton and MUI `Alert` messages for API errors like 404 City Not Found or offline network failures
- Module 1 MUI button practice component in `src/components/ButtonTest.jsx`

## Run locally

Requires Node.js 18 or newer and a free API key from [OpenWeatherMap](https://openweathermap.org/api).

```bash
npm install
cp .env.example .env.local
```

Add your API key to `.env.local`:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Start the dev server (restart it after changing `.env.local`):

```bash
npm run dev
```

Other scripts: `npm run lint`, `npm run build`, and `npm run preview`.

## Note on the API key

Never commit `.env` or `.env.local`. Since this is a frontend-only Vite app with no backend, `VITE_OPENWEATHER_API_KEY` is injected into the client bundle at build time (via a GitHub Actions secret for GitHub Pages), so use a free-tier key.
