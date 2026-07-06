"use client";

import { motion } from "framer-motion";
import Image from "next/image";

function RevealItem({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30, rotate: -0.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.3, 1.4] }}
    >
      {children}
    </motion.div>
  );
}

type Tile = { src: string; caption: string; big?: boolean; wide?: boolean };

const tiles: Tile[] = [
  { src: "/images/gallery-1.jpg", caption: "Engagement shoot", big: true },
  { src: "/images/gallery-2.jpg", caption: "Proposal day" },
  { src: "/images/gallery-3.jpg", caption: "Pre-wedding" },
  { src: "/images/gallery-4.jpg", caption: "Family", wide: true },
  { src: "/images/gallery-5.jpg", caption: "Traditional intro" },
  { src: "/images/gallery-6.jpg", caption: "First trip" },
  { src: "/images/gallery-7.jpg", caption: "Behind the scenes" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-moss text-cream py-[110px]">
      <div className="max-w-[1080px] mx-auto px-7">
        <RevealItem>
          <div className="text-center mb-16">
            <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold-soft font-medium">
              Memories
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.2rem)] text-cream font-medium mt-2.5">
              Our gallery
            </h2>
            <div className="w-[46px] h-px bg-gold-soft mx-auto mt-4.5" />
          </div>
        </RevealItem>

        <RevealItem delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] gap-3.5">
            {tiles.map((t, i) => (
              <div
                key={i}
                className={
                  "relative rounded-sm overflow-hidden border border-gold-soft/25 " +
                  (t.big ? "col-span-2 row-span-2 " : "") +
                  (t.wide ? "col-span-2 " : "")
                }
              >
                <Image
                  src={t.src}
                  alt={t.caption}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-gold-soft text-[0.6rem] tracking-[0.15em] uppercase px-2.5 pt-3.5 pb-2">
                  {t.caption}
                </div>
              </div>
            ))}
          </div>
        </RevealItem>
      </div>
    </section>
  );
}