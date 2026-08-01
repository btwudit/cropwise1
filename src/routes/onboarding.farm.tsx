import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Sprout, MapPin } from "lucide-react";
import { AppBar, Button, Card, Field, Screen, inputClass } from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";
import { newId, useStore } from "@/lib/store";
import { CROP_LIBRARY, IRRIGATION_TYPES, SOIL_TYPES } from "@/data/mock";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding/farm")({
  head: () => ({
    meta: [
      { title: "खेत की जानकारी जोड़ें — CropWise AI" },
      {
        name: "description",
        content: "खेत का क्षेत्रफल, मिट्टी, सिंचाई और फसलें चुनें — CropWise AI सटीक सलाह देगा।",
      },
      { property: "og:title", content: "खेत की जानकारी जोड़ें — CropWise AI" },
      { property: "og:description", content: "Add your farm area, soil, irrigation and crops." },
    ],
  }),
  component: FarmStep,
});

function FarmStep() {
  const { t } = useLang();
  const navigate = useNavigate();
  const { state, set } = useStore();
  const [area, setArea] = useState("");
  const [unit, setUnit] = useState<"acre" | "hectare" | "bigha">("acre");
  const [soil, setSoil] = useState(SOIL_TYPES[0]!.key);
  const [irrigation, setIrrigation] = useState(IRRIGATION_TYPES[0]!.key);
  const [crops, setCrops] = useState<string[]>(["wheat"]);

  const valid = Number(area) > 0 && crops.length > 0;

  return (
    <Screen padded={false}>
      <AppBar
        title={t({ hi: "खेत की जानकारी", en: "Farm details" })}
        subtitle={t({ hi: "चरण 4 / 4", en: "Step 4 of 4" })}
        right={<LangToggle />}
      />
      <div className="fade-up space-y-4 px-4 pt-5">
        <Card>
          <div className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
            <MapPin className="size-6" />
          </div>
          <h2 className="mt-3 text-lg font-bold">
            {t({ hi: "आपका खेत कितना बड़ा है?", en: "How big is your farm?" })}
          </h2>

          <div className="mt-4 space-y-3">
            <Field label={t({ hi: "क्षेत्रफल", en: "Area" })}>
              <div className="flex gap-2">
                <input
                  inputMode="decimal"
                  value={area}
                  onChange={(e) => setArea(e.target.value.replace(/[^0-9.]/g, ""))}
                  placeholder="5.6"
                  className={inputClass}
                />
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as typeof unit)}
                  className={cn(inputClass, "w-32")}
                >
                  <option value="acre">{t({ hi: "एकड़", en: "Acre" })}</option>
                  <option value="hectare">{t({ hi: "हेक्टेयर", en: "Hectare" })}</option>
                  <option value="bigha">{t({ hi: "बीघा", en: "Bigha" })}</option>
                </select>
              </div>
            </Field>

            <Field label={t({ hi: "मिट्टी का प्रकार", en: "Soil type" })}>
              <select
                value={soil}
                onChange={(e) => setSoil(e.target.value)}
                className={inputClass}
              >
                {SOIL_TYPES.map((s) => (
                  <option key={s.key} value={s.key}>
                    {t({ hi: s.hi, en: s.en })}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t({ hi: "सिंचाई का साधन", en: "Irrigation source" })}>
              <select
                value={irrigation}
                onChange={(e) => setIrrigation(e.target.value)}
                className={inputClass}
              >
                {IRRIGATION_TYPES.map((s) => (
                  <option key={s.key} value={s.key}>
                    {t({ hi: s.hi, en: s.en })}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 text-sm font-bold">
            <Sprout className="size-4 text-primary" />
            {t({ hi: "आप कौन सी फसलें उगाते हैं?", en: "Which crops do you grow?" })}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {CROP_LIBRARY.map((crop) => {
              const active = crops.includes(crop.key);
              return (
                <button
                  key={crop.key}
                  type="button"
                  onClick={() =>
                    setCrops((prev) =>
                      prev.includes(crop.key)
                        ? prev.filter((c) => c !== crop.key)
                        : [...prev, crop.key],
                    )
                  }
                  className={cn(
                    "press rounded-full border px-3 py-2 text-xs font-semibold",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground",
                  )}
                >
                  <span className="mr-1">{crop.emoji}</span>
                  {t({ hi: crop.nameHi, en: crop.nameEn })}
                </button>
              );
            })}
          </div>
        </Card>

        <Button
          size="lg"
          disabled={!valid}
          onClick={() => {
            const picked = CROP_LIBRARY.filter((c) => crops.includes(c.key));
            const perCrop = Number((Number(area) / Math.max(1, picked.length)).toFixed(1));
            set({
              onboarded: true,
              signedIn: true,
              farm: {
                ...state.farm,
                name: `${state.user.name || "किसान"} ${"का खेत"}`,
                areaValue: Number(area),
                areaUnit: unit,
                soilType: soil,
                irrigationType: irrigation,
                village: state.user.village || state.farm.village,
                district: state.user.district || state.farm.district,
                state: state.user.state || state.farm.state,
              },
              crops: picked.map((crop) => ({
                id: newId("c"),
                farmId: state.farm.id,
                cropKey: crop.key,
                nameHi: crop.nameHi,
                nameEn: crop.nameEn,
                variety: "-",
                area: perCrop,
                sowingDate: new Date().toISOString().slice(0, 10),
                stageHi: "बुवाई",
                stageEn: "Sowing",
                stageProgress: 8,
                status: "healthy" as const,
                emoji: crop.emoji,
              })),
            });
            navigate({ to: "/home", replace: true });
          }}
        >
          {t({ hi: "पूरा करें और शुरू करें", en: "Finish and start" })}
        </Button>
      </div>
    </Screen>
  );
}
