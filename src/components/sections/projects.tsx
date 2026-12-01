"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Github, Globe } from "lucide-react";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { cn } from "@/lib/utils";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Web", value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "AI", value: "ai" },
];

function inferCategory(stack: string[]): "web" | "mobile" | "ai" {
  const joined = stack.join(" ").toLowerCase();
  if (/flutter|dart|kotlin|android/.test(joined)) return "mobile";
  if (/gemini|llm|ai/.test(joined)) return "ai";
  return "web";
}

export function Projects() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => inferCategory(p.stack) === filter);
  }, [projects, filter]);

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 left-1/3 w-72 h-72 bg-accent-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-1/3 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-14">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-slate-900 dark:text-white mb-2"
            >
              Featured Projects
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 dark:text-slate-400 text-sm"
            >
              A selection of work — from full-stack web apps to AI SaaS and
              mobile products.
            </motion.p>
          </div>
          <div className="flex gap-2 flex-wrap" role="tablist" aria-label="Project filters">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-medium transition-all border",
                  filter === f.value
                    ? "bg-accent-500 text-white border-accent-500 shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                    : "border-white/20 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-white dark:hover:text-white hover:bg-white/5 dark:hover:bg-slate-800/50"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group relative"
              >
                <Card className="p-0 overflow-hidden hover:border-transparent transition-all duration-300 group-hover:shadow-[0_24_48px_-12px_rgba(0,0,0,0.35)] dark:group-hover:shadow-[0_24_48px_-12px_rgba(0,0,0,0.6)]">
                  <div className="h-52 md:h-64 bg-slate-200 dark:bg-slate-800/50 overflow-hidden relative">
                    <ImageWithFallback
                      name={project.id}
                      label={project.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      ratio="16/9"
                    />
                    <div className="absolute top-4 left-4 z-10 flex gap-2">
                      {project.featured && (
                        <Badge className="bg-accent-500/10 dark:bg-accent-500/10 border-accent-500/30 dark:border-accent-500/30 text-accent-400 dark:text-accent-400 text-xs px-2 py-1 backdrop-blur-sm">
                          Featured
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-accent-400 transition-colors">
                        {project.name}
                      </h3>
                      <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                        {project.tagline}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5 line-clamp-2">
                      {project.description[0]}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.stack.slice(0, 6).map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium border transition-all",
                            "bg-white dark:bg-white/5 border-white/20 dark:border-white/10 text-slate-600 dark:text-slate-300",
                            "hover:bg-accent-500 dark:hover:bg-accent-500 hover:text-white dark:hover:text-white hover:border-accent-500"
                          )}
                        >
                          <Globe className="w-3 h-3" /> Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium border transition-all",
                            "bg-white dark:bg-white/5 border-white/20 dark:border-white/10 text-slate-600 dark:text-slate-300",
                            "hover:bg-slate-900 dark:hover:bg-slate-800 hover:text-white dark:hover:text-white"
                          )}
                        >
                          <Github className="w-3 h-3" /> GitHub
                        </a>
                      )}
                      {!project.liveUrl && !project.githubUrl && (
                        <span className="text-xs text-slate-500 dark:text-slate-500">
                          Links coming soon
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <p className="text-slate-500 dark:text-slate-400">No projects match this filter.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
