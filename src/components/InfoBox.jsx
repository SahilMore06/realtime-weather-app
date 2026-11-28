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
import {
  formatDescription,
  formatHumidity,
  formatTemp,
  formatWind,
  getConditionStyle,
  getConditionTheme,
  getTempColorToken,
  getTempTier,
  MOTIF_SHAPES,
  UI_TEXT,
} from "../weather";

function renderConditionIcon(conditionTheme, color) {
  const iconSx = { fontSize: 28, color, flexShrink: 0 };

  if (conditionTheme === "sunny") return <WbSunnyIcon aria-hidden="true" sx={iconSx} />;
  if (conditionTheme === "rain") return <WaterDropIcon aria-hidden="true" sx={iconSx} />;
  if (conditionTheme === "thunderstorm") return <ThunderstormIcon aria-hidden="true" sx={iconSx} />;
  if (conditionTheme === "fog") return <BlurOnIcon aria-hidden="true" sx={iconSx} />;
  if (conditionTheme === "winter") return <AcUnitIcon aria-hidden="true" sx={iconSx} />;
  return <CloudIcon aria-hidden="true" sx={iconSx} />;
}

export default function InfoBox({ info, unit, onUnitToggle, unitDisabled = false }) {
  const tier = getTempTier(info.temp);
  const conditionTheme = getConditionTheme(info.condition, tier);
  const style = getConditionStyle(conditionTheme);
  const motif = MOTIF_SHAPES[conditionTheme] || MOTIF_SHAPES.default;
  const location = info.country ? `${info.city}, ${info.country}` : info.city;

  const details = [
    { label: UI_TEXT.labelMin, value: formatTemp(info.tempMin, unit) },
    { label: UI_TEXT.labelMax, value: formatTemp(info.tempMax, unit) },
    { label: UI_TEXT.labelHumidity, value: formatHumidity(info.humidity) },
    { label: UI_TEXT.labelWind, value: formatWind(info.windSpeed) },
  ];

  return (
    <Card
      sx={{
        borderColor: style.border,
        animation: "cardEnter 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        "@media (prefers-reduced-motion: reduce)": { animation: "none" },
      }}
    >
      <CardMedia
        component="div"
        role="presentation"
        aria-hidden="true"
        sx={{
          height: 12,
          backgroundColor: style.band,
          backgroundImage: style.bandTexture || "none",
          borderBottom: 1,
          borderColor: style.border,
        }}
      />

      <CardContent sx={{ p: { xs: 3, sm: 4 }, "&:last-child": { pb: { xs: 3, sm: 4 } } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1.35fr 1px 1fr" },
            gap: { xs: 3, sm: 4 },
          }}
        >
          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: { sm: 212 },
            }}
          >
            <Box
              component="svg"
              viewBox="0 0 120 120"
              aria-hidden="true"
              sx={{
                position: "absolute",
                right: { xs: -12, sm: -8 },
                bottom: { xs: -14, sm: -12 },
                width: { xs: 104, sm: 148 },
                height: { xs: 104, sm: 148 },
                color: style.iconColor,
                opacity: { xs: 0.08, sm: 0.11 },
                pointerEvents: "none",
              }}
            >
              <g
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                {motif.circle && <circle {...motif.circle} fill="currentColor" fillOpacity="0.35" />}
                {motif.fillPath && <path d={motif.fillPath} fill="currentColor" fillOpacity="0.24" />}
                {motif.d && <path d={motif.d} />}
              </g>
            </Box>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{ position: "relative", zIndex: 1, alignItems: "flex-start", justifyContent: "space-between" }}
            >
              <Box>
                <Typography variant="h2" component="h2" sx={{ overflowWrap: "anywhere" }}>
                  {location || "—"}
                </Typography>
                {tier === "winter" && (
                  <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", mt: 0.5, color: style.iconColor }}>
                    <AcUnitIcon sx={{ fontSize: 14 }} aria-hidden="true" />
                    <Typography variant="overline">{UI_TEXT.winterBadge}</Typography>
                  </Stack>
                )}
              </Box>

              <Stack direction="row" sx={{ alignItems: "center", minHeight: 44, mt: -1, flexShrink: 0 }}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: unit === "C" ? 700 : 400,
                    color: unit === "C" ? "text.primary" : "text.secondary",
                  }}
                >
                  °C
                </Typography>
                <Switch
                  size="small"
                  checked={unit === "F"}
                  onChange={onUnitToggle}
                  disabled={unitDisabled}
                  slotProps={{ input: { "aria-label": UI_TEXT.unitSwitchAria } }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: unit === "F" ? 700 : 400,
                    color: unit === "F" ? "text.primary" : "text.secondary",
                  }}
                >
                  °F
                </Typography>
              </Stack>
            </Stack>

            <Typography
              component="p"
              sx={{
                position: "relative",
                zIndex: 1,
                fontSize: { xs: "4.5rem", sm: "5.25rem", md: "5.5rem" },
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
                fontVariantNumeric: "tabular-nums",
                color: getTempColorToken(tier),
                my: 2.5,
              }}
            >
              {formatTemp(info.temp, unit)}
            </Typography>

            <Stack direction="row" spacing={1.25} sx={{ position: "relative", zIndex: 1, alignItems: "center" }}>
              {renderConditionIcon(conditionTheme, style.iconColor)}
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {formatDescription(info.description)}
              </Typography>
            </Stack>
          </Box>

          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: "none", sm: "block" }, borderColor: style.border }}
          />
          <Divider sx={{ display: { xs: "block", sm: "none" }, borderColor: style.border }} />

          <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {details.map((row, index) => (
              <Box
                key={row.label}
                sx={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: 2,
                  py: 1.5,
                  borderBottom: index < details.length - 1 ? 1 : 0,
                  borderColor: style.border,
                }}
              >
                <Typography variant="overline" color="text.secondary">
                  {row.label}
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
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
