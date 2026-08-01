import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  AlertTriangle,
  MapPinned,
  MessageCircle,
  Heart,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  Screen,
  AppBar,
  Card,
  StatTile,
  Pill,
  SectionTitle,
  inputClass,
  Button,
} from "@/components/ui-kit";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/lib/i18n";
import { useStore, newId } from "@/lib/store";
import { communityPosts as seedPosts } from "@/data/mock";
import type { CommunityPost } from "@/data/types";

export const Route = createFileRoute("/community/")({
  component: CommunityFeedPage,
  head: () => ({
    meta: [
      { title: "समुदाय | Community — CropWise AI" },
      {
        name: "description",
        content: "अपने क्षेत्र के किसानों से जुड़ें और अनुभव साझा करें। Connect with farmers in your area and share experiences.",
      },
      { property: "og:title", content: "समुदाय | Community — CropWise AI" },
      {
        property: "og:description",
        content: "रोग प्रकोप चेतावनी और गांव की चर्चाएं देखें। See outbreak alerts and village discussions.",
      },
    ],
  }),
});

function CommunityFeedPage() {
  const { t } = useLang();
  const { state } = useStore();
  const alert = state.communityAlert;

  const [posts, setPosts] = useState<CommunityPost[]>(seedPosts);
  const [question, setQuestion] = useState("");

  const submitQuestion = () => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const post: CommunityPost = {
      id: newId("p"),
      authorName: state.user.name,
      authorPlace: `${state.farm.village}, ${state.farm.state}`,
      agoHi: "अभी",
      agoEn: "Just now",
      tagHi: "सवाल",
      tagEn: "Question",
      tone: "info",
      bodyHi: trimmed,
      bodyEn: trimmed,
      replies: 0,
      likes: 0,
    };
    setPosts((prev) => [post, ...prev]);
    setQuestion("");
    toast.success(t({ hi: "आपका सवाल पोस्ट हुआ", en: "Your question was posted" }));
  };

  const toneMap = { warning: "warning", success: "success", info: "info" } as const;

  return (
    <Screen>
      <AppBar
        tone="green"
        title={t({ hi: "समुदाय", en: "Community" })}
        right={<LangToggle variant="green" />}
      />

      <div className="fade-up mt-4 space-y-4">
        <Card className="border border-danger-soft bg-danger-soft/40">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-destructive/15 text-destructive">
              <AlertTriangle className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-foreground">{t({ hi: alert.titleHi, en: alert.titleEn })}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{t({ hi: alert.bodyHi, en: alert.bodyEn })}</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <StatTile label={t({ hi: "रिपोर्ट", en: "Reports" })} value={alert.reports} tone="danger" />
            <StatTile label={t({ hi: "मदद मिली", en: "Helped" })} value={alert.helped} tone="success" />
            <StatTile label={t({ hi: "हल हुआ", en: "Resolved" })} value={alert.resolved} tone="info" />
          </div>

          <div className="mt-3 rounded-xl bg-card p-3">
            <p className="text-xs font-semibold text-foreground">
              {t({ hi: "प्रभावित गांव:", en: "Affected villages:" })}{" "}
              <span className="font-normal text-muted-foreground">
                {t({ hi: alert.villagesHi, en: alert.villagesEn })}
              </span>
            </p>
            <ul className="mt-2 space-y-1">
              {alert.precautionsHi.map((p, i) => (
                <li key={p} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success" />
                  {t({ hi: p, en: alert.precautionsEn[i] ?? p })}
                </li>
              ))}
            </ul>
          </div>

          <Link
            to="/community/map"
            className="press mt-3 flex items-center justify-center gap-2 rounded-xl bg-card py-2.5 text-xs font-bold text-primary"
          >
            <MapPinned className="size-4" />
            {t({ hi: "रोग मानचित्र देखें", en: "View disease map" })}
          </Link>
        </Card>

        <Card>
          <SectionTitle title={t({ hi: "सवाल पूछें", en: "Ask a question" })} />
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t({ hi: "अपना सवाल यहां लिखें...", en: "Type your question here..." })}
            rows={3}
            className={inputClass}
          />
          <div className="mt-2 flex justify-end">
            <Button size="sm" onClick={submitQuestion} disabled={!question.trim()}>
              <Send className="size-4" />
              {t({ hi: "पोस्ट करें", en: "Post" })}
            </Button>
          </div>
        </Card>

        <SectionTitle title={t({ hi: "गांव की चर्चाएं", en: "Village discussions" })} />
        <div className="space-y-2.5">
          {posts.map((post) => (
            <Card key={post.id}>
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary">
                  {post.authorName.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{post.authorName}</p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {post.authorPlace} · {t({ hi: post.agoHi, en: post.agoEn })}
                  </p>
                </div>
                <Pill tone={toneMap[post.tone]}>{t({ hi: post.tagHi, en: post.tagEn })}</Pill>
              </div>
              <p className="mt-2.5 text-sm text-foreground">{t({ hi: post.bodyHi, en: post.bodyEn })}</p>
              <div className="mt-2.5 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MessageCircle className="size-3.5" /> {post.replies}
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="size-3.5" /> {post.likes}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Screen>
  );
}
