"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, Copy, CheckCircle2, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const { personal, socials } = portfolioData;

export function Contact() {
  const [copied, setCopied] = useState(false);

  const [message, setMessage] = useState("");
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;
    const url = channel === "email"
      ? `mailto:${personal.email}?subject=${encodeURIComponent("Portfolio inquiry")}&body=${encodeURIComponent(text)}`
      : `https://wa.me/${personal.phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
    window.open(url, channel === "email" ? "_self" : "_blank", "noopener,noreferrer");
  };
  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Get in Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-md mx-auto"
          >
            Open to full-time roles, freelance projects, and collaborations.
            Let's build something great together.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-500/10 dark:bg-accent-500/10 flex items-center justify-center text-accent-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Email
                  </p>
                  <button
                    onClick={handleCopyEmail}
                    className="mt-1 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 hover:text-accent-400 transition-colors"
                  >
                    {personal.email}
                    {copied ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-50" />
                    )}
                  </button>
                  <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                    Click to copy (or click above to open mail client)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-500/10 dark:bg-accent-500/10 flex items-center justify-center text-accent-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Phone
                  </p>
                  <a
                    href={`tel:${personal.phone}`}
                    className="mt-1 text-sm text-accent-400 hover:underline"
                  >
                    {personal.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-500/10 dark:bg-accent-500/10 flex items-center justify-center text-accent-400 shrink-0">
                  <span className="text-[16px]">📍</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Location
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {personal.location}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/20 dark:border-white/10">
                <p className="text-sm font-medium text-slate-900 dark:text-white mb-3">
                  Connect
                </p>
                <div className="flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target={s.icon === "mail" || s.icon === "phone" ? "_self" : "_blank"}
                      rel={s.icon === "mail" || s.icon === "phone" ? undefined : "noopener noreferrer"}
                      className={cn(
                        "w-10 h-10 rounded-xl border border-white/20 dark:border-white/10 bg-white/5 dark:bg-white/5 flex items-center justify-center text-slate-300 dark:text-slate-400",
                        "hover:text-accent-400 dark:hover:text-accent-400 hover:border-accent-500/60 dark:hover:border-accent-500/60 transition-all"
                      )}
                      aria-label={s.label}
                    >
                      {s.icon === "github" && <Github className="w-4.5 h-4.5" />}
                      {s.icon === "linkedin" && <Linkedin className="w-4.5 h-4.5" />}
                      {s.icon === "mail" && <Mail className="w-4.5 h-4.5" />}
                      {s.icon === "phone" && <Phone className="w-4.5 h-4.5" />}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mini "send" form (mailto fallback) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
              Send a Message
            </h3>
            <form onSubmit={sendMessage} className="space-y-4">
              <div>
                <label htmlFor="contact-message" className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Your message</label>
                <textarea id="contact-message" required value={message} onChange={(e) => setMessage(e.target.value)} rows={6} className="w-full resize-y rounded-lg border border-slate-200 bg-white/70 px-4 py-3 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" placeholder="Tell me about your project or idea..." />
              </div>
              <div>
                <label htmlFor="contact-channel" className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Send this message via</label>
                <select id="contact-channel" value={channel} onChange={(e) => setChannel(e.target.value as "email" | "whatsapp")} className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500 dark:border-white/10 dark:bg-obsidian-900 dark:text-white">
                  <option value="email">Email</option>
                  <option value="whatsapp">WhatsApp</option>
                </select>
              </div>
              <Button type="submit" variant="accent" className="flex w-full items-center justify-center">
                {channel === "email" ? <Mail className="mr-2 h-4 w-4" /> : <MessageCircle className="mr-2 h-4 w-4" />}
                Continue with {channel === "email" ? "Email" : "WhatsApp"}
              </Button>
            </form>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">Your chosen app opens with the message filled in so you can review and send it.</p>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/20 dark:border-white/10 pt-10 pb-8 text-center">
        <p className="text-xs text-slate-500 dark:text-slate-500">
          {new Date().getFullYear()} Rizwan Qureshi. Built with Next.js, Tailwind,
          Framer Motion &amp; React Three Fiber.{" "}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-400 hover:underline"
          >
            Download Resume
          </a>
        </p>
      </footer>
    </section>
  );
}
