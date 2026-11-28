const GULF = ["Asia/Dubai", "Asia/Riyadh", "Asia/Qatar", "Asia/Kuwait", "Asia/Muscat", "Asia/Bahrain"];
const FOG = ["mist", "fog", "haze", "smoke", "dust", "sand", "ash", "squall", "tornado"];

export function getRegionCities() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return ["Mumbai", "Delhi", "Bengaluru", "Shimla"];
  if (GULF.includes(tz)) return ["Dubai", "Abu Dhabi", "Riyadh", "Doha"];
  if (tz.startsWith("Asia/")) return ["Tokyo", "Singapore", "Seoul", "Bangkok"];
  if (tz.startsWith("Europe/")) return ["London", "Paris", "Berlin", "Oslo"];
  if (tz.startsWith("America/")) return ["New York", "Chicago", "Seattle", "Toronto"];
  if (tz.startsWith("Australia/") || tz.startsWith("Pacific/")) return ["Sydney", "Perth", "Auckland", "Brisbane"];
  return ["London", "Mumbai", "New York", "Tokyo"];
}

export const REGIONAL_CITIES = getRegionCities();
export const DEFAULT_CITY = REGIONAL_CITIES[0];

const FROST_BG =
  "repeating-linear-gradient(135deg, rgba(14,107,168,0.06) 0 1px, transparent 1px 12px), " +
  "linear-gradient(180deg, rgba(255,255,255,0.45), rgba(184,212,232,0.42))";

const THEMES = {
  sunny: { bg: "#F6ECD5", band: "#EFE2BE", border: "#DCD1B4", icon: "#9A6310" },
  clouds: { bg: "#EAEDF0", band: "#E0E4E9", border: "#CFD5DC", icon: "#4B5563" },
  rain: { bg: "#E3ECF3", band: "#D4E2EE", border: "#C0D2E2", icon: "#2B5B84" },
  thunderstorm: { bg: "#DDE1E8", band: "#CBD1DC", border: "#B7BFCD", icon: "#7C4A15" },
  fog: { bg: "#ECEAE5", band: "#E2DFD9", border: "#D2CEC5", icon: "#57534E" },
  winter: { bg: "#E4F0F8", bgImage: FROST_BG, band: "#CFE4F3", border: "#B2CDE0", icon: "#0E6BA8" },
  default: { bg: "#F4F0E8", band: "#EAE5DC", border: "#D8D3C8", icon: "#52525B" },
};

export const ERRORS = {
  "not-found": { message: "City not found. Check the spelling and try again.", severity: "error" },
  "invalid-key": { message: "The weather service could not verify this app. Please try again later.", severity: "error" },
  "rate-limit": { message: "Too many requests right now. Please wait a minute and try again.", severity: "warning" },
  server: { message: "The weather service is having trouble. Please try again shortly.", severity: "error" },
  network: { message: "Couldn't reach the weather service. Check your internet connection and try again.", severity: "error" },
  unknown: { message: "Something went wrong. Please try again.", severity: "error" },
};

export function formatTemp(celsius, unit = "C") {
  if (celsius == null) return "—";
  const val = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  const rounded = Math.round(val) || 0;
  return `${rounded}°${unit}`;
}

export function getTempColor(celsius) {
  if (celsius == null) return "text.primary";
  const temp = Math.round(celsius) || 0;
  if (temp > 30) return "error.main";
  if (temp < 10) return "info.main";
  return "text.primary";
}

export function getWeatherTheme(condition, celsius) {
  const isWinter = celsius != null && (Math.round(celsius) || 0) <= 0;
  const raw = (condition || "").trim().toLowerCase();

  let key = "default";
  if (isWinter || raw === "snow") key = "winter";
  else if (raw === "clear") key = "sunny";
  else if (raw === "clouds") key = "clouds";
  else if (raw === "rain" || raw === "drizzle") key = "rain";
  else if (raw === "thunderstorm") key = "thunderstorm";
  else if (FOG.includes(raw)) key = "fog";

  return { key, isWinter, ...THEMES[key] };
}
