import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight, ArrowDownRight, Info, Sprout } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Screen, AppBar, Card, ChipRow, Chip, Pill, SectionTitle } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { marketPrices } from "@/data/mock";
import type { MarketPrice } from "@/data/types";

export const Route = createFileRoute("/market")({
  component: MarketPage,
  head: () => ({
    meta: [
      { title: "मंडी भाव | Mandi Prices — CropWise AI" },
      {
        name: "description",
        content: "ताज़ा मंडी भाव और फसल के दाम का रुझान देखें। See latest mandi prices and crop price trends.",
      },
      { property: "og:title", content: "मंडी भाव | Mandi Prices — CropWise AI" },
      {
        property: "og:description",
        content: "फसल अनुसार फ़िल्टर करें और भाव का ट्रेंड देखें। Filter by crop group and view price trend.",
      },
    ],
  }),
});

type Group = "all" | MarketPrice["group"];

const groupLabel: Record<Group, { hi: string; en: string }> = {
  all: { hi: "सभी", en: "All" },
  grain: { hi: "अनाज", en: "Grain" },
  pulse: { hi: "दलहन", en: "Pulse" },
  oilseed: { hi: "तिलहन", en: "Oilseed" },
  vegetable: { hi: "सब्जी", en: "Vegetable" },
  fruit: { hi: "फल", en: "Fruit" },
};

const GROUPS: Group[] = ["all", "grain", "pulse", "oilseed", "vegetable"];

/** Deterministic 7-point trend derived purely from avg + index (no randomness). */
function trendFor(avg: number) {
  const points = [];
  for (let i = 0; i < 7; i++) {
    const wobble = Math.sin(i * 1.3 + avg) * 0.03 + Math.cos(i * 0.7) * 0.015;
    const value = Math.round(avg * (1 + wobble * (i / 6 + 0.4)));
    points.push({ day: `D${i + 1}`, price: value });
  }
  return points;
}

function MarketPage() {
  const { t } = useLang();
  const [group, setGroup] = useState<Group>("all");
  const [selected, setSelected] = useState<string>(marketPrices[0]?.cropEn ?? "");

  const filtered = useMemo(
    () => marketPrices.filter((m) => group === "all" || m.group === group),
    [group],
  );

  const selectedCrop = useMemo(
    () => marketPrices.find((m) => m.cropEn === selected) ?? marketPrices[0],
    [selected],
  );

  const trend = useMemo(
    () => (selectedCrop ? trendFor(selectedCrop.avg) : []),
    [selectedCrop],
  );

  return (
    <Screen>
      <AppBar title={t({ hi: "मंडी भाव", en: "Mandi Prices" })} />

      <div className="fade-up mt-4 space-y-4">
        <ChipRow>
          {GROUPS.map((g) => (
            <Chip key={g} active={group === g} onClick={() => setGroup(g)}>
              {t(groupLabel[g])}
            </Chip>
          ))}
        </ChipRow>

        {selectedCrop && (
          <Card>
            <SectionTitle
              title={t({
                hi: `${selectedCrop.cropHi} — भाव रुझान`,
                en: `${selectedCrop.cropEn} — Price trend`,
              })}
            />
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                  <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} width={40} />
                  <Tooltip
                    formatter={(value: number) => [`₹${value.toLocaleString("en-IN")}`, t({ hi: "भाव", en: "Price" })]}
                  />
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke="var(--color-primary)"
                    fill="url(#priceFill)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}

        <div className="space-y-2.5">
          {filtered.map((m) => {
            const positive = m.changePct >= 0;
            return (
              <Card
                key={m.cropEn}
                onClick={() => setSelected(m.cropEn)}
                className={selected === m.cropEn ? "border border-primary" : undefined}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-bold">{t({ hi: m.cropHi, en: m.cropEn })}</p>
                    <p className="text-xs text-muted-foreground">
                      {t({ hi: "औसत", en: "Avg" })} ₹{m.avg.toLocaleString("en-IN")} /{" "}
                      {t({ hi: "क्विंटल", en: "quintal" })}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      ₹{m.min.toLocaleString("en-IN")} – ₹{m.max.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <Pill tone={positive ? "success" : "danger"} className="shrink-0">
                    {positive ? (
                      <ArrowUpRight className="size-3" />
                    ) : (
                      <ArrowDownRight className="size-3" />
                    )}
                    {Math.abs(m.changePct)}%
                  </Pill>
                </div>
              </Card>
            );
          })}
        </div>

        {selectedCrop && (
          <Card className="border border-success/20 bg-success-soft">
            <div className="flex items-start gap-3">
              <Sprout className="mt-0.5 size-5 shrink-0 text-success" />
              <div>
                <p className="text-sm font-bold text-foreground">
                  {t({ hi: "बेचने का सुझाव", en: "Selling advisory" })}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {selectedCrop.changePct >= 0
                    ? t({
                        hi: `${selectedCrop.cropHi} के भाव में तेजी है — अभी बेचना फायदेमंद हो सकता है।`,
                        en: `${selectedCrop.cropEn} prices are rising — selling now could be beneficial.`,
                      })
                    : t({
                        hi: `${selectedCrop.cropHi} के भाव में गिरावट है — कुछ दिन रुकने पर विचार करें।`,
                        en: `${selectedCrop.cropEn} prices are falling — consider waiting a few days.`,
                      })}
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="flex items-start gap-2 px-1 text-[11px] text-muted-foreground">
          <Info className="mt-0.5 size-3.5 shrink-0" />
          <p>
            {t({
              hi: "ये भाव केवल संकेतक हैं, स्थानीय मंडी में वास्तविक भाव भिन्न हो सकते हैं।",
              en: "These prices are indicative only; actual local mandi rates may vary.",
            })}
          </p>
        </div>
      </div>
    </Screen>
  );
}
