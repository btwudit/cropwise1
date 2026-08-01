import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Leaf, ScanLine, CloudSun, IndianRupee, Users, Check } from "lucide-react";
import { Button, Card, Screen } from "@/components/ui-kit";
import { LOCALES, useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CropWise AI — फसल रोग पहचान और स्मार्ट कृषि सलाह" },
      {
        name: "description",
        content:
          "फोटो खींचें और सेकंडों में फसल रोग की पहचान पाएं। मौसम जोखिम, लागत-लाभ सलाह और गांव की जानकारी — हिंदी व English में।",
      },
      { property: "og:title", content: "CropWise AI — फसल रोग पहचान और स्मार्ट कृषि सलाह" },
      {
        property: "og:description",
        content: "Photo-based crop diagnosis, risk alerts and cost-benefit advice for farmers.",
      },
    ],
  }),
  component: Welcome,
});

const HIGHLIGHTS = [
  { icon: ScanLine, hi: "फोटो से रोग पहचान", en: "Photo disease diagnosis" },
  { icon: CloudSun, hi: "मौसम व जोखिम अलर्ट", en: "Weather & risk alerts" },
  { icon: IndianRupee, hi: "लागत-लाभ सलाह", en: "Cost-benefit advice" },
  { icon: Users, hi: "गांव की जानकारी", en: "Village intelligence" },
];

function Welcome() {
  const { lang, setLang, t } = useLang();
  const { state, hydrated } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (hydrated && state.onboarded && state.signedIn) {
      navigate({ to: "/home", replace: true });
    }
  }, [hydrated, state.onboarded, state.signedIn, navigate]);

  return (
    <Screen padded={false} className="pb-8">
      <div className="bg-primary px-6 pb-10 pt-14 text-primary-foreground">
        <div className="fade-up flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-2xl bg-primary-foreground/15">
            <Leaf className="size-8" />
          </span>
          <div>
            <p className="text-2xl font-extrabold leading-none">CropWise AI</p>
            <p className="mt-1 text-sm text-primary-foreground/85">
              {t({ hi: "आपका स्मार्ट कृषि सलाहकार", en: "Your smart farming advisor" })}
            </p>
          </div>
        </div>

        <p className="fade-up mt-6 text-[15px] leading-relaxed text-primary-foreground/90">
          {t({
            hi: "फसल की फोटो खींचिए — रोग की पहचान, इलाज और खर्च की सलाह अपनी भाषा में पाइए।",
            en: "Snap a photo of your crop — get the diagnosis, treatment and cost advice in your own language.",
          })}
        </p>
      </div>

      <div className="px-4 pt-5">
        <div className="grid grid-cols-2 gap-2.5">
          {HIGHLIGHTS.map(({ icon: Icon, hi, en }) => (
            <div key={en} className="surface-tile fade-up p-3">
              <Icon className="size-5 text-primary" />
              <p className="mt-2 text-xs font-semibold leading-snug">{t({ hi, en })}</p>
            </div>
          ))}
        </div>

        <Card className="mt-5">
          <h2 className="text-sm font-bold">
            {t({ hi: "अपनी भाषा चुनें", en: "Choose your language" })}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {t({ hi: "बाद में कभी भी बदल सकते हैं", en: "You can change this anytime" })}
          </p>
          <div className="mt-3 space-y-2">
            {LOCALES.map((locale) => {
              const active = lang === locale.code;
              return (
                <button
                  key={locale.code}
                  type="button"
                  onClick={() => setLang(locale.code)}
                  className={cn(
                    "press flex w-full items-center gap-3 rounded-xl border p-3 text-left",
                    active ? "border-primary bg-primary-soft" : "border-border bg-card",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-xl text-base font-bold",
                      active ? "bg-primary text-primary-foreground" : "bg-muted",
                    )}
                  >
                    {locale.initial}
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-bold">{locale.native}</span>
                    <span className="block text-xs text-muted-foreground">{locale.label}</span>
                  </span>
                  {active && <Check className="size-5 text-primary" />}
                </button>
              );
            })}
          </div>
        </Card>

        <div className="mt-5">
          <Button size="lg" onClick={() => navigate({ to: "/onboarding/phone" })}>
            {t({ hi: "शुरू करें", en: "Get started" })}
          </Button>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            {t({
              hi: "यह एक प्रोटोटाइप है — डेटा आपके फोन में ही सुरक्षित रहता है।",
              en: "This is a prototype — data stays on your device.",
            })}
          </p>
        </div>
      </div>
    </Screen>
  );
}
