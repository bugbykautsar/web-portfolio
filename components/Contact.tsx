"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Mail, MessageCircle, Send } from "lucide-react";
import WordReveal from "./WordReveal";
import Card from "./Card";
import { EMAIL, WHATSAPP } from "../lib/data";
import { btnPrimary, btnGhost, press } from "../lib/styles";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Proyek baru dari ${form.name}`);
    const text = encodeURIComponent(
      `${form.message}\n\nNama: ${form.name}\nEmail: ${form.email}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${text}`;
    setSent(true);
  };

  const field =
    "w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--field)] px-4 py-3 text-[15px] text-[color:var(--ink)] placeholder:text-[color:var(--muted)]/70 transition-colors hover:border-[color:var(--muted)] focus:border-[color:var(--link)] focus:outline-none focus:ring-2 focus:ring-[color:var(--link)]/25";

  return (
    <section id="kontak" className="mx-auto max-w-6xl px-6 py-24">
      <Card className="grid gap-12 p-8 sm:p-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <WordReveal
            text="Punya proyek? Mari bicara."
            className="text-3xl font-bold text-[color:var(--ink)] sm:text-4xl"
          />
          <p className="mt-5 leading-relaxed text-[color:var(--muted)]">
            Ceritakan kebutuhanmu. Saya biasanya membalas dalam 24 jam.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <motion.a {...press} href={`mailto:${EMAIL}`} className={btnGhost}>
              <Mail size={16} /> {EMAIL}
            </motion.a>
            <motion.a
              {...press}
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className={btnGhost}
            >
              <MessageCircle size={16} /> Chat via WhatsApp
            </motion.a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 md:col-span-3">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-[color:var(--ink)]"
              >
                Nama
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Nama lengkap"
                className={field}
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[color:var(--ink)]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="kamu@email.com"
                className={field}
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-[color:var(--ink)]"
            >
              Detail proyek
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Apa yang ingin dibangun, target waktu, dan anggaran."
              className={`${field} resize-none`}
            />
          </div>
          <motion.button
            {...press}
            type="submit"
            className={`${btnPrimary} w-full sm:w-auto`}
          >
            <Send size={16} /> Kirim pesan
          </motion.button>
          {sent && (
            <p role="status" className="text-sm text-[color:var(--link)]">
              Aplikasi email dibuka. Kirim pesannya dari sana.
            </p>
          )}
        </form>
      </Card>
    </section>
  );
}
