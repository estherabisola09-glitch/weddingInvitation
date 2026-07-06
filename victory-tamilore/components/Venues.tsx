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
  mapQuery: string;
  directionsQuery: string;
};

const venues: Venue[] = [
  {
    label: "Day One",
    name: "The Grand Atrium",
    address: "12 Adeola Odeku Street, Victoria Island, Lagos",
    mapQuery: "Victoria%20Island%2C%20Lagos",
    directionsQuery: "The+Grand+Atrium+Victoria+Island+Lagos",
  },
  {
    label: "Day Two - Ceremony",
    name: "St. Augustine's Cathedral",
    address: "4 Awolowo Road, Ikoyi, Lagos",
    mapQuery: "Ikoyi%2C%20Lagos",
    directionsQuery: "St+Augustine%27s+Cathedral+Ikoyi+Lagos",
  },
  {
    label: "Day Two - Reception",
    name: "The Pearl Ballroom, Eko Hotel",
    address: "Plot 1415 Adetokunbo Ademola Street, Victoria Island, Lagos",
    mapQuery: "Eko%20Hotel%2C%20Victoria%20Island%2C%20Lagos",
    directionsQuery: "Eko+Hotel+Victoria+Island+Lagos",
  },
];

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
              <a>
                target="_blank"
                rel="noopener"
                href={"https://www.google.com/maps/dir/?api=1&destination=" + v.directionsQuery}
                className="inline-block mt-4.5 self-start px-6.5 py-2.5 border border-blush text-blush text-[0.7rem] tracking-[0.2em] uppercase rounded-sm transition-colors hover:bg-blush hover:text-cream"
              
                Get Directions
              </a>
            </div>
            <div className="order-1 md:order-2 min-h-[240px] bg-moss-soft/20">
              <iframe
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={"https://maps.google.com/maps?q=" + v.mapQuery + "&t=&z=14&ie=UTF8&iwloc=&output=embed"}
                className="w-full h-full min-h-[240px] border-0 block"
              />
            </div>
          </RevealItem>
        ))}
      </div>
    </section>
  );
}