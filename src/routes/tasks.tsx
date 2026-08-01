import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  Droplet,
  SprayCan,
  Search,
  Camera,
  Leaf,
  Settings,
  ShoppingBag,
  Check,
  Plus,
  ListChecks,
} from "lucide-react";
import {
  Screen,
  AppBar,
  Card,
  Chip,
  ChipRow,
  IconBadge,
  Pill,
  Progress,
  Button,
  Field,
  inputClass,
  EmptyState,
} from "@/components/ui-kit";
import type { Tone } from "@/components/ui-kit";
import { useLang } from "@/lib/i18n";
import { useStore, newId } from "@/lib/store";
import type { Task } from "@/data/types";

export const Route = createFileRoute("/tasks")({
  component: TasksPage,
  head: () => ({
    meta: [
      { title: "कार्य प्रबंधक | Task Manager — CropWise AI" },
      {
        name: "description",
        content: "आज, आगामी और पूर्ण कार्यों को प्रबंधित करें। Manage today's, upcoming and completed farm tasks.",
      },
      { property: "og:title", content: "कार्य प्रबंधक | Task Manager — CropWise AI" },
      {
        property: "og:description",
        content: "अपने खेत के दैनिक कार्यों को व्यवस्थित रखें। Stay organized with your daily farm tasks.",
      },
    ],
  }),
});

const ICON_MAP: Record<string, typeof Droplet> = {
  droplet: Droplet,
  spray: SprayCan,
  search: Search,
  camera: Camera,
  leaf: Leaf,
  settings: Settings,
  bag: ShoppingBag,
};

type TabKey = "today" | "upcoming" | "done";

function TasksPage() {
  const { t } = useLang();
  const { state, toggleTask, addTask } = useStore();
  const { tasks, farm } = state;
  const [tab, setTab] = useState<TabKey>("today");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");

  const filtered = useMemo(() => {
    if (tab === "today") return tasks.filter((task) => task.date === "today" && !task.completed);
    if (tab === "upcoming") return tasks.filter((task) => task.date !== "today" && !task.completed);
    return tasks.filter((task) => task.completed);
  }, [tasks, tab]);

  const todayTotal = tasks.filter((task) => task.date === "today").length;
  const todayDone = tasks.filter((task) => task.date === "today" && task.completed).length;

  function handleAddTask() {
    if (!title.trim()) return;
    addTask({
      id: newId("t"),
      farmId: farm.id,
      titleHi: title,
      titleEn: title,
      detailHi: "",
      detailEn: "",
      icon: "leaf",
      tone: "success",
      windowHi: t({ hi: "कभी भी करें", en: "Anytime" }),
      windowEn: "Anytime",
      date: "today",
      priority: "medium",
      completed: false,
    });
    toast.success(t({ hi: "कार्य जोड़ा गया", en: "Task added" }));
    setTitle("");
    setShowForm(false);
  }

  const todayLabel = new Date().toLocaleDateString("hi-IN", { day: "numeric", month: "long" });

  return (
    <Screen>
      <AppBar title={t({ hi: "कार्य प्रबंधक", en: "Task manager" })} subtitle={todayLabel} />
      <div className="fade-up mt-4 space-y-4">
        <Card>
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>
              {todayTotal} {t({ hi: "में से", en: "of" })} {todayDone} {t({ hi: "पूरा", en: "done" })}
            </span>
            <span className="text-muted-foreground">
              {todayTotal ? Math.round((todayDone / todayTotal) * 100) : 0}%
            </span>
          </div>
          <Progress value={todayTotal ? (todayDone / todayTotal) * 100 : 0} tone="success" className="mt-2" />
        </Card>

        <ChipRow>
          <Chip active={tab === "today"} onClick={() => setTab("today")}>
            {t({ hi: "आज", en: "Today" })}
          </Chip>
          <Chip active={tab === "upcoming"} onClick={() => setTab("upcoming")}>
            {t({ hi: "आगामी", en: "Upcoming" })}
          </Chip>
          <Chip active={tab === "done"} onClick={() => setTab("done")}>
            {t({ hi: "पूर्ण", en: "Completed" })}
          </Chip>
        </ChipRow>

        {showForm ? (
          <Card className="space-y-3">
            <Field label={t({ hi: "कार्य का नाम", en: "Task title" })}>
              <input
                className={inputClass}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t({ hi: "जैसे सिंचाई करें", en: "e.g. Irrigate the field" })}
              />
            </Field>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setShowForm(false)}>
                {t({ hi: "रद्द करें", en: "Cancel" })}
              </Button>
              <Button className="flex-1" onClick={handleAddTask}>
                {t({ hi: "जोड़ें", en: "Add" })}
              </Button>
            </div>
          </Card>
        ) : (
          <Button variant="soft" size="lg" onClick={() => setShowForm(true)}>
            <Plus className="size-4" />
            {t({ hi: "नया कार्य जोड़ें", en: "Add new task" })}
          </Button>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            icon={<ListChecks className="size-7" />}
            title={t({ hi: "कोई कार्य नहीं", en: "No tasks" })}
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((task: Task) => {
              const Icon = ICON_MAP[task.icon] ?? Leaf;
              return (
                <Card key={task.id}>
                  <div className="flex items-center gap-3">
                    <IconBadge tone={task.tone as Tone}>
                      <Icon className="size-4" />
                    </IconBadge>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{t({ hi: task.titleHi, en: task.titleEn })}</p>
                      {task.detailHi && (
                        <p className="truncate text-xs text-muted-foreground">
                          {t({ hi: task.detailHi, en: task.detailEn })}
                        </p>
                      )}
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-[11px] text-muted-foreground">
                          {t({ hi: task.windowHi, en: task.windowEn })}
                        </span>
                        <Pill tone={task.priority === "high" ? "danger" : task.priority === "medium" ? "warning" : "muted"}>
                          {task.priority === "high"
                            ? t({ hi: "उच्च", en: "High" })
                            : task.priority === "medium"
                              ? t({ hi: "मध्यम", en: "Medium" })
                              : t({ hi: "कम", en: "Low" })}
                        </Pill>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Toggle task"
                      onClick={() => {
                        toggleTask(task.id);
                        toast.success(
                          task.completed
                            ? t({ hi: "कार्य पुनः खोला गया", en: "Task reopened" })
                            : t({ hi: "कार्य पूरा हुआ", en: "Task completed" }),
                        );
                      }}
                      className={
                        "press grid size-11 shrink-0 place-items-center rounded-full border-2 " +
                        (task.completed
                          ? "border-success bg-success text-success-foreground"
                          : "border-border text-transparent hover:border-primary")
                      }
                    >
                      <Check className="size-5" />
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Screen>
  );
}
