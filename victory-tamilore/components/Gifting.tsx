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

type GiftCard = {
  icon: string;
  title: string;
  desc: string;
  price: string;
  cta: string;
};

const cards: GiftCard[] = [
  {
    icon: "A",
    title: "Aso-ebi fabric",
    desc: "Reserve your blush or sage aso-ebi set ahead of the celebration.",
    price: "\u20A645,000",
    cta: "Reserve yours",
  },
  {
    icon: "G",
    title: "Gift the couple",
    desc: "Help us start our home together with a token of your love.",
    price: "Any amount",
    cta: "Send a gift",
  },
  {
    icon: "M",
    title: "Memory keepsake",
    desc: "Upload your photos from the day into our shared digital memory book.",
    price: "Free",
    cta: "Add photos",
  },
];

export default function Gifting() {
  return (
    <section id="gifts" className="bg-gradient-to-b from-cream to-white py-[110px]">
      <div className="max-w-[1080px] mx-auto px-7">
        <RevealItem>
          <div className="text-center mb-16">
            <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium">
              With love
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.2rem)] text-moss font-medium mt-2.5">
              Aso-ebi &amp; gifts
            </h2>
            <div className="w-[46px] h-px bg-gold mx-auto mt-4.5" />
          </div>
        </RevealItem>

        <RevealItem delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-[980px] mx-auto">
            {cards.map((c) => (
              <motion.div
                key={c.title}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gold-soft rounded-md p-8.5 text-center shadow-[0_4px_14px_rgba(74,93,58,0.06)] hover:shadow-[0_20px_40px_rgba(74,93,58,0.12)]"
              >
                <div className="w-[46px] h-[46px] mx-auto mb-4.5 rounded-full bg-sage/30 flex items-center justify-center text-blush font-serif italic text-[1.3rem]">
                  {c.icon}
                </div>
                <h3 className="text-[1.35rem] text-moss font-medium mb-2.5">{c.title}</h3>
                <p className="text-[0.88rem] text-ink/75 leading-[1.6] mb-5">{c.desc}</p>
                <div className="font-serif text-[1.5rem] text-gold font-semibold mb-4.5">
                  {c.price}
                </div>
                <a
                  href="#"
                  className="inline-block px-6.5 py-2.5 border border-blush text-blush text-[0.7rem] tracking-[0.2em] uppercase rounded-sm transition-colors hover:bg-blush hover:text-cream"
                >
                  {c.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </RevealItem>

        <RevealItem delay={0.2}>
          <div className="max-w-[560px] mx-auto mt-13.5 text-center text-[0.85rem] text-ink/65 leading-[1.8]">
            For direct transfers
            <div className="font-serif text-[1.15rem] text-blush tracking-wide mt-3.5">
              Victory &amp; Tamilore&apos;s Wedding Account — 0123456789, Zenith Bank
            </div>
          </div>
        </RevealItem>
      </div>
    </section>
  );
}