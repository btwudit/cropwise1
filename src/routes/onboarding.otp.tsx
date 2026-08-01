import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { MessageSquareLock, RefreshCw } from "lucide-react";
import { AppBar, Button, Card, Screen } from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/onboarding/otp")({
  validateSearch: (search: Record<string, unknown>) => ({
    phone: typeof search["phone"] === "string" ? (search["phone"] as string) : "",
  }),
  head: () => ({
    meta: [
      { title: "OTP सत्यापन — CropWise AI" },
      {
        name: "description",
        content: "अपने मोबाइल पर आए 6 अंकों का OTP डालकर CropWise AI खाता सत्यापित करें।",
      },
      { property: "og:title", content: "OTP सत्यापन — CropWise AI" },
      { property: "og:description", content: "Verify your CropWise AI account with the OTP." },
    ],
  }),
  component: OtpStep,
});

function OtpStep() {
  const { t } = useLang();
  const navigate = useNavigate();
  const { phone } = Route.useSearch();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(30);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [seconds]);

  const complete = digits.every((d) => d !== "");

  function setDigit(index: number, value: string) {
    const clean = value.replace(/\D/g, "").slice(-1);
    setDigits((prev) => prev.map((d, i) => (i === index ? clean : d)));
    if (clean && index < 5) refs.current[index + 1]?.focus();
  }

  return (
    <Screen padded={false}>
      <AppBar
        title={t({ hi: "OTP सत्यापन", en: "Verify OTP" })}
        subtitle={t({ hi: "चरण 2 / 4", en: "Step 2 of 4" })}
        right={<LangToggle />}
      />
      <div className="fade-up px-4 pt-5">
        <Card>
          <div className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
            <MessageSquareLock className="size-6" />
          </div>
          <h2 className="mt-3 text-lg font-bold">
            {t({ hi: "OTP दर्ज करें", en: "Enter the OTP" })}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t({ hi: "भेजा गया", en: "Sent to" })} +91 {phone || "98765 43210"}
          </p>

          <div className="mt-5 flex justify-between gap-2">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  refs.current[index] = el;
                }}
                value={digit}
                inputMode="numeric"
                aria-label={`OTP digit ${index + 1}`}
                onChange={(e) => setDigit(index, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !digits[index] && index > 0) {
                    refs.current[index - 1]?.focus();
                  }
                }}
                className="size-12 rounded-xl border border-input bg-card text-center text-lg font-bold outline-none focus:border-primary focus:ring-2 focus:ring-ring/20"
              />
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              {seconds > 0
                ? `${t({ hi: "फिर भेजें", en: "Resend in" })} 00:${String(seconds).padStart(2, "0")}`
                : t({ hi: "OTP नहीं मिला?", en: "Didn't get the OTP?" })}
            </span>
            <button
              type="button"
              disabled={seconds > 0}
              onClick={() => setSeconds(30)}
              className="press inline-flex items-center gap-1 font-semibold text-primary disabled:opacity-40"
            >
              <RefreshCw className="size-3.5" />
              {t({ hi: "दोबारा भेजें", en: "Resend" })}
            </button>
          </div>
        </Card>

        <div className="mt-5">
          <Button
            size="lg"
            disabled={!complete}
            onClick={() => navigate({ to: "/onboarding/profile" })}
          >
            {t({ hi: "सत्यापित करें", en: "Verify" })}
          </Button>
        </div>
      </div>
    </Screen>
  );
}
