import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Phone, CheckCircle2, XCircle } from "lucide-react";
import { Screen, AppBar, Card, Pill, Button, inputClass } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { govSchemes } from "@/data/mock";

export const Route = createFileRoute("/schemes")({
  component: SchemesPage,
  head: () => ({
    meta: [
      { title: "सरकारी योजनाएं | Govt Schemes — CropWise AI" },
      {
        name: "description",
        content: "किसानों के लिए सरकारी योजनाएं और पात्रता जांचें। Check government schemes and eligibility for farmers.",
      },
      { property: "og:title", content: "सरकारी योजनाएं | Government Schemes — CropWise AI" },
      {
        property: "og:description",
        content: "योजना खोजें और अपनी पात्रता जांचें। Search schemes and check your eligibility.",
      },
    ],
  }),
});

const CRITERIA = [
  { hi: "मेरे पास खेती योग्य भूमि है", en: "I own cultivable land" },
  { hi: "मेरे पास आधार कार्ड है", en: "I have an Aadhaar card" },
  { hi: "मेरा बैंक खाता आधार से जुड़ा है", en: "My bank account is Aadhaar-linked" },
];

function SchemeCard({ scheme }: { scheme: (typeof govSchemes)[number] }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [checks, setChecks] = useState([false, false, false]);

  const eligible = checks.every(Boolean);
  const anyChecked = checks.some(Boolean);

  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-bold">{t({ hi: scheme.titleHi, en: scheme.titleEn })}</p>
          <p className="mt-1 text-xs text-muted-foreground">{t({ hi: scheme.bodyHi, en: scheme.bodyEn })}</p>
        </div>
        <Pill tone="info" className="shrink-0">
          {t({ hi: scheme.tagHi, en: scheme.tagEn })}
        </Pill>
      </div>

      <Button variant="soft" size="sm" className="mt-3" onClick={() => setOpen((o) => !o)}>
        {t({ hi: "पात्रता जांचें", en: "Check eligibility" })}
      </Button>

      {open && (
        <div className="mt-3 space-y-2 rounded-xl bg-muted p-3">
          {CRITERIA.map((c, i) => (
            <label key={c.hi} className="flex items-center gap-2 text-xs font-medium text-foreground">
              <input
                type="checkbox"
                checked={checks[i]}
                onChange={() =>
                  setChecks((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
                }
                className="size-4 accent-primary"
              />
              {t(c)}
            </label>
          ))}
          {anyChecked && (
            <div
              className={`mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ${
                eligible ? "bg-success-soft text-success" : "bg-warning-soft text-warning"
              }`}
            >
              {eligible ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
              {eligible
                ? t({ hi: "आप पात्र हो सकते हैं", en: "You may be eligible" })
                : t({ hi: "अभी सभी शर्तें पूरी नहीं हैं", en: "Not all conditions are met yet" })}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

function SchemesPage() {
  const { t } = useLang();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = govSchemes.filter(
    (s) =>
      !q ||
      s.titleHi.toLowerCase().includes(q) ||
      s.titleEn.toLowerCase().includes(q) ||
      s.tagEn.toLowerCase().includes(q),
  );

  return (
    <Screen>
      <AppBar title={t({ hi: "सरकारी योजनाएं", en: "Government Schemes" })} />

      <div className="fade-up mt-4 space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t({ hi: "योजना खोजें...", en: "Search schemes..." })}
            className={`${inputClass} pl-10`}
          />
        </div>

        <div className="space-y-2.5">
          {filtered.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-muted-foreground">
              {t({ hi: "कोई योजना नहीं मिली", en: "No schemes found" })}
            </p>
          )}
        </div>

        <Card className="flex items-center gap-3 border border-info/20 bg-info-soft">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card text-info">
            <Phone className="size-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">{t({ hi: "किसान हेल्पलाइन", en: "Farmer helpline" })}</p>
            <p className="text-xs text-muted-foreground">1800-180-1551</p>
          </div>
        </Card>
      </div>
    </Screen>
  );
}
