"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function EnvelopeIntro({ onOpen }: { onOpen: () => void }) {
  const [opened, setOpened] = useState(false);

  const handleClick = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(onOpen, 1900);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        animate={{ opacity: opened ? 0 : 1 }}
        transition={{ duration: 1, delay: opened ? 1.5 : 0 }}
        style={{ pointerEvents: opened ? "none" : "auto" }}
      >
        {/* Photo backdrop — same flat-lay palette as the card/envelope shapes below,
            so it reads as one surface instead of a separate background image */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.08, opacity: 0.9 }}
          animate={{
            scale: opened ? 1.18 : 1.08,
            opacity: opened ? 0.35 : 0.9,
          }}
          transition={{ duration: opened ? 1.9 : 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Image
            src="/images/envelope-flatlay.jpg"
            alt=""
            fill
            priority
            className="object-cover"
          />
          {/* soft cream/blush wash so the card + type stay legible over the photo */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg, rgba(245,230,195,0.72) 0%, rgba(239,217,184,0.6) 45%, rgba(232,180,184,0.55) 100%)",
            }}
          />
        </motion.div>

        <div
          onClick={handleClick}
          className="relative z-[1] w-[min(380px,84vw)] h-[min(480px,64vh)] cursor-pointer"
          style={{ perspective: 1200 }}
        >
          {/* Letter */}
          <motion.div
            className="absolute left-[6%] right-[6%] bottom-[6%] h-[88%] bg-cream border border-gold rounded-sm shadow-2xl z-[3] flex flex-col items-center justify-center text-center px-6 py-7 overflow-hidden"
            animate={{ y: opened ? "-46%" : "8%" }}
            transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1], delay: 0.55 }}
          >
            {/* inner gold frame, echoes the card border in the reference photo */}
            <div className="absolute inset-3 border border-gold/40 pointer-events-none" />

            <motion.div
              className="text-[0.62rem] tracking-[0.35em] uppercase text-gold"
              animate={
                opened
                  ? { opacity: 1, y: [16, -6, 3, -2, 0], rotate: [0, -5, 4, -2, 0] }
                  : { opacity: 0, y: 10, rotate: 0 }
              }
              transition={{ duration: 0.9, delay: 1.5, ease: "easeOut" }}
            >
              {/* Together with their families */}
            </motion.div>

            <motion.div
              className="font-serif italic text-[clamp(1.5rem,6.5vw,2rem)] text-blush mt-4"
              animate={
                opened
                  ? { opacity: 1, y: [18, -8, 4, -2, 0], rotate: [0, 5, -4, 2, 0] }
                  : { opacity: 0, y: 10, rotate: 0 }
              }
              transition={{ duration: 0.9, delay: 1.8, ease: "easeOut" }}
            >
              We&apos;ve decided on forever
            </motion.div>

            <motion.div
              className="font-serif font-medium text-[clamp(1.8rem,8vw,2.4rem)] text-moss mt-3"
              animate={
                opened
                  ? { opacity: 1, y: [20, -10, 5, -2, 0], scale: [0.9, 1.06, 0.98, 1], rotate: [0, -4, 3, -1, 0] }
                  : { opacity: 0, y: 10, scale: 1, rotate: 0 }
              }
              transition={{ duration: 1, delay: 2.1, ease: "easeOut" }}
            >
              Victory &amp; Tamilore
            </motion.div>

            <motion.div
              className="w-8 h-px bg-gold mt-4"
              animate={{ opacity: opened ? 1 : 0, scaleX: opened ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 2.3 }}
            />

            <motion.div
              className="mt-5 text-[0.6rem] tracking-[0.25em] uppercase text-moss/70"
              animate={
                opened
                  ? { opacity: 1, y: [10, -4, 2, 0], rotate: [0, -3, 2, 0] }
                  : { opacity: 0, y: 0, rotate: 0 }
              }
              transition={{ duration: 0.7, delay: 2.6, ease: "easeOut" }}
            >
              Tap to open
            </motion.div>
          </motion.div>

          {/* Envelope pocket - cream/blush like the card stock in the photo */}
          <div
            className="absolute left-0 right-0 bottom-0 h-[62%] rounded-t rounded-b-lg shadow-2xl z-[2] overflow-hidden"
            style={{ background: "linear-gradient(160deg, #FBF3E4, #F5E6C3 55%, #EAD3B0)" }}
          />

          {/* Gold ribbon diagonal across the envelope, echoing the photo's ribbon */}
          <div
            className="absolute left-0 right-0 bottom-[10%] h-[46px] z-[2] opacity-90"
            style={{
              background: "linear-gradient(90deg, transparent, #C6A45C 20%, #E4D2A6 50%, #C6A45C 80%, transparent)",
              transform: "rotate(-3deg) scaleX(1.08)",
            }}
          />

          {/* Top flap ("V") — sits above the letter while closed, then flips back
              and drops behind it so it stops covering the words once opened */}
          <motion.div
            className="absolute left-0 right-0 top-0 h-1/2 origin-top"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              background: "linear-gradient(160deg, #F0DCB8, #E8B4B8)",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
              zIndex: opened ? 0 : 4,
            }}
            animate={{ rotateX: opened ? 180 : 0 }}
            transition={{ duration: 0.9, ease: [0.6, -0.15, 0.2, 1.2] }}
          >
            {/* Floral-inspired seal, replacing the plain wax circle */}
            <motion.div
              className="absolute top-[18%] left-1/2 w-[58px] h-[58px] rounded-full flex items-center justify-center shadow-lg"
              style={{
                background: "radial-gradient(circle at 35% 30%, #F0C9C9, #D4899A 60%, #C6A45C 100%)",
                boxShadow: "0 6px 14px rgba(0,0,0,0.25), inset 0 0 0 2px rgba(255,255,255,0.4)",
              }}
              initial={{ x: "-50%", y: "-50%" }}
              animate={{
                opacity: opened ? 0 : 1,
                scale: opened ? 0.4 : 1,
                x: "-50%",
                y: "-50%",
              }}
              transition={{ duration: 0.4 }}
            >
              <span className="font-serif italic text-cream text-sm">V&amp;T</span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}