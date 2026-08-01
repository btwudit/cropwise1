import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { History, ScanSearch } from "lucide-react";
import {
  Screen,
  AppBar,
  Card,
  Pill,
  ChipRow,
  Chip,
  EmptyState,
  severityTone,
  severityLabel,
  LinkButton,
} from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/scan/history")({
  component: ScanHistoryPage,
  head: () => ({
    meta: [
      { title: "स्कैन इतिहास | Scan History — CropWise AI" },
      {
        name: "description",
        content: "अपने पिछले सभी फसल स्कैन देखें। View all your past crop scans and diagnoses.",
      },
      { property: "og:title", content: "स्कैन इतिहास | Scan History — CropWise AI" },
      {
        property: "og:description",
        content: "स्वस्थ और रोगग्रस्त स्कैन के अनुसार फ़िल्टर करें। Filter by healthy and diseased scans.",
      },
    ],
  }),
});

type Filter = "all" | "healthy" | "diseased";

function ScanHistoryPage() {
  const { t } = useLang();
  const { state } = useStore();
  const [filter, setFilter] = useState<Filter>("all");

  const scans = state.scans;
  const healthyCount = scans.filter((s) => s.severity === "healthy").length;
  const diseasedCount = scans.length - healthyCount;

  const filtered = scans.filter((s) => {
    if (filter === "healthy") return s.severity === "healthy";
    if (filter === "diseased") return s.severity !== "healthy";
    return true;
  });

  return (
    <Screen>
      <AppBar title={t({ hi: "स्कैन इतिहास", en: "Scan History" })} />

      <div className="fade-up mt-4 space-y-4">
        <Card>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-lg font-bold">{scans.length}</p>
              <p className="text-[11px] text-muted-foreground">{t({ hi: "कुल स्कैन", en: "Total scans" })}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-destructive">{diseasedCount}</p>
              <p className="text-[11px] text-muted-foreground">{t({ hi: "रोग मिले", en: "Diseases found" })}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-success">{healthyCount}</p>
              <p className="text-[11px] text-muted-foreground">{t({ hi: "स्वस्थ", en: "Healthy" })}</p>
            </div>
          </div>
        </Card>

        <ChipRow>
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>
            {t({ hi: "सभी", en: "All" })}
          </Chip>
          <Chip active={filter === "healthy"} onClick={() => setFilter("healthy")}>
            {t({ hi: "स्वस्थ", en: "Healthy" })}
          </Chip>
          <Chip active={filter === "diseased"} onClick={() => setFilter("diseased")}>
            {t({ hi: "रोगग्रस्त", en: "Diseased" })}
          </Chip>
        </ChipRow>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<History className="size-7" />}
            title={t({ hi: "कोई स्कैन नहीं मिला", en: "No scans found" })}
            body={t({ hi: "इस फ़िल्टर के लिए कोई स्कैन नहीं है।", en: "There are no scans for this filter." })}
            action={
              <LinkButton to="/scan">
                <ScanSearch className="size-4" /> {t({ hi: "नया स्कैन करें", en: "New scan" })}
              </LinkButton>
            }
          />
        ) : (
          <div className="space-y-2.5">
            {filtered.map((scan) => (
              <Link key={scan.id} to="/scan/result/$id" params={{ id: scan.id }}>
                <Card className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-muted text-xl">
                    {scan.cropKey === "wheat" ? "🌾" : scan.cropKey === "soybean" ? "🫘" : "🌱"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {t({ hi: scan.diseaseHi, en: scan.diseaseEn })}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(scan.createdAt).toLocaleDateString(
                        t({ hi: "hi-IN", en: "en-IN" }),
                      )}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <Pill tone={severityTone(scan.severity)}>{t(severityLabel(scan.severity))}</Pill>
                    <p className="mt-1 text-[11px] text-muted-foreground">{scan.confidence}%</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Screen>
  );
}
