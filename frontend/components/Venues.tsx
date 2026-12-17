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

type Venue = {
  label: string;
  name: string;
  address: string;
};

// Real venues in Asaba, Delta State — verify phone/booking details before publishing.
const venues: Venue[] = [
  {
    label: "Day One - Welcome Dinner",
    name: "Best Western Plus Elomaz Hotel",
    address: "Plot 22 A/B-27 Core Area, DBS Road, GRA, Asaba, Delta State, Nigeria",
  },
  {
    label: "Day Two - Ceremony",
    name: "St. Joseph Pro-Cathedral, Asaba",
    address: "Oshimili South LGA, Asaba, Delta State, Nigeria",
  },
  {
    label: "Day Two - Reception",
    name: "Orchid Hotels & Event Center",
    address: "Asaba, Delta State, Nigeria",
  },
];

// Google's no-API-key embed just needs a URL-encoded query — building it from
// the address in one place avoids the mapQuery/directionsQuery drift that was
// causing the broken iframe before.
function mapEmbedSrc(address: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

function directionsHref(address: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

export default function Venues() {
  return (
    <section id="venues" className="bg-white py-[110px]">
      <div className="max-w-[1080px] mx-auto px-7">
        <RevealItem>
          <div className="text-center mb-16">
            <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium">
              Where to Find Us
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.2rem)] text-moss font-medium mt-2.5">
              Venue Locations
            </h2>
            <div className="w-[46px] h-px bg-gold mx-auto mt-4.5" />
          </div>
        </RevealItem>

        {venues.map((v, i) => (
          <RevealItem
            key={v.name}
            delay={i * 0.1}
            className="max-w-[880px] mx-auto mb-12 last:mb-0 grid grid-cols-1 md:grid-cols-2 border border-gold-soft rounded-lg overflow-hidden shadow-[0_16px_40px_rgba(74,93,58,0.08)]"
          >
            <div className="order-2 md:order-1 p-8 flex flex-col justify-center">
              <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium mb-2">
                {v.label}
              </div>
              <h3 className="font-serif text-[1.5rem] text-moss font-medium">{v.name}</h3>
              <div className="text-[0.88rem] text-ink/70 mt-2.5 leading-[1.6]">
                {v.address}
              </div>
              <a
                target="_blank"
                rel="noopener"
                href={directionsHref(v.address)}
                className="inline-block mt-4.5 self-start px-6.5 py-2.5 border border-blush text-blush text-[0.7rem] tracking-[0.2em] uppercase rounded-sm transition-colors hover:bg-blush hover:text-cream"
              >
                Get Directions
              </a>
            </div>
            <div className="order-1 md:order-2 min-h-[240px] bg-moss-soft/20">
              <iframe
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={mapEmbedSrc(v.address)}
                className="w-full h-full min-h-[240px] border-0 block"
              />
            </div>
          </RevealItem>
        ))}
      </div>
    </section>
  );
}