import { useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import { getWeatherInfo } from "../api/weatherApi";
import { getErrorAlert, MIN_CITY_LENGTH, UI_TEXT } from "../weather";

export default function SearchBox({ updateInfo, onError, onLoadingChange, disabled = false }) {
  const [city, setCity] = useState("");
  const [triedEmptySubmit, setTriedEmptySubmit] = useState(false);
  const inputRef = useRef(null);

  const trimmedCity = city.trim();
  let helperText = "";

  if (trimmedCity.length > 0 && trimmedCity.length < MIN_CITY_LENGTH) {
    helperText = UI_TEXT.helperTooShort;
  } else if (triedEmptySubmit && trimmedCity.length === 0) {
    helperText = UI_TEXT.validationEmpty;
  }

  function onCityChange(event) {
    setCity(event.target.value);
    if (triedEmptySubmit) {
      setTriedEmptySubmit(false);
    }
  }

  function clearCity() {
    setCity("");
    setTriedEmptySubmit(false);
    inputRef.current?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (disabled) return;

    if (trimmedCity.length === 0) {
      setTriedEmptySubmit(true);
      return;
    }

    if (trimmedCity.length < MIN_CITY_LENGTH) {
      return;
    }

    onLoadingChange(true);
    onError(null);

    try {
      const weather = await getWeatherInfo(trimmedCity);
      updateInfo(weather);
    } catch (err) {
      onError(getErrorAlert(err.kind));
    } finally {
      onLoadingChange(false);
    }
  }

  const clearButton = city ? (
    <InputAdornment position="end">
      <IconButton size="small" onClick={clearCity} aria-label={UI_TEXT.clearAriaLabel}>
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
          label={UI_TEXT.searchLabel}
          placeholder={UI_TEXT.searchPlaceholder}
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
          aria-label={UI_TEXT.searchAriaLabel}
          startIcon={
            disabled ? <CircularProgress size={18} color="inherit" aria-hidden="true" /> : null
          }
          sx={{
            height: { sm: 56 },
            minWidth: { sm: 136 },
            flexShrink: 0,
            whiteSpace: "nowrap",
          }}
        >
          {disabled ? UI_TEXT.searchButtonLoading : UI_TEXT.searchButton}
        </Button>
      </Stack>
    </Box>
  );
}
