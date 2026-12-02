"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function Timeline() {
  const { experience, education } = portfolioData;

  return (
    <section
      id="timeline"
      className="relative py-24 overflow-hidden"
    >
      {/* Decorative glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-slate-900 dark:text-white mb-2"
            >
              Experience &amp; Education
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 dark:text-slate-400 text-sm"
            >
              A chronological journey of building and learning.
            </motion.p>
          </div>
        </div>

        {/* Vertical timeline */}
        <div className="relative mx-auto max-w-5xl">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/20 dark:bg-white/10 transform -translate-x-1/2" />

          {/* Experience */}
          {experience.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn("relative mb-12 flex md:w-full", i % 2 === 0 ? "md:justify-end" : "md:justify-start")}
            >
              {/* Timeline dot - centered on mobile, left on desktop */}
              <div className="absolute left-1/2 top-3 -translate-x-1/2 md:hidden w-4 h-4 rounded-full border-4 border-accent-500 bg-accent-500 shadow-[0_0_12px_rgba(139,92,246,0.6)]" />
              <div className="hidden md:block absolute left-1/2 top-3 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-accent-500 bg-accent-500 shadow-[0_0_12px_rgba(139,92,246,0.6)]" />

              <Card className="w-full min-w-0 p-5 sm:p-6 md:w-[calc(50%-32px)]">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3 mb-3">
                  <div>
                    <h3 className="break-words text-lg font-bold leading-snug text-slate-900 dark:text-white">
                      {job.role}
                    </h3>
                    <p className="text-accent-400 font-medium text-sm">
                      {job.company}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-mono text-slate-500 dark:text-slate-400">
                    {job.startDate} – {job.endDate}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 flex items-start gap-2 [overflow-wrap:anywhere]">
                  <span className="text-[14px]">📍</span>
                  {job.location} · {job.type}
                </p>
                <ul className="min-w-0 space-y-2 text-slate-600 dark:text-slate-300 text-sm leading-relaxed [overflow-wrap:anywhere]">
                  {job.description.map((bullet, bi) => (
                    <li key={bi} className="flex gap-2">
                      <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-accent-400 shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}

          {/* Education */}
          {education.map((edu, i) => (
            <motion.div
              key={`edu-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className={cn("relative mb-12 flex md:w-full", i % 2 === 0 ? "md:justify-start" : "md:justify-end")}
            >
              {/* Timeline dot */}
              <div className="absolute left-1/2 top-3 -translate-x-1/2 md:hidden w-4 h-4 rounded-full border-4 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 shadow-md" />
              <div className="hidden md:block absolute left-1/2 top-3 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 shadow-md" />

              <Card className="w-full min-w-0 p-5 sm:p-6 md:w-[calc(50%-32px)]">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3 mb-3">
                  <div>
                    <h3 className="break-words text-lg font-bold leading-snug text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-accent-400 font-medium text-sm">
                      {edu.field}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-mono text-slate-500 dark:text-slate-400">
                    {edu.startDate} – {edu.endDate}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 flex items-start gap-2 [overflow-wrap:anywhere]">
                  <span className="text-[14px]">🎓</span>
                  {edu.institution} — {edu.location}
                </p>
                <p className="text-sm font-medium text-accent-400 mb-3">
                  {edu.grade}
                </p>
                <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  <li className="flex gap-2">
                    <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
                    Core coursework:
                  </li>
                  {edu.coursework.map((c, ci) => (
                    <li key={ci} className="pl-5 text-sm text-slate-600 dark:text-slate-400 [overflow-wrap:anywhere]">
                      • {c}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
