import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ShieldCheck, MapPin } from "lucide-react";
import { Screen, AppBar, Card, ChipRow, Chip, Pill } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/community/map")({
  component: CommunityMapPage,
  head: () => ({
    meta: [
      { title: "रोग मानचित्र | Disease Map — CropWise AI" },
      {
        name: "description",
        content: "आस-पास के गांवों में रोग जोखिम देखें। See disease risk in nearby villages.",
      },
      { property: "og:title", content: "रोग मानचित्र | Disease Map — CropWise AI" },
      {
        property: "og:description",
        content: "गांव-वार जोखिम स्तर और सावधानियां देखें। View village-wise risk level and precautions.",
      },
    ],
  }),
});

type Risk = "low" | "medium" | "high";

type VillageCell = {
  id: string;
  name: string;
  risk: Risk;
  reports: number;
  cropHi: string;
  cropEn: string;
  diseaseHi: string;
  diseaseEn: string;
};

const NAMES = [
  "जैतपुरा", "रामनगर", "खेड़ा", "पिपलिया", "बसई", "सुल्तानपुर",
  "मानपुर", "गोविंदपुरा", "चंदेरी", "बरखेड़ा", "देवास रोड", "हातोद",
  "सांवेर", "महू", "बड़वाह", "धरमपुरी", "कन्नौद", "खातेगांव",
  "टोंकखुर्द", "बागली", "नेमावर", "उदयपुरा", "आष्टा", "इछावर",
];

function buildVillages(): VillageCell[] {
  return NAMES.map((name, i) => {
    const seed = (name.charCodeAt(0) + i * 7) % 10;
    const risk: Risk = seed >= 7 ? "high" : seed >= 4 ? "medium" : "low";
    const reports = 3 + ((seed * 5) % 40);
    return {
      id: `v${i}`,
      name,
      risk,
      reports,
      cropHi: i % 2 === 0 ? "टमाटर" : "गेहूँ",
      cropEn: i % 2 === 0 ? "Tomato" : "Wheat",
      diseaseHi: risk === "high" ? "अर्ली ब्लाइट" : risk === "medium" ? "पत्ती धब्बा" : "कोई प्रकोप नहीं",
      diseaseEn: risk === "high" ? "Early blight" : risk === "medium" ? "Leaf spot" : "No outbreak",
    };
  });
}

const riskBg: Record<Risk, string> = {
  high: "bg-danger-soft",
  medium: "bg-warning-soft",
  low: "bg-success-soft",
};

const riskLabel: Record<Risk, { hi: string; en: string }> = {
  high: { hi: "उच्च जोखिम", en: "High risk" },
  medium: { hi: "मध्यम जोखिम", en: "Medium risk" },
  low: { hi: "कम जोखिम", en: "Low risk" },
};

const RADII = [5, 10, 25] as const;

function CommunityMapPage() {
  const { t } = useLang();
  const { state } = useStore();
  const villages = useMemo(() => buildVillages(), []);
  const [radius, setRadius] = useState<(typeof RADII)[number]>(10);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const countByRadius: Record<number, number> = { 5: 9, 10: 16, 25: 24 };
  const visible = villages.slice(0, countByRadius[radius]);
  const selected = visible.find((v) => v.id === selectedId) ?? null;

  return (
    <Screen>
      <AppBar title={t({ hi: "रोग मानचित्र", en: "Disease Map" })} />

      <div className="fade-up mt-4 space-y-4">
        <ChipRow>
          {RADII.map((r) => (
            <Chip key={r} active={radius === r} onClick={() => setRadius(r)}>
              {r} {t({ hi: "किमी", en: "km" })}
            </Chip>
          ))}
        </ChipRow>

        <Card>
          <p className="mb-3 text-xs text-muted-foreground">
            {t({
              hi: `${state.farm.village} के आसपास ${visible.length} गांव दिखाए गए हैं।`,
              en: `Showing ${visible.length} villages around ${state.farm.village}.`,
            })}
          </p>
          <div className="grid grid-cols-4 gap-2">
            {visible.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedId(v.id === selectedId ? null : v.id)}
                className={`press flex aspect-square flex-col items-center justify-center rounded-xl p-1 text-center ${riskBg[v.risk]} ${
                  selectedId === v.id ? "ring-2 ring-primary" : ""
                }`}
              >
                <span className="line-clamp-1 text-[9px] font-bold text-foreground">{v.name}</span>
                <span className="mt-0.5 text-[10px] font-bold text-foreground">{v.reports}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-danger-soft" /> {t(riskLabel.high)}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-warning-soft" /> {t(riskLabel.medium)}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-success-soft" /> {t(riskLabel.low)}
            </span>
          </div>
        </Card>

        {selected && (
          <Card>
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <MapPin className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold">{selected.name}</p>
                  <Pill tone={selected.risk === "high" ? "danger" : selected.risk === "medium" ? "warning" : "success"}>
                    {t(riskLabel[selected.risk])}
                  </Pill>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t({ hi: "फसल:", en: "Crop:" })} {t({ hi: selected.cropHi, en: selected.cropEn })} ·{" "}
                  {t({ hi: "रोग:", en: "Disease:" })} {t({ hi: selected.diseaseHi, en: selected.diseaseEn })}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t({ hi: "रिपोर्ट:", en: "Reports:" })} {selected.reports}
                </p>
                {selected.risk !== "low" && (
                  <ul className="mt-2 space-y-1">
                    <li className="flex items-start gap-2 text-xs text-muted-foreground">
                      <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success" />
                      {t({ hi: "संक्रमित पत्तियां हटाएं", en: "Remove infected leaves" })}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-muted-foreground">
                      <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success" />
                      {t({ hi: "कॉपर आधारित दवा का छिड़काव करें", en: "Spray a copper-based fungicide" })}
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>
    </Screen>
  );
}
