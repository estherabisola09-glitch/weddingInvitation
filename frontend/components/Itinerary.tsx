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

type ItinRow = { time: string; title: string; detail: string };
type ItinDay = { tag: string; date: string; rows: ItinRow[] };

const days: ItinDay[] = [
  {
    tag: "Day One",
    date: "Friday, 20 November 2026",
    rows: [
      {
        time: "12:00pm",
        title: "Guest Arrival",
        detail: "Doors open at The Grand Atrium. Light refreshments served.",
      },
      {
        time: "1:00pm",
        title: "Traditional Engagement Ceremony",
        detail: "Bride price presentation, family introductions, and traditional rites.",
      },
      {
        time: "3:00pm",
        title: "Cultural Dance & Music",
        detail: "Live cultural performances followed by open dancing.",
      },
      {
        time: "4:30pm",
        title: "Reception Close",
        detail: "Photos with the couple and send-off.",
      },
    ],
  },
  {
    tag: "Day Two",
    date: "Saturday, 21 November 2026",
    rows: [
      {
        time: "9:00am",
        title: "Guest Seating",
        detail: "Please be seated at St. Augustine's Cathedral by 9:30am.",
      },
      {
        time: "10:00am",
        title: "White Wedding Ceremony",
        detail: "Exchange of vows, rings, and the church blessing.",
      },
      {
        time: "12:30pm",
        title: "Couple's Photo Session",
        detail: "Private portraits with immediate family at the cathedral gardens.",
      },
      {
        time: "2:00pm",
        title: "Reception Begins",
        detail: "Grand entrance, toasts, dinner service at The Pearl Ballroom.",
      },
      {
        time: "4:00pm",
        title: "First Dance & Cake Cutting",
        detail: "Followed by an evening of dancing and celebration.",
      },
      {
        time: "8:00pm",
        title: "Send-Off",
        detail: "Couple's grand exit. Thank you for celebrating with us.",
      },
    ],
  },
];

export default function Itinerary() {
  return (
    <section id="itinerary" className="bg-gradient-to-b from-white to-cream py-[110px]">
      <div className="max-w-[1080px] mx-auto px-7">
        <RevealItem>
          <div className="text-center mb-16">
            <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium">
              Save These Moments
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.2rem)] text-moss font-medium mt-2.5">
              Wedding Itinerary
            </h2>
            <div className="w-[46px] h-px bg-gold mx-auto mt-4.5" />
          </div>
        </RevealItem>

        {days.map((day, di) => (
          <RevealItem key={day.tag} delay={di * 0.1} className="max-w-[760px] mx-auto mb-16 last:mb-0">
            <div className="flex items-baseline gap-4 mb-7 border-b border-gold-soft pb-3.5">
              <div className="font-serif italic text-[1.8rem] text-blush">{day.tag}</div>
              <div className="text-[0.78rem] tracking-[0.15em] uppercase text-ink/55">
                {day.date}
              </div>
            </div>

            {day.rows.map((row, ri) => (
              <div
                key={ri}
                className="grid grid-cols-[70px_1fr] md:grid-cols-[90px_1fr] gap-4.5 py-4 border-b border-dashed border-blush/12 last:border-b-0"
              >
                <div className="font-serif font-semibold text-gold text-[1.05rem]">
                  {row.time}
                </div>
                <div>
                  <h4 className="text-[1.15rem] text-moss font-medium">{row.title}</h4>
                  <p className="text-[0.85rem] text-ink/65 mt-1 leading-[1.6]">{row.detail}</p>
                </div>
              </div>
            ))}
          </RevealItem>
        ))}
      </div>
    </section>
  );
}