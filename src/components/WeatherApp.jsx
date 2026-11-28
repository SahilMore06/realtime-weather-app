import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CloudQueueIcon from "@mui/icons-material/CloudQueue";
import { getWeatherInfo } from "../api/weatherApi";
import {
  DEFAULT_CITY,
  formatLastUpdated,
  getConditionStyle,
  getConditionTheme,
  getErrorAlert,
  getTempTier,
} from "../weather";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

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

  function onUnitToggle(event) {
    setUnit(event.target.checked ? "F" : "C");
  }

  useEffect(() => {
    let ignore = false;

    async function loadDefaultCity() {
      setLoading(true);
      setError(null);

      try {
        const info = await getWeatherInfo(DEFAULT_CITY);
        if (!ignore) updateInfo(info);
      } catch (err) {
        if (!ignore) setError(getErrorAlert(err.kind));
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadDefaultCity();

    return () => {
      ignore = true;
    };
  }, []);

  const tier = weatherInfo ? getTempTier(weatherInfo.temp) : null;
  const conditionTheme = weatherInfo ? getConditionTheme(weatherInfo.condition, tier) : "default";
  const style = getConditionStyle(conditionTheme);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: style.bgBase,
        backgroundImage: style.bgWash,
        transition: "background-color 500ms ease",
        "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        py: { xs: 3, sm: 5, md: 7 },
      }}
    >
      <Container maxWidth="md" component="main" sx={{ px: { xs: 2, sm: 3 } }}>
        <Stack spacing={2.5}>
          <Stack
            component="header"
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{
              alignItems: { xs: "flex-start", sm: "baseline" },
              justifyContent: "space-between",
              pb: 2,
              borderBottom: 1,
              borderColor: style.border,
            }}
          >
            <Box>
              <Typography variant="h1" component="h1">
                Realtime Weather
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                Current local conditions
              </Typography>
            </Box>

            {lastUpdated && (
              <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", color: "text.secondary" }}>
                <AccessTimeIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                <Typography variant="body2" sx={{ fontVariantNumeric: "tabular-nums" }}>
                  Last updated: {formatLastUpdated(lastUpdated)}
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

          <Box aria-live="polite" aria-busy={loading}>
            {loading && (
              <Card role="status" aria-label="Loading weather…" sx={{ borderColor: style.border }}>
                <Skeleton variant="rectangular" height={12} />
                <CardContent sx={{ p: { xs: 3, sm: 4 }, "&:last-child": { pb: { xs: 3, sm: 4 } } }}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1.35fr 1px 1fr" },
                      gap: { xs: 3, sm: 4 },
                    }}
                  >
                    <Stack sx={{ justifyContent: "space-between", minHeight: { sm: 212 } }}>
                      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                        <Skeleton width="52%" height={34} />
                        <Skeleton width={68} height={24} />
                      </Stack>
                      <Skeleton width="46%" height={84} sx={{ my: 2 }} />
                      <Typography variant="body2" color="text.secondary">
                        Loading weather…
                      </Typography>
                    </Stack>

                    <Divider
                      orientation="vertical"
                      flexItem
                      sx={{ display: { xs: "none", sm: "block" }, borderColor: style.border }}
                    />
                    <Divider sx={{ display: { xs: "block", sm: "none" }, borderColor: style.border }} />

                    <Stack spacing={2.25} sx={{ justifyContent: "center" }}>
                      {[1, 2, 3, 4].map((item) => (
                        <Skeleton key={item} height={24} />
                      ))}
                    </Stack>
                  </Box>
                </CardContent>
              </Card>
            )}

            {!loading && weatherInfo && (
              <InfoBox
                key={`${weatherInfo.city}-${weatherInfo.country}`}
                info={weatherInfo}
                unit={unit}
                onUnitToggle={onUnitToggle}
                unitDisabled={loading}
              />
            )}

            {!loading && !weatherInfo && (
              <Card sx={{ borderColor: style.border }}>
                <CardContent sx={{ p: { xs: 3, sm: 5 }, textAlign: "center" }}>
                  <CloudQueueIcon aria-hidden="true" sx={{ fontSize: 40, color: "text.secondary", mb: 1 }} />
                  <Typography variant="h2" component="h2" sx={{ mb: 0.75 }}>
                    No weather loaded yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420, mx: "auto" }}>
                    Enter a city name above to see current temperature, sky conditions, humidity, and wind.
                  </Typography>
                </CardContent>
              </Card>
            )}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
