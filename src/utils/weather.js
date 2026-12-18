const GULF_ZONES = ["Asia/Dubai", "Asia/Riyadh", "Asia/Qatar", "Asia/Kuwait", "Asia/Muscat", "Asia/Bahrain"];
const FOG_LIST = ["mist", "fog", "haze", "smoke", "dust", "sand", "ash", "squall", "tornado"];

// Pick regional cities from browser timezone without asking for GPS.
export function getRegionCities() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return ["Mumbai", "Delhi", "Bengaluru", "Shimla"];
  if (GULF_ZONES.includes(tz)) return ["Dubai", "Abu Dhabi", "Riyadh", "Doha"];
  if (tz.startsWith("Asia/")) return ["Tokyo", "Singapore", "Seoul", "Bangkok"];
  if (tz.startsWith("Europe/")) return ["London", "Paris", "Berlin", "Oslo"];
  if (tz.startsWith("America/")) return ["New York", "Chicago", "Seattle", "Toronto"];
  if (tz.startsWith("Australia/") || tz.startsWith("Pacific/")) return ["Sydney", "Perth", "Auckland", "Brisbane"];
  return ["London", "Mumbai", "New York", "Tokyo"];
}

export const REGIONAL_CITIES = getRegionCities();
export const DEFAULT_CITY = REGIONAL_CITIES[0];

export const ERRORS = {
  "not-found": { message: "City not found. Check the spelling and try again.", severity: "error" },
  "invalid-key": { message: "The weather service could not verify this app. Please try again later.", severity: "error" },
  "rate-limit": { message: "Too many requests right now. Please wait a minute and try again.", severity: "warning" },
  server: { message: "The weather service is having trouble. Please try again shortly.", severity: "error" },
  network: { message: "Couldn't reach the weather service. Check your internet connection and try again.", severity: "error" },
  unknown: { message: "Something went wrong. Please try again.", severity: "error" },
};

// State stays in Celsius; convert only for display ("|| 0" avoids "-0°C").
export function formatTemp(celsius, unit = "C") {
  if (celsius == null) return "—";
  const val = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(val) || 0}°${unit}`;
}

export function formatWind(speed, unit = "C") {
  if (speed == null) return "—";
  return unit === "F" ? `${(speed * 2.23694).toFixed(1)} mph` : `${speed.toFixed(1)} m/s`;
}

// Pick weather icon type; temps <= 0°C count as winter.
export function getWeatherType(condition, celsius) {
  const isWinter = celsius != null && (Math.round(celsius) || 0) <= 0;
  const raw = (condition || "").trim().toLowerCase();

  if (isWinter || raw === "snow") return { key: "winter", isWinter };
  if (raw === "clear") return { key: "sunny", isWinter: false };
  if (raw === "rain" || raw === "drizzle") return { key: "rain", isWinter: false };
  if (raw === "thunderstorm") return { key: "thunderstorm", isWinter: false };
  if (FOG_LIST.includes(raw)) return { key: "fog", isWinter: false };
  return { key: "clouds", isWinter: false };
}
