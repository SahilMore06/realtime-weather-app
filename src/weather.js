export const DEFAULT_CITY = "London";
export const HOT_ABOVE = 30;
export const COLD_BELOW = 10;
export const FREEZING_AT_OR_BELOW = 0;
export const MIN_CITY_LENGTH = 2;

export const UI_TEXT = {
  appTitle: "Realtime Weather", appSubtitle: "Current local conditions",
  searchLabel: "City", searchPlaceholder: "Search city, e.g. London",
  searchButton: "Search", searchButtonLoading: "Searching…",
  searchAriaLabel: "Search weather for this city", clearAriaLabel: "Clear city input",
  helperTooShort: "Enter at least 2 characters.", validationEmpty: "Please enter a city name.",
  loadingMessage: "Loading weather…", emptyTitle: "No weather loaded yet",
  emptyState: "Enter a city name above to see current temperature, sky conditions, humidity, and wind.",
  lastUpdatedLabel: "Last updated:", labelMin: "Min", labelMax: "Max", labelHumidity: "Humidity", labelWind: "Wind",
  unitC: "°C", unitF: "°F", unitSwitchAria: "Show temperatures in Fahrenheit",
  winterBadge: "Winter conditions", notAvailable: "—",
  buttonTestTitle: "Module 1 — MUI Button Practice", buttonDelete: "Delete", buttonSubmit: "Submit", buttonDisabled: "Disabled",
};

const ERROR_ALERTS = {
  "not-found": { message: "City not found. Check the spelling and try again.", severity: "error" },
  "invalid-key": { message: "The weather service could not verify this app. Please try again later.", severity: "error" },
  "rate-limit": { message: "Too many requests right now. Please wait a minute and try again.", severity: "warning" },
  server: { message: "The weather service is having trouble. Please try again shortly.", severity: "error" },
  network: { message: "Couldn't reach the weather service. Check your internet connection and try again.", severity: "error" },
  unknown: { message: "Something went wrong. Please try again.", severity: "error" },
};

const FROST = "repeating-linear-gradient(135deg, rgba(14,107,168,0.055) 0 1px, transparent 1px 12px), linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(184,212,232,0.42) 100%)";

export const CONDITION_THEMES = {
  sunny: { bgBase: "#F8EED8", bgWash: "linear-gradient(180deg, rgba(255,250,235,0.6) 0%, rgba(235,213,164,0.45) 100%)", band: "#EFE2BE", border: "#DCD1B4", iconColor: "#9A6310" },
  clouds: { bgBase: "#EAECEF", bgWash: "linear-gradient(180deg, rgba(246,247,249,0.7) 0%, rgba(216,221,228,0.45) 100%)", band: "#E0E4E9", border: "#CFD5DC", iconColor: "#4B5563" },
  rain: { bgBase: "#E3ECF3", bgWash: "linear-gradient(180deg, rgba(240,246,251,0.7) 0%, rgba(196,214,230,0.48) 100%)", band: "#D4E2EE", border: "#C0D2E2", iconColor: "#2B5B84" },
  thunderstorm: { bgBase: "#DDE1E8", bgWash: "linear-gradient(180deg, rgba(232,235,241,0.7) 0%, rgba(187,195,208,0.5) 100%)", band: "#CBD1DC", border: "#B7BFCD", iconColor: "#7C4A15" },
  fog: { bgBase: "#ECEAE5", bgWash: "linear-gradient(180deg, rgba(246,245,242,0.7) 0%, rgba(217,214,207,0.45) 100%)", band: "#E2DFD9", border: "#D2CEC5", iconColor: "#57534E" },
  winter: { bgBase: "#E4F0F8", bgWash: FROST, band: "#CFE4F3", bandTexture: FROST, border: "#B2CDE0", iconColor: "#0E6BA8" },
  default: { bgBase: "#F4F0E8", bgWash: "linear-gradient(180deg, rgba(249,246,240,0.7) 0%, rgba(232,226,215,0.4) 100%)", band: "#EAE5DC", border: "#D8D3C8", iconColor: "#52525B" },
};

const CONDITION_MAP = {
  clear: "sunny", clouds: "clouds", rain: "rain", drizzle: "rain", thunderstorm: "thunderstorm", snow: "winter",
  mist: "fog", fog: "fog", haze: "fog", smoke: "fog", dust: "fog", sand: "fog", ash: "fog", squall: "fog", tornado: "fog",
};

export const MOTIF_SHAPES = {
  sunny: { circle: { cx: 60, cy: 60, r: 24 }, d: "M60 14v12M60 94v12M14 60h12M94 60h12M27 27l9 9M84 84l9 9M93 27l-9 9M36 84l-9 9" },
  clouds: { fillPath: "M28 84h60a18 18 0 0 0 2-35.8A24 24 0 0 0 43 40a20 20 0 0 0-15 44Z" },
  rain: { fillPath: "M34 62h50a14 14 0 0 0 2-27.8A20 20 0 0 0 47 28a16 16 0 0 0-13 34Z", d: "M40 76l-8 22M60 76l-8 22M80 76l-8 22" },
  thunderstorm: { fillPath: "M32 60h54a14 14 0 0 0 2-27.8A20 20 0 0 0 48 26a16 16 0 0 0-16 34Z", d: "M62 66l-10 18h12l-8 20" },
  winter: { d: "M60 16v88M22 38l76 44M98 38L22 82M51 24l9 9 9-9M51 96l9-9 9 9M25 49l11-3-3-11M95 71l-11 3 3 11M95 49l-11-3 3-11M25 71l11 3-3 11" },
  fog: { d: "M22 40h66M32 58h68M18 76h64M34 94h54" },
  default: { fillPath: "M28 84h60a18 18 0 0 0 2-35.8A24 24 0 0 0 43 40a20 20 0 0 0-15 44Z" },
};

export function getErrorAlert(kind) {
  return ERROR_ALERTS[kind] ?? ERROR_ALERTS.unknown;
}

// Avoid "-0°C" when values like -0.4 round to -0 in JS.
function roundWhole(value) {
  const rounded = Math.round(value);
  return rounded === 0 ? 0 : rounded;
}

export function toFahrenheit(celsius) {
  return typeof celsius === "number" && Number.isFinite(celsius) ? (celsius * 9) / 5 + 32 : null;
}

export function formatTemp(celsius, unit = "C") {
  if (typeof celsius !== "number" || !Number.isFinite(celsius)) return UI_TEXT.notAvailable;
  return unit === "F" ? `${roundWhole(toFahrenheit(celsius))}°F` : `${roundWhole(celsius)}°C`;
}

// Round first so the colour tier always matches the whole degree shown on screen.
export function getTempTier(celsius) {
  if (typeof celsius !== "number" || !Number.isFinite(celsius)) return "mild";
  const rounded = roundWhole(celsius);
  if (rounded > HOT_ABOVE) return "hot";
  if (rounded <= FREEZING_AT_OR_BELOW) return "winter";
  if (rounded < COLD_BELOW) return "cold";
  return "mild";
}

export function getTempColorToken(tier) {
  if (tier === "hot") return "temp.hot";
  if (tier === "cold" || tier === "winter") return "temp.cold";
  return "text.primary";
}

// Freezing temperatures (<= 0°C) always show the winter frost theme.
export function getConditionTheme(condition, tier) {
  if (tier === "winter") return "winter";
  const key = typeof condition === "string" ? condition.trim().toLowerCase() : "";
  return CONDITION_MAP[key] ?? "default";
}

export function getConditionStyle(conditionTheme) {
  return CONDITION_THEMES[conditionTheme] ?? CONDITION_THEMES.default;
}

export function formatDescription(text) {
  if (typeof text !== "string" || !text.trim()) return UI_TEXT.notAvailable;
  const trimmed = text.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function formatWind(speed) {
  return typeof speed === "number" && Number.isFinite(speed) ? `${speed.toFixed(1)} m/s` : UI_TEXT.notAvailable;
}

export function formatHumidity(humidity) {
  return typeof humidity === "number" && Number.isFinite(humidity) ? `${Math.round(humidity)}%` : UI_TEXT.notAvailable;
}

export function formatLastUpdated(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return UI_TEXT.notAvailable;
  return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}
