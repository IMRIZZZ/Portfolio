"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Github, Linkedin, Mail, Download, Phone, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { HeroCanvas } from "./hero-canvas";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const socialIcons: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
};

export function Hero() {
  const { personal, socials } = portfolioData;
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.4], [0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section id="hero" className="relative min-h-[70vh] flex flex-col items-center justify-center overflow-hidden pt-16 pb-24">
      <motion.div style={{ y, opacity }}>{personal.name}</motion.div>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 dark:border-white/10 bg-white/5 dark:bg-white/5 text-xs font-medium text-accent-400 mb-6 backdrop-blur-sm"
      >
        <Sparkles className="w-3 h-3 animate-pulse" />
        Available for new opportunities
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.8 }}
        style={{ y, opacity }}
        className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-4 leading-tight"
      >
        Hi, I&apos;m <span className="text-accent-500">{personal.name}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        style={{ y, opacity }}
        className="text-xl md:text-2xl font-semibold text-slate-300 dark:text-slate-300 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
      >
        {personal.headline} — building scalable, AI-assisted full-stack web &amp;
        mobile products.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
      >
        <Button
          variant="accent"
          size="lg"
          className="flex items-center gap-2 group"
          asChild
          magnetic
        >
          <Link href="#projects">
            View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
        <Button variant="outline" size="lg" asChild className="flex items-center gap-2 group">
          <Link href={personal.github}>
            <Github className="w-4 h-4 group-hover:scale-110 transition-transform" /> GitHub
          </Link>
        </Button>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="lg" className="flex items-center gap-2 group">
            <Download className="w-4 h-4 group-hover:scale-110 transition-transform" /> Download Resume
          </Button>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="flex flex-wrap justify-center lg:justify-start gap-3"
      >
        {socials.map((s) => {
          const Icon = socialIcons[s.icon];
          return (
            <a
              key={s.label}
              href={s.url}
              target={s.icon === "mail" || s.icon === "phone" ? "_self" : "_blank"}
              rel={s.icon === "mail" || s.icon === "phone" ? undefined : "noopener noreferrer"}
              className={cn(
                "w-10 h-10 rounded-2xl border border-white/20 dark:border-white/10 bg-white/5 dark:bg-white/5 flex items-center justify-center text-slate-300 dark:text-slate-400",
                "hover:text-white dark:hover:text-white hover:border-accent-500/60 dark:hover:border-accent-500/60",
                "hover:bg-white/10 dark:hover:bg-white/10 hover:scale-110 transition-all duration-300 group"
              )}
              aria-label={s.label}
            >
              <Icon className="w-5 h-5" />
            </a>
          );
        })}
      </motion.div>
      {/* Right: avatar + 3D canvas stack */}
      <div className="lg:col-span-5 order-1 lg:order-2 w-full lg:w-full mx-auto lg:mx-0 flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7, type: "spring", damping: 18, stiffness: 200 }}
          className="w-full max-w-xs relative"
        >
          <ImageWithFallback
            name="rizwan"
            label="Rizwan Qureshi"
            className="rounded-3xl shadow-[0_0_60px_rgba(139,92,246,0.25)] dark:shadow-[0_0_80px_rgba(139,92,246,0.35)] border border-white/10 dark:border-white/5"
            ratio="1/1"
          />
          <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-accent-500/20 dark:bg-accent-500/10 backdrop-blur-md border border-accent-500/20 flex items-center justify-center animate-pulse">
            <Sparkles className="w-8 h-8 text-accent-400" />
          </div>
        </motion.div>
        <HeroCanvas />
      </div>
    </section>
  );
}
