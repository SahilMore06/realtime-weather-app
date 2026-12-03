import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import { getWeatherInfo } from "../api/weatherApi";
import { DEFAULT_CITY, ERRORS, getWeatherTheme } from "../weather";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

// Root container: holds shared weather state so SearchBox and InfoBox stay in sync.
export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [unit, setUnit] = useState("C");

  function updateInfo(info) {
    setWeatherInfo(info);
    setLastUpdated(new Date());
    setError(null);
  }

  // Load the default city once on mount; ignore stops stale updates if unmounted early.
  useEffect(() => {
    let ignore = false;

    async function loadDefault() {
      setLoading(true);
      setError(null);

      try {
        const info = await getWeatherInfo(DEFAULT_CITY);
        if (!ignore) updateInfo(info);
      } catch (err) {
        if (!ignore) setError(ERRORS[err.kind] || ERRORS.unknown);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadDefault();

    return () => {
      ignore = true;
    };
  }, []);

  const style = weatherInfo
    ? getWeatherTheme(weatherInfo.condition, weatherInfo.temp)
    : getWeatherTheme();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: style.bg,
        backgroundImage: style.bgImage || "none",
        transition: "background-color 400ms ease",
        py: { xs: 3, sm: 5, md: 7 },
      }}
    >
      <Container maxWidth="md" component="main">
        <Stack spacing={2.5}>
          <Stack
            component="header"
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{
              alignItems: { sm: "baseline" },
              justifyContent: "space-between",
              pb: 2,
              borderBottom: 1,
              borderColor: style.border,
            }}
          >
            <Box>
              <Typography variant="h1">Realtime Weather</Typography>
              <Typography variant="body2" color="text.secondary">
                Current local conditions
              </Typography>
            </Box>

            {lastUpdated && (
              <Stack
                direction="row"
                spacing={0.5}
                sx={{ alignItems: "center", color: "text.secondary" }}
              >
                <AccessTimeIcon sx={{ fontSize: 15 }} />
                <Typography variant="body2">
                  Last updated:{" "}
                  {lastUpdated.toLocaleString(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </Typography>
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
            <Card sx={{ borderColor: style.border }}>
              <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
                <Skeleton width="40%" height={32} />
                <Skeleton width="30%" height={80} sx={{ my: 1.5 }} />
                <Skeleton width="60%" height={24} />
              </CardContent>
            </Card>
          )}

          {!loading && weatherInfo && (
            <InfoBox
              info={weatherInfo}
              unit={unit}
              onUnitToggle={(e) => setUnit(e.target.checked ? "F" : "C")}
              unitDisabled={loading}
            />
          )}
        </Stack>
      </Container>
    </Box>
  );
}
