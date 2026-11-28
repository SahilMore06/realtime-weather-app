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

export default function SearchBox({ updateInfo, onError, onLoadingChange, activeCity = "", disabled = false }) {
  const [city, setCity] = useState("");
  const [triedEmpty, setTriedEmpty] = useState(false);
  const inputRef = useRef(null);

  const trimmed = city.trim();
  let helperText = "";
  if (trimmed.length > 0 && trimmed.length < MIN_CITY_LENGTH) {
    helperText = "Enter at least 2 characters.";
  } else if ((triedEmpty || city.length > 0) && trimmed.length === 0) {
    helperText = "Please enter a city name.";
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
    if (!trimmed) {
      setTriedEmpty(true);
      return;
    }
    if (trimmed.length < MIN_CITY_LENGTH) return;
    fetchCity(trimmed);
  }

  function handleClear() {
    setCity("");
    setTriedEmpty(false);
    inputRef.current?.focus();
  }

  function pickCity(name) {
    if (disabled) return;
    setCity(name);
    setTriedEmpty(false);
    fetchCity(name);
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ alignItems: { xs: "stretch", sm: "flex-start" } }}>
        <TextField
          id="city-search-input"
          inputRef={inputRef}
          label="City"
          placeholder={`Search city, e.g. ${DEFAULT_CITY}`}
          variant="outlined"
          fullWidth
          autoComplete="off"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            if (triedEmpty) setTriedEmpty(false);
          }}
          error={Boolean(helperText)}
          helperText={helperText || undefined}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: "text.secondary" }} aria-hidden="true" />
                </InputAdornment>
              ),
              endAdornment: city ? (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={handleClear} aria-label="Clear city input">
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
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

      <Stack direction="row" spacing={{ xs: 0.25, sm: 0.5 }} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap", mt: 0.5 }}>
        <Typography variant="overline" color="text.secondary" sx={{ mr: 0.75, display: { xs: "none", sm: "inline" } }}>
          Popular
        </Typography>
        {REGIONAL_CITIES.map((name) => {
          const active = activeCity.toLowerCase() === name.toLowerCase();
          return (
            <Button
              key={name}
              type="button"
              size="small"
              disabled={disabled}
              aria-pressed={active}
              onClick={() => pickCity(name)}
              sx={{
                minWidth: 0,
                px: { xs: 1, sm: 1.25 },
                color: active ? "text.primary" : "text.secondary",
                fontWeight: active ? 700 : 400,
                textDecoration: active ? "underline" : "none",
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
