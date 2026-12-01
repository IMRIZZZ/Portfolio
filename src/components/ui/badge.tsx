import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/20 bg-white/5 dark:bg-white/5 dark:border-white/10 px-2.5 py-0.5 text-xs font-medium text-slate-300 dark:text-slate-400 transition-colors hover:bg-white/10 dark:hover:bg-white/10",
        className
      )}
    >
      {children}
    </span>
  );
}
