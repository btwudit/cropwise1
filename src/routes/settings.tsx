import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Check, Globe, Info, RotateCcw } from "lucide-react";
import { Screen, AppBar, Card, SectionTitle, Button, Chip, ChipRow } from "@/components/ui-kit";
import { Switch } from "@/components/ui/switch";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
  head: () => ({
    meta: [
      { title: "सेटिंग्स | Settings — CropWise AI" },
      { name: "description", content: "भाषा, सूचनाएं और इकाइयां प्रबंधित करें। Manage language, notifications and units." },
      { property: "og:title", content: "सेटिंग्स | Settings — CropWise AI" },
      { property: "og:description", content: "ऐप को अपनी पसंद के अनुसार सेट करें। Configure the app to your preference." },
    ],
  }),
});

function SettingsPage() {
  const { t, lang, setLang } = useLang();
  const { state, set, reset } = useStore();
  const navigate = useNavigate();

  const [toggles, setToggles] = useState({
    weather: true,
    disease: true,
    community: false,
    task: true,
  });

  return (
    <Screen>
      <AppBar title={t({ hi: "सेटिंग्स", en: "Settings" })} />
      <div className="fade-up mt-4 space-y-5">
        <div>
          <SectionTitle title={t({ hi: "भाषा", en: "Language" })} icon={<Globe className="size-4 text-primary" />} />
          <Card className="space-y-2 p-2">
            {[
              { code: "hi" as const, label: "हिंदी" },
              { code: "en" as const, label: "English" },
            ].map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className="press flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-semibold hover:bg-muted"
              >
                {opt.label}
                {lang === opt.code && <Check className="size-4 text-primary" />}
              </button>
            ))}
          </Card>
        </div>

        <div>
          <SectionTitle title={t({ hi: "सूचना सेटिंग्स", en: "Notification settings" })} />
          <Card className="divide-y divide-border p-0">
            {[
              { key: "weather" as const, label: { hi: "मौसम चेतावनी", en: "Weather alerts" } },
              { key: "disease" as const, label: { hi: "रोग चेतावनी", en: "Disease alerts" } },
              { key: "community" as const, label: { hi: "समुदाय अपडेट", en: "Community updates" } },
              { key: "task" as const, label: { hi: "कार्य अनुस्मारक", en: "Task reminders" } },
            ].map((row) => (
              <div key={row.key} className="flex items-center justify-between px-4 py-3.5">
                <span className="text-sm font-semibold">{t(row.label)}</span>
                <Switch
                  checked={toggles[row.key]}
                  onCheckedChange={(v) => setToggles((prev) => ({ ...prev, [row.key]: v }))}
                />
              </div>
            ))}
          </Card>
        </div>

        <div>
          <SectionTitle title={t({ hi: "इकाइयां", en: "Units" })} />
          <Card>
            <p className="mb-2 text-xs text-muted-foreground">{t({ hi: "क्षेत्रफल इकाई", en: "Area unit" })}</p>
            <ChipRow>
              <Chip
                active={state.farm.areaUnit === "acre"}
                onClick={() => set({ farm: { ...state.farm, areaUnit: "acre" } })}
              >
                {t({ hi: "एकड़", en: "Acre" })}
              </Chip>
              <Chip
                active={state.farm.areaUnit === "hectare"}
                onClick={() => set({ farm: { ...state.farm, areaUnit: "hectare" } })}
              >
                {t({ hi: "हेक्टेयर", en: "Hectare" })}
              </Chip>
            </ChipRow>
          </Card>
        </div>

        <div>
          <SectionTitle title={t({ hi: "डेटा", en: "Data" })} />
          <Card>
            <p className="mb-3 text-xs text-muted-foreground">
              {t({
                hi: "यह सभी डेमो डेटा को शुरुआती स्थिति में रीसेट कर देगा।",
                en: "This resets all demo data back to its initial state.",
              })}
            </p>
            <Button
              variant="danger"
              size="lg"
              onClick={() => {
                reset();
                toast.success(t({ hi: "डेमो डेटा रीसेट हो गया", en: "Demo data reset" }));
                navigate({ to: "/" });
              }}
            >
              <RotateCcw className="size-4" />
              {t({ hi: "डेमो डेटा रीसेट करें", en: "Reset demo data" })}
            </Button>
          </Card>
        </div>

        <Card className="flex items-center gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
            <Info className="size-5" />
          </div>
          <div>
            <p className="text-sm font-bold">CropWise AI</p>
            <p className="text-xs text-muted-foreground">{t({ hi: "संस्करण 1.0.0 (प्रोटोटाइप)", en: "Version 1.0.0 (prototype)" })}</p>
          </div>
        </Card>
      </div>
    </Screen>
  );
}
