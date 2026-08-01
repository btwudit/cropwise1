import { Link, useRouter } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";

/**
 * Shared UI kit — every screen is composed from these primitives so the visual
 * system stays identical across all 60+ screens.
 */

export function Screen({
  children,
  className,
  padded = true,
}: {
  children: ReactNode;
  className?: string | undefined;
  padded?: boolean | undefined;
}) {
  return (
    <div className={cn("min-h-dvh pb-28", padded && "px-4 pt-4", className)}>{children}</div>
  );
}

export function AppBar({
  title,
  subtitle,
  back = true,
  right,
  tone = "light",
}: {
  title: ReactNode;
  subtitle?: ReactNode | undefined;
  back?: boolean | undefined;
  right?: ReactNode | undefined;
  tone?: "light" | "green" | undefined;
}) {
  const router = useRouter();
  const green = tone === "green";
  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex items-center gap-3 px-4 py-3",
        green ? "bg-primary text-primary-foreground" : "surface-header",
      )}
    >
      {back && (
        <button
          type="button"
          onClick={() => router.history.back()}
          aria-label="Back"
          className={cn(
            "press -ml-1 grid size-9 shrink-0 place-items-center rounded-full",
            green ? "hover:bg-primary-deep" : "hover:bg-muted",
          )}
        >
          <ChevronLeft className="size-5" />
        </button>
      )}
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-base font-bold">{title}</h1>
        {subtitle && (
          <p
            className={cn(
              "truncate text-xs",
              green ? "text-primary-foreground/80" : "text-muted-foreground",
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {right}
    </header>
  );
}

export function Card({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string | undefined;
  onClick?: (() => void) | undefined;
}) {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn("surface-card press w-full p-4 text-left", className)}
      >
        {children}
      </button>
    );
  }
  return <div className={cn("surface-card p-4", className)}>{children}</div>;
}

export function SectionTitle({
  title,
  action,
  actionTo,
  icon,
}: {
  title: ReactNode;
  action?: ReactNode | undefined;
  actionTo?: string | undefined;
  icon?: ReactNode | undefined;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <h2 className="flex items-center gap-2 text-[15px] font-bold">
        {icon}
        {title}
      </h2>
      {action &&
        (actionTo ? (
          <Link to={actionTo} className="text-xs font-semibold text-primary">
            {action}
          </Link>
        ) : (
          <span className="text-xs font-semibold text-primary">{action}</span>
        ))}
    </div>
  );
}

const toneMap = {
  primary: "bg-primary-soft text-primary",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-destructive",
  info: "bg-info-soft text-info",
  violet: "bg-violet-soft text-violet",
  gold: "bg-gold-soft text-gold",
  muted: "bg-muted text-muted-foreground",
} as const;

export type Tone = keyof typeof toneMap;

export function Pill({
  children,
  tone = "muted",
  className,
}: {
  children: ReactNode;
  tone?: Tone | undefined;
  className?: string | undefined;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold",
        toneMap[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function IconBadge({
  children,
  tone = "primary",
  size = "md",
}: {
  children: ReactNode;
  tone?: Tone | undefined;
  size?: "sm" | "md" | "lg" | undefined;
}) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-xl",
        toneMap[tone],
        size === "sm" && "size-8",
        size === "md" && "size-10",
        size === "lg" && "size-12",
      )}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...rest
}: {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "soft" | "danger" | "gold" | undefined;
  size?: "sm" | "md" | "lg" | undefined;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={cn(
        "press inline-flex items-center justify-center gap-2 rounded-xl font-semibold disabled:opacity-50",
        size === "sm" && "px-3 py-2 text-xs",
        size === "md" && "px-4 py-3 text-sm",
        size === "lg" && "w-full px-5 py-4 text-[15px]",
        variant === "primary" && "bg-primary text-primary-foreground shadow-card",
        variant === "outline" && "border border-border bg-card text-foreground",
        variant === "ghost" && "text-primary",
        variant === "soft" && "bg-primary-soft text-primary",
        variant === "danger" && "bg-destructive text-destructive-foreground",
        variant === "gold" && "bg-gold text-primary-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  children,
  variant = "primary",
  size = "md",
  className,
  params,
  search,
}: {
  to: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "soft" | "gold" | undefined;
  size?: "sm" | "md" | "lg" | undefined;
  className?: string | undefined;
  params?: Record<string, string> | undefined;
  search?: Record<string, unknown> | undefined;
}) {
  return (
    <Link
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      to={to as any}
      params={params as never}
      search={search as never}
      className={cn(
        "press inline-flex items-center justify-center gap-2 rounded-xl font-semibold",
        size === "sm" && "px-3 py-2 text-xs",
        size === "md" && "px-4 py-3 text-sm",
        size === "lg" && "w-full px-5 py-4 text-[15px]",
        variant === "primary" && "bg-primary text-primary-foreground shadow-card",
        variant === "outline" && "border border-border bg-card text-foreground",
        variant === "ghost" && "text-primary",
        variant === "soft" && "bg-primary-soft text-primary",
        variant === "gold" && "bg-gold text-primary-foreground",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function Progress({
  value,
  tone = "primary",
  className,
}: {
  value: number;
  tone?: "primary" | "success" | "warning" | "danger" | "info" | undefined;
  className?: string | undefined;
}) {
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-muted", className)}>
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-500",
          tone === "primary" && "bg-primary",
          tone === "success" && "bg-success",
          tone === "warning" && "bg-warning",
          tone === "danger" && "bg-destructive",
          tone === "info" && "bg-info",
        )}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function StatTile({
  label,
  value,
  icon,
  tone = "primary",
}: {
  label: ReactNode;
  value: ReactNode;
  icon?: ReactNode | undefined;
  tone?: Tone | undefined;
}) {
  return (
    <div className="surface-tile p-3">
      <div className="flex items-center gap-2">
        {icon && (
          <span className={cn("grid size-7 place-items-center rounded-lg", toneMap[tone])}>
            {icon}
          </span>
        )}
        <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
      </div>
      <p className="mt-1.5 text-lg font-bold leading-none">{value}</p>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: ReactNode;
  title: ReactNode;
  body?: ReactNode | undefined;
  action?: ReactNode | undefined;
}) {
  return (
    <div className="fade-up flex flex-col items-center px-6 py-14 text-center">
      <div className="grid size-16 place-items-center rounded-2xl bg-muted text-muted-foreground">
        {icon}
      </div>
      <h3 className="mt-4 text-base font-bold">{title}</h3>
      {body && <p className="mt-1 max-w-xs text-sm text-muted-foreground">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: ReactNode;
  hint?: ReactNode | undefined;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-muted-foreground">{hint}</span>}
    </label>
  );
}

export const inputClass =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20";

export function ChipRow({ children }: { children: ReactNode }) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">{children}</div>
  );
}

export function Chip({
  active,
  children,
  onClick,
}: {
  active?: boolean | undefined;
  children: ReactNode;
  onClick?: (() => void) | undefined;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "press shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground",
      )}
    >
      {children}
    </button>
  );
}

export function Skeleton({ className }: { className?: string | undefined }) {
  return <div className={cn("shimmer rounded-xl", className)} />;
}

/** Severity → tone mapping shared by scan screens. */
export function severityTone(severity: string): Tone {
  if (severity === "healthy") return "success";
  if (severity === "mild") return "gold";
  if (severity === "moderate") return "warning";
  return "danger";
}

export function severityLabel(severity: string) {
  const map: Record<string, { hi: string; en: string }> = {
    healthy: { hi: "स्वस्थ", en: "Healthy" },
    mild: { hi: "हल्का", en: "Mild" },
    moderate: { hi: "मध्यम", en: "Moderate" },
    severe: { hi: "गंभीर", en: "Severe" },
  };
  return map[severity] ?? { hi: "मध्यम", en: "Moderate" };
}

export function useT() {
  return useLang().t;
}
