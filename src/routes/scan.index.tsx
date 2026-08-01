import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Camera, Image as ImageIcon, History, Info, Check, X, Sparkles } from "lucide-react";
import {
  AppBar,
  Button,
  Card,
  Chip,
  ChipRow,
  IconBadge,
  Screen,
  SectionTitle,
} from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/scan/")({
  head: () => ({
    meta: [
      { title: "फसल स्कैन — AI रोग पहचान | CropWise AI" },
      {
        name: "description",
        content:
          "पत्ती या पौधे की फोटो खींचें और AI से रोग, गंभीरता तथा इलाज की जानकारी तुरंत पाएं।",
      },
      { property: "og:title", content: "फसल स्कैन — AI रोग पहचान | CropWise AI" },
      {
        property: "og:description",
        content: "Capture a leaf photo and get an AI crop diagnosis in seconds.",
      },
    ],
  }),
  component: ScanCapture,
});

const TIPS = [
  { ok: true, hi: "पत्ती को नजदीक से, दिन के उजाले में लें", en: "Shoot close-up in daylight" },
  { ok: true, hi: "प्रभावित हिस्सा साफ दिखे", en: "Keep the affected part in focus" },
  { ok: false, hi: "धुंधली या अंधेरी फोटो न लें", en: "Avoid blurry or dark photos" },
  { ok: false, hi: "बहुत दूर से पूरा खेत न लें", en: "Don't shoot the whole field from afar" },
];

function ScanCapture() {
  const { t } = useLang();
  const { state } = useStore();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [cropKey, setCropKey] = useState(state.crops[0]?.cropKey ?? "wheat");

  function onPick(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  }

  return (
    <Screen padded={false}>
      <AppBar
        title={t({ hi: "AI सलाहकार", en: "AI Advisor" })}
        subtitle={t({ hi: "फोटो से रोग पहचान", en: "Photo-based diagnosis" })}
        back={false}
        right={<LangToggle />}
      />

      <div className="space-y-5 px-4 pt-4">
        {/* viewfinder */}
        <div className="fade-up relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-muted">
          {preview ? (
            <img
              src={preview}
              alt={t({ hi: "चुनी गई फसल की फोटो", en: "Selected crop photo" })}
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-3 text-muted-foreground">
              <Camera className="size-10" />
              <p className="px-8 text-center text-xs font-medium">
                {t({
                  hi: "पत्ती को फ्रेम के बीच रखें और फोटो खींचें",
                  en: "Place the leaf inside the frame and capture",
                })}
              </p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-6 rounded-xl border-2 border-dashed border-primary/50" />
        </div>

        {/* crop selector */}
        <div>
          <SectionTitle title={t({ hi: "फसल चुनें", en: "Select crop" })} />
          <ChipRow>
            {state.crops.map((crop) => (
              <Chip
                key={crop.id}
                active={cropKey === crop.cropKey}
                onClick={() => setCropKey(crop.cropKey)}
              >
                <span className="mr-1">{crop.emoji}</span>
                {t({ hi: crop.nameHi, en: crop.nameEn })}
              </Chip>
            ))}
          </ChipRow>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={onPick}
        />

        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="primary" onClick={() => fileRef.current?.click()}>
            <Camera className="size-4" />
            {t({ hi: "फोटो खींचें", en: "Take photo" })}
          </Button>
          <Button variant="outline" onClick={() => fileRef.current?.click()}>
            <ImageIcon className="size-4" />
            {t({ hi: "गैलरी से चुनें", en: "From gallery" })}
          </Button>
        </div>

        <Button
          size="lg"
          onClick={() => navigate({ to: "/scan/analyzing", search: { crop: cropKey } })}
        >
          <Sparkles className="size-4" />
          {t({ hi: "AI जांच शुरू करें", en: "Start AI diagnosis" })}
        </Button>

        {/* photo tips */}
        <Card>
          <h2 className="flex items-center gap-2 text-sm font-bold">
            <Info className="size-4 text-primary" />
            {t({ hi: "अच्छी फोटो कैसे लें", en: "How to take a good photo" })}
          </h2>
          <ul className="mt-3 space-y-2">
            {TIPS.map((tip) => (
              <li key={tip.en} className="flex items-start gap-2 text-xs">
                <span
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                    tip.ok ? "bg-success-soft text-success" : "bg-danger-soft text-destructive",
                  )}
                >
                  {tip.ok ? <Check className="size-3" /> : <X className="size-3" />}
                </span>
                <span className="font-medium">{t({ hi: tip.hi, en: tip.en })}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card onClick={() => navigate({ to: "/scan/history" })} className="mb-4">
          <div className="flex items-center gap-3">
            <IconBadge tone="violet">
              <History className="size-5" />
            </IconBadge>
            <div className="flex-1">
              <p className="text-sm font-bold">
                {t({ hi: "पिछली जांचें देखें", en: "View past diagnoses" })}
              </p>
              <p className="text-xs text-muted-foreground">
                {state.scans.length} {t({ hi: "रिपोर्ट सहेजी गई", en: "reports saved" })}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </Screen>
  );
}
