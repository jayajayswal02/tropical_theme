"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift, RotateCcw, Sparkles, Star } from "lucide-react";
import { SURPRISE_GIFTS } from "@/data/birthdayData";
import { HibiscusFlower } from "./TropicalDecor";
import { playMagicalChime } from "@/utils/magicAudio";

interface MultiGiftSurpriseSectionProps {
  birthdayName: string;
  mainGiftOpened: boolean;
  onUnlockMainGift: () => void;
  onGiftMilestone: () => void;
  muted: boolean;
}

export function MultiGiftSurpriseSection({
  birthdayName,
  mainGiftOpened,
  onUnlockMainGift,
  onGiftMilestone,
  muted,
}: MultiGiftSurpriseSectionProps) {
  const [openedIds, setOpenedIds] = useState<string[]>([]);

  const handleOpenBox = (id: string) => {
    if (openedIds.includes(id)) return;
    playMagicalChime("gift", muted);
    setOpenedIds((prev) => [...prev, id]);
    onGiftMilestone();

    void confetti({
      particleCount: 75,
      spread: 84,
      origin: { y: 0.65 },
      colors: ["#fde047", "#f25f5c", "#14b8a6", "#f77f00"],
    });
  };

  return (
    <section
      id="gifts"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full champagne-pill text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-emerald-950 mb-4">
            <Gift className="w-3.5 h-3.5 text-rose-600" />
            <span>Treasure Pavilion</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-tropical-gradient">
            Something Magical Is Waiting For You!
          </h2>
          <p className="mt-3 text-emerald-950/80 max-w-2xl mx-auto text-sm sm:text-base font-medium">
            Four handcrafted island gift parcels await on the shore—tap each one to
            untie its silk bow and reveal a hidden birthday reward for{" "}
            <span className="text-rose-600 font-bold">{birthdayName}</span>.
          </p>

          {!mainGiftOpened && (
            <button
              type="button"
              onClick={() => {
                playMagicalChime("gift", muted);
                onUnlockMainGift();
              }}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-950 text-amber-200 text-xs font-bold shadow-sm hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unlock Hero Gift Box Too</span>
            </button>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SURPRISE_GIFTS.map((gift, idx) => {
            const isOpen = openedIds.includes(gift.id);
            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative linen-surface rounded-[2rem] p-6 flex flex-col items-center text-center min-h-[350px] justify-between overflow-hidden"
              >
                <div className="absolute inset-2.5 rounded-[1.5rem] border border-amber-400/30 pointer-events-none" />
                <HibiscusFlower
                  className="absolute -top-3 -right-3 opacity-85"
                  variant={idx % 2 === 0 ? "coral" : "plumeria"}
                  size={34}
                />

                <span className="relative z-10 px-3 py-1 rounded-full bg-amber-100/90 border border-amber-300/70 text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-950">
                  {gift.tag}
                </span>

                <AnimatePresence mode="wait">
                  {!isOpen ? (
                    <motion.button
                      key="closed-box"
                      type="button"
                      onClick={() => handleOpenBox(gift.id)}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.12, rotate: 6 }}
                      whileHover={{ y: -6, scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="relative z-10 my-4 flex flex-col items-center gap-4 cursor-pointer focus:outline-none group"
                    >
                      <div className="relative w-32 h-32 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full bg-amber-300/35 blur-xl group-hover:bg-amber-300/60 transition-colors" />
                        <div
                          className={`absolute top-3 w-30 h-7 rounded-lg bg-gradient-to-r ${gift.boxGradient} border-2 border-amber-200/90 shadow-md z-10 group-hover:-translate-y-1.5 transition-transform`}
                        >
                          <div className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-b ${gift.ribbonGradient}`} />
                        </div>
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 flex items-center gap-0.5 z-20">
                          <span className={`w-6 h-4 rounded-full bg-gradient-to-br ${gift.ribbonGradient} border border-white/80 -rotate-18`} />
                          <span className="w-3.5 h-3.5 rounded-full bg-amber-100 border border-amber-400 z-10" />
                          <span className={`w-6 h-4 rounded-full bg-gradient-to-bl ${gift.ribbonGradient} border border-white/80 rotate-18`} />
                        </div>
                        <div
                          className={`relative mt-7 w-26 h-22 rounded-xl bg-gradient-to-br ${gift.boxGradient} border-2 border-amber-200/85 shadow-[0_14px_26px_rgba(214,40,57,0.22)] overflow-hidden`}
                        >
                          <div className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-b ${gift.ribbonGradient}`} />
                          <div className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 bg-gradient-to-r ${gift.ribbonGradient} opacity-90`} />
                        </div>
                      </div>

                      <div>
                        <h3 className="font-serif text-xl font-bold text-emerald-950">
                          {gift.title}
                        </h3>
                        <span className="mt-1 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-rose-600">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          Tap to Unwrap
                        </span>
                      </div>
                    </motion.button>
                  ) : (
                    <motion.div
                      key="opened-box"
                      initial={{ opacity: 0, scale: 0.88, y: 14 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="relative z-10 my-2 flex flex-col items-center gap-3"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-white flex items-center justify-center shadow-[0_0_24px_rgba(252,191,73,0.65)]">
                        <Star className="w-6 h-6 fill-white" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-emerald-950">
                        {gift.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-950/85 font-medium leading-relaxed">
                        {gift.message}
                      </p>
                      <div className="w-full rounded-xl bg-amber-100/95 border border-amber-300 px-3 py-2 text-xs font-bold text-amber-950">
                        {gift.reward}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative z-10 text-[11px] font-extrabold uppercase tracking-wider text-teal-800/80">
                  {isOpen ? "Unlocked" : `Parcel 0${idx + 1}`}
                </div>
              </motion.div>
            );
          })}
        </div>

        {openedIds.length > 0 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setOpenedIds([])}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full champagne-pill text-emerald-950 text-xs sm:text-sm font-bold hover:bg-amber-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Re-wrap All Parcels ({openedIds.length}/{SURPRISE_GIFTS.length} opened)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
