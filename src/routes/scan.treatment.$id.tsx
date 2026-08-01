import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ShieldCheck, ScanSearch } from "lucide-react";
import {
  Screen,
  AppBar,
  Card,
  ChipRow,
  Chip,
  Progress,
  Button,
  EmptyState,
  LinkButton,
  SectionTitle,
} from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore, newId } from "@/lib/store";

export const Route = createFileRoute("/scan/treatment/$id")({
  component: ScanTreatmentPage,
  head: () => ({
    meta: [
      { title: "उपचार योजना | Treatment Plan — CropWise AI" },
      {
        name: "description",
        content: "जैविक, रासायनिक और रोकथाम उपचार विकल्प देखें। View organic, chemical and prevention treatment options.",
      },
      { property: "og:title", content: "उपचार योजना | Treatment Plan — CropWise AI" },
      {
        property: "og:description",
        content: "खुराक, लागत, प्रभावशीलता और सुरक्षा सावधानियाँ। Dosage, cost, effectiveness and safety precautions.",
      },
    ],
  }),
});

type Category = "organic" | "chemical" | "prevention";

interface TreatmentOption {
  id: string;
  nameHi: string;
  nameEn: string;
  dosageHi: string;
  dosageEn: string;
  costPerAcre: number;
  waitingDaysHi: string;
  waitingDaysEn: string;
  effectiveness: number;
}

function buildOptions(baseCost: number): Record<Category, TreatmentOption[]> {
  return {
    organic: [
      {
        id: "org1",
        nameHi: "नीम तेल स्प्रे",
        nameEn: "Neem oil spray",
        dosageHi: "5 मिली/लीटर पानी, हर 5 दिन",
        dosageEn: "5 ml/litre water, every 5 days",
        costPerAcre: Math.round(baseCost * 0.4),
        waitingDaysHi: "0 दिन",
        waitingDaysEn: "0 days",
        effectiveness: 62,
      },
      {
        id: "org2",
        nameHi: "ट्राइकोडर्मा उपचार",
        nameEn: "Trichoderma treatment",
        dosageHi: "4 ग्राम/लीटर, मिट्टी में मिलाएँ",
        dosageEn: "4 g/litre, mix into soil",
        costPerAcre: Math.round(baseCost * 0.5),
        waitingDaysHi: "2 दिन",
        waitingDaysEn: "2 days",
        effectiveness: 58,
      },
    ],
    chemical: [
      {
        id: "chem1",
        nameHi: "मैंकोज़ेब 75% WP",
        nameEn: "Mancozeb 75% WP",
        dosageHi: "2.5 ग्राम/लीटर पानी",
        dosageEn: "2.5 g/litre water",
        costPerAcre: baseCost,
        waitingDaysHi: "15 दिन",
        waitingDaysEn: "15 days",
        effectiveness: 88,
      },
      {
        id: "chem2",
        nameHi: "प्रोपिकोनाज़ोल 25% EC",
        nameEn: "Propiconazole 25% EC",
        dosageHi: "1 मिली/लीटर पानी",
        dosageEn: "1 ml/litre water",
        costPerAcre: Math.round(baseCost * 1.2),
        waitingDaysHi: "18 दिन",
        waitingDaysEn: "18 days",
        effectiveness: 91,
      },
    ],
    prevention: [
      {
        id: "prev1",
        nameHi: "फसल चक्र अपनाएँ",
        nameEn: "Adopt crop rotation",
        dosageHi: "अगले सीज़न से लागू करें",
        dosageEn: "Apply from next season",
        costPerAcre: 0,
        waitingDaysHi: "लागू नहीं",
        waitingDaysEn: "Not applicable",
        effectiveness: 70,
      },
      {
        id: "prev2",
        nameHi: "उचित दूरी पर बुवाई",
        nameEn: "Proper plant spacing",
        dosageHi: "पंक्ति में 20-25 सेमी दूरी रखें",
        dosageEn: "Keep 20-25 cm row spacing",
        costPerAcre: 0,
        waitingDaysHi: "लागू नहीं",
        waitingDaysEn: "Not applicable",
        effectiveness: 55,
      },
      {
        id: "prev3",
        nameHi: "जल निकासी सुधारें",
        nameEn: "Improve field drainage",
        dosageHi: "अतिरिक्त पानी को बहने दें",
        dosageEn: "Allow excess water to drain",
        costPerAcre: 150,
        waitingDaysHi: "लागू नहीं",
        waitingDaysEn: "Not applicable",
        effectiveness: 65,
      },
    ],
  };
}

function ScanTreatmentPage() {
  const { t } = useLang();
  const { id } = Route.useParams();
  const { state, addTask } = useStore();
  const scan = state.scans.find((s) => s.id === id);
  const [category, setCategory] = useState<Category>("chemical");
  const [added, setAdded] = useState<Record<string, boolean>>({});

  if (!scan) {
    return (
      <Screen>
        <AppBar title={t({ hi: "उपचार नहीं मिला", en: "Treatment not found" })} />
        <EmptyState
          icon={<ScanSearch className="size-7" />}
          title={t({ hi: "यह स्कैन नहीं मिला", en: "This scan was not found" })}
          action={<LinkButton to="/scan">{t({ hi: "स्कैन पर जाएँ", en: "Go to scan" })}</LinkButton>}
        />
      </Screen>
    );
  }

  const options = buildOptions(scan.treatmentCostPerAcre);
  const list = options[category];

  function handleAdd(opt: TreatmentOption) {
    addTask({
      id: newId("t"),
      farmId: scan!.farmId,
      titleHi: `${opt.nameHi} लगाएँ`,
      titleEn: `Apply ${opt.nameEn}`,
      detailHi: opt.dosageHi,
      detailEn: opt.dosageEn,
      icon: "🧪",
      tone: "warning",
      windowHi: "आज",
      windowEn: "Today",
      date: new Date().toISOString(),
      priority: "high",
      completed: false,
    });
    setAdded((prev) => ({ ...prev, [opt.id]: true }));
    toast.success(t({ hi: "कार्य सूची में जोड़ा गया", en: "Added to task list" }));
  }

  return (
    <Screen>
      <AppBar
        title={t({ hi: "उपचार योजना", en: "Treatment Plan" })}
        subtitle={t({ hi: scan.diseaseHi, en: scan.diseaseEn })}
      />

      <div className="fade-up mt-4 space-y-4">
        <ChipRow>
          <Chip active={category === "organic"} onClick={() => setCategory("organic")}>
            {t({ hi: "जैविक", en: "Organic" })}
          </Chip>
          <Chip active={category === "chemical"} onClick={() => setCategory("chemical")}>
            {t({ hi: "रासायनिक", en: "Chemical" })}
          </Chip>
          <Chip active={category === "prevention"} onClick={() => setCategory("prevention")}>
            {t({ hi: "रोकथाम", en: "Prevention" })}
          </Chip>
        </ChipRow>

        <div className="space-y-3">
          {list?.map((opt) => (
            <Card key={opt.id}>
              <p className="text-sm font-bold">{t({ hi: opt.nameHi, en: opt.nameEn })}</p>
              <p className="mt-1 text-xs text-muted-foreground">{t({ hi: opt.dosageHi, en: opt.dosageEn })}</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="surface-tile p-2">
                  <p className="text-muted-foreground">{t({ hi: "लागत/एकड़", en: "Cost/acre" })}</p>
                  <p className="font-bold">₹{opt.costPerAcre}</p>
                </div>
                <div className="surface-tile p-2">
                  <p className="text-muted-foreground">{t({ hi: "प्रतीक्षा अवधि", en: "Waiting period" })}</p>
                  <p className="font-bold">{t({ hi: opt.waitingDaysHi, en: opt.waitingDaysEn })}</p>
                </div>
              </div>
              <div className="mt-3">
                <p className="mb-1 text-[11px] font-medium text-muted-foreground">
                  {t({ hi: "प्रभावशीलता", en: "Effectiveness" })}
                </p>
                <Progress value={opt.effectiveness} tone="success" />
              </div>
              <Button
                variant={added[opt.id] ? "soft" : "primary"}
                size="md"
                className="mt-3 w-full"
                onClick={() => handleAdd(opt)}
                disabled={!!added[opt.id]}
              >
                {added[opt.id]
                  ? t({ hi: "जोड़ दिया गया ✓", en: "Added ✓" })
                  : t({ hi: "इस उपचार को कार्य सूची में जोड़ें", en: "Add this treatment to task list" })}
              </Button>
            </Card>
          ))}
        </div>

        <Card>
          <SectionTitle title={t({ hi: "अनुप्रयोग समयरेखा", en: "Application Timeline" })} />
          <ul className="space-y-3">
            <li className="flex gap-3 text-sm">
              <span className="font-bold text-primary">{t({ hi: "दिन 0", en: "Day 0" })}</span>
              <span className="text-muted-foreground">
                {t({ hi: "पहली खुराक लगाएँ, प्रभावित पत्तियाँ हटाएँ।", en: "Apply first dose, remove affected leaves." })}
              </span>
            </li>
            <li className="flex gap-3 text-sm">
              <span className="font-bold text-primary">{t({ hi: "दिन 7", en: "Day 7" })}</span>
              <span className="text-muted-foreground">
                {t({ hi: "प्रगति जाँचें, आवश्यकता हो तो दूसरी खुराक दें।", en: "Check progress, apply second dose if needed." })}
              </span>
            </li>
            <li className="flex gap-3 text-sm">
              <span className="font-bold text-primary">{t({ hi: "दिन 14", en: "Day 14" })}</span>
              <span className="text-muted-foreground">
                {t({ hi: "पुनः स्कैन करें और सुधार की पुष्टि करें।", en: "Re-scan and confirm improvement." })}
              </span>
            </li>
          </ul>
        </Card>

        <Card>
          <SectionTitle title={t({ hi: "सुरक्षा सावधानियाँ", en: "Safety Precautions" })} icon={<ShieldCheck className="size-4" />} />
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• {t({ hi: "छिड़काव के समय दस्ताने व मास्क पहनें।", en: "Wear gloves and a mask while spraying." })}</li>
            <li>• {t({ hi: "बच्चों व पशुओं को खेत से दूर रखें।", en: "Keep children and animals away from the field." })}</li>
            <li>• {t({ hi: "प्रतीक्षा अवधि पूरी होने से पहले फसल न काटें।", en: "Do not harvest before the waiting period ends." })}</li>
          </ul>
        </Card>
      </div>
    </Screen>
  );
}
