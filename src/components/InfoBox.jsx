import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import BlurOnIcon from "@mui/icons-material/BlurOn";
import CloudIcon from "@mui/icons-material/Cloud";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

import { formatTemp, getTempColor, getWeatherTheme } from "../weather";

function renderIcon(key, sx) {
  if (key === "sunny") return <WbSunnyIcon sx={sx} />;
  if (key === "rain") return <WaterDropIcon sx={sx} />;
  if (key === "thunderstorm") return <ThunderstormIcon sx={sx} />;
  if (key === "fog") return <BlurOnIcon sx={sx} />;
  if (key === "winter") return <AcUnitIcon sx={sx} />;
  return <CloudIcon sx={sx} />;
}

// Presentational card: all state lives in WeatherApp and flows down through props.
export default function InfoBox({ info, unit, onUnitToggle, unitDisabled = false }) {
  const style = getWeatherTheme(info.condition, info.temp);
  const location = info.country ? `${info.city}, ${info.country}` : info.city;

  const rawDesc = (info.description || "").trim();
  const description = rawDesc ? rawDesc[0].toUpperCase() + rawDesc.slice(1) : "—";

  const stats = [
    { label: "Min", value: formatTemp(info.tempMin, unit) },
    { label: "Max", value: formatTemp(info.tempMax, unit) },
    {
      label: "Humidity",
      value: info.humidity == null ? "—" : `${Math.round(info.humidity)}%`,
    },
    {
      label: "Wind",
      value: info.windSpeed == null ? "—" : `${info.windSpeed.toFixed(1)} m/s`,
    },
  ];

  return (
    <Card sx={{ borderColor: style.border }}>
      <CardMedia
        component="div"
        sx={{
          height: 12,
          backgroundColor: style.band,
          backgroundImage: style.bgImage || "none",
          borderBottom: 1,
          borderColor: style.border,
        }}
      />

      <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1.35fr 1px 1fr" },
            gap: { xs: 3, sm: 4 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: { sm: 200 },
            }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
            >
              <Box>
                <Typography variant="h2">{location || "—"}</Typography>

                {style.isWinter && (
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ alignItems: "center", mt: 0.5, color: style.icon }}
                  >
                    <AcUnitIcon sx={{ fontSize: 15 }} />
                    <Typography variant="overline">Winter conditions</Typography>
                  </Stack>
                )}
              </Box>

              <Stack direction="row" sx={{ alignItems: "center", flexShrink: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: unit === "C" ? 700 : 400 }}>
                  °C
                </Typography>

                <Switch
                  size="small"
                  checked={unit === "F"}
                  onChange={onUnitToggle}
                  disabled={unitDisabled}
                  slotProps={{ input: { "aria-label": "Show temperatures in Fahrenheit" } }}
                />

                <Typography variant="body2" sx={{ fontWeight: unit === "F" ? 700 : 400 }}>
                  °F
                </Typography>
              </Stack>
            </Stack>

            <Typography
              sx={{
                fontSize: { xs: "4.25rem", sm: "5.25rem" },
                fontWeight: 700,
                lineHeight: 1,
                color: getTempColor(info.temp),
                my: 2.5,
              }}
            >
              {formatTemp(info.temp, unit)}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
              {renderIcon(style.key, { fontSize: 28, color: style.icon })}

              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {description}

                {info.feelsLike != null && (
                  <Box component="span" sx={{ color: "text.secondary", fontWeight: 400 }}>
                    {` · Feels like ${formatTemp(info.feelsLike, unit)}`}
                  </Box>
                )}
              </Typography>
            </Stack>
          </Box>

          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: "none", sm: "block" }, borderColor: style.border }}
          />
          <Divider
            sx={{ display: { xs: "block", sm: "none" }, borderColor: style.border }}
          />

          <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {stats.map((row, i) => (
              <Box
                key={row.label}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  py: 1.5,
                  borderBottom: i < stats.length - 1 ? 1 : 0,
                  borderColor: style.border,
                }}
              >
                <Typography variant="overline" color="text.secondary">
                  {row.label}
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {row.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
