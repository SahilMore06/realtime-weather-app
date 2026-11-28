import { useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import { getWeatherInfo } from "../api/weatherApi";
import { DEFAULT_CITY, getErrorAlert, MIN_CITY_LENGTH, REGIONAL_CITIES } from "../weather";

export default function SearchBox({
  updateInfo,
  onError,
  onLoadingChange,
  activeCity = "",
  disabled = false,
}) {
  const [city, setCity] = useState("");
  const [triedEmptySubmit, setTriedEmptySubmit] = useState(false);
  const inputRef = useRef(null);

  const trimmedCity = city.trim();
  let helperText = "";

  if (trimmedCity.length > 0 && trimmedCity.length < MIN_CITY_LENGTH) {
    helperText = "Enter at least 2 characters.";
  } else if (triedEmptySubmit && trimmedCity.length === 0) {
    helperText = "Please enter a city name.";
  }

  function onCityChange(event) {
    setCity(event.target.value);
    if (triedEmptySubmit) setTriedEmptySubmit(false);
  }

  function clearCity() {
    setCity("");
    setTriedEmptySubmit(false);
    inputRef.current?.focus();
  }

  async function fetchCity(name) {
    onLoadingChange(true);
    onError(null);

    try {
      const weather = await getWeatherInfo(name);
      updateInfo(weather);
    } catch (err) {
      onError(getErrorAlert(err.kind));
    } finally {
      onLoadingChange(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (disabled) return;

    if (trimmedCity.length === 0) {
      setTriedEmptySubmit(true);
      return;
    }
    if (trimmedCity.length < MIN_CITY_LENGTH) return;

    fetchCity(trimmedCity);
  }

  function pickQuickCity(name) {
    if (disabled) return;
    setCity(name);
    setTriedEmptySubmit(false);
    fetchCity(name);
  }

  const clearButton = city ? (
    <InputAdornment position="end">
      <IconButton size="small" onClick={clearCity} aria-label="Clear city input">
        <CloseIcon fontSize="small" />
      </IconButton>
    </InputAdornment>
  ) : null;

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{ alignItems: { xs: "stretch", sm: "flex-start" } }}
      >
        <TextField
          id="city-search-input"
          inputRef={inputRef}
          label="City"
          placeholder={`Search city, e.g. ${DEFAULT_CITY}`}
          variant="outlined"
          fullWidth
          autoComplete="off"
          value={city}
          onChange={onCityChange}
          error={Boolean(helperText)}
          helperText={helperText || undefined}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: "text.secondary" }} aria-hidden="true" />
                </InputAdornment>
              ),
              endAdornment: clearButton,
            },
          }}
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          disabled={disabled}
          aria-label="Search weather for this city"
          startIcon={disabled ? <CircularProgress size={18} color="inherit" aria-hidden="true" /> : null}
          sx={{ height: { sm: 56 }, minWidth: { sm: 136 }, flexShrink: 0, whiteSpace: "nowrap" }}
        >
          {disabled ? "Searching…" : "Search"}
        </Button>
      </Stack>

      <Stack
        direction="row"
        spacing={{ xs: 0.25, sm: 0.5 }}
        useFlexGap
        sx={{ alignItems: "center", flexWrap: "wrap", mt: 0.5 }}
      >
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ mr: 0.75, display: { xs: "none", sm: "inline" } }}
        >
          Popular
        </Typography>
        {REGIONAL_CITIES.map((name) => {
          const isCurrent = activeCity.toLowerCase() === name.toLowerCase();
          return (
            <Button
              key={name}
              type="button"
              size="small"
              disabled={disabled}
              onClick={() => pickQuickCity(name)}
              sx={{
                minWidth: 0,
                px: { xs: 1, sm: 1.25 },
                color: isCurrent ? "text.primary" : "text.secondary",
                fontWeight: isCurrent ? 700 : 400,
                textDecoration: isCurrent ? "underline" : "none",
                textUnderlineOffset: "4px",
              }}
            >
              {name}
            </Button>
          );
        })}
      </Stack>
    </Box>
  );
}
