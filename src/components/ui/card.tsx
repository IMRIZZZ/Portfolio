import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("glass-card", className)} {...props}>
      {children}
    </div>
  );
}
