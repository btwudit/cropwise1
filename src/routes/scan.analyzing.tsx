import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Leaf, ScanSearch, Gauge, Sparkles } from "lucide-react";
import { Screen, AppBar, Progress, Card } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/scan/analyzing")({
  component: ScanAnalyzingPage,
  head: () => ({
    meta: [
      { title: "AI विश्लेषण जारी है | Analyzing Scan — CropWise AI" },
      {
        name: "description",
        content: "आपकी फसल की तस्वीर का AI विश्लेषण हो रहा है। AI is analyzing your crop photo for disease detection.",
      },
      { property: "og:title", content: "AI विश्लेषण | Analyzing Scan — CropWise AI" },
      {
        property: "og:description",
        content: "रोग पहचान, गंभीरता अनुमान और सिफारिश तैयार की जा रही है। Preparing disease match, severity estimate and recommendation.",
      },
    ],
  }),
});

const STEPS = [
  { icon: ScanSearch, hi: "छवि जाँच", en: "Image check" },
  { icon: Leaf, hi: "रोग मिलान", en: "Disease match" },
  { icon: Gauge, hi: "गंभीरता अनुमान", en: "Severity estimate" },
  { icon: Sparkles, hi: "सिफारिश तैयार", en: "Recommendation" },
];

function ScanAnalyzingPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const totalMs = 3500;
    const tickMs = 60;
    const increment = (100 * tickMs) / totalMs;
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + increment);
        return next;
      });
    }, tickMs);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const next = Math.min(STEPS.length - 1, Math.floor((progress / 100) * STEPS.length));
    setStepIndex(next);
  }, [progress]);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        navigate({ to: "/scan/questions" });
      }, 400);
      return () => clearTimeout(timeout);
    }
  }, [progress, navigate]);

  return (
    <Screen>
      <AppBar
        title={t({ hi: "AI विश्लेषण", en: "AI Analysis" })}
        subtitle={t({ hi: "कृपया प्रतीक्षा करें...", en: "Please wait..." })}
      />
      <div className="fade-up mt-4 space-y-4">
        <Card className="p-0 overflow-hidden">
          <div className="shimmer h-56 w-full" />
        </Card>

        <Card>
          <p className="mb-2 text-sm font-semibold text-foreground">
            {t({ hi: "प्रगति", en: "Progress" })}
          </p>
          <Progress value={progress} />
          <p className="mt-2 text-xs text-muted-foreground">
            {Math.round(progress)}% {t({ hi: "पूर्ण", en: "complete" })}
          </p>
        </Card>

        <Card>
          <ul className="space-y-3">
            {STEPS.map((step, i) => {
              const done = i < stepIndex || progress >= 100;
              const active = i === stepIndex && progress < 100;
              const Icon = step.icon;
              return (
                <li key={step.en} className="flex items-center gap-3">
                  <span
                    className={
                      "grid size-9 shrink-0 place-items-center rounded-full " +
                      (done
                        ? "bg-success-soft text-success"
                        : active
                          ? "bg-primary-soft text-primary"
                          : "bg-muted text-muted-foreground")
                    }
                  >
                    {done ? <Check className="size-4" /> : <Icon className="size-4" />}
                  </span>
                  <span
                    className={
                      "text-sm font-medium " +
                      (done || active ? "text-foreground" : "text-muted-foreground")
                    }
                  >
                    {t({ hi: step.hi, en: step.en })}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </Screen>
  );
}
