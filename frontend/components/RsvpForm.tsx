"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";

type RsvpData = {
  name: string;
  guests: string;
  attending: "yes" | "no";
  note: string;
};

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

export default function RsvpForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RsvpData>({
    defaultValues: { attending: "yes" },
  });

  const onSubmit = (data: RsvpData) => {
    console.log("RSVP submitted:", data);
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="bg-cream py-[110px]">
      <div className="max-w-[1080px] mx-auto px-7">
        <RevealItem>
          <div className="text-center mb-16">
            <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium">
              Kindly respond
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.2rem)] text-moss font-medium mt-2.5">
              RSVP
            </h2>
            <div className="w-[46px] h-px bg-gold mx-auto mt-4.5" />
          </div>
        </RevealItem>

        <RevealItem delay={0.1}>
          <div className="max-w-[560px] mx-auto bg-white border border-gold-soft rounded-md p-9 md:p-14 shadow-[0_30px_70px_rgba(74,93,58,0.1)]">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-5.5">
                    <label className="block text-[0.7rem] tracking-[0.15em] uppercase text-blush mb-2">
                      Full name
                    </label>
                    <input
                      {...register("name", { required: true })}
                      type="text"
                      placeholder="e.g. Chioma Okafor"
                      className="w-full border-b border-sage bg-transparent py-2.5 px-0.5 text-[0.98rem] text-ink focus:outline-none focus:border-blush transition-colors"
                    />
                    {errors.name && (
                      <p className="text-[0.75rem] text-red-500 mt-1">Please enter your name.</p>
                    )}
                  </div>

                  <div className="mb-5.5">
                    <label className="block text-[0.7rem] tracking-[0.15em] uppercase text-blush mb-2">
                      Number of guests
                    </label>
                    <select
                      {...register("guests")}
                      className="w-full border-b border-sage bg-transparent py-2.5 px-0.5 text-[0.98rem] text-ink focus:outline-none focus:border-blush transition-colors"
                    >
                      <option>Just me</option>
                      <option>Myself and family</option>
                      <option>Myself and 2 guests</option>
                    </select>
                  </div>

                  <div className="mb-5.5">
                    <label className="block text-[0.7rem] tracking-[0.15em] uppercase text-blush mb-2">
                      Will you be attending?
                    </label>
                    <div className="flex gap-5.5">
                      <label className="flex items-center gap-2 text-[0.9rem] text-ink font-light">
                        <input type="radio" value="yes" {...register("attending")} defaultChecked />
                        Joyfully accept
                      </label>
                      <label className="flex items-center gap-2 text-[0.9rem] text-ink font-light">
                        <input type="radio" value="no" {...register("attending")} />
                        Unavoidably absent
                      </label>
                    </div>
                  </div>

                  <div className="mb-5.5">
                    <label className="block text-[0.7rem] tracking-[0.15em] uppercase text-blush mb-2">
                      A note for the couple (optional)
                    </label>
                    <textarea
                      {...register("note")}
                      placeholder="Leave a wish, prayer, or message..."
                      className="w-full border-b border-sage bg-transparent py-2.5 px-0.5 text-[0.98rem] text-ink focus:outline-none focus:border-blush transition-colors min-h-[70px]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 mt-2.5 bg-blush text-cream text-[0.78rem] tracking-[0.25em] uppercase rounded-sm transition-colors hover:bg-moss"
                  >
                    Send RSVP
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-5"
                >
                  <div className="font-serif italic text-[1.6rem] text-blush">Thank you!</div>
                  <p className="mt-2.5 text-[0.9rem] opacity-75">
                    Your response has been recorded. We can&apos;t wait to celebrate with you.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </RevealItem>
      </div>
    </section>
  );
}