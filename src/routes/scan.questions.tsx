import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { Screen, AppBar, Card, Button, Progress } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore, newId } from "@/lib/store";
import type { CropScan, ScanQuestionAnswer, Severity } from "@/data/types";

export const Route = createFileRoute("/scan/questions")({
  component: ScanQuestionsPage,
  head: () => ({
    meta: [
      { title: "AI जाँच मोड | AI Investigation Mode — CropWise AI" },
      {
        name: "description",
        content: "सटीक निदान के लिए कुछ सवालों के जवाब दें। Answer a few questions for a more accurate diagnosis.",
      },
      { property: "og:title", content: "AI जाँच मोड | AI Investigation Mode — CropWise AI" },
      {
        property: "og:description",
        content: "आपके जवाबों के आधार पर AI बेहतर निदान देगा। AI will give a better diagnosis based on your answers.",
      },
    ],
  }),
});

interface QuestionDef {
  id: string;
  questionHi: string;
  questionEn: string;
  options: { hi: string; en: string; weight: number }[];
}

const QUESTIONS: QuestionDef[] = [
  {
    id: "since",
    questionHi: "कब से दिख रहा है?",
    questionEn: "Since when have you noticed this?",
    options: [
      { hi: "1-2 दिन", en: "1-2 days", weight: 1 },
      { hi: "3-5 दिन", en: "3-5 days", weight: 2 },
      { hi: "1 सप्ताह से ज़्यादा", en: "More than a week", weight: 3 },
      { hi: "2 सप्ताह से ज़्यादा", en: "More than 2 weeks", weight: 4 },
    ],
  },
  {
    id: "affected",
    questionHi: "कितने पौधे प्रभावित हैं?",
    questionEn: "How many plants are affected?",
    options: [
      { hi: "कुछ पौधे", en: "A few plants", weight: 1 },
      { hi: "लगभग 25%", en: "About 25%", weight: 2 },
      { hi: "लगभग 50%", en: "About 50%", weight: 3 },
      { hi: "आधे से अधिक", en: "More than half", weight: 4 },
    ],
  },
  {
    id: "irrigation",
    questionHi: "हाल में सिंचाई?",
    questionEn: "Recent irrigation?",
    options: [
      { hi: "आज/कल की", en: "Today/yesterday", weight: 2 },
      { hi: "3-4 दिन पहले", en: "3-4 days ago", weight: 1 },
      { hi: "अधिक सिंचाई हुई", en: "Over-irrigated", weight: 3 },
      { hi: "बहुत कम सिंचाई", en: "Very little irrigation", weight: 2 },
    ],
  },
  {
    id: "weather",
    questionHi: "मौसम कैसा रहा?",
    questionEn: "How has the weather been?",
    options: [
      { hi: "उमस भरा/नम", en: "Humid/damp", weight: 3 },
      { hi: "गर्म और सूखा", en: "Hot and dry", weight: 1 },
      { hi: "बार-बार बारिश", en: "Frequent rain", weight: 3 },
      { hi: "सामान्य", en: "Normal", weight: 1 },
    ],
  },
];

const DISEASE_OPTIONS = [
  {
    diseaseHi: "पत्ती झुलसा (Leaf Blight)",
    diseaseEn: "Leaf Blight",
    scientificName: "Alternaria solani",
    cropKey: "wheat",
    cropNameHi: "गेहूँ",
    cropNameEn: "Wheat",
    causesHi: ["उच्च आर्द्रता", "बार-बार बारिश", "वेंटिलेशन की कमी", "पुराने संक्रमित पत्ते"],
    causesEn: ["High humidity", "Frequent rain", "Poor ventilation", "Old infected leaves"],
    treatmentCostPerAcre: 320,
    expectedSavingPerAcre: 2400,
    recoveryDays: "14-21",
  },
  {
    diseaseHi: "तना मक्खी",
    diseaseEn: "Stem fly",
    scientificName: "Melanagromyza sojae",
    cropKey: "soybean",
    cropNameHi: "सोयाबीन",
    cropNameEn: "Soybean",
    causesHi: ["नमी युक्त मिट्टी", "देर से बुवाई", "खरपतवार अधिक"],
    causesEn: ["Moist soil", "Late sowing", "High weed pressure"],
    treatmentCostPerAcre: 260,
    expectedSavingPerAcre: 1900,
    recoveryDays: "10-15",
  },
  {
    diseaseHi: "पीला रतुआ (Yellow Rust)",
    diseaseEn: "Yellow Rust",
    scientificName: "Puccinia striiformis",
    cropKey: "wheat",
    cropNameHi: "गेहूँ",
    cropNameEn: "Wheat",
    causesHi: ["ठंडा व नम मौसम", "घनी बुवाई", "हवा से फैलाव"],
    causesEn: ["Cool humid weather", "Dense sowing", "Wind spread"],
    treatmentCostPerAcre: 400,
    expectedSavingPerAcre: 2800,
    recoveryDays: "15-20",
  },
];

function ScanQuestionsPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const { state, addScan, addTimelineEntry } = useStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<ScanQuestionAnswer[]>([]);

  const question = QUESTIONS[step];
  const total = QUESTIONS.length;

  function choose(optIndex: number) {
    if (!question) return;
    const opt = question.options[optIndex];
    if (!opt) return;
    const nextAnswers = { ...answers, [question.id]: opt.weight };
    const nextSelected = [
      ...selected.filter((a) => a.questionHi !== question.questionHi),
      { questionHi: question.questionHi, questionEn: question.questionEn, answerHi: opt.hi, answerEn: opt.en },
    ];
    setAnswers(nextAnswers);
    setSelected(nextSelected);

    if (step + 1 < total) {
      setStep(step + 1);
    } else {
      finish(nextAnswers, nextSelected);
    }
  }

  function finish(finalAnswers: Record<string, number>, finalSelected: ScanQuestionAnswer[]) {
    const weightSum = Object.values(finalAnswers).reduce((a, b) => a + b, 0);
    const diseaseIndex = weightSum % DISEASE_OPTIONS.length;
    const disease = DISEASE_OPTIONS[diseaseIndex] ?? DISEASE_OPTIONS[0]!;

    const confidence = Math.min(93, Math.max(72, 70 + weightSum * 2));
    let severity: Severity = "mild";
    if (weightSum >= 12) severity = "severe";
    else if (weightSum >= 8) severity = "moderate";
    const severityScore = Math.min(95, Math.max(20, weightSum * 6));

    const id = newId("scan");
    const scan: CropScan = {
      id,
      farmId: state.farm.id,
      cropKey: disease.cropKey,
      cropNameHi: disease.cropNameHi,
      cropNameEn: disease.cropNameEn,
      imageUrl: "",
      createdAt: new Date().toISOString(),
      diseaseHi: disease.diseaseHi,
      diseaseEn: disease.diseaseEn,
      scientificName: disease.scientificName,
      confidence,
      severity,
      severityScore,
      affectedAreaHi: `लगभग ${Math.min(90, 20 + weightSum * 5)}% पौधे प्रभावित हैं।`,
      affectedAreaEn: `About ${Math.min(90, 20 + weightSum * 5)}% of plants are affected.`,
      spreadRisk: Math.min(95, 30 + weightSum * 5),
      causesHi: disease.causesHi,
      causesEn: disease.causesEn,
      answers: finalSelected,
      treatmentCostPerAcre: disease.treatmentCostPerAcre,
      expectedSavingPerAcre: disease.expectedSavingPerAcre,
      recoveryDays: disease.recoveryDays,
    };

    addScan(scan);
    addTimelineEntry({
      id: newId("tl"),
      farmId: state.farm.id,
      date: new Date().toISOString(),
      dateHi: "आज",
      dateEn: "Today",
      kind: "scan",
      titleHi: `${disease.diseaseHi} की पहचान हुई`,
      titleEn: `${disease.diseaseEn} detected`,
      detailHi: "AI जाँच मोड द्वारा पहचान की गई।",
      detailEn: "Identified via AI Investigation Mode.",
      icon: "🔬",
    });

    toast.success(t({ hi: "निदान तैयार है!", en: "Diagnosis ready!" }));
    navigate({ to: "/scan/result/$id", params: { id } });
  }

  if (!question) return null;

  return (
    <Screen>
      <AppBar
        title={t({ hi: "AI जाँच मोड", en: "AI Investigation Mode" })}
        subtitle={t({ hi: `प्रश्न ${step + 1}/${total}`, en: `Question ${step + 1}/${total}` })}
      />
      <div className="fade-up mt-4 space-y-4">
        <Progress value={((step + 1) / total) * 100} />

        <Card>
          <p className="mb-4 text-base font-bold">{t({ hi: question.questionHi, en: question.questionEn })}</p>
          <div className="space-y-2.5">
            {question.options.map((opt, i) => (
              <button
                key={opt.en}
                type="button"
                onClick={() => choose(i)}
                className="press flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5 text-left text-sm font-medium hover:border-primary"
              >
                <span>{t({ hi: opt.hi, en: opt.en })}</span>
                <CheckCircle2 className="size-4 text-muted-foreground" />
              </button>
            ))}
          </div>
        </Card>

        {step > 0 && (
          <Button variant="outline" size="lg" onClick={() => setStep(step - 1)}>
            {t({ hi: "पिछला प्रश्न", en: "Previous question" })}
          </Button>
        )}
      </div>
    </Screen>
  );
}
