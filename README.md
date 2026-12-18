# Realtime Weather App

**Student:** Sahil More | **Domain:** Frontend
**Live link:** https://sahilmore06.github.io/realtime-weather-app/

## 1. Overview

Realtime Weather App is a frontend React and Material UI application that fetches live weather data for any city using the OpenWeatherMap REST API. Users can search by city name or click a regional city shortcut to check temperature, feels-like temperature, min/max range, humidity, wind speed, and sky conditions.

## 2. Tech stack

- React 19
- Vite 8
- Material UI (`@mui/material`, `@mui/icons-material`) 9
- Emotion (`@emotion/react`, `@emotion/styled`) 11
- OpenWeatherMap Current Weather REST API
- Oxlint for linting

## 3. Features

- [x] Controlled search input (`src/components/SearchBox.jsx`) with clear button and live validation for empty/whitespace input and inputs shorter than 2 characters
- [x] OpenWeatherMap API service (`src/services/weatherApi.js`) using `fetch()` and `async/await` with clean JSON mapping and safe network error logging
- [x] Presentational weather card (`src/components/InfoBox.jsx`) built with MUI `Card`, `CardMedia`, `CardContent`, and `Typography`
- [x] Lifted shared state in `src/components/WeatherApp.jsx` with automatic default city load on mount, `Last updated` timestamp, and a Refresh button
- [x] Dynamic weather icons, winter conditions label at `<= 0°C`, `°C / °F` toggle switch (converts wind to `mph` in `°F`), loading skeleton, empty state, and MUI `Alert` error handling
- [x] Extra: timezone-based regional quick-pick cities, plus saved `°C / °F` preference and last searched city in `localStorage`

## 4. Screenshots

![Home](screenshots/home.png)

## 5. Getting started

1. Clone the repository:
   ```bash
   git clone https://github.com/SahilMore06/realtime-weather-app.git
   cd realtime-weather-app
   ```
2. Install dependencies (Node.js 18+):
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local` and add your free OpenWeatherMap API key:
   ```bash
   cp .env.example .env.local
   ```
4. Start the local dev server:
   ```bash
   npm run dev
   ```

To lint or build locally:

```bash
npm run lint
npm run build
```

## 6. Environment variables

| Name | What it is |
| --- | --- |
| `VITE_OPENWEATHER_API_KEY` | Free-tier API key from [OpenWeatherMap](https://openweathermap.org/api) |

## 7. Known limitations

- This is a frontend-only Vite app with no backend proxy, so `VITE_OPENWEATHER_API_KEY` is bundled into the client JavaScript on the deployed site.
- Regional default and quick-pick cities are chosen from the browser timezone rather than GPS coordinates.
- Requests depend on OpenWeatherMap's free-tier rate limits.
