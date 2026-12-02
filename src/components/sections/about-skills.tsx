"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code, Layers, Smartphone, Database, Shield, GitBranch, Mail, Phone,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, React.ElementType> = {
  "Programming Languages": Code,
  "Frontend & Web": Layers,
  "Mobile App Development": Smartphone,
  "Backend & Databases": Database,
  "Architecture & Security": Shield,
  "Tools & Methodologies": GitBranch,
};

const categoryImageMap: Record<string, string> = {
  "Programming Languages": "tech-programming",
  "Frontend & Web": "tech-frontend",
  "Mobile App Development": "tech-mobile",
  "Backend & Databases": "tech-backend",
  "Architecture & Security": "tech-security",
  "Tools & Methodologies": "tech-tools",
};

export function AboutSkills() {
  const { personal, skills } = portfolioData;

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Decorative glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* About column */}
          <div className="lg:col-span-4 order-2 lg:order-1 space-y-6">
            <Card className="p-8 h-full sticky top-24">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <ImageWithFallback
                    name="rizwan"
                    label="Rizwan Qureshi"
                    className="w-12 h-12 rounded-2xl shadow-lg border border-white/20 dark:border-white/10"
                    ratio="1/1"
                  />
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                      {personal.name}
                    </h2>
                    <p className="text-accent-400 font-medium text-sm">{personal.title}</p>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {personal.summary}
                </p>
                <div className="space-y-3.5">
                  {[
                    {
                      label: "Location",
                      value: personal.location,
                      Icon: <span className="text-[17px]">📍</span>,
                    },
                    {
                      label: "Email",
                      value: personal.email,
                      Icon: <Mail className="w-4 h-4" />,
                    },
                    {
                      label: "Phone",
                      value: personal.phone,
                      Icon: <Phone className="w-4 h-4" />,
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5 text-slate-400 dark:text-slate-500">
                        {item.Icon}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          {item.label}
                        </div>
                        <div className="text-slate-900 dark:text-slate-200 text-sm">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Card>
          </div>

          {/* Skills column */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="flex w-full flex-col items-center justify-between gap-4 text-center mb-10 lg:w-auto lg:flex-row lg:items-end lg:text-left">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-slate-900 dark:text-white"
              >
                Tech Stack
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-slate-600 dark:text-slate-400 text-sm hidden lg:block"
              >
                Categorized skills I work with
              </motion.p>
            </div>
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {skills.categories.map((cat, i) => {
                const Icon = categoryIcons[cat.name] || Code;
                const imgName = categoryImageMap[cat.name] || "default";
                return (
                  <motion.div
                    key={cat.name}
                    className="min-w-0 h-full"
                    initial={{ opacity: 0, y: 25, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                  >
                    <Card
                      className={cn(
                        "group h-full min-w-0 cursor-default p-4 sm:p-5",
                        "hover:border-accent-500/60 dark:hover:border-accent-500/40 transition-all duration-300"
                      )}
                    >
                      {/* Category image */}
                      <div className="relative mb-3 aspect-[3/2] w-full min-w-0 overflow-hidden rounded-xl border border-white/20 dark:border-white/10 group-hover:scale-[1.02] transition-transform duration-500 sm:mb-4">
                        <ImageWithFallback
                          name={imgName}
                          label={cat.name}
                          className="absolute inset-0 w-full h-full"
                          ratio="3/2"
                        />
                      </div>

                      <div className="mb-3 flex min-w-0 items-start gap-2 sm:gap-3">
                        <div className="w-7 h-7 shrink-0 rounded-lg bg-accent-500/20 dark:bg-accent-500/10 flex items-center justify-center text-accent-400 group-hover:scale-110 transition-transform duration-300 sm:w-10 sm:h-10 sm:rounded-xl">
                          <Icon size={16} strokeWidth={1.5} className="sm:h-5 sm:w-5" />
                        </div>
                        <h3 className="min-w-0 break-words pt-0.5 text-sm font-bold leading-snug text-slate-900 dark:text-white group-hover:text-accent-400 transition-colors sm:text-lg">
                          {cat.name}
                        </h3>
                      </div>
                      <div className="flex min-w-0 flex-wrap gap-1.5 sm:gap-2">
                        {cat.skills.map((skill) => (
                          <Badge key={skill} className="max-w-full whitespace-normal break-words px-1.5 py-1 text-left text-[10px] leading-snug sm:px-2.5 sm:text-xs">{skill}</Badge>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
