"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail, Phone, MessageCircle } from "lucide-react";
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

import { portfolioData } from "@/data/portfolio";
const { personal } = portfolioData;
const whatsapp = `https://wa.me/${personal.phone.replace(/\D/g, "")}`;

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);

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
    <>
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
          <Button variant="accent" size="sm" onClick={() => setHireOpen(true)}>Hire Me</Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="rounded-xl p-2 text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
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
              <Button variant="accent" className="w-full mt-2" onClick={() => { setOpen(false); setHireOpen(true); }}>Hire Me</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
      <AnimatePresence>
        {hireOpen && <motion.div className="fixed inset-0 z-[70] flex min-h-[100dvh] items-center justify-center overflow-y-auto bg-black/60 px-4 py-[max(1rem,env(safe-area-inset-top))] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setHireOpen(false); }}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="hire-title" className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-sm overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-obsidian-950 sm:p-6" initial={{ y: 16, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, opacity: 0 }}>
            <div className="mb-5 flex items-center justify-between"><h2 id="hire-title" className="text-xl font-bold text-slate-900 dark:text-white">Let’s connect</h2><button onClick={() => setHireOpen(false)} aria-label="Close contact options" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"><X className="h-5 w-5" /></button></div>
            <p className="mb-5 text-sm text-slate-600 dark:text-slate-400">Choose how you’d like to contact Rizwan.</p>
            <div className="space-y-3"><a onClick={() => setHireOpen(false)} href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 font-medium text-slate-900 hover:border-accent-500 dark:border-white/10 dark:text-white"><MessageCircle className="h-5 w-5 text-green-500"/> WhatsApp</a><a onClick={() => setHireOpen(false)} href={`mailto:${personal.email}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 font-medium text-slate-900 hover:border-accent-500 dark:border-white/10 dark:text-white"><Mail className="h-5 w-5 text-accent-500"/> Email</a><a onClick={() => setHireOpen(false)} href={`tel:${personal.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 font-medium text-slate-900 hover:border-accent-500 dark:border-white/10 dark:text-white"><Phone className="h-5 w-5 text-accent-500"/> Call {personal.phone}</a></div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </>
  );
}
