import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Sprout, ShoppingBag, SprayCan, Droplet, Users, Receipt, Trash2, Plus } from "lucide-react";
import { Screen, AppBar, Card, Field, inputClass, Button, EmptyState, SectionTitle } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore, newId } from "@/lib/store";

export const Route = createFileRoute("/expenses")({
  component: ExpensesPage,
  head: () => ({
    meta: [
      { title: "खर्च ट्रैकर | Cost Tracker — CropWise AI" },
      {
        name: "description",
        content: "अपने खेत के खर्चों का हिसाब रखें। Track your farm's expenses by category.",
      },
      { property: "og:title", content: "खर्च ट्रैकर | Cost Tracker — CropWise AI" },
      {
        property: "og:description",
        content: "बीज, खाद, कीटनाशक और मजदूरी का खर्च देखें। See spend on seed, fertilizer, pesticide and labour.",
      },
    ],
  }),
});

const ICON_MAP: Record<string, typeof Sprout> = {
  sprout: Sprout,
  bag: ShoppingBag,
  spray: SprayCan,
  droplet: Droplet,
  users: Users,
  receipt: Receipt,
};

const CATEGORY_LABEL: Record<string, { hi: string; en: string }> = {
  seed: { hi: "बीज", en: "Seed" },
  fertilizer: { hi: "खाद", en: "Fertilizer" },
  pesticide: { hi: "कीटनाशक", en: "Pesticide" },
  irrigation: { hi: "सिंचाई", en: "Irrigation" },
  labour: { hi: "मजदूरी", en: "Labour" },
  other: { hi: "अन्य", en: "Other" },
};

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

function ExpensesPage() {
  const { t } = useLang();
  const { state, addExpense, removeExpense } = useStore();
  const { expenses, farm } = state;
  const [showForm, setShowForm] = useState(false);
  const [categoryKey, setCategoryKey] = useState("seed");
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const perAcre = farm.areaValue > 0 ? Math.round(total / farm.areaValue) : 0;

  const byCategory = useMemo(() => {
    const map = new Map<string, number>();
    expenses.forEach((e) => map.set(e.categoryKey, (map.get(e.categoryKey) ?? 0) + e.amount));
    return Array.from(map.entries()).map(([key, value]) => ({
      key,
      value,
      name: t(CATEGORY_LABEL[key] ?? { hi: key, en: key }),
    }));
  }, [expenses, t]);

  function handleAdd() {
    if (!label.trim() || !amount) return;
    const catLabel = CATEGORY_LABEL[categoryKey] ?? { hi: categoryKey, en: categoryKey };
    addExpense({
      id: newId("e"),
      farmId: farm.id,
      categoryKey,
      labelHi: label,
      labelEn: label,
      amount: Number(amount),
      date: date || new Date().toISOString().slice(0, 10),
      icon: categoryKey === "seed" ? "sprout" : categoryKey === "irrigation" ? "droplet" : categoryKey === "pesticide" ? "spray" : categoryKey === "labour" ? "users" : "bag",
    });
    toast.success(t({ hi: "खर्च जोड़ा गया", en: "Expense added" }));
    setLabel("");
    setAmount("");
    setDate("");
    setShowForm(false);
    void catLabel;
  }

  return (
    <Screen>
      <AppBar title={t({ hi: "खर्च ट्रैकर", en: "Cost tracker" })} />
      <div className="fade-up mt-4 space-y-4">
        <Card>
          <p className="text-xs font-semibold text-muted-foreground">{t({ hi: "कुल खर्च", en: "Total spend" })}</p>
          <p className="mt-1 text-3xl font-bold text-primary">₹{total.toLocaleString("en-IN")}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            ₹{perAcre.toLocaleString("en-IN")} / {farm.areaUnit}
          </p>
        </Card>

        {byCategory.length > 0 && (
          <Card>
            <SectionTitle title={t({ hi: "श्रेणी अनुसार", en: "By category" })} />
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={byCategory} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                    {byCategory.map((entry, i) => (
                      <Cell key={entry.key} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => `₹${value.toLocaleString("en-IN")}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}

        {showForm ? (
          <Card className="space-y-3">
            <Field label={t({ hi: "श्रेणी", en: "Category" })}>
              <select className={inputClass} value={categoryKey} onChange={(e) => setCategoryKey(e.target.value)}>
                {Object.entries(CATEGORY_LABEL).map(([key, val]) => (
                  <option key={key} value={key}>
                    {t(val)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t({ hi: "विवरण", en: "Label" })}>
              <input className={inputClass} value={label} onChange={(e) => setLabel(e.target.value)} />
            </Field>
            <Field label={t({ hi: "राशि (₹)", en: "Amount (₹)" })}>
              <input type="number" className={inputClass} value={amount} onChange={(e) => setAmount(e.target.value)} />
            </Field>
            <Field label={t({ hi: "तारीख", en: "Date" })}>
              <input type="date" className={inputClass} value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setShowForm(false)}>
                {t({ hi: "रद्द करें", en: "Cancel" })}
              </Button>
              <Button className="flex-1" onClick={handleAdd}>
                {t({ hi: "जोड़ें", en: "Add" })}
              </Button>
            </div>
          </Card>
        ) : (
          <Button variant="soft" size="lg" onClick={() => setShowForm(true)}>
            <Plus className="size-4" />
            {t({ hi: "खर्च जोड़ें", en: "Add expense" })}
          </Button>
        )}

        {expenses.length === 0 ? (
          <EmptyState icon={<Receipt className="size-7" />} title={t({ hi: "कोई खर्च नहीं", en: "No expenses" })} />
        ) : (
          <div className="space-y-2">
            {expenses.map((expense) => {
              const Icon = ICON_MAP[expense.icon] ?? Receipt;
              return (
                <Card key={expense.id} className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{t({ hi: expense.labelHi, en: expense.labelEn })}</p>
                    <p className="text-xs text-muted-foreground">{expense.date}</p>
                  </div>
                  <span className="text-sm font-bold">₹{expense.amount.toLocaleString("en-IN")}</span>
                  <button
                    type="button"
                    aria-label="Delete expense"
                    onClick={() => {
                      removeExpense(expense.id);
                      toast.success(t({ hi: "खर्च हटाया गया", en: "Expense removed" }));
                    }}
                    className="press grid size-9 shrink-0 place-items-center rounded-full bg-danger-soft text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Screen>
  );
}
