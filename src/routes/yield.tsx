import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CloudSun, Layers, Bug, Droplet, Lightbulb } from "lucide-react";
import { Screen, AppBar, Card, SectionTitle, Progress, Pill, type Tone } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/yield")({
  component: YieldPage,
  head: () => ({
    meta: [
      { title: "उपज अनुमान | Yield Prediction — CropWise AI" },
      {
        name: "description",
        content: "अपनी फसल की अनुमानित पैदावार देखें। See the predicted yield of your crops.",
      },
      { property: "og:title", content: "उपज अनुमान | Yield Prediction — CropWise AI" },
      {
        property: "og:description",
        content: "मौसम, मिट्टी, रोग और सिंचाई कारकों का प्रभाव देखें। See the impact of weather, soil, disease and irrigation factors.",
      },
    ],
  }),
});

const healthFactor: Record<string, number> = { healthy: 1.05, mild: 0.95, moderate: 0.82, severe: 0.6 };

function YieldPage() {
  const { t } = useLang();
  const { state } = useStore();

  const predictions = useMemo(
    () =>
      state.crops.map((crop) => {
        const baseline = 18; // quintal/acre baseline
        const stageFactor = 0.6 + (crop.stageProgress / 100) * 0.4;
        const health = healthFactor[crop.status] ?? 0.85;
        const perAcre = Math.round(baseline * stageFactor * health);
        const total = Math.round(perAcre * crop.area);
        return { crop, perAcre, total };
      }),
    [state.crops],
  );

  const seasonData = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => {
        const month = i + 1;
        const expected = Math.round(10 + month * 1.6 + Math.sin(month) * 1.2);
        const average = Math.round(10 + month * 1.3);
        return { month: `M${month}`, expected, average };
      }),
    [],
  );

  const factors: { icon: React.ReactNode; tone: Tone; label: { hi: string; en: string }; value: number; impact: { hi: string; en: string } }[] = [
    {
      icon: <CloudSun className="size-4" />,
      tone: "info",
      label: { hi: "मौसम", en: "Weather" },
      value: 72,
      impact: { hi: "सकारात्मक", en: "Positive" },
    },
    {
      icon: <Layers className="size-4" />,
      tone: "success",
      label: { hi: "मिट्टी", en: "Soil" },
      value: 80,
      impact: { hi: "अच्छा", en: "Good" },
    },
    {
      icon: <Bug className="size-4" />,
      tone: "warning",
      label: { hi: "रोग दबाव", en: "Disease pressure" },
      value: 38,
      impact: { hi: "मध्यम जोखिम", en: "Moderate risk" },
    },
    {
      icon: <Droplet className="size-4" />,
      tone: "info",
      label: { hi: "सिंचाई", en: "Irrigation" },
      value: 66,
      impact: { hi: "पर्याप्त", en: "Adequate" },
    },
  ];

  return (
    <Screen>
      <AppBar title={t({ hi: "उपज अनुमान", en: "Yield Prediction" })} />

      <div className="fade-up mt-4 space-y-4">
        <SectionTitle title={t({ hi: "फसल अनुसार अनुमान", en: "Crop-wise prediction" })} />
        <div className="space-y-2.5">
          {predictions.map(({ crop, perAcre, total }) => (
            <Card key={crop.id} className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-muted text-xl">
                {crop.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">{t({ hi: crop.nameHi, en: crop.nameEn })}</p>
                <p className="text-xs text-muted-foreground">
                  {perAcre} {t({ hi: "क्विंटल/एकड़", en: "qtl/acre" })}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-sm font-bold text-primary">{total} {t({ hi: "क्विंटल", en: "qtl" })}</p>
                <p className="text-[11px] text-muted-foreground">{t({ hi: "कुल अनुमान", en: "total est." })}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card>
          <SectionTitle title={t({ hi: "सीजन में अपेक्षित बनाम औसत उपज", en: "Expected vs average yield over season" })} />
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={seasonData} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="expectedFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} width={35} />
                <Tooltip />
                <Area type="monotone" dataKey="average" stroke="var(--color-muted-foreground)" fill="transparent" strokeDasharray="4 4" strokeWidth={1.5} />
                <Area type="monotone" dataKey="expected" stroke="var(--color-primary)" fill="url(#expectedFill)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <SectionTitle title={t({ hi: "प्रभावित करने वाले कारक", en: "Contributing factors" })} />
        <div className="grid grid-cols-2 gap-2.5">
          {factors.map((f) => (
            <Card key={f.label.hi} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  {f.icon} {t(f.label)}
                </span>
              </div>
              <Progress value={f.value} tone={f.tone === "warning" ? "warning" : f.tone === "success" ? "success" : "primary"} />
              <Pill tone={f.tone}>{t(f.impact)}</Pill>
            </Card>
          ))}
        </div>

        <Card>
          <div className="flex items-start gap-3">
            <Lightbulb className="mt-0.5 size-5 shrink-0 text-gold" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-foreground">
                {t({ hi: "अनुमान सुधारने के सुझाव", en: "Tips to improve the estimate" })}
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                <li>• {t({ hi: "समय पर सिंचाई और खाद प्रबंधन करें", en: "Manage irrigation and fertilizer on time" })}</li>
                <li>• {t({ hi: "नियमित फसल स्कैन कर रोग जल्दी पकड़ें", en: "Scan the crop regularly to catch disease early" })}</li>
                <li>• {t({ hi: "मौसम पूर्वानुमान अनुसार छिड़काव की योजना बनाएं", en: "Plan spraying as per the weather forecast" })}</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </Screen>
  );
}
