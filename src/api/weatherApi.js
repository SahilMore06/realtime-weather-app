const API_URL = "https://api.openweathermap.org/data/2.5/weather";

function weatherError(kind, status) {
  const err = new Error(`Weather API error: ${kind}`);
  err.kind = kind;
  if (status) err.status = status;
  return err;
}

function statusToKind(status) {
  if (status === 404) return "not-found";
  if (status === 401) return "invalid-key";
  if (status === 429) return "rate-limit";
  if (status >= 500) return "server";
  return "unknown";
}

// Store Celsius so hot/cold checks stay consistent when toggling °F.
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
  const key = (import.meta.env.VITE_OPENWEATHER_API_KEY || "").trim();
  if (!key) {
    console.warn("Missing VITE_OPENWEATHER_API_KEY in .env.local.");
    throw weatherError("invalid-key");
  }

  const url = `${API_URL}?q=${encodeURIComponent(city.trim())}&units=metric&appid=${encodeURIComponent(key)}`;

  let response;
  try {
    response = await fetch(url);
  } catch (err) {
    // Don't log url because it includes the API key.
    console.error("Weather API network error: unable to reach the weather service.", err);
    throw weatherError("network");
  }

  if (!response.ok) {
    const kind = statusToKind(response.status);
    console.warn(`Weather API request failed (${kind}, status ${response.status}).`);
    throw weatherError(kind, response.status);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw weatherError("unknown", response.status);
  }

  const weather = sanitizeWeatherData(data);
  if (weather.temp == null) throw weatherError("unknown", response.status);
  return weather;
}
