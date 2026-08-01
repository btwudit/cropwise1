import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { Screen, AppBar, Card, Field, inputClass, ChipRow, Chip, SectionTitle } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/cost-benefit")({
  component: CostBenefitPage,
  head: () => ({
    meta: [
      { title: "लागत-लाभ विश्लेषण | Cost-Benefit — CropWise AI" },
      {
        name: "description",
        content: "उपचार करें या न करें, यह जानने के लिए लागत-लाभ कैलकुलेटर। A calculator to decide whether to treat or wait.",
      },
      { property: "og:title", content: "लागत-लाभ विश्लेषण | Cost-Benefit Engine — CropWise AI" },
      {
        property: "og:description",
        content: "उपचार लागत, संभावित नुकसान और ROI की तुलना करें। Compare treatment cost, potential loss and ROI.",
      },
    ],
  }),
});

const PRESETS = [
  { key: "mild", label: { hi: "हल्का प्रकोप", en: "Mild outbreak" }, costPerAcre: 250, lossPct: 10, price: 2000 },
  { key: "moderate", label: { hi: "मध्यम प्रकोप", en: "Moderate outbreak" }, costPerAcre: 450, lossPct: 30, price: 2200 },
  { key: "severe", label: { hi: "गंभीर प्रकोप", en: "Severe outbreak" }, costPerAcre: 700, lossPct: 55, price: 1900 },
] as const;

function CostBenefitPage() {
  const { t } = useLang();
  const { state } = useStore();

  const [area, setArea] = useState(state.farm.areaValue);
  const [costPerAcre, setCostPerAcre] = useState(450);
  const [lossPct, setLossPct] = useState(30);
  const [price, setPrice] = useState(2200);
  const yieldPerAcreQtl = 18; // assumed average yield per acre in quintal

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setCostPerAcre(p.costPerAcre);
    setLossPct(p.lossPct);
    setPrice(p.price);
  };

  const calc = useMemo(() => {
    const totalTreatmentCost = Math.round(costPerAcre * area);
    const totalPotentialRevenue = Math.round(yieldPerAcreQtl * area * price);
    const potentialLoss = Math.round((totalPotentialRevenue * lossPct) / 100);
    const netBenefit = potentialLoss - totalTreatmentCost;
    const roi = totalTreatmentCost > 0 ? Math.round((netBenefit / totalTreatmentCost) * 100) : 0;
    return { totalTreatmentCost, potentialLoss, netBenefit, roi };
  }, [area, costPerAcre, lossPct, price]);

  const shouldTreat = calc.netBenefit > 0;

  const chartData = [
    {
      name: t({ hi: "उपचार करें", en: "Treat" }),
      value: calc.totalTreatmentCost,
    },
    {
      name: t({ hi: "उपचार न करें", en: "Don't treat" }),
      value: calc.potentialLoss,
    },
  ];

  return (
    <Screen>
      <AppBar title={t({ hi: "लागत-लाभ विश्लेषण", en: "Cost-Benefit Engine" })} />

      <div className="fade-up mt-4 space-y-4">
        <SectionTitle title={t({ hi: "त्वरित परिदृश्य", en: "Quick scenarios" })} />
        <ChipRow>
          {PRESETS.map((p) => (
            <Chip key={p.key} onClick={() => applyPreset(p)}>
              {t(p.label)}
            </Chip>
          ))}
        </ChipRow>

        <Card className="space-y-4">
          <Field label={t({ hi: `खेत क्षेत्र (एकड़) — ${area}`, en: `Field area (acre) — ${area}` })}>
            <input
              type="range"
              min={0.5}
              max={20}
              step={0.1}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </Field>

          <Field
            label={t({
              hi: `उपचार लागत/एकड़ — ₹${costPerAcre.toLocaleString("en-IN")}`,
              en: `Treatment cost/acre — ₹${costPerAcre.toLocaleString("en-IN")}`,
            })}
          >
            <input
              type="range"
              min={100}
              max={1500}
              step={10}
              value={costPerAcre}
              onChange={(e) => setCostPerAcre(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </Field>

          <Field label={t({ hi: `संभावित उपज हानि — ${lossPct}%`, en: `Potential yield loss — ${lossPct}%` })}>
            <input
              type="range"
              min={0}
              max={90}
              step={1}
              value={lossPct}
              onChange={(e) => setLossPct(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </Field>

          <Field
            label={t({
              hi: `फसल का बाजार भाव — ₹${price.toLocaleString("en-IN")}/क्विंटल`,
              en: `Crop market price — ₹${price.toLocaleString("en-IN")}/quintal`,
            })}
          >
            <input
              type="range"
              min={500}
              max={8000}
              step={50}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </Field>
        </Card>

        <div className="grid grid-cols-2 gap-2.5">
          <Card>
            <p className="text-[11px] text-muted-foreground">{t({ hi: "कुल उपचार लागत", en: "Total treatment cost" })}</p>
            <p className="mt-1 text-lg font-bold">₹{calc.totalTreatmentCost.toLocaleString("en-IN")}</p>
          </Card>
          <Card>
            <p className="text-[11px] text-muted-foreground">{t({ hi: "बिना उपचार संभावित नुकसान", en: "Potential loss without treatment" })}</p>
            <p className="mt-1 text-lg font-bold">₹{calc.potentialLoss.toLocaleString("en-IN")}</p>
          </Card>
          <Card>
            <p className="text-[11px] text-muted-foreground">{t({ hi: "शुद्ध लाभ", en: "Net benefit" })}</p>
            <p className={`mt-1 text-lg font-bold ${calc.netBenefit >= 0 ? "text-success" : "text-destructive"}`}>
              ₹{calc.netBenefit.toLocaleString("en-IN")}
            </p>
          </Card>
          <Card>
            <p className="text-[11px] text-muted-foreground">{t({ hi: "ROI", en: "ROI" })}</p>
            <p className={`mt-1 text-lg font-bold ${calc.roi >= 0 ? "text-success" : "text-destructive"}`}>
              {calc.roi}%
            </p>
          </Card>
        </div>

        <Card className={shouldTreat ? "border border-success/30 bg-success-soft" : "border border-warning/30 bg-warning-soft"}>
          <div className="flex items-start gap-3">
            {shouldTreat ? (
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
            ) : (
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-warning" />
            )}
            <div>
              <p className="text-sm font-bold text-foreground">
                {shouldTreat
                  ? t({ hi: "उपचार करने की सलाह दी जाती है", en: "Treatment is recommended" })
                  : t({ hi: "उपचार की तुरंत जरूरत नहीं है", en: "Treatment isn't urgently needed" })}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {shouldTreat
                  ? t({
                      hi: "उपचार लागत से संभावित नुकसान अधिक है, इसलिए उपचार करना फायदेमंद रहेगा।",
                      en: "Potential loss exceeds treatment cost, so treating will be beneficial.",
                    })
                  : t({
                      hi: "इस स्थिति में उपचार लागत लाभ से अधिक हो सकती है, स्थिति पर नजर रखें।",
                      en: "Treatment cost may outweigh benefit here — keep monitoring the crop.",
                    })}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <SectionTitle title={t({ hi: "तुलना चार्ट", en: "Comparison chart" })} />
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} width={45} />
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString("en-IN")}`} />
                <Bar dataKey="value" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </Screen>
  );
}
