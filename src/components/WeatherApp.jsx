import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RefreshIcon from "@mui/icons-material/Refresh";

import { getWeatherInfo } from "../services/weatherApi";
import { DEFAULT_CITY, ERRORS } from "../utils/weather";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

// Shared state lives here so SearchBox and InfoBox stay in sync.
export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  // Keep the user's °C / °F choice across page reloads.
  const [unit, setUnit] = useState(() => {
    try {
      return localStorage.getItem("tempUnit") === "F" ? "F" : "C";
    } catch {
      return "C";
    }
  });

  function handleUnitToggle(e) {
    const next = e.target.checked ? "F" : "C";
    setUnit(next);
    try {
      localStorage.setItem("tempUnit", next);
    } catch {
      // Ignore storage errors in restricted browsers.
    }
  }

  function updateInfo(info) {
    setWeatherInfo(info);
    setLastUpdated(new Date());
    setError(null);
    if (info?.city) {
      try {
        localStorage.setItem("lastCity", info.city);
      } catch {
        // Ignore storage errors in restricted browsers.
      }
    }
  }

  // Re-fetch the current city when the user clicks Refresh.
  async function handleRefresh() {
    if (!weatherInfo?.city || loading) return;
    setLoading(true);
    setError(null);
    try {
      const info = await getWeatherInfo(weatherInfo.city);
      updateInfo(info);
    } catch (err) {
      setError(ERRORS[err.kind] || ERRORS.unknown);
    } finally {
      setLoading(false);
    }
  }

  // Load last searched city (or regional default) once on mount.
  useEffect(() => {
    let ignore = false;

    async function loadInitialCity() {
      let initialCity = DEFAULT_CITY;
      try {
        initialCity = localStorage.getItem("lastCity")?.trim() || DEFAULT_CITY;
      } catch {
        // Ignore storage errors in restricted browsers.
      }

      setLoading(true);
      setError(null);
      try {
        const info = await getWeatherInfo(initialCity);
        if (!ignore) updateInfo(info);
      } catch (err) {
        if (!ignore) setError(ERRORS[err.kind] || ERRORS.unknown);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadInitialCity();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "background.default", py: { xs: 3, sm: 5, md: 7 } }}>
      <Container maxWidth="md" component="main">
        <Stack spacing={2.5}>
          <Stack
            component="header"
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{ alignItems: { sm: "baseline" }, justifyContent: "space-between", pb: 2, borderBottom: 1, borderColor: "divider" }}
          >
            <Box>
              <Typography variant="h1">Realtime Weather</Typography>
              <Typography variant="body2" color="text.secondary">
                Current local conditions
              </Typography>
            </Box>

            {lastUpdated && (
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", color: "text.secondary" }}>
                <AccessTimeIcon sx={{ fontSize: 15 }} />
                <Typography variant="body2">
                  Last updated: {lastUpdated.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                </Typography>
                <IconButton size="small" onClick={handleRefresh} disabled={loading} aria-label="Refresh weather">
                  <RefreshIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Stack>
            )}
          </Stack>

          <SearchBox
            updateInfo={updateInfo}
            onError={setError}
            onLoadingChange={setLoading}
            activeCity={weatherInfo?.city || ""}
            disabled={loading}
          />

          {error && (
            <Alert severity={error.severity} variant="outlined">
              {error.message}
            </Alert>
          )}

          {loading && (
            <Card>
              <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
                <Skeleton width="40%" height={32} />
                <Skeleton width="30%" height={80} sx={{ my: 1.5 }} />
                <Skeleton width="60%" height={24} />
              </CardContent>
            </Card>
          )}

          {!loading && weatherInfo && (
            <InfoBox info={weatherInfo} unit={unit} onUnitToggle={handleUnitToggle} unitDisabled={loading} />
          )}

          {!loading && !weatherInfo && (
            <Card>
              <CardContent sx={{ p: { xs: 3, sm: 4 }, textAlign: "center" }}>
                <Typography variant="h2" sx={{ mb: 0.75 }}>
                  No weather data yet
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Enter a city name above to check the current temperature, humidity, and wind.
                </Typography>
              </CardContent>
            </Card>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
