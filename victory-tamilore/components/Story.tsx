"use client";

import { motion } from "framer-motion";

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

export default function Story() {
  return (
    <section id="story" className="bg-cream py-[110px]">
      <div className="max-w-[1080px] mx-auto px-7 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        <RevealItem className="order-2 md:order-1">
          <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium">
            Our Story
          </div>
          <h2 className="font-serif text-[2.4rem] text-moss font-medium mt-2.5 mb-5">
            A love worth the wait
          </h2>
          <p className="text-[1.02rem] leading-[1.85] text-ink/85 font-light">
            What began as a quiet conversation at a mutual friend&apos;s gathering
            became years of laughter, partnership, and quiet certainty. Victory
            and Tamilore invite you to witness the next chapter — the one
            they&apos;ve been writing toward all along.
          </p>
          <p className="text-[1.02rem] leading-[1.85] text-ink/85 font-light mt-4.5">
            Your presence, your prayers, and your blessings mean more to us
            than any gift ever could. We can&apos;t wait to celebrate this day
            surrounded by the people who shaped our story.
          </p>
        </RevealItem>

        <RevealItem delay={0.1} className="order-1 md:order-2">
          <div className="aspect-[4/5] rounded overflow-hidden relative shadow-[0_20px_50px_rgba(74,93,58,0.12)]">
            <video
              src="https://www.pexels.com/download/video/6308559/"
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </RevealItem>
      </div>
    </section>
  );
}