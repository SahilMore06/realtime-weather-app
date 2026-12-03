const API_URL = "https://api.openweathermap.org/data/2.5/weather";

function makeError(kind) {
  const err = new Error(kind);
  err.kind = kind;
  return err;
}

function getErrorKind(status) {
  if (status === 404) return "not-found";
  if (status === 401) return "invalid-key";
  if (status === 429) return "rate-limit";
  return status >= 500 ? "server" : "unknown";
}

// Fetch live weather in metric units and return a clean object for the UI.
export async function getWeatherInfo(city) {
  const key = (import.meta.env.VITE_OPENWEATHER_API_KEY || "").trim();

  if (!key) {
    console.warn("Missing VITE_OPENWEATHER_API_KEY in .env.local.");
    throw makeError("invalid-key");
  }

  const query = encodeURIComponent(city.trim());
  const url = `${API_URL}?q=${query}&units=metric&appid=${encodeURIComponent(key)}`;

  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    // Log the failure without printing url so the API key stays out of console logs.
    console.error("Weather API network error:", err);
    throw makeError("network");
  }

  if (!res.ok) {
    throw makeError(getErrorKind(res.status));
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw makeError("unknown");
  }

  const current = data?.weather?.[0];
  if (data?.main?.temp == null) {
    throw makeError("unknown");
  }

  return {
    city: data.name ?? "",
    country: data.sys?.country ?? "",
    temp: data.main.temp,
    feelsLike: data.main.feels_like ?? null,
    tempMin: data.main.temp_min ?? null,
    tempMax: data.main.temp_max ?? null,
    humidity: data.main.humidity ?? null,
    windSpeed: data.wind?.speed ?? null,
    description: current?.description ?? "",
    condition: current?.main ?? "default",
  };
}
