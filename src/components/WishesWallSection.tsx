"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, MessageCircleHeart, Plus, Sparkles } from "lucide-react";
import { SPECIAL_WISHES, WishCardItem } from "@/data/birthdayData";
import { HibiscusFlower } from "./TropicalDecor";
import { playMagicalChime } from "@/utils/magicAudio";

interface WishesWallSectionProps {
  birthdayName: string;
  muted: boolean;
}

const ACCENT_BORDER: Record<WishCardItem["accent"], string> = {
  coral: "border-rose-300/80",
  turquoise: "border-teal-400/75",
  gold: "border-amber-400/85",
};

export function WishesWallSection({ birthdayName, muted }: WishesWallSectionProps) {
  const [revealedCount, setRevealedCount] = useState(3);
  const [customWishes, setCustomWishes] = useState<WishCardItem[]>([]);
  const [authorInput, setAuthorInput] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [featuredWish, setFeaturedWish] = useState<WishCardItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const allWishes = [...customWishes, ...SPECIAL_WISHES.slice(0, revealedCount)];

  const handleRevealSpecialWish = () => {
    playMagicalChime("wish", muted);
    if (revealedCount < SPECIAL_WISHES.length) {
      const nextWish = SPECIAL_WISHES[revealedCount];
      setRevealedCount((prev) => prev + 1);
      setFeaturedWish(nextWish);
    } else {
      const randomWish = SPECIAL_WISHES[Math.floor(Math.random() * SPECIAL_WISHES.length)];
      setFeaturedWish(randomWish);
    }
    void confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.7 },
      colors: ["#fde047", "#f25f5c", "#14b8a6"],
    });
  };

  const handleAddWish = (e: FormEvent) => {
    e.preventDefault();
    const msg = messageInput.trim();
    if (!msg) return;
    playMagicalChime("envelope", muted);
    const newWish: WishCardItem = {
      id: `custom-${Date.now()}`,
      author: authorInput.trim() || "A Loving Guest",
      relation: "Personal Island Postcard",
      message: msg,
      accent: customWishes.length % 2 === 0 ? "coral" : "turquoise",
    };
    setCustomWishes((prev) => [newWish, ...prev]);
    setAuthorInput("");
    setMessageInput("");
  };

  return (
    <section
      id="wishes"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full champagne-pill text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-emerald-950 mb-4">
            <MessageCircleHeart className="w-3.5 h-3.5 text-rose-600" />
            <span>Postcards From Paradise</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-tropical-gradient">
            Heartfelt Wishes for {birthdayName}
          </h2>
          <p className="mt-3 text-emerald-950/80 max-w-xl mx-auto text-sm sm:text-base font-medium">
            Reveal special handwritten wishes or pin your own birthday postcard to
            the island wall.
          </p>

          <div className="mt-6">
            <motion.button
              type="button"
              onClick={handleRevealSpecialWish}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-extrabold text-sm sm:text-base text-white bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 shadow-[0_12px_34px_rgba(214,40,57,0.36)] cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-amber-100" />
              <span>REVEAL A SPECIAL WISH</span>
            </motion.button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {featuredWish && (
            <motion.div
              key={featuredWish.id + revealedCount}
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mx-auto mb-10 rounded-[2rem] p-6 sm:p-8 linen-surface border-2 border-amber-400 shadow-[0_22px_54px_rgba(247,127,0,0.18)] text-center relative"
            >
              <HibiscusFlower className="absolute -top-4 -left-4" variant="coral" size={40} />
              <HibiscusFlower className="absolute -bottom-4 -right-4" variant="plumeria" size={40} />
              <p className="font-script text-3xl sm:text-4xl text-rose-600">
                {featuredWish.author}
              </p>
              <p className="mt-2 text-base sm:text-lg text-emerald-950 font-medium leading-relaxed">
                &ldquo;{featuredWish.message}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allWishes.map((wish, idx) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className={`relative linen-surface rounded-3xl p-6 border-2 ${ACCENT_BORDER[wish.accent]}`}
            >
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 3 + idx * 0.4, repeat: Infinity }}
                className="absolute top-4 right-4 text-rose-500"
              >
                <Heart className="w-5 h-5 fill-rose-400/70" />
              </motion.div>

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-teal-800">
                {wish.relation}
              </span>
              <h3 className="font-script text-3xl text-rose-600 mt-1">
                {wish.author}
              </h3>
              <p className="mt-2 text-sm text-emerald-950/85 font-medium leading-relaxed">
                {wish.message}
              </p>
            </motion.div>
          ))}
        </div>

        <form
          onSubmit={handleAddWish}
          className="mt-12 max-w-2xl mx-auto linen-surface rounded-3xl p-5 sm:p-7"
        >
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-emerald-950 text-center mb-4">
            Pin Your Own Birthday Postcard
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={authorInput}
              onChange={(e) => setAuthorInput(e.target.value)}
              placeholder="Your Name"
              maxLength={32}
              className="sm:w-1/3 rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-sm text-emerald-950 font-medium focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={`Write a birthday wish for ${birthdayName}...`}
              maxLength={180}
              className="flex-1 rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-sm text-emerald-950 font-medium focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-950 hover:bg-emerald-800 text-amber-100 text-sm font-bold shadow-sm cursor-pointer shrink-0 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Pin Wish</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
