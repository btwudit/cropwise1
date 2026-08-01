import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bell,
  CloudSun,
  ScanLine,
  Sprout,
  ListChecks,
  IndianRupee,
  Users,
  TriangleAlert,
  Droplet,
  Camera,
  Search,
  Leaf,
  Settings,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  IconBadge,
  LinkButton,
  Pill,
  Progress,
  Screen,
  SectionTitle,
  StatTile,
  severityLabel,
  severityTone,
} from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "होम — CropWise AI फसल सलाहकार" },
      {
        name: "description",
        content:
          "आज का मौसम, फसल जोखिम, कार्य सूची और AI सलाह एक जगह — CropWise AI होम डैशबोर्ड।",
      },
      { property: "og:title", content: "होम — CropWise AI फसल सलाहकार" },
      {
        property: "og:description",
        content: "Today's weather, crop risk, tasks and AI advice in one dashboard.",
      },
    ],
  }),
  component: HomeScreen,
});

const TASK_ICONS = {
  droplet: Droplet,
  spray: Sprout,
  search: Search,
  camera: Camera,
  leaf: Leaf,
  settings: Settings,
  bag: ShoppingBag,
} as const;

function HomeScreen() {
  const { t } = useLang();
  const { state } = useStore();
  const todayTasks = state.tasks.filter((task) => task.date === "today");
  const done = todayTasks.filter((task) => task.completed).length;
  const unread = state.notifications.filter((n) => !n.read).length;
  const latestScan = state.scans[0];

  return (
    <Screen padded={false}>
      {/* green hero header */}
      <header className="bg-primary px-4 pb-6 pt-5 text-primary-foreground">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-primary-foreground/15 text-lg font-bold">
            {state.user.avatarLabel}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-primary-foreground/80">
              {t({ hi: "नमस्ते", en: "Namaste" })}
            </p>
            <p className="truncate text-base font-bold">{state.user.name}</p>
          </div>
          <LangToggle variant="green" />
          <Link
            to="/notifications"
            aria-label={t({ hi: "सूचनाएं", en: "Notifications" })}
            className="press relative grid size-9 place-items-center rounded-full bg-primary-foreground/15"
          >
            <Bell className="size-5" />
            {unread > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-warning text-[9px] font-bold text-warning-foreground">
                {unread}
              </span>
            )}
          </Link>
        </div>

        {/* weather strip */}
        <Link
          to="/weather"
          className="press mt-4 flex items-center gap-3 rounded-xl bg-primary-foreground/12 p-3"
        >
          <CloudSun className="size-9" />
          <div className="flex-1">
            <p className="text-xl font-bold leading-none">{state.weather.temperatureC}°C</p>
            <p className="mt-1 text-xs text-primary-foreground/85">
              {t({ hi: state.weather.conditionHi, en: state.weather.conditionEn })} ·{" "}
              {t({ hi: "नमी", en: "Humidity" })} {state.weather.humidity}% ·{" "}
              {t({ hi: "बारिश", en: "Rain" })} {state.weather.rainChance}%
            </p>
          </div>
          <ArrowRight className="size-4 opacity-80" />
        </Link>
      </header>

      <div className="space-y-6 px-4 pt-5">
        {/* primary scan CTA */}
        <Card className="fade-up bg-primary-soft">
          <div className="flex items-start gap-3">
            <IconBadge tone="primary" size="lg">
              <ScanLine className="size-6" />
            </IconBadge>
            <div className="flex-1">
              <h2 className="text-[15px] font-bold">
                {t({ hi: "फसल की फोटो से जांच करें", en: "Diagnose from a crop photo" })}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {t({
                  hi: "पत्ती की फोटो खींचें — AI रोग, गंभीरता और इलाज बताएगा।",
                  en: "Snap a leaf photo — AI finds the disease, severity and treatment.",
                })}
              </p>
              <LinkButton to="/scan" size="sm" className="mt-3">
                {t({ hi: "अब स्कैन करें", en: "Scan now" })}
              </LinkButton>
            </div>
          </div>
        </Card>

        {/* outbreak alert */}
        <Link to="/community" className="press block">
          <div className="surface-card border-warning/40 bg-warning-soft p-4">
            <div className="flex items-start gap-3">
              <TriangleAlert className="mt-0.5 size-5 shrink-0 text-warning" />
              <div>
                <p className="text-sm font-bold">
                  {t({
                    hi: state.communityAlert.titleHi,
                    en: state.communityAlert.titleEn,
                  })}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t({ hi: state.communityAlert.bodyHi, en: state.communityAlert.bodyEn })}
                </p>
                <span className="mt-2 inline-block text-[11px] font-bold text-primary">
                  {t({ hi: "विवरण देखें", en: "See details" })} →
                </span>
              </div>
            </div>
          </div>
        </Link>

        {/* farm snapshot */}
        <section>
          <SectionTitle
            title={t({ hi: "मेरा खेत", en: "My farm" })}
            action={t({ hi: "सब देखें", en: "View all" })}
            actionTo="/farm"
            icon={<Sprout className="size-4 text-primary" />}
          />
          <div className="grid grid-cols-2 gap-2.5">
            <StatTile
              label={t({ hi: "खेत स्वास्थ्य", en: "Farm health" })}
              value={`${state.farm.healthScore}%`}
              tone="success"
              icon={<Leaf className="size-4" />}
            />
            <StatTile
              label={t({ hi: "क्षेत्रफल", en: "Area" })}
              value={`${state.farm.areaValue} ${t({ hi: "एकड़", en: "acre" })}`}
              tone="primary"
              icon={<Sprout className="size-4" />}
            />
            <StatTile
              label={t({ hi: "फसलें", en: "Crops" })}
              value={state.crops.length}
              tone="gold"
              icon={<Sprout className="size-4" />}
            />
            <StatTile
              label={t({ hi: "कुल स्कैन", en: "Total scans" })}
              value={state.scans.length}
              tone="violet"
              icon={<ScanLine className="size-4" />}
            />
          </div>
        </section>

        {/* today's tasks */}
        <section>
          <SectionTitle
            title={t({ hi: "आज के कार्य", en: "Today's tasks" })}
            action={t({ hi: "सब देखें", en: "View all" })}
            actionTo="/tasks"
            icon={<ListChecks className="size-4 text-primary" />}
          />
          <Card className="mb-2.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>
                {done} / {todayTasks.length} {t({ hi: "पूरे हुए", en: "completed" })}
              </span>
              <span className="text-primary">
                {todayTasks.length === 0
                  ? "0%"
                  : `${Math.round((done / todayTasks.length) * 100)}%`}
              </span>
            </div>
            <Progress
              className="mt-2"
              value={todayTasks.length === 0 ? 0 : (done / todayTasks.length) * 100}
            />
          </Card>
          <div className="space-y-2.5">
            {todayTasks.slice(0, 3).map((task) => {
              const Icon = TASK_ICONS[task.icon as keyof typeof TASK_ICONS] ?? ListChecks;
              return (
                <Link key={task.id} to="/tasks" className="press block">
                  <div className="surface-card flex items-center gap-3 p-3.5">
                    <IconBadge tone={task.tone === "info" ? "info" : task.tone}>
                      <Icon className="size-5" />
                    </IconBadge>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">
                        {t({ hi: task.titleHi, en: task.titleEn })}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {t({ hi: task.windowHi, en: task.windowEn })}
                      </p>
                    </div>
                    <Pill
                      tone={
                        task.priority === "high"
                          ? "danger"
                          : task.priority === "medium"
                            ? "warning"
                            : "muted"
                      }
                    >
                      {t(
                        task.priority === "high"
                          ? { hi: "जरूरी", en: "High" }
                          : task.priority === "medium"
                            ? { hi: "मध्यम", en: "Medium" }
                            : { hi: "सामान्य", en: "Low" },
                      )}
                    </Pill>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* last diagnosis */}
        {latestScan && (
          <section>
            <SectionTitle
              title={t({ hi: "पिछली जांच", en: "Latest diagnosis" })}
              action={t({ hi: "इतिहास", en: "History" })}
              actionTo="/scan/history"
              icon={<ScanLine className="size-4 text-primary" />}
            />
            <Link
              to="/scan/result/$id"
              params={{ id: latestScan.id }}
              className="press block"
            >
              <div className="surface-card p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">
                      {t({ hi: latestScan.diseaseHi, en: latestScan.diseaseEn })}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {t({ hi: latestScan.cropNameHi, en: latestScan.cropNameEn })} ·{" "}
                      {latestScan.confidence}% {t({ hi: "विश्वास", en: "confidence" })}
                    </p>
                  </div>
                  <Pill tone={severityTone(latestScan.severity)}>
                    {t(severityLabel(latestScan.severity))}
                  </Pill>
                </div>
                <Progress
                  className="mt-3"
                  value={latestScan.severityScore}
                  tone={latestScan.severity === "healthy" ? "success" : "warning"}
                />
              </div>
            </Link>
          </section>
        )}

        {/* AI recommendations */}
        <section>
          <SectionTitle
            title={t({ hi: "AI सलाह", en: "AI recommendations" })}
            icon={<Sprout className="size-4 text-primary" />}
          />
          <div className="space-y-2.5">
            {state.recommendations.map((rec) => (
              <Card key={rec.id}>
                <p className="text-sm font-bold">{t({ hi: rec.titleHi, en: rec.titleEn })}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t({ hi: rec.bodyHi, en: rec.bodyEn })}
                </p>
                <p className="mt-2 text-xs font-semibold text-primary">
                  {t({ hi: rec.adviceHi, en: rec.adviceEn })}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* quick links */}
        <section className="pb-4">
          <SectionTitle title={t({ hi: "तेज़ पहुंच", en: "Quick access" })} />
          <div className="grid grid-cols-4 gap-2.5">
            {[
              { to: "/market", icon: IndianRupee, hi: "मंडी भाव", en: "Mandi" },
              { to: "/cost-benefit", icon: IndianRupee, hi: "लागत-लाभ", en: "Cost" },
              { to: "/community", icon: Users, hi: "समुदाय", en: "Community" },
              { to: "/features", icon: ListChecks, hi: "सभी फीचर", en: "All" },
            ].map(({ to, icon: Icon, hi, en }) => (
              <Link
                key={to}
                to={to}
                className="press surface-tile flex flex-col items-center gap-1.5 p-3 text-center"
              >
                <Icon className="size-5 text-primary" />
                <span className="text-[10px] font-semibold leading-tight">{t({ hi, en })}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Screen>
  );
}
