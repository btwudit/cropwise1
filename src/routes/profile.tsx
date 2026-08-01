import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  ChevronRight,
  HelpCircle,
  Leaf,
  LogOut,
  Scan,
  Settings,
  Sparkles,
  Sprout,
  Trophy,
  Wallet,
} from "lucide-react";
import { Screen, AppBar, Card, StatTile, LinkButton, Button } from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
  head: () => ({
    meta: [
      { title: "प्रोफ़ाइल | Profile — CropWise AI" },
      { name: "description", content: "अपनी प्रोफ़ाइल, सदस्यता और सेटिंग्स देखें। View your profile, plan and settings." },
      { property: "og:title", content: "प्रोफ़ाइल | Profile — CropWise AI" },
      { property: "og:description", content: "अपना खाता प्रबंधित करें। Manage your CropWise account." },
    ],
  }),
});

function ProfilePage() {
  const { t } = useLang();
  const { state, set } = useStore();
  const navigate = useNavigate();
  const { user, premium } = state;

  const stats = [
    { label: t({ hi: "स्कैन", en: "Scans" }), value: state.scans.length, icon: <Scan className="size-3.5" /> },
    {
      label: t({ hi: "कार्य पूरे", en: "Tasks done" }),
      value: state.tasks.filter((tt) => tt.completed).length,
      icon: <Trophy className="size-3.5" />,
    },
    {
      label: t({ hi: "खेत क्षेत्र", en: "Farm area" }),
      value: `${state.farm.areaValue}`,
      icon: <Sprout className="size-3.5" />,
    },
    { label: t({ hi: "दिन सक्रिय", en: "Days active" }), value: 42, icon: <Leaf className="size-3.5" /> },
  ];

  const settingsRows: { icon: React.ReactNode; label: { hi: string; en: string }; to: string }[] = [
    { icon: <Settings className="size-4" />, label: { hi: "सेटिंग्स", en: "Settings" }, to: "/settings" },
    { icon: <Bell className="size-4" />, label: { hi: "सूचनाएं", en: "Notifications" }, to: "/notifications" },
    { icon: <Sprout className="size-4" />, label: { hi: "फसलें प्रबंधित करें", en: "Manage crops" }, to: "/farm/crops" },
    { icon: <Wallet className="size-4" />, label: { hi: "सरकारी योजनाएं", en: "Govt schemes" }, to: "/schemes" },
    { icon: <HelpCircle className="size-4" />, label: { hi: "मदद और सहायता", en: "Help & support" }, to: "/help" },
  ];

  return (
    <Screen padded={false}>
      <AppBar title={t({ hi: "प्रोफ़ाइल", en: "Profile" })} back={false} tone="green" right={<LangToggle variant="green" />} />
      <div className="fade-up bg-primary px-4 pb-6 pt-2 text-primary-foreground">
        <div className="flex items-center gap-4">
          <div className="grid size-16 shrink-0 place-items-center rounded-full bg-primary-foreground/15 text-2xl font-bold">
            {user.avatarLabel}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-bold">{user.name}</p>
            <p className="text-sm text-primary-foreground/80">{user.phone}</p>
            <p className="text-xs text-primary-foreground/70">
              {user.village}, {user.district}
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-4 gap-2">
          {stats.map((s) => (
            <div key={String(s.label.hi)} className="rounded-xl bg-primary-foreground/10 p-2 text-center">
              <div className="mx-auto grid size-7 place-items-center rounded-lg bg-primary-foreground/15">{s.icon}</div>
              <p className="mt-1 text-sm font-bold leading-none">{s.value}</p>
              <p className="mt-1 text-[10px] leading-tight text-primary-foreground/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4">
        <Card className="fade-up -mt-2 mb-4">
          <div className="flex items-center gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-soft text-gold">
              <Sparkles className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{t({ hi: premium.planHi, en: premium.planEn })}</p>
              <p className="text-xs text-muted-foreground">
                {premium.active
                  ? t({ hi: "सक्रिय सदस्यता", en: "Active membership" })
                  : t({ hi: `${premium.trialDaysLeft} दिन ट्रायल शेष`, en: `${premium.trialDaysLeft} trial days left` })}
              </p>
            </div>
            {!premium.active && (
              <LinkButton to="/premium" size="sm" variant="gold">
                {t({ hi: "अपग्रेड करें", en: "Upgrade" })}
              </LinkButton>
            )}
          </div>
        </Card>

        <Card className="fade-up divide-y divide-border p-0">
          {settingsRows.map((row) => (
            <Link
              key={row.to}
              to={row.to}
              className="press flex items-center gap-3 px-4 py-3.5 first:rounded-t-2xl last:rounded-b-2xl"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-primary-soft text-primary">{row.icon}</span>
              <span className="flex-1 text-sm font-semibold">{t(row.label)}</span>
              <ChevronRight className="size-4 text-muted-foreground" />
            </Link>
          ))}
        </Card>

        <Button
          variant="danger"
          size="lg"
          className="fade-up mt-4"
          onClick={() => {
            set({ signedIn: false });
            navigate({ to: "/" });
          }}
        >
          <LogOut className="size-4" />
          {t({ hi: "लॉग आउट", en: "Log out" })}
        </Button>
      </div>
    </Screen>
  );
}
