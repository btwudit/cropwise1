import { createFileRoute } from "@tanstack/react-router";
import { Cloud, CloudRain, CloudSun, Sun, Droplets, Wind, CloudDrizzle, AlertTriangle, Timer } from "lucide-react";
import { Screen, AppBar, Card, StatTile, Progress, Pill, SectionTitle } from "@/components/ui-kit";
import type { Tone } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/weather")({
  component: WeatherPage,
  head: () => ({
    meta: [
      { title: "मौसम और जोखिम | Weather & Risk — CropWise AI" },
      {
        name: "description",
        content: "मौसम पूर्वानुमान, स्प्रे सलाह और रोग जोखिम देखें। View weather forecast, spray advisory and disease risk.",
      },
      { property: "og:title", content: "मौसम और जोखिम | Weather & Risk — CropWise AI" },
      {
        property: "og:description",
        content: "5-दिन का पूर्वानुमान व सिंचाई सुझाव। 5-day forecast and irrigation suggestions.",
      },
    ],
  }),
});

const ICON_MAP: Record<string, typeof Cloud> = {
  cloud: Cloud,
  "cloud-rain": CloudRain,
  "cloud-sun": CloudSun,
  sun: Sun,
};

function riskLevel(pct: number): { tone: Tone; hi: string; en: string } {
  if (pct >= 70) return { tone: "danger", hi: "उच्च", en: "High" };
  if (pct >= 40) return { tone: "warning", hi: "मध्यम", en: "Medium" };
  return { tone: "success", hi: "कम", en: "Low" };
}

function WeatherPage() {
  const { t } = useLang();
  const { state } = useStore();
  const { weather } = state;
  const HeroIcon = ICON_MAP[weather.icon] ?? Cloud;

  const diseaseRisks = [
    { hi: "पत्ती झुलसा", en: "Leaf blight", pct: Math.min(95, weather.humidity + 5) },
    { hi: "फफूंद रोग", en: "Fungal disease", pct: Math.min(90, weather.rainChance) },
    { hi: "कीट प्रकोप", en: "Pest outbreak", pct: Math.max(10, weather.humidity - 30) },
  ];

  return (
    <Screen>
      <AppBar title={t({ hi: "मौसम और जोखिम", en: "Weather & risk" })} />
      <div className="fade-up mt-4 space-y-4">
        <Card className="bg-primary text-primary-foreground">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-4xl font-bold">{weather.temperatureC}°C</p>
              <p className="text-sm text-primary-foreground/80">{t({ hi: weather.conditionHi, en: weather.conditionEn })}</p>
            </div>
            <HeroIcon className="size-14" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-primary-foreground/10 p-2 text-center">
              <Droplets className="mx-auto size-4" />
              <p className="mt-1 text-xs font-semibold">{weather.humidity}%</p>
              <p className="text-[10px] text-primary-foreground/70">{t({ hi: "नमी", en: "Humidity" })}</p>
            </div>
            <div className="rounded-xl bg-primary-foreground/10 p-2 text-center">
              <Wind className="mx-auto size-4" />
              <p className="mt-1 text-xs font-semibold">{weather.windKph} km/h</p>
              <p className="text-[10px] text-primary-foreground/70">{t({ hi: "हवा", en: "Wind" })}</p>
            </div>
            <div className="rounded-xl bg-primary-foreground/10 p-2 text-center">
              <CloudDrizzle className="mx-auto size-4" />
              <p className="mt-1 text-xs font-semibold">{weather.rainChance}%</p>
              <p className="text-[10px] text-primary-foreground/70">{t({ hi: "बारिश", en: "Rain" })}</p>
            </div>
          </div>
        </Card>

        <Card className="border border-warning/30 bg-warning-soft">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-warning" />
            <div>
              <p className="text-sm font-bold text-warning">{t({ hi: "स्प्रे सलाह", en: "Spray advisory" })}</p>
              <p className="mt-1 text-xs text-foreground">{t({ hi: weather.advisoryHi, en: weather.advisoryEn })}</p>
            </div>
          </div>
        </Card>

        <section>
          <SectionTitle title={t({ hi: "5-दिन पूर्वानुमान", en: "5-day forecast" })} />
          <Card className="divide-y divide-border p-0">
            {weather.forecast.map((day) => {
              const DayIcon = ICON_MAP[day.icon] ?? Cloud;
              return (
                <div key={day.dayEn} className="flex items-center gap-3 p-3">
                  <span className="w-10 text-xs font-semibold">{t({ hi: day.dayHi, en: day.dayEn })}</span>
                  <DayIcon className="size-5 shrink-0 text-info" />
                  <div className="flex-1">
                    <Progress value={day.rain} tone="info" />
                  </div>
                  <span className="w-10 text-right text-xs text-muted-foreground">{day.rain}%</span>
                  <span className="w-16 text-right text-xs font-semibold">
                    {day.high}° / {day.low}°
                  </span>
                </div>
              );
            })}
          </Card>
        </section>

        <section>
          <SectionTitle title={t({ hi: "जोखिम पूर्वानुमान", en: "Risk forecast" })} />
          <div className="space-y-2">
            {diseaseRisks.map((risk) => {
              const level = riskLevel(risk.pct);
              return (
                <Card key={risk.en} className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{t({ hi: risk.hi, en: risk.en })}</span>
                  <Pill tone={level.tone}>{t({ hi: level.hi, en: level.en })}</Pill>
                </Card>
              );
            })}
          </div>
        </section>

        <Card>
          <div className="flex items-start gap-3">
            <Timer className="mt-0.5 size-5 shrink-0 text-info" />
            <div>
              <p className="text-sm font-bold">{t({ hi: "सिंचाई का सुझाया समय", en: "Suggested irrigation window" })}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t({
                  hi: "बारिश की संभावना अधिक है, सिंचाई 2 दिन बाद करें।",
                  en: "Rain chance is high — irrigate again after 2 days.",
                })}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </Screen>
  );
}
