# Realtime Weather Application

A frontend-only React and Material UI weather application built for the **SapphireIQ Frontend Development Internship** (Modules 1–6). Search any city to view live weather conditions from the OpenWeatherMap REST API.

## Modules Covered
1. **Material UI Fundamentals (`src/components/ButtonTest.jsx`):** Red Delete button with Trash icon, green Submit button with Send icon, and an outlined disabled button.
2. **Search Box (`src/components/SearchBox.jsx`):** Controlled MUI `TextField` with leading search icon, clear button, `onSubmit` with `event.preventDefault()`, whitespace blocking, and live helper text when fewer than 2 characters are entered.
3. **Weather API Integration (`src/api/weatherApi.js`):** `getWeatherInfo` fetches current weather with `fetch()` and `async/await`, sanitizes raw JSON into a clean object (including `windSpeed` and `country`), categorizes HTTP errors, and logs a console fallback on network failure without exposing the request URL or key.
4. **Weather Info Card (`src/components/InfoBox.jsx`):** Presentational MUI `Card`, `CardMedia`, `CardContent`, and `Typography` layout highlighting temperatures `> 30°C` in red and `< 10°C` in blue.
5. **State Lifting (`src/components/WeatherApp.jsx`):** Centralizes state in `WeatherApp`, passes `updateInfo` to `SearchBox` and props to `InfoBox`, loads a regional default city on mount (via browser timezone), and updates the `Last updated` timestamp on every successful fetch.
6. **Dynamic UI & Error Handling:** Condition-driven backgrounds, icons (`WbSunny`, `AcUnit`, `Thunderstorm`, `Cloud`, `WaterDrop`, `BlurOn`), winter frost theme when `<= 0°C`, `°C / °F` switch, matching-height `Skeleton` loading card, and MUI `Alert` for API errors such as 404 City Not Found.

## Setup
1. Install packages (requires Node.js v18+):
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your free-tier [OpenWeatherMap](https://openweathermap.org/api) API key:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```
3. Start the dev server (restart after editing `.env.local`):
   ```bash
   npm run dev
   ```

## Scripts
- `npm run dev` — start the local Vite dev server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run `oxlint`

## API Key Note
This is a frontend-only Vite app with no backend proxy. Vite bundles `VITE_*` variables into the client JavaScript at build/start time, so `.env.local` keeps the key out of Git but not out of browser DevTools if deployed. Use a dedicated free-tier key and never commit `.env` or `.env.local`.
