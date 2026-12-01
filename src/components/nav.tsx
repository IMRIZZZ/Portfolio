"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "timeline", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const EMAIL = "rizwankhanmarch.com@gmail.com";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (id: string) => {
    if (id === "hero") return pathname === "/" || pathname === "";
    return pathname === `#${id}`;
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-white/60 dark:bg-obsidian-950/80 backdrop-blur-md",
        scrolled ? "shadow-lg" : ""
      )}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900 dark:text-white"
        >
          <span className="text-accent-500">RQ</span>{" "}
          <span className="hidden sm:block">Rizwan Qureshi</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {sections.map((s) => (
            <Link
              key={s.id}
              href={`#${s.id}`}
              className={cn(
                "text-sm font-medium transition-colors",
                isActive(s.id)
                  ? "text-accent-400"
                  : "text-slate-600 dark:text-slate-300 hover:text-accent-400"
              )}
              onClick={() => setOpen(false)}
            >
              {s.label}
            </Link>
          ))}
          <ThemeToggle />
          <Button variant="accent" size="sm" asChild>
            <Link href={`mailto:${EMAIL}`}>Hire Me</Link>
          </Button>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-white/5 dark:border-slate-700 bg-white/95 dark:bg-obsidian-950/95 backdrop-blur-md py-4"
          >
            <div className="px-4 space-y-2">
              {sections.map((s) => (
                <Link
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block text-sm font-medium py-2 px-3 rounded-lg transition-colors",
                    isActive(s.id)
                      ? "bg-accent-500/20 text-accent-400"
                      : "text-slate-600 dark:text-slate-300 hover:text-accent-400 hover:bg-white/5 dark:hover:bg-slate-800/50"
                  )}
                >
                  {s.label}
                </Link>
              ))}
              <Button variant="accent" className="w-full mt-2" asChild>
                <Link href={`mailto:${EMAIL}`}>Hire Me</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
