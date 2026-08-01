import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, ShieldCheck } from "lucide-react";
import { AppBar, Button, Card, Field, Screen, inputClass } from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/onboarding/phone")({
  head: () => ({
    meta: [
      { title: "मोबाइल नंबर दर्ज करें — CropWise AI" },
      {
        name: "description",
        content: "अपना मोबाइल नंबर डालकर CropWise AI में लॉगिन करें और खेत की जानकारी जोड़ें।",
      },
      { property: "og:title", content: "मोबाइल नंबर दर्ज करें — CropWise AI" },
      { property: "og:description", content: "Sign in to CropWise AI with your mobile number." },
    ],
  }),
  component: PhoneStep,
});

function PhoneStep() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const valid = phone.replace(/\D/g, "").length === 10;

  return (
    <Screen padded={false}>
      <AppBar
        title={t({ hi: "लॉगिन", en: "Sign in" })}
        subtitle={t({ hi: "चरण 1 / 4", en: "Step 1 of 4" })}
        right={<LangToggle />}
      />
      <div className="fade-up px-4 pt-5">
        <Card>
          <div className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
            <Phone className="size-6" />
          </div>
          <h2 className="mt-3 text-lg font-bold">
            {t({ hi: "मोबाइल नंबर दर्ज करें", en: "Enter your mobile number" })}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t({
              hi: "हम एक 6 अंकों का OTP भेजेंगे",
              en: "We will send you a 6-digit OTP",
            })}
          </p>

          <div className="mt-4">
            <Field label={t({ hi: "मोबाइल नंबर", en: "Mobile number" })}>
              <div className="flex items-center gap-2">
                <span className="rounded-xl border border-input bg-muted px-3 py-3 text-sm font-semibold">
                  +91
                </span>
                <input
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="98765 43210"
                  className={inputClass}
                />
              </div>
            </Field>
          </div>
        </Card>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-primary-soft p-3 text-primary">
          <ShieldCheck className="mt-0.5 size-4 shrink-0" />
          <p className="text-xs font-medium">
            {t({
              hi: "प्रोटोटाइप में कोई असली OTP नहीं भेजा जाता — कोई भी 6 अंक चलेंगे।",
              en: "No real OTP is sent in this prototype — any 6 digits will work.",
            })}
          </p>
        </div>

        <div className="mt-5">
          <Button
            size="lg"
            disabled={!valid}
            onClick={() => navigate({ to: "/onboarding/otp", search: { phone } })}
          >
            {t({ hi: "OTP भेजें", en: "Send OTP" })}
          </Button>
        </div>
      </div>
    </Screen>
  );
}
