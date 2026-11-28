const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather";

function createWeatherError(kind, status = null) {
  const error = new Error(`Weather API error: ${kind}`);
  error.kind = kind;
  if (status !== null) error.status = status;
  return error;
}

function mapStatusToKind(status) {
  if (status === 404) return "not-found";
  if (status === 401) return "invalid-key";
  if (status === 429) return "rate-limit";
  if (status >= 500) return "server";
  return "unknown";
}

// Keep temperatures in Celsius so hot/cold thresholds stay consistent when toggling °F.
export function sanitizeWeatherData(json) {
  const weather = json?.weather?.[0];
  return {
    city: json?.name ?? "",
    country: json?.sys?.country ?? "",
    temp: typeof json?.main?.temp === "number" ? json.main.temp : null,
    tempMin: typeof json?.main?.temp_min === "number" ? json.main.temp_min : null,
    tempMax: typeof json?.main?.temp_max === "number" ? json.main.temp_max : null,
    humidity: typeof json?.main?.humidity === "number" ? json.main.humidity : null,
    windSpeed: typeof json?.wind?.speed === "number" ? json.wind.speed : null,
    description: weather?.description ?? "",
    condition: weather?.main ?? "default",
  };
}

export async function getWeatherInfo(city) {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY?.trim() ?? "";
  const url = `${WEATHER_API_URL}?q=${encodeURIComponent(city.trim())}&units=metric&appid=${encodeURIComponent(apiKey)}`;

  let response;
  try {
    response = await fetch(url);
  } catch (networkError) {
    // Never log the request URL because it contains the API key.
    console.error("Weather API network error: unable to reach the weather service.", networkError);
    throw createWeatherError("network");
  }

  if (!response.ok) {
    const kind = mapStatusToKind(response.status);
    console.warn(`Weather API request failed (${kind}, status ${response.status}).`);
    throw createWeatherError(kind, response.status);
  }

  const rawJson = await response.json().catch(() => null);
  const weatherInfo = sanitizeWeatherData(rawJson);
  if (weatherInfo.temp === null) throw createWeatherError("unknown", response.status);
  return weatherInfo;
}
