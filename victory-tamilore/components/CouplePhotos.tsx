"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const photos = [
  { src: "/images/gallery-1.jpg", tall: true },
  { src: "/images/gallery-6.jpg", tall: false },
  { src: "/images/gallery-7.jpg", tall: false },
   { src: "/images/gallery-6.jpg", tall: false },
    { src: "/images/gallery-5.jpg", tall: false },
     { src: "/images/gallery-2.jpg", tall: false },
];

function RevealItem({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -0.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.3, 1.4] }}
    >
      {children}
    </motion.div>
  );
}

export default function CouplePhotos() {
  return (
    <section className="bg-cream py-[110px]">
      <div className="max-w-[1080px] mx-auto px-7">
        <RevealItem>
          <div className="text-center mb-16">
            <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium">
              The Couple
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.2rem)] text-moss font-medium mt-2.5">
              Victory &amp; Tamilore
            </h2>
            <div className="w-[46px] h-px bg-gold mx-auto mt-4.5" />
          </div>
        </RevealItem>

        <RevealItem delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-5 max-w-[920px] mx-auto">
            <div className="relative rounded overflow-hidden shadow-[0_20px_50px_rgba(74,93,58,0.15)] md:row-span-2 aspect-[4/5.2]">
              <Image
                src={photos[0].src}
                alt="Victory and Tamilore"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {photos.slice(1).map((p, i) => (
              <div
                key={i}
                className="relative rounded overflow-hidden shadow-[0_20px_50px_rgba(74,93,58,0.15)] aspect-[4/2.4]"
              >
                <Image
                  src={p.src}
                  alt="Victory and Tamilore"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
        </RevealItem>
      </div>
    </section>
  );
}