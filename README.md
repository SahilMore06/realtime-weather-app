# Realtime Weather Application

Live demo: https://sahilmore06.github.io/realtime-weather-app/

A React and Material UI weather app built for the SapphireIQ Frontend Development Internship (Modules 1 to 6). Type any city name or pick a regional city to view live temperature, feels-like reading, sky condition, min/max temperatures, humidity, and wind speed from the OpenWeatherMap REST API.

## Project structure

```text
src/
├── api/weatherApi.js         # OpenWeatherMap fetch, JSON sanitization, error mapping
├── components/
│   ├── ButtonTest.jsx        # Module 1 MUI button exercise
│   ├── SearchBox.jsx         # Module 2 controlled search form, validation, regional cities
│   ├── InfoBox.jsx           # Module 4 & 6 weather card, icons, °C/°F switch
│   └── WeatherApp.jsx        # Module 5 root state container, default load, Last updated
├── weather.js                # Region cities, temp formatting, condition themes, error text
├── theme.js                  # Material UI palette, typography, focus and motion styles
├── App.jsx                   # ThemeProvider and CssBaseline wrapper
└── main.jsx                  # React entry point
```

## Modules covered

1. Material UI fundamentals (`src/components/ButtonTest.jsx`): red Delete button with a Trash icon, green Submit button with a Send icon, and an outlined disabled button.
2. Search box (`src/components/SearchBox.jsx`): controlled MUI `TextField` with search and clear icons, `onSubmit` with `event.preventDefault()`, live validation for whitespace and inputs shorter than 2 characters, and regional quick-pick city buttons.
3. Weather API integration (`src/api/weatherApi.js`): `getWeatherInfo` fetches live weather with `fetch()` and `async/await`, sanitizes raw JSON into a flat object (including `windSpeed`, `country`, and `feelsLike`), maps HTTP errors cleanly, and logs a console fallback on network failure without printing the request URL or key.
4. Weather info card (`src/components/InfoBox.jsx`): presentational MUI `Card`, `CardMedia`, `CardContent`, and `Typography` layout that colours temperatures above 30°C in red and below 10°C in blue.
5. State lifting (`src/components/WeatherApp.jsx`): keeps shared state in `WeatherApp`, passes `updateInfo` to `SearchBox` and display props to `InfoBox`, loads a regional default city on mount using the browser timezone, and updates `Last updated` whenever `updateInfo` runs.
6. Dynamic UI and error handling: condition-based backgrounds and icons (`WbSunny`, `AcUnit`, `Thunderstorm`, `Cloud`, `WaterDrop`, `BlurOn`), winter frost styling at or below 0°C, a `°C / °F` switch, a loading `Skeleton` card, and MUI `Alert` messages for errors like 404 City Not Found.

## Setup

1. Install dependencies (Node.js v18+):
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
3. Start the dev server (restart if you edit `.env.local`):
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev`: start the local Vite dev server
- `npm run build`: build the production bundle into `dist/`
- `npm run preview`: preview the production build locally
- `npm run lint`: run `oxlint`

## Deployment

Pushes to `main` automatically lint, build, and deploy to GitHub Pages via `.github/workflows/deploy.yml` using the `VITE_OPENWEATHER_API_KEY` repository secret.

## API key note

This is a frontend-only Vite app with no backend proxy. Vite injects `VITE_*` variables into the client bundle at start or build time, so `.env.local` keeps the key out of Git but anyone inspecting network traffic in a deployed build can still see it. Use a dedicated free-tier key and never commit `.env` or `.env.local`.
