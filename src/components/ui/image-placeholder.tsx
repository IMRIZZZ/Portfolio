"use client";

import { cn } from "@/lib/utils";

/*
 * TechImagePlaceholder — deterministic abstract SVG "mock image"
 * Replace src with real image URLs later; the shape/color hints at the category.
 */
const gradientMap: Record<string, string> = {
  default: "from-slate-800 via-slate-700 to-slate-900",
  web: "from-blue-600 via-cyan-500 to-blue-700",
  ai: "from-violet-600 via-fuchsia-500 to-purple-700",
  mobile: "from-emerald-500 via-teal-400 to-green-600",
  security: "from-indigo-600 via-violet-500 to-indigo-800",
  wellness: "from-green-500 via-emerald-400 to-teal-600",
};

const iconMap: Record<string, string> = {
  default: "💻",
  web: "🌐",
  ai: "🤖",
  mobile: "📱",
  security: "🔒",
  wellness: "❤️",
};

export function TechImagePlaceholder({
  label = "Project",
  className = "",
  ratio = "16/9",
}: {
  label?: string;
  className?: string;
  ratio?: string;
}) {
  const key = Object.keys(gradientMap).find((k) => label.toLowerCase().includes(k)) || "default";
  const gradient = gradientMap[key];
  const icon = iconMap[key];
  const [w, h] = ratio.split("/").map(Number);
  const viewBox = `0 0 ${w} ${h}`;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-gradient-to-br",
        gradient,
        "group",
        className
      )}
      style={{ aspectRatio: ratio }}
    >
      {/* Animated noise / mesh glow */}
      <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
        <svg width="100%" height="100%" viewBox={viewBox} preserveAspectRatio="none">
          <defs>
            <linearGradient id={`grad-${key}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#6d28d9" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grad-{key})" />
          <circle
            cx={`${w * 0.7}`}
            cy={`${h * 0.3}`}
            r={`${Math.min(w, h) * 0.45}`}
            fill="white"
            fillOpacity="0.08"
          >
            <animate
              attributeName="cx"
              values={`${w * 0.6};${w * 0.8};${w * 0.6}`}
              dur="6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              values={`${h * 0.2};${h * 0.4};${h * 0.2}`}
              dur="7s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
      </div>

      {/* Center icon */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white/90 drop-shadow-lg">
        <span
          className="text-3xl md:text-5xl filter drop-shadow-[0_0_12px_rgba(0,0,0,0.4)]"
          style={{ filter: "drop-shadow(0 0 12px rgba(0,0,0,0.4))" }}
        >
          {icon}
        </span>
        <span className="mt-2 text-xs font-mono font-bold tracking-widest opacity-70 uppercase">
          {label.split(" ").slice(0, 2).join(" ")}
        </span>
      </div>

      {/* Shimmer overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-in-out"
      />
    </div>
  );
}
