import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sprout,
  ListChecks,
  ScanSearch,
  Ruler,
  CalendarClock,
  Wallet,
  CloudSun,
  Droplets,
  Mountain,
} from "lucide-react";
import {
  Screen,
  AppBar,
  Card,
  SectionTitle,
  StatTile,
  Progress,
  Pill,
  severityTone,
  severityLabel,
} from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { SOIL_TYPES, IRRIGATION_TYPES } from "@/data/mock";

export const Route = createFileRoute("/farm/")({
  component: FarmDashboard,
  head: () => ({
    meta: [
      { title: "मेरा खेत | My Farm — CropWise AI" },
      {
        name: "description",
        content: "अपने खेत का स्वास्थ्य, फसलें और गतिविधियाँ देखें। View your farm health, crops and activities.",
      },
      { property: "og:title", content: "मेरा खेत | My Farm — CropWise AI" },
      {
        property: "og:description",
        content: "खेत का स्वास्थ्य स्कोर, फसलें और त्वरित कार्य। Farm health score, crops and quick actions.",
      },
    ],
  }),
});

function FarmDashboard() {
  const { t } = useLang();
  const { state } = useStore();
  const { farm, crops, tasks, scans } = state;

  const pendingTasks = tasks.filter((task) => !task.completed).length;
  const soil = SOIL_TYPES.find((s) => s.key === farm.soilType);
  const irrigation = IRRIGATION_TYPES.find((i) => i.key === farm.irrigationType);

  return (
    <Screen padded={false}>
      <AppBar
        tone="green"
        back={false}
        title={farm.name}
        subtitle={`${farm.village}, ${farm.district}`}
        right={<LangToggle variant="green" />}
      />
      <div className="fade-up space-y-4 px-4 pt-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-muted-foreground">
                {t({ hi: "खेत स्वास्थ्य स्कोर", en: "Farm health score" })}
              </p>
              <p className="mt-1 text-3xl font-bold text-primary">{farm.healthScore}</p>
            </div>
            <Pill tone="success">{t({ hi: "अच्छा", en: "Good" })}</Pill>
          </div>
          <Progress value={farm.healthScore} className="mt-3" tone="success" />
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <StatTile
            label={t({ hi: "क्षेत्रफल", en: "Area" })}
            value={`${farm.areaValue} ${farm.areaUnit}`}
            icon={<Ruler className="size-4" />}
            tone="primary"
          />
          <StatTile
            label={t({ hi: "फसलें", en: "Crops" })}
            value={crops.length}
            icon={<Sprout className="size-4" />}
            tone="success"
          />
          <StatTile
            label={t({ hi: "कार्य", en: "Tasks" })}
            value={pendingTasks}
            icon={<ListChecks className="size-4" />}
            tone="warning"
          />
          <StatTile
            label={t({ hi: "स्कैन", en: "Scans" })}
            value={scans.length}
            icon={<ScanSearch className="size-4" />}
            tone="violet"
          />
        </div>

        <section>
          <SectionTitle
            title={t({ hi: "मेरी फसलें", en: "My crops" })}
            action={t({ hi: "प्रबंधित करें", en: "Manage" })}
            actionTo="/farm/crops"
          />
          <div className="space-y-3">
            {crops.map((crop) => (
              <Card key={crop.id}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{crop.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold">
                        {t({ hi: crop.nameHi, en: crop.nameEn })}
                      </p>
                      <Pill tone={severityTone(crop.status)}>{t(severityLabel(crop.status))}</Pill>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {crop.variety} · {crop.area} {farm.areaUnit}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>{t({ hi: crop.stageHi, en: crop.stageEn })}</span>
                      <span>{crop.stageProgress}%</span>
                    </div>
                    <Progress value={crop.stageProgress} className="mt-1" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title={t({ hi: "त्वरित कार्य", en: "Quick actions" })} />
          <div className="grid grid-cols-2 gap-3">
            <Link to="/farm/timeline" className="surface-card press flex items-center gap-3 p-4">
              <CalendarClock className="size-5 text-info" />
              <span className="text-sm font-semibold">{t({ hi: "फसल डायरी", en: "Crop diary" })}</span>
            </Link>
            <Link to="/expenses" className="surface-card press flex items-center gap-3 p-4">
              <Wallet className="size-5 text-gold" />
              <span className="text-sm font-semibold">{t({ hi: "खर्च", en: "Expenses" })}</span>
            </Link>
            <Link to="/tasks" className="surface-card press flex items-center gap-3 p-4">
              <ListChecks className="size-5 text-success" />
              <span className="text-sm font-semibold">{t({ hi: "कार्य", en: "Tasks" })}</span>
            </Link>
            <Link to="/weather" className="surface-card press flex items-center gap-3 p-4">
              <CloudSun className="size-5 text-violet" />
              <span className="text-sm font-semibold">{t({ hi: "मौसम", en: "Weather" })}</span>
            </Link>
          </div>
        </section>

        <Card>
          <SectionTitle title={t({ hi: "मिट्टी व सिंचाई", en: "Soil & irrigation" })} />
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-lg bg-gold-soft text-gold">
                <Mountain className="size-4" />
              </span>
              <div>
                <p className="text-[11px] text-muted-foreground">{t({ hi: "मिट्टी का प्रकार", en: "Soil type" })}</p>
                <p className="text-sm font-semibold">{soil ? t(soil) : farm.soilType}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-lg bg-info-soft text-info">
                <Droplets className="size-4" />
              </span>
              <div>
                <p className="text-[11px] text-muted-foreground">{t({ hi: "सिंचाई का प्रकार", en: "Irrigation" })}</p>
                <p className="text-sm font-semibold">{irrigation ? t(irrigation) : farm.irrigationType}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Screen>
  );
}
