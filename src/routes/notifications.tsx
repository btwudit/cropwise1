import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Bell, CheckCheck, CloudRain, MessageSquareWarning, ShieldAlert, TrendingUp, ListTodo } from "lucide-react";
import { Screen, AppBar, Card, Chip, ChipRow, IconBadge, EmptyState, Button, type Tone } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import type { Notification } from "@/data/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  component: NotificationsPage,
  head: () => ({
    meta: [
      { title: "सूचनाएं | Notifications — CropWise AI" },
      { name: "description", content: "मौसम, रोग और समुदाय संबंधी सभी सूचनाएं। All weather, disease and community notifications." },
      { property: "og:title", content: "सूचनाएं | Notifications — CropWise AI" },
      { property: "og:description", content: "अपनी सभी हालिया सूचनाएं यहां देखें। See all your recent alerts here." },
    ],
  }),
});

const kindMeta: Record<Notification["kind"], { tone: Tone; icon: React.ReactNode }> = {
  weather: { tone: "info", icon: <CloudRain className="size-4" /> },
  disease: { tone: "danger", icon: <MessageSquareWarning className="size-4" /> },
  community: { tone: "violet", icon: <ShieldAlert className="size-4" /> },
  task: { tone: "success", icon: <ListTodo className="size-4" /> },
  market: { tone: "gold", icon: <TrendingUp className="size-4" /> },
};

function NotificationsPage() {
  const { t } = useLang();
  const { state, markAllRead } = useStore();
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const list = useMemo(
    () => (filter === "unread" ? state.notifications.filter((n) => !n.read) : state.notifications),
    [state.notifications, filter],
  );

  return (
    <Screen>
      <AppBar
        title={t({ hi: "सूचनाएं", en: "Notifications" })}
        right={
          <button
            type="button"
            onClick={() => {
              markAllRead();
              toast.success(t({ hi: "सभी सूचनाएं पढ़ी गई चिह्नित हुईं", en: "All marked as read" }));
            }}
            className="press grid size-9 place-items-center rounded-full hover:bg-muted"
            aria-label="Mark all read"
          >
            <CheckCheck className="size-5 text-primary" />
          </button>
        }
      />
      <div className="fade-up mt-4 space-y-3">
        <ChipRow>
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>
            {t({ hi: "सभी", en: "All" })}
          </Chip>
          <Chip active={filter === "unread"} onClick={() => setFilter("unread")}>
            {t({ hi: "अपठित", en: "Unread" })}
          </Chip>
        </ChipRow>

        {list.length === 0 ? (
          <EmptyState
            icon={<Bell className="size-7" />}
            title={t({ hi: "कोई सूचना नहीं", en: "No notifications" })}
            body={t({ hi: "आप सभी सूचनाएं देख चुके हैं।", en: "You've caught up on everything." })}
          />
        ) : (
          <div className="space-y-2">
            {list.map((n) => {
              const meta = kindMeta[n.kind];
              return (
                <Card key={n.id} className={cn(!n.read && "bg-primary-soft/40")}>
                  <div className="flex items-start gap-3">
                    <IconBadge tone={meta.tone}>{meta.icon}</IconBadge>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-bold">{t({ hi: n.titleHi, en: n.titleEn })}</p>
                        {!n.read && <span className="size-2 shrink-0 rounded-full bg-primary" />}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">{t({ hi: n.bodyHi, en: n.bodyEn })}</p>
                      <p className="mt-1.5 text-[11px] text-muted-foreground">{t({ hi: n.createdAtHi, en: n.createdAtEn })}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {list.length > 0 && (
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              markAllRead();
              toast.success(t({ hi: "सभी पढ़ा हुआ चिह्नित किया गया", en: "All marked as read" }));
            }}
          >
            <CheckCheck className="size-4" />
            {t({ hi: "सभी पढ़ा हुआ चिह्नित करें", en: "Mark all as read" })}
          </Button>
        )}
      </div>
    </Screen>
  );
}
