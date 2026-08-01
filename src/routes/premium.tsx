import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Check, Crown, Sparkles, X } from "lucide-react";
import { Screen, AppBar, Card, Button, Pill, IconBadge } from "@/components/ui-kit";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/premium")({
  component: PremiumPage,
  head: () => ({
    meta: [
      { title: "प्रीमियम | Premium — CropWise AI" },
      { name: "description", content: "असीमित स्कैन और विशेषज्ञ सलाह के लिए प्रीमियम लें। Go premium for unlimited scans and expert advice." },
      { property: "og:title", content: "प्रीमियम | Premium — CropWise AI" },
      { property: "og:description", content: "CropWise AI प्रीमियम की सभी सुविधाएं देखें। Explore all CropWise AI premium features." },
    ],
  }),
});

const features: { label: { hi: string; en: string }; free: boolean; premium: boolean }[] = [
  { label: { hi: "प्रति माह स्कैन", en: "Scans per month" }, free: true, premium: true },
  { label: { hi: "असीमित स्कैन", en: "Unlimited scans" }, free: false, premium: true },
  { label: { hi: "विशेषज्ञ सलाह", en: "Expert consultation" }, free: false, premium: true },
  { label: { hi: "मंडी मूल्य अलर्ट", en: "Market price alerts" }, free: false, premium: true },
  { label: { hi: "मौसम पूर्वानुमान", en: "Weather forecast" }, free: true, premium: true },
  { label: { hi: "प्राथमिकता समर्थन", en: "Priority support" }, free: false, premium: true },
];

const faqs = [
  {
    q: { hi: "क्या मैं कभी भी रद्द कर सकता हूं?", en: "Can I cancel anytime?" },
    a: { hi: "हां, आप किसी भी समय अपनी सदस्यता रद्द कर सकते हैं।", en: "Yes, you can cancel your subscription anytime." },
  },
  {
    q: { hi: "भुगतान के तरीके क्या हैं?", en: "What payment methods are supported?" },
    a: { hi: "UPI, कार्ड और नेट बैंकिंग समर्थित हैं।", en: "UPI, cards and net banking are supported." },
  },
  {
    q: { hi: "क्या ट्रायल के बाद अपने आप चार्ज होगा?", en: "Will I be auto-charged after the trial?" },
    a: { hi: "प्रोटोटाइप में कोई वास्तविक भुगतान नहीं होता।", en: "No real payments happen in this prototype." },
  },
];

function PremiumPage() {
  const { t } = useLang();
  const { state, set } = useStore();
  const [plan, setPlan] = useState<"monthly" | "annual">("annual");

  const handleUpgrade = () => {
    set({
      premium: { active: true, planHi: "प्रीमियम (वार्षिक)", planEn: "Premium (annual)", trialDaysLeft: 0 },
    });
    toast.success(t({ hi: "बधाई हो! आप अब प्रीमियम सदस्य हैं", en: "Congrats! You're now a premium member" }));
  };

  return (
    <Screen className={state.premium.active ? "" : "pb-32"}>
      <AppBar title={t({ hi: "प्रीमियम", en: "Premium" })} />
      <div className="fade-up mt-4 space-y-4">
        <div className="rounded-2xl bg-gradient-to-br from-primary to-gold p-5 text-primary-foreground shadow-card">
          <IconBadge tone="gold" size="lg">
            <Crown className="size-6" />
          </IconBadge>
          <h2 className="mt-3 text-lg font-bold">{t({ hi: "CropWise प्रीमियम", en: "CropWise Premium" })}</h2>
          <p className="mt-1 text-sm text-primary-foreground/85">
            {t({ hi: "असीमित स्कैन, विशेषज्ञ सलाह और बहुत कुछ पाएं।", en: "Get unlimited scans, expert advice and more." })}
          </p>
        </div>

        {state.premium.active ? (
          <Card className="flex flex-col items-center gap-2 py-8 text-center">
            <IconBadge tone="success" size="lg">
              <Check className="size-6" />
            </IconBadge>
            <p className="text-base font-bold">{t({ hi: "आप प्रीमियम सदस्य हैं", en: "You're a premium member" })}</p>
            <p className="text-sm text-muted-foreground">{t({ hi: state.premium.planHi, en: state.premium.planEn })}</p>
          </Card>
        ) : (
          <>
            <div>
              <h3 className="mb-2 text-sm font-bold">{t({ hi: "योजना चुनें", en: "Choose a plan" })}</h3>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setPlan("monthly")} className="press text-left">
                  <Card
                    className={cn(
                      "h-full",
                      plan === "monthly" ? "border-2 border-primary" : "border border-border",
                    )}
                  >
                    <p className="text-xs font-semibold text-muted-foreground">{t({ hi: "मासिक", en: "Monthly" })}</p>
                    <p className="mt-1 text-xl font-bold">₹99</p>
                    <p className="text-[11px] text-muted-foreground">{t({ hi: "/माह", en: "/month" })}</p>
                  </Card>
                </button>
                <button type="button" onClick={() => setPlan("annual")} className="press text-left">
                  <Card
                    className={cn(
                      "relative h-full",
                      plan === "annual" ? "border-2 border-primary" : "border border-border",
                    )}
                  >
                    <Pill tone="gold" className="absolute -top-2 right-3">
                      {t({ hi: "सबसे लोकप्रिय", en: "Most popular" })}
                    </Pill>
                    <p className="text-xs font-semibold text-muted-foreground">{t({ hi: "वार्षिक", en: "Annual" })}</p>
                    <p className="mt-1 text-xl font-bold">₹899</p>
                    <p className="text-[11px] text-muted-foreground">{t({ hi: "/वर्ष", en: "/year" })}</p>
                  </Card>
                </button>
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-bold">{t({ hi: "तुलना", en: "Comparison" })}</h3>
              <Card className="p-0">
                <div className="grid grid-cols-3 gap-2 border-b border-border px-4 py-2 text-[11px] font-semibold text-muted-foreground">
                  <span>{t({ hi: "सुविधा", en: "Feature" })}</span>
                  <span className="text-center">{t({ hi: "मुफ़्त", en: "Free" })}</span>
                  <span className="text-center">{t({ hi: "प्रीमियम", en: "Premium" })}</span>
                </div>
                {features.map((f) => (
                  <div
                    key={f.label.hi}
                    className="grid grid-cols-3 items-center gap-2 border-b border-border px-4 py-3 text-xs last:border-0"
                  >
                    <span className="font-medium">{t(f.label)}</span>
                    <span className="flex justify-center">
                      {f.free ? <Check className="size-4 text-success" /> : <X className="size-4 text-muted-foreground" />}
                    </span>
                    <span className="flex justify-center">
                      {f.premium ? <Check className="size-4 text-success" /> : <X className="size-4 text-muted-foreground" />}
                    </span>
                  </div>
                ))}
              </Card>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-bold">{t({ hi: "लाभ", en: "Benefits" })}</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { hi: "असीमित रोग स्कैन", en: "Unlimited disease scans" },
                  { hi: "24x7 विशेषज्ञ सहायता", en: "24x7 expert help" },
                  { hi: "मंडी मूल्य अलर्ट", en: "Market price alerts" },
                  { hi: "विज्ञापन मुक्त अनुभव", en: "Ad-free experience" },
                ].map((b) => (
                  <Card key={b.hi} className="flex items-center gap-2">
                    <Sparkles className="size-4 shrink-0 text-gold" />
                    <span className="text-xs font-semibold">{t(b)}</span>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-bold">{t({ hi: "अक्सर पूछे जाने वाले प्रश्न", en: "FAQs" })}</h3>
              <Card className="p-0">
                <Accordion type="single" collapsible className="px-4">
                  {faqs.map((f, i) => (
                    <AccordionItem key={f.q.hi} value={`faq-${i}`}>
                      <AccordionTrigger>{t(f.q)}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{t(f.a)}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
            </div>
          </>
        )}
      </div>

      {!state.premium.active && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card p-4 shadow-raised">
          <Button size="lg" variant="gold" onClick={handleUpgrade}>
            <Crown className="size-4" />
            {t({ hi: "अभी अपग्रेड करें", en: "Upgrade now" })}
          </Button>
        </div>
      )}
    </Screen>
  );
}
