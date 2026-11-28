const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather";

function makeError(kind, status) {
  const err = new Error(`Weather API error: ${kind}`);
  err.kind = kind;
  if (status) err.status = status;
  return err;
}

function getErrorKind(status) {
  if (status === 404) return "not-found";
  if (status === 401) return "invalid-key";
  if (status === 429) return "rate-limit";
  if (status >= 500) return "server";
  return "unknown";
}

// Keep temps in Celsius so hot/cold checks stay consistent when toggling °F.
export function sanitizeWeatherData(json) {
  const current = json?.weather?.[0];
  return {
    city: json?.name ?? "",
    country: json?.sys?.country ?? "",
    temp: json?.main?.temp ?? null,
    feelsLike: json?.main?.feels_like ?? null,
    tempMin: json?.main?.temp_min ?? null,
    tempMax: json?.main?.temp_max ?? null,
    humidity: json?.main?.humidity ?? null,
    windSpeed: json?.wind?.speed ?? null,
    description: current?.description ?? "",
    condition: current?.main ?? "default",
  };
}

export async function getWeatherInfo(city) {
  const apiKey = (import.meta.env.VITE_OPENWEATHER_API_KEY || "").trim();
  const query = encodeURIComponent(city.trim());
  const url = `${WEATHER_API_URL}?q=${query}&units=metric&appid=${encodeURIComponent(apiKey)}`;

  let response;
  try {
    response = await fetch(url);
  } catch (err) {
    // Don't log the URL because it includes the API key.
    console.error("Weather API network error: unable to reach the weather service.", err);
    throw makeError("network");
  }

  if (!response.ok) {
    const kind = getErrorKind(response.status);
    console.warn(`Weather API request failed (${kind}, status ${response.status}).`);
    throw makeError(kind, response.status);
  }

  let rawData;
  try {
    rawData = await response.json();
  } catch {
    throw makeError("unknown", response.status);
  }

  const weatherInfo = sanitizeWeatherData(rawData);
  if (weatherInfo.temp == null) {
    throw makeError("unknown", response.status);
  }

  return weatherInfo;
}
