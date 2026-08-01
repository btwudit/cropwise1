import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Sprout, ScanLine, LayoutGrid, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";

const TABS: {
  to: "/home" | "/farm" | "/scan" | "/features" | "/profile";
  icon: typeof Home;
  hi: string;
  en: string;
  center?: boolean;
}[] = [
  { to: "/home", icon: Home, hi: "होम", en: "Home" },
  { to: "/farm", icon: Sprout, hi: "खेत", en: "Farm" },
  { to: "/scan", icon: ScanLine, hi: "AI सलाहकार", en: "AI Advisor", center: true },
  { to: "/features", icon: LayoutGrid, hi: "फीचर्स", en: "Features" },
  { to: "/profile", icon: User, hi: "प्रोफाइल", en: "Profile" },
];


export function BottomNav() {
  const { t } = useLang();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md border-t border-border bg-card/95 backdrop-blur">
      <ul className="flex items-stretch justify-between px-2 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5">
        {TABS.map((tab) => {
          const active = pathname === tab.to || pathname.startsWith(`${tab.to}/`);
          const Icon = tab.icon;
          if (tab.center) {
            return (
              <li key={tab.to} className="flex flex-1 justify-center">
                <Link
                  to={tab.to}
                  className="press -mt-6 flex w-full flex-col items-center gap-1"
                  aria-label={t({ hi: tab.hi, en: tab.en })}
                >
                  <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-fab">
                    <Icon className="size-7" />
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-semibold",
                      active ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {t({ hi: tab.hi, en: tab.en })}
                  </span>
                </Link>
              </li>
            );
          }
          return (
            <li key={tab.to} className="flex-1">
              <Link
                to={tab.to}
                className="press flex flex-col items-center gap-1 rounded-xl py-1.5"
                aria-label={t({ hi: tab.hi, en: tab.en })}
              >
                <Icon
                  className={cn("size-5", active ? "text-primary" : "text-muted-foreground")}
                  strokeWidth={active ? 2.4 : 1.9}
                />
                <span
                  className={cn(
                    "text-[10px] font-semibold",
                    active ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {t({ hi: tab.hi, en: tab.en })}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
