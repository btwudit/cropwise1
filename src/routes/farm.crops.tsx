import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Trash2, Plus, Sprout } from "lucide-react";
import {
  Screen,
  AppBar,
  Card,
  Button,
  Field,
  inputClass,
  EmptyState,
  Pill,
  Progress,
  severityTone,
  severityLabel,
} from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore, newId } from "@/lib/store";
import { CROP_LIBRARY } from "@/data/mock";

export const Route = createFileRoute("/farm/crops")({
  component: FarmCropsPage,
  head: () => ({
    meta: [
      { title: "फसलें प्रबंधित करें | Manage Crops — CropWise AI" },
      {
        name: "description",
        content: "अपने खेत में फसलें जोड़ें या हटाएं। Add or remove crops on your farm.",
      },
      { property: "og:title", content: "फसलें प्रबंधित करें | Manage Crops — CropWise AI" },
      {
        property: "og:description",
        content: "अपने खेत की फसल सूची अपडेट करें। Keep your farm's crop list up to date.",
      },
    ],
  }),
});

function FarmCropsPage() {
  const { t } = useLang();
  const { state, addCrop, removeCrop } = useStore();
  const { crops, farm } = state;
  const [showForm, setShowForm] = useState(false);
  const [cropKey, setCropKey] = useState(CROP_LIBRARY[0]?.key ?? "wheat");
  const [variety, setVariety] = useState("");
  const [area, setArea] = useState("");
  const [sowingDate, setSowingDate] = useState("");

  function handleAdd() {
    const lib = CROP_LIBRARY.find((c) => c.key === cropKey) ?? CROP_LIBRARY[0];
    if (!lib) return;
    addCrop({
      id: newId("c"),
      farmId: farm.id,
      cropKey: lib.key,
      nameHi: lib.nameHi,
      nameEn: lib.nameEn,
      variety: variety || "-",
      area: Number(area) || 0,
      sowingDate: sowingDate || new Date().toISOString().slice(0, 10),
      stageHi: "बुवाई",
      stageEn: "Sowing",
      stageProgress: 5,
      status: "healthy",
      emoji: lib.emoji,
    });
    toast.success(t({ hi: "फसल जोड़ी गई", en: "Crop added" }));
    setShowForm(false);
    setVariety("");
    setArea("");
    setSowingDate("");
  }

  return (
    <Screen>
      <AppBar title={t({ hi: "फसलें प्रबंधित करें", en: "Manage crops" })} />
      <div className="fade-up mt-4 space-y-3">
        {crops.length === 0 && (
          <EmptyState
            icon={<Sprout className="size-7" />}
            title={t({ hi: "कोई फसल नहीं", en: "No crops yet" })}
            body={t({ hi: "अपने खेत में पहली फसल जोड़ें।", en: "Add your first crop to this farm." })}
          />
        )}
        {crops.map((crop) => (
          <Card key={crop.id}>
            <div className="flex items-start gap-3">
              <span className="text-2xl">{crop.emoji}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-bold">{t({ hi: crop.nameHi, en: crop.nameEn })}</p>
                  <Pill tone={severityTone(crop.status)}>{t(severityLabel(crop.status))}</Pill>
                </div>
                <p className="text-xs text-muted-foreground">
                  {crop.variety} · {crop.area} {farm.areaUnit}
                </p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>{t({ hi: crop.stageHi, en: crop.stageEn })}</span>
                  <span>{crop.stageProgress}%</span>
                </div>
                <Progress value={crop.stageProgress} className="mt-1" />
              </div>
              <button
                type="button"
                aria-label="Remove crop"
                onClick={() => {
                  removeCrop(crop.id);
                  toast.success(t({ hi: "फसल हटाई गई", en: "Crop removed" }));
                }}
                className="press grid size-9 shrink-0 place-items-center rounded-full bg-danger-soft text-destructive"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </Card>
        ))}

        {showForm ? (
          <Card className="space-y-3">
            <Field label={t({ hi: "फसल चुनें", en: "Select crop" })}>
              <select className={inputClass} value={cropKey} onChange={(e) => setCropKey(e.target.value)}>
                {CROP_LIBRARY.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.emoji} {t({ hi: c.nameHi, en: c.nameEn })}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t({ hi: "किस्म", en: "Variety" })}>
              <input
                className={inputClass}
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                placeholder={t({ hi: "जैसे HD 2967", en: "e.g. HD 2967" })}
              />
            </Field>
            <Field label={t({ hi: "क्षेत्रफल", en: "Area" })}>
              <input
                type="number"
                className={inputClass}
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder={farm.areaUnit}
              />
            </Field>
            <Field label={t({ hi: "बुवाई की तारीख", en: "Sowing date" })}>
              <input
                type="date"
                className={inputClass}
                value={sowingDate}
                onChange={(e) => setSowingDate(e.target.value)}
              />
            </Field>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setShowForm(false)}>
                {t({ hi: "रद्द करें", en: "Cancel" })}
              </Button>
              <Button className="flex-1" onClick={handleAdd}>
                {t({ hi: "जोड़ें", en: "Add" })}
              </Button>
            </div>
          </Card>
        ) : (
          <Button variant="soft" size="lg" onClick={() => setShowForm(true)}>
            <Plus className="size-4" />
            {t({ hi: "नई फसल जोड़ें", en: "Add new crop" })}
          </Button>
        )}
      </div>
    </Screen>
  );
}
