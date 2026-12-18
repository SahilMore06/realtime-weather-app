# Realtime Weather App

**Student:** Sahil More | **Domain:** Frontend
**Live link:** https://sahilmore06.github.io/realtime-weather-app/

## 1. Overview

This is a weather app built with React and Material UI that pulls live data from the OpenWeatherMap API. You can search for any city or click one of the popular regional cities to check the current temperature, feels-like temp, min/max, humidity, wind speed, and sky condition.

## 2. Tech stack

- React 19
- Vite 8
- Material UI 9 (`@mui/material`, `@mui/icons-material`)
- Emotion 11 (`@emotion/react`, `@emotion/styled`)
- OpenWeatherMap Current Weather API
- Oxlint

## 3. Features

- [x] City search bar with a clear button and input validation (blocks blank/spaces and warns under 2 characters)
- [x] Live weather fetch from OpenWeatherMap (`src/services/weatherApi.js`) with error messages for missing cities or network issues
- [x] Weather card (`src/components/InfoBox.jsx`) showing temperature, feels-like, min/max, humidity, wind speed, and sky icon
- [x] Shared state in `WeatherApp.jsx` with default city load on startup, `Last updated` time, and a Refresh button
- [x] °C / °F switch that also switches wind speed between `m/s` and `mph`, plus winter icon and label at 0°C or below
- [x] Loading skeleton, empty state, and MUI `Alert` for API errors
- [x] Popular cities based on your timezone, and saves your last searched city and °C / °F choice in `localStorage`

## 4. Screenshots

![Home](screenshots/home.png)

## 5. Getting started

1. Clone the repo:
   ```bash
   git clone https://github.com/SahilMore06/realtime-weather-app.git
   cd realtime-weather-app
   ```
2. Install packages (Node.js 18+):
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local` and paste your OpenWeatherMap API key:
   ```bash
   cp .env.example .env.local
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```

Other commands: `npm run lint` and `npm run build`.

## 6. Environment variables

| Name | What it is |
| --- | --- |
| `VITE_OPENWEATHER_API_KEY` | Free API key from [OpenWeatherMap](https://openweathermap.org/api) |

## 7. Known limitations

- Because there is no backend, Vite bundles `VITE_OPENWEATHER_API_KEY` into the frontend code when deployed.
- Default cities are picked from the browser timezone instead of GPS location.
- API calls are subject to OpenWeatherMap free-tier limits.
