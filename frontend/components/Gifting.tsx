"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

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
    title: "Event colours",
    desc: "Dress in our blush and sage palette to celebrate with us in style.",
    price: "",
    cta: "See colour guide",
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

type PreferredGift = {
  title: string;
  image: string;
  note?: string;
};

const preferredGifts: PreferredGift[] = [
  {
    title: "Stand Mixer",
    image:
      "https://plus.unsplash.com/premium_photo-1718186096304-e8a0be862bc7?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c3RhbmQlMjBtaXhlcnxlbnwwfHwwfHx8MA%3D%3D",
    note: "Kitchen essential",
  },
  {
    title: "Cookware Set",
    image:"https://images.unsplash.com/photo-1556910096-6f5e72db6803?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    note: "For our first kitchen",
  },
  {
    title: "Bedding Set",
    image:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&q=80",
    note: "Soft & neutral tones",
  },
  {
    title: "Dinnerware Set",
    image:
      "https://images.unsplash.com/photo-1551807306-4bcd16b92a41?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGxhdGVzfGVufDB8fDB8fHww",
    note: "For hosting family",
  },
  {
    title: "Home Decor Vase",
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500&q=80",
    note: "Something for the shelf",
  },
  {
    title: "Espresso Machine",
    image:
      "https://images.unsplash.com/photo-1608354580875-30bd4168b351?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGVzcHJlc3NvJTIwbWFjaGluZXxlbnwwfHwwfHx8MA%3D%3D",
    note: "For slow mornings",
  },
];

function AccountCopy() {
  const accountNumber = "0123456789";
  const bank = "Zenith Bank";
  const accountName = "Victory & Tamilore's Wedding Account";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard not available — fail silently
    }
  };

  return (
    <div className="max-w-[560px] mx-auto mt-13.5 text-center text-[0.85rem] text-ink/65 leading-[1.8]">
      For direct transfers
      <div className="mt-3.5 font-serif text-[1.05rem] text-blush tracking-wide">
        {accountName}
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="group inline-flex items-center gap-2.5 mt-3 px-5 py-2.5 border border-gold-soft rounded-sm bg-white hover:border-gold transition-colors"
      >
        <span className="font-serif text-[1.15rem] text-moss tracking-wide">
          {accountNumber}
        </span>
        <span className="text-[0.72rem] text-ink/50 tracking-wide">
          {bank}
        </span>
        <span className="ml-1 text-gold">
          {copied ? (
            <Check size={16} strokeWidth={2.4} />
          ) : (
            <Copy size={15} strokeWidth={2.2} className="opacity-70 group-hover:opacity-100" />
          )}
        </span>
      </button>
      <div
        className={`text-[0.7rem] tracking-[0.15em] uppercase mt-2 transition-opacity duration-300 ${
          copied ? "opacity-100 text-gold" : "opacity-0"
        }`}
      >
        Copied to clipboard
      </div>
    </div>
  );
}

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

        <RevealItem delay={0.15}>
          <div className="text-center mt-20 mb-10">
            <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium">
            
            </div>
            <h3 className="font-serif text-[1.7rem] text-moss font-medium mt-2">
              Preferred gifts
            </h3>
            <div className="w-[36px] h-px bg-gold mx-auto mt-3.5" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-[980px] mx-auto">
            {preferredGifts.map((g) => (
              <motion.div
                key={g.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gold-soft rounded-md overflow-hidden shadow-[0_4px_14px_rgba(74,93,58,0.06)] hover:shadow-[0_16px_32px_rgba(74,93,58,0.1)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={g.image}
                    alt={g.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 text-center">
                  <h4 className="text-[0.95rem] text-moss font-medium">{g.title}</h4>
                  {g.note && (
                    <p className="text-[0.75rem] text-ink/55 mt-1">{g.note}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </RevealItem>

        <RevealItem delay={0.2}>
          <AccountCopy />
        </RevealItem>
      </div>
    </section>
  );
}