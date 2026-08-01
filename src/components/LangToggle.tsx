import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Languages } from "lucide-react";

/** Global Hindi/English toggle — available in every header. */
export function LangToggle({ variant = "light" }: { variant?: "light" | "green" }) {
  const { lang, toggle } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch language"
      className={cn(
        "press inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold",
        variant === "green"
          ? "bg-primary-foreground/15 text-primary-foreground"
          : "bg-primary-soft text-primary",
      )}
    >
      <Languages className="size-3.5" />
      {lang === "hi" ? "हिं / EN" : "EN / हिं"}
    </button>
  );
}
