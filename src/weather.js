// Pick regional starter cities from the browser timezone without requesting GPS access.
export function getRegionCities() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";

  if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") {
    return ["Mumbai", "Delhi", "Bengaluru", "Shimla"];
  }
  if (/^Asia\/(Dubai|Riyadh|Qatar|Kuwait|Muscat|Bahrain)/.test(tz)) {
    return ["Dubai", "Abu Dhabi", "Riyadh", "Doha"];
  }
  if (tz.startsWith("Asia/")) {
    return ["Tokyo", "Singapore", "Seoul", "Bangkok"];
  }
  if (tz.startsWith("Europe/")) {
    return ["London", "Paris", "Berlin", "Oslo"];
  }
  if (tz.startsWith("America/")) {
    return ["New York", "Chicago", "Seattle", "Toronto"];
  }
  if (tz.startsWith("Australia/") || tz.startsWith("Pacific/")) {
    return ["Sydney", "Melbourne", "Auckland", "Brisbane"];
  }

  return ["London", "Mumbai", "New York", "Tokyo"];
}

export const REGIONAL_CITIES = getRegionCities();
export const DEFAULT_CITY = REGIONAL_CITIES[0];
export const HOT_ABOVE = 30;
export const COLD_BELOW = 10;
export const FREEZING_AT_OR_BELOW = 0;
export const MIN_CITY_LENGTH = 2;

const ERROR_ALERTS = {
  "not-found": { message: "City not found. Check the spelling and try again.", severity: "error" },
  "invalid-key": { message: "The weather service could not verify this app. Please try again later.", severity: "error" },
  "rate-limit": { message: "Too many requests right now. Please wait a minute and try again.", severity: "warning" },
  server: { message: "The weather service is having trouble. Please try again shortly.", severity: "error" },
  network: { message: "Couldn't reach the weather service. Check your internet connection and try again.", severity: "error" },
  unknown: { message: "Something went wrong. Please try again.", severity: "error" },
};

const FROST_BG =
  "repeating-linear-gradient(135deg, rgba(14,107,168,0.055) 0 1px, transparent 1px 12px), " +
  "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(184,212,232,0.42) 100%)";

const CONDITION_THEMES = {
  sunny: {
    bgBase: "#F8EED8",
    bgWash: "linear-gradient(180deg, rgba(255,250,235,0.6) 0%, rgba(235,213,164,0.45) 100%)",
    band: "#EFE2BE",
    border: "#DCD1B4",
    iconColor: "#9A6310",
  },
  clouds: {
    bgBase: "#EAECEF",
    bgWash: "linear-gradient(180deg, rgba(246,247,249,0.7) 0%, rgba(216,221,228,0.45) 100%)",
    band: "#E0E4E9",
    border: "#CFD5DC",
    iconColor: "#4B5563",
  },
  rain: {
    bgBase: "#E3ECF3",
    bgWash: "linear-gradient(180deg, rgba(240,246,251,0.7) 0%, rgba(196,214,230,0.48) 100%)",
    band: "#D4E2EE",
    border: "#C0D2E2",
    iconColor: "#2B5B84",
  },
  thunderstorm: {
    bgBase: "#DDE1E8",
    bgWash: "linear-gradient(180deg, rgba(232,235,241,0.7) 0%, rgba(187,195,208,0.5) 100%)",
    band: "#CBD1DC",
    border: "#B7BFCD",
    iconColor: "#7C4A15",
  },
  fog: {
    bgBase: "#ECEAE5",
    bgWash: "linear-gradient(180deg, rgba(246,245,242,0.7) 0%, rgba(217,214,207,0.45) 100%)",
    band: "#E2DFD9",
    border: "#D2CEC5",
    iconColor: "#57534E",
  },
  winter: {
    bgBase: "#E4F0F8",
    bgWash: FROST_BG,
    band: "#CFE4F3",
    bandTexture: FROST_BG,
    border: "#B2CDE0",
    iconColor: "#0E6BA8",
  },
  default: {
    bgBase: "#F4F0E8",
    bgWash: "linear-gradient(180deg, rgba(249,246,240,0.7) 0%, rgba(232,226,215,0.4) 100%)",
    band: "#EAE5DC",
    border: "#D8D3C8",
    iconColor: "#52525B",
  },
};

const CONDITION_MAP = {
  clear: "sunny",
  clouds: "clouds",
  rain: "rain",
  drizzle: "rain",
  thunderstorm: "thunderstorm",
  snow: "winter",
  mist: "fog",
  fog: "fog",
  haze: "fog",
  smoke: "fog",
  dust: "fog",
  sand: "fog",
  ash: "fog",
  squall: "fog",
  tornado: "fog",
};

export function getErrorAlert(kind) {
  return ERROR_ALERTS[kind] || ERROR_ALERTS.unknown;
}

// Avoid "-0°C" when values like -0.4 round to -0 in JS.
function roundTemp(value) {
  const rounded = Math.round(value);
  return rounded === 0 ? 0 : rounded;
}

export function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

export function formatTemp(celsius, unit = "C") {
  if (celsius == null) return "—";
  return unit === "F"
    ? `${roundTemp(toFahrenheit(celsius))}°F`
    : `${roundTemp(celsius)}°C`;
}

// Round first so the colour tier matches the displayed number.
export function getTempTier(celsius) {
  if (celsius == null) return "mild";
  const temp = roundTemp(celsius);
  if (temp > HOT_ABOVE) return "hot";
  if (temp <= FREEZING_AT_OR_BELOW) return "winter";
  if (temp < COLD_BELOW) return "cold";
  return "mild";
}

export function getTempColor(tier) {
  if (tier === "hot") return "temp.hot";
  if (tier === "cold" || tier === "winter") return "temp.cold";
  return "text.primary";
}

// Freezing temps (<= 0°C) always switch to the winter frost theme.
export function getConditionTheme(condition, tier) {
  if (tier === "winter") return "winter";
  const key = (condition || "").trim().toLowerCase();
  return CONDITION_MAP[key] || "default";
}

export function getConditionStyle(conditionTheme) {
  return CONDITION_THEMES[conditionTheme] || CONDITION_THEMES.default;
}

export function formatDescription(text) {
  if (!text) return "—";
  const clean = text.trim();
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

export function formatWind(speed) {
  return speed == null ? "—" : `${speed.toFixed(1)} m/s`;
}

export function formatHumidity(humidity) {
  return humidity == null ? "—" : `${Math.round(humidity)}%`;
}

export function formatLastUpdated(date) {
  if (!date) return "—";
  return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}
