import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ScanSearch,
  History,
  CloudSun,
  ListChecks,
  Scale,
  TrendingUp,
  ShoppingBasket,
  Wallet,
  Users,
  Map as MapIcon,
  Stethoscope,
  Landmark,
  BookOpen,
  Crown,
  HelpCircle,
  Bell,
  Settings,
  Search,
  Sparkles,
} from "lucide-react";
import { Screen, AppBar, Card, IconBadge, Pill, type Tone } from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/features")({
  component: FeaturesPage,
  head: () => ({
    meta: [
      { title: "फीचर्स | Features — CropWise AI" },
      {
        name: "description",
        content: "सभी CropWise AI फीचर्स एक जगह। All CropWise AI features in one place.",
      },
      { property: "og:title", content: "फीचर्स | Features — CropWise AI" },
      {
        property: "og:description",
        content: "निदान, जोखिम, निर्णय, समुदाय और खाता से जुड़े सभी टूल। Diagnosis, risk, decision, community and account tools.",
      },
    ],
  }),
});

type FeatureItem = {
  to: string;
  icon: React.ReactNode;
  tone: Tone;
  label: { hi: string; en: string };
  desc: { hi: string; en: string };
};

type FeatureGroup = {
  title: { hi: string; en: string };
  items: FeatureItem[];
};

function FeaturesPage() {
  const { t } = useLang();
  const [query, setQuery] = useState("");

  const groups: FeatureGroup[] = useMemo(
    () => [
      {
        title: { hi: "निदान", en: "Diagnosis" },
        items: [
          {
            to: "/scan",
            icon: <ScanSearch className="size-5" />,
            tone: "primary",
            label: { hi: "फसल स्कैन करें", en: "Scan crop" },
            desc: { hi: "फोटो से रोग पहचानें", en: "Identify disease from a photo" },
          },
          {
            to: "/scan/history",
            icon: <History className="size-5" />,
            tone: "info",
            label: { hi: "स्कैन इतिहास", en: "Scan history" },
            desc: { hi: "पिछले सभी स्कैन देखें", en: "View all past scans" },
          },
        ],
      },
      {
        title: { hi: "जोखिम", en: "Risk" },
        items: [
          {
            to: "/weather",
            icon: <CloudSun className="size-5" />,
            tone: "info",
            label: { hi: "मौसम", en: "Weather" },
            desc: { hi: "5 दिन का पूर्वानुमान", en: "5-day forecast" },
          },
          {
            to: "/tasks",
            icon: <ListChecks className="size-5" />,
            tone: "success",
            label: { hi: "कार्य सूची", en: "Tasks" },
            desc: { hi: "आज के जरूरी काम", en: "Today's important tasks" },
          },
        ],
      },
      {
        title: { hi: "निर्णय", en: "Decision" },
        items: [
          {
            to: "/cost-benefit",
            icon: <Scale className="size-5" />,
            tone: "violet",
            label: { hi: "लागत-लाभ विश्लेषण", en: "Cost-benefit" },
            desc: { hi: "उपचार करें या नहीं", en: "Should you treat or wait" },
          },
          {
            to: "/yield",
            icon: <TrendingUp className="size-5" />,
            tone: "gold",
            label: { hi: "उपज अनुमान", en: "Yield prediction" },
            desc: { hi: "अनुमानित पैदावार देखें", en: "See predicted yield" },
          },
          {
            to: "/market",
            icon: <ShoppingBasket className="size-5" />,
            tone: "warning",
            label: { hi: "मंडी भाव", en: "Mandi prices" },
            desc: { hi: "ताज़ा बाजार भाव", en: "Latest market rates" },
          },
          {
            to: "/expenses",
            icon: <Wallet className="size-5" />,
            tone: "success",
            label: { hi: "खर्च ट्रैकर", en: "Expense tracker" },
            desc: { hi: "खेती का खर्च रिकॉर्ड करें", en: "Track farming expenses" },
          },
        ],
      },
      {
        title: { hi: "समुदाय", en: "Community" },
        items: [
          {
            to: "/community",
            icon: <Users className="size-5" />,
            tone: "primary",
            label: { hi: "समुदाय", en: "Community" },
            desc: { hi: "किसानों से जुड़ें", en: "Connect with farmers" },
          },
          {
            to: "/community/map",
            icon: <MapIcon className="size-5" />,
            tone: "danger",
            label: { hi: "रोग मानचित्र", en: "Disease map" },
            desc: { hi: "गांव अनुसार जोखिम देखें", en: "See village-wise risk" },
          },
          {
            to: "/experts",
            icon: <Stethoscope className="size-5" />,
            tone: "info",
            label: { hi: "विशेषज्ञ से जुड़ें", en: "Expert connect" },
            desc: { hi: "कृषि विशेषज्ञों से सलाह", en: "Advice from agri experts" },
          },
          {
            to: "/schemes",
            icon: <Landmark className="size-5" />,
            tone: "gold",
            label: { hi: "सरकारी योजनाएं", en: "Govt schemes" },
            desc: { hi: "पात्रता और लाभ जानें", en: "Check eligibility & benefits" },
          },
        ],
      },
      {
        title: { hi: "खाता", en: "Account" },
        items: [
          {
            to: "/farm/timeline",
            icon: <BookOpen className="size-5" />,
            tone: "violet",
            label: { hi: "खेत डायरी", en: "Farm timeline" },
            desc: { hi: "खेत की पूरी गतिविधि", en: "Full farm activity log" },
          },
          {
            to: "/premium",
            icon: <Crown className="size-5" />,
            tone: "gold",
            label: { hi: "प्रीमियम", en: "Premium" },
            desc: { hi: "अतिरिक्त सुविधाएं पाएं", en: "Unlock extra features" },
          },
          {
            to: "/help",
            icon: <HelpCircle className="size-5" />,
            tone: "info",
            label: { hi: "सहायता", en: "Help" },
            desc: { hi: "मदद और सवाल-जवाब", en: "Support & FAQs" },
          },
          {
            to: "/notifications",
            icon: <Bell className="size-5" />,
            tone: "warning",
            label: { hi: "सूचनाएं", en: "Notifications" },
            desc: { hi: "सभी अपडेट देखें", en: "See all updates" },
          },
          {
            to: "/settings",
            icon: <Settings className="size-5" />,
            tone: "muted",
            label: { hi: "सेटिंग्स", en: "Settings" },
            desc: { hi: "ऐप सेटिंग्स बदलें", en: "Change app settings" },
          },
        ],
      },
    ],
    [],
  );

  const q = query.trim().toLowerCase();
  const filteredGroups = groups
    .map((g) => ({
      ...g,
      items: g.items.filter(
        (i) =>
          !q ||
          i.label.hi.toLowerCase().includes(q) ||
          i.label.en.toLowerCase().includes(q),
      ),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <Screen>
      <AppBar
        tone="green"
        back={false}
        title={t({ hi: "फीचर्स", en: "Features" })}
        right={<LangToggle variant="green" />}
      />

      <div className="fade-up mt-4 space-y-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t({ hi: "फीचर खोजें...", en: "Search features..." })}
            className="w-full rounded-xl border border-input bg-card py-3 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
          />
        </div>

        <Link to="/premium">
          <Card className="flex items-center gap-3 border border-gold/30 bg-gold-soft">
            <IconBadge tone="gold" size="lg">
              <Sparkles className="size-6" />
            </IconBadge>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-foreground">
                {t({ hi: "प्रीमियम में अपग्रेड करें", en: "Upgrade to Premium" })}
              </p>
              <p className="text-xs text-muted-foreground">
                {t({
                  hi: "असीमित स्कैन और विशेषज्ञ सलाह पाएं",
                  en: "Get unlimited scans & expert advice",
                })}
              </p>
            </div>
            <Pill tone="gold">{t({ hi: "नया", en: "New" })}</Pill>
          </Card>
        </Link>

        {filteredGroups.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            {t({ hi: "कोई फीचर नहीं मिला", en: "No features found" })}
          </p>
        )}

        {filteredGroups.map((group) => (
          <div key={group.title.hi}>
            <h2 className="mb-2.5 text-[15px] font-bold">{t(group.title)}</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {group.items.map((item) => (
                <Link key={item.to} to={item.to}>
                  <Card className="h-full space-y-2">
                    <IconBadge tone={item.tone}>{item.icon}</IconBadge>
                    <div>
                      <p className="text-sm font-bold leading-snug">{t(item.label)}</p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                        {t(item.desc)}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Screen>
  );
}
