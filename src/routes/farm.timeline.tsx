import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ScanSearch,
  Stethoscope,
  Droplets,
  Sprout,
  StickyNote,
  Wheat,
  Plus,
} from "lucide-react";
import { Screen, AppBar, Card, ChipRow, Chip, Button, inputClass, EmptyState } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore, newId } from "@/lib/store";
import type { TimelineEntry } from "@/data/types";

export const Route = createFileRoute("/farm/timeline")({
  component: FarmTimelinePage,
  head: () => ({
    meta: [
      { title: "फसल डायरी | Crop Diary — CropWise AI" },
      {
        name: "description",
        content: "अपने खेत की गतिविधियों का समयरेखा देखें। View a timeline of your farm's activities.",
      },
      { property: "og:title", content: "फसल डायरी | Crop Diary — CropWise AI" },
      {
        property: "og:description",
        content: "स्कैन, उपचार, सिंचाई और खाद की जानकारी एक जगह। Scans, treatments, irrigation and fertilizer in one place.",
      },
    ],
  }),
});

const KIND_ICON: Record<TimelineEntry["kind"], typeof ScanSearch> = {
  scan: ScanSearch,
  treatment: Stethoscope,
  irrigation: Droplets,
  fertilizer: Sprout,
  note: StickyNote,
  harvest: Wheat,
};

const KIND_LABEL: Record<TimelineEntry["kind"], { hi: string; en: string }> = {
  scan: { hi: "स्कैन", en: "Scan" },
  treatment: { hi: "उपचार", en: "Treatment" },
  irrigation: { hi: "सिंचाई", en: "Irrigation" },
  fertilizer: { hi: "खाद", en: "Fertilizer" },
  note: { hi: "नोट", en: "Note" },
  harvest: { hi: "कटाई", en: "Harvest" },
};

function FarmTimelinePage() {
  const { t } = useLang();
  const { state, addTimelineEntry } = useStore();
  const { timeline, farm } = state;
  const [filter, setFilter] = useState<TimelineEntry["kind"] | "all">("all");
  const [showForm, setShowForm] = useState(false);
  const [note, setNote] = useState("");

  const filtered = useMemo(
    () => (filter === "all" ? timeline : timeline.filter((entry) => entry.kind === filter)),
    [timeline, filter],
  );

  function handleAddNote() {
    if (!note.trim()) return;
    const now = new Date();
    const dateEn = now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    const dateHi = now.toLocaleDateString("hi-IN", { day: "numeric", month: "short", year: "numeric" });
    addTimelineEntry({
      id: newId("tl"),
      farmId: farm.id,
      date: now.toISOString().slice(0, 10),
      dateHi,
      dateEn,
      kind: "note",
      titleHi: "नोट",
      titleEn: "Note",
      detailHi: note,
      detailEn: note,
      icon: "note",
    });
    setNote("");
    setShowForm(false);
  }

  return (
    <Screen>
      <AppBar title={t({ hi: "फसल डायरी", en: "Crop diary" })} />
      <div className="fade-up mt-4 space-y-4">
        <ChipRow>
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>
            {t({ hi: "सभी", en: "All" })}
          </Chip>
          {(Object.keys(KIND_LABEL) as TimelineEntry["kind"][]).map((kind) => (
            <Chip key={kind} active={filter === kind} onClick={() => setFilter(kind)}>
              {t(KIND_LABEL[kind])}
            </Chip>
          ))}
        </ChipRow>

        {showForm ? (
          <Card className="space-y-3">
            <textarea
              className={inputClass}
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t({ hi: "नोट लिखें...", en: "Write a note..." })}
            />
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setShowForm(false)}>
                {t({ hi: "रद्द करें", en: "Cancel" })}
              </Button>
              <Button className="flex-1" onClick={handleAddNote}>
                {t({ hi: "सहेजें", en: "Save" })}
              </Button>
            </div>
          </Card>
        ) : (
          <Button variant="soft" size="lg" onClick={() => setShowForm(true)}>
            <Plus className="size-4" />
            {t({ hi: "नोट जोड़ें", en: "Add note" })}
          </Button>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            icon={<StickyNote className="size-7" />}
            title={t({ hi: "कोई प्रविष्टि नहीं", en: "No entries" })}
          />
        ) : (
          <div className="relative space-y-4 pl-2">
            {filtered.map((entry, index) => {
              const Icon = KIND_ICON[entry.kind];
              const isLast = index === filtered.length - 1;
              return (
                <div key={entry.id} className="relative flex gap-3">
                  <div className="relative flex flex-col items-center">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                      <Icon className="size-4" />
                    </span>
                    {!isLast && <span className="mt-1 w-px flex-1 bg-border" />}
                  </div>
                  <Card className="mb-1 flex-1">
                    <p className="text-[11px] font-semibold text-muted-foreground">
                      {t({ hi: entry.dateHi, en: entry.dateEn })}
                    </p>
                    <p className="mt-0.5 text-sm font-bold">{t({ hi: entry.titleHi, en: entry.titleEn })}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {t({ hi: entry.detailHi, en: entry.detailEn })}
                    </p>
                  </Card>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Screen>
  );
}
