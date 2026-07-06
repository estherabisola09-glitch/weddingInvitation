"use client";

import { useState } from "react";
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

type Message = { name: string; msg: string };

export default function Guestbook() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) return;
    setMessages((prev) => [{ name: name.trim(), msg: msg.trim() }, ...prev]);
    setName("");
    setMsg("");
  };

  return (
    <section className="bg-sage/20 py-[110px]">
      <div className="max-w-[1080px] mx-auto px-7">
        <RevealItem>
          <div className="text-center mb-16">
            <div className="text-[0.72rem] tracking-[0.32em] uppercase text-gold font-medium">
              Leave your blessing
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.2rem)] text-moss font-medium mt-2.5">
              Guestbook
            </h2>
            <div className="w-[46px] h-px bg-gold mx-auto mt-4.5" />
          </div>
        </RevealItem>

        <RevealItem delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="max-w-[620px] mx-auto mb-14 bg-white rounded-md p-7.5 border border-moss/10"
          >
            <div className="mb-4.5">
              <label className="block text-[0.7rem] tracking-[0.15em] uppercase text-blush mb-2">
                Your name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                required
                placeholder="Your name"
                className="w-full border-b border-sage bg-transparent py-2.5 px-0.5 text-[0.98rem] text-ink focus:outline-none focus:border-blush transition-colors"
              />
            </div>
            <div className="mb-3.5">
              <label className="block text-[0.7rem] tracking-[0.15em] uppercase text-blush mb-2">
                Your message
              </label>
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                required
                placeholder="Share a blessing or well-wish for the couple..."
                className="w-full border-b border-sage bg-transparent py-2.5 px-0.5 text-[0.98rem] text-ink focus:outline-none focus:border-blush transition-colors min-h-[90px]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 mt-2.5 bg-blush text-cream text-[0.78rem] tracking-[0.25em] uppercase rounded-sm transition-colors hover:bg-moss"
            >
              Post message
            </button>
          </form>
        </RevealItem>

        <RevealItem delay={0.2}>
          <div className="max-w-[680px] mx-auto flex flex-col gap-4.5">
            {messages.length === 0 ? (
              <div className="text-center opacity-55 text-[0.9rem] py-5">
                Be the first to leave a blessing for the couple.
              </div>
            ) : (
              messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-md py-5 px-6 border-l-[3px] border-gold shadow-[0_8px_24px_rgba(74,93,58,0.06)]"
                >
                  <div className="font-serif italic text-blush text-[1.1rem]">{m.name}</div>
                  <div className="text-[0.92rem] text-ink/80 mt-1.5 leading-[1.6]">{m.msg}</div>
                </motion.div>
              ))
            )}
          </div>
        </RevealItem>
      </div>
    </section>
  );
}