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
  "Programming Languages": "default",
  "Frontend & Web": "web",
  "Mobile App Development": "mobile",
  "Backend & Databases": "security",
  "Architecture & Security": "security",
  "Tools & Methodologies": "default",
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
            <div className="flex flex-col lg:flex-row justify-between items-end mb-10 gap-4">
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
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {skills.categories.map((cat, i) => {
                const Icon = categoryIcons[cat.name] || Code;
                const imgName = categoryImageMap[cat.name] || "default";
                return (
                  <motion.div
                    key={cat.name}
                    initial={{ opacity: 0, y: 25, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                  >
                    <Card
                      className={cn(
                        "p-5 group cursor-default",
                        "hover:border-accent-500/60 dark:hover:border-accent-500/40 transition-all duration-300"
                      )}
                    >
                      {/* Category image */}
                      <div className="h-24 rounded-xl mb-4 overflow-hidden relative border border-white/20 dark:border-white/10 group-hover:scale-105 transition-transform duration-500">
                        <ImageWithFallback
                          name={imgName}
                          label={cat.name}
                          className="absolute inset-0 w-full h-full"
                          ratio="3/2"
                        />
                      </div>

                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-accent-500/20 dark:bg-accent-500/10 flex items-center justify-center text-accent-400 group-hover:scale-110 transition-transform duration-300">
                          <Icon size={20} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-accent-400 transition-colors">
                          {cat.name}
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cat.skills.map((skill) => (
                          <Badge key={skill}>{skill}</Badge>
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
