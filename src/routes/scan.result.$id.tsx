import { createFileRoute, Link } from "@tanstack/react-router";
import { ScanSearch, ShieldAlert, Wallet, Sparkles } from "lucide-react";
import {
  Screen,
  AppBar,
  Card,
  Pill,
  Progress,
  LinkButton,
  Button,
  EmptyState,
  severityTone,
  severityLabel,
  SectionTitle,
} from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/scan/result/$id")({
  component: ScanResultPage,
  head: () => ({
    meta: [
      { title: "निदान रिपोर्ट | Diagnosis Report — CropWise AI" },
      {
        name: "description",
        content: "आपकी फसल की पूरी AI निदान रिपोर्ट देखें। View the full AI diagnosis report for your crop.",
      },
      { property: "og:title", content: "निदान रिपोर्ट | Diagnosis Report — CropWise AI" },
      {
        property: "og:description",
        content: "रोग, गंभीरता, कारण और लागत-लाभ विश्लेषण। Disease, severity, causes and cost-benefit analysis.",
      },
    ],
  }),
});

function ScanResultPage() {
  const { t } = useLang();
  const { id } = Route.useParams();
  const { state, toggleSavedTreatment } = useStore();
  const scan = state.scans.find((s) => s.id === id);

  if (!scan) {
    return (
      <Screen>
        <AppBar title={t({ hi: "निदान नहीं मिला", en: "Diagnosis not found" })} />
        <EmptyState
          icon={<ScanSearch className="size-7" />}
          title={t({ hi: "यह स्कैन नहीं मिला", en: "This scan was not found" })}
          body={t({ hi: "कृपया एक नया स्कैन शुरू करें।", en: "Please start a new scan." })}
          action={
            <LinkButton to="/scan">{t({ hi: "स्कैन पर जाएँ", en: "Go to scan" })}</LinkButton>
          }
        />
      </Screen>
    );
  }

  const isSaved = state.savedTreatments.includes(scan.id);
  const area = state.farm.areaValue || 1;
  const totalCost = scan.treatmentCostPerAcre * area;
  const totalSaving = scan.expectedSavingPerAcre * area;
  const netBenefit = totalSaving - totalCost;

  return (
    <Screen>
      <AppBar
        title={t({ hi: "निदान रिपोर्ट", en: "Diagnosis Report" })}
        subtitle={scan.cropNameHi ? t({ hi: scan.cropNameHi, en: scan.cropNameEn }) : undefined}
      />

      <div className="fade-up mt-4 space-y-4">
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-base font-bold">{t({ hi: scan.diseaseHi, en: scan.diseaseEn })}</p>
              <p className="text-xs italic text-muted-foreground">{scan.scientificName}</p>
              <div className="mt-2">
                <Pill tone={severityTone(scan.severity)}>{t(severityLabel(scan.severity))}</Pill>
              </div>
            </div>
            <div className="grid size-16 shrink-0 place-items-center rounded-full border-4 border-primary-soft text-center">
              <div>
                <p className="text-base font-bold leading-none text-primary">{scan.confidence}%</p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <SectionTitle title={t({ hi: "प्रभावित क्षेत्र", en: "Affected Area" })} />
          <p className="mb-2 text-sm text-muted-foreground">
            {t({ hi: scan.affectedAreaHi, en: scan.affectedAreaEn })}
          </p>
          <Progress value={scan.severityScore} tone={severityTone(scan.severity) === "danger" ? "danger" : "warning"} />
        </Card>

        <Card>
          <SectionTitle title={t({ hi: "फैलाव जोखिम", en: "Spread Risk" })} icon={<ShieldAlert className="size-4" />} />
          <Progress value={scan.spreadRisk} tone="danger" />
          <p className="mt-2 text-xs text-muted-foreground">{scan.spreadRisk}% {t({ hi: "जोखिम", en: "risk" })}</p>
        </Card>

        <Card>
          <SectionTitle title={t({ hi: "संभावित कारण", en: "Likely Causes" })} />
          <ul className="space-y-1.5">
            {scan.causesHi.map((c, i) => (
              <li key={c} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {t({ hi: c, en: scan.causesEn[i] ?? c })}
              </li>
            ))}
          </ul>
        </Card>

        {scan.answers.length > 0 && (
          <Card>
            <SectionTitle title={t({ hi: "आपके जवाब", en: "Your Answers" })} />
            <ul className="space-y-2">
              {scan.answers.map((a) => (
                <li key={a.questionHi} className="text-sm">
                  <p className="text-muted-foreground">{t({ hi: a.questionHi, en: a.questionEn })}</p>
                  <p className="font-semibold">{t({ hi: a.answerHi, en: a.answerEn })}</p>
                </li>
              ))}
            </ul>
          </Card>
        )}

        <Card>
          <SectionTitle title={t({ hi: "लागत बनाम लाभ", en: "Cost vs Benefit" })} icon={<Wallet className="size-4" />} />
          <div className="grid grid-cols-2 gap-3">
            <div className="surface-tile p-3">
              <p className="text-[11px] font-medium text-muted-foreground">
                {t({ hi: "उपचार लागत", en: "Treatment cost" })}
              </p>
              <p className="mt-1 text-lg font-bold">₹{totalCost.toLocaleString("en-IN")}</p>
            </div>
            <div className="surface-tile p-3">
              <p className="text-[11px] font-medium text-muted-foreground">
                {t({ hi: "अनुमानित बचत", en: "Expected saving" })}
              </p>
              <p className="mt-1 text-lg font-bold text-success">₹{totalSaving.toLocaleString("en-IN")}</p>
            </div>
          </div>
          <p className="mt-3 text-sm font-semibold text-primary">
            {t({ hi: "शुद्ध लाभ", en: "Net benefit" })}: ₹{netBenefit.toLocaleString("en-IN")}
          </p>
        </Card>

        <Card>
          <SectionTitle title={t({ hi: "AI क्यों ऐसा सोचता है", en: "Why AI thinks so" })} icon={<Sparkles className="size-4" />} />
          <p className="text-sm text-muted-foreground">
            {t({
              hi: `छवि पैटर्न, आपके जवाबों और समान मामलों के आधार पर AI को ${scan.confidence}% विश्वास है कि यह ${scan.diseaseHi} है।`,
              en: `Based on image patterns, your answers and similar past cases, the AI has ${scan.confidence}% confidence this is ${scan.diseaseEn}.`,
            })}
          </p>
        </Card>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-border bg-card p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
        <Button
          variant={isSaved ? "soft" : "outline"}
          className="flex-1"
          size="lg"
          onClick={() => toggleSavedTreatment(scan.id)}
        >
          {isSaved ? t({ hi: "सहेजा गया ✓", en: "Saved ✓" }) : t({ hi: "सहेजें", en: "Save" })}
        </Button>
        <LinkButton to="/scan/treatment/$id" params={{ id: scan.id }} size="lg" className="flex-[1.4]">
          {t({ hi: "उपचार देखें", en: "View Treatment" })}
        </LinkButton>
      </div>
    </Screen>
  );
}
