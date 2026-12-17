"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

function Navbar() {
  const links = [
    { label: "Our Story", href: "#story" },
    { label: "Itinerary", href: "#itinerary" },
    { label: "Venues", href: "#venues" },
    { label: "Gallery", href: "#gallery" },
    { label: "RSVP", href: "#rsvp" },
    { label: "Gifts", href: "#gifts" },
  ];

  return (
    <nav className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 md:px-12 py-6">
      <div className="font-serif italic text-cream text-lg">V&amp;T</div>
      <div className="hidden md:flex gap-8">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-[0.68rem] tracking-[0.2em] uppercase text-cream/90 hover:text-gold transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function Countdown() {
  const weddingDate = new Date("2026-11-21T10:00:00").getTime();
  const [time, setTime] = useState({ d: "00", h: "00", m: "00", s: "00" });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(weddingDate - Date.now(), 0);
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setTime({
        d: String(d).padStart(2, "0"),
        h: String(h).padStart(2, "0"),
        m: String(m).padStart(2, "0"),
        s: String(s).padStart(2, "0"),
      });
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [weddingDate]);

  const units = [
    { label: "Days", value: time.d },
    { label: "Hours", value: time.h },
    { label: "Mins", value: time.m },
    { label: "Secs", value: time.s },
  ];

  return (
    <div className="mt-11 flex gap-[clamp(18px,4vw,42px)] relative z-[1]">
      {units.map((u) => (
        <div key={u.label} className="text-center">
          <div className="font-serif text-[clamp(1.8rem,4vw,2.6rem)] text-cream font-semibold">
            {u.value}
          </div>
          <div className="text-[0.62rem] tracking-[0.2em] uppercase text-gold mt-1">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-[120px] pb-20 overflow-hidden">
      <Image
        src="/images/gallery-2.jpg"
        alt="Victory and Tamilore"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />

      <Navbar />

      <div className="eyebrow text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium relative z-[1]">
        Together with their families
      </div>

      <div className="w-px h-16 mx-auto mt-7 mb-7 bg-gradient-to-b from-gold to-transparent relative z-[1]" />

      <h1 className="font-serif font-medium text-[clamp(3rem,9vw,6.2rem)] leading-[1.05] text-cream relative z-[1]">
        Victory{" "}
        <em className="not-italic font-light text-gold text-[0.6em] mx-1">&amp;</em>{" "}
        Tamilore
      </h1>

      <div className="mt-6 text-[0.9rem] tracking-[0.3em] uppercase text-cream/90 relative z-[1]">
        Saturday <span className="text-gold mx-2.5">•</span> 21st November 2026{" "}
        <span className="text-gold mx-2.5">•</span> Lagos
      </div>

      <Countdown />

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[0.65rem] tracking-[0.25em] uppercase text-cream/70 flex flex-col items-center gap-2 z-[1]">
        Scroll
        <motion.div
          className="w-px h-7 bg-cream/70"
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "bottom" }}
        />
      </div>
    </section>
  );
}