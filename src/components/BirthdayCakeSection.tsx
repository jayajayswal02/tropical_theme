"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Flame, Heart, RotateCcw, Star, Utensils, Wind } from "lucide-react";
import { HibiscusFlower } from "./TropicalDecor";
import { playMagicalChime } from "@/utils/magicAudio";

interface BirthdayCakeSectionProps {
  birthdayName: string;
  onCakeMilestone: () => void;
  muted: boolean;
}

const CANDLES = [
  { id: 1, stripe: "from-amber-200 to-rose-500" },
  { id: 2, stripe: "from-teal-200 to-amber-400" },
  { id: 3, stripe: "from-rose-200 to-orange-400" },
  { id: 4, stripe: "from-amber-200 to-teal-500" },
  { id: 5, stripe: "from-orange-200 to-rose-500" },
];

const WISH_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: (i - 8.5) * 24,
  y: -85 - (i % 4) * 38,
  delay: (i % 5) * 0.06,
}));

export function BirthdayCakeSection({
  birthdayName,
  onCakeMilestone,
  muted,
}: BirthdayCakeSectionProps) {
  const [litMap, setLitMap] = useState<boolean[]>([true, true, true, true, true]);
  const [blowing, setBlowing] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [cutting, setCutting] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const anyLit = litMap.some(Boolean);
  const litCount = litMap.filter(Boolean).length;

  const toggleCandle = (index: number) => {
    playMagicalChime("envelope", muted);
    setLitMap((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const handleBlowCandles = () => {
    if (!anyLit || blowing) return;
    playMagicalChime("wish", muted);
    setBlowing(true);

    window.setTimeout(() => {
      setLitMap([false, false, false, false, false]);
      setBlowing(false);
      setWishMade(true);
      onCakeMilestone();

      const colors = ["#fde047", "#f25f5c", "#f77f00", "#14b8a6", "#ffffff"];
      void confetti({
        particleCount: 125,
        spread: 100,
        origin: { y: 0.6 },
        colors,
        ticks: 260,
      });
    }, prefersReducedMotion ? 160 : 650);
  };

  const handleLightAll = () => {
    playMagicalChime("envelope", muted);
    setLitMap([true, true, true, true, true]);
    setWishMade(false);
  };

  const handleCutCake = () => {
    if (cutting) return;
    if (cakeCut) {
      setCakeCut(false);
      return;
    }
    playMagicalChime("cake", muted);
    setCutting(true);
    window.setTimeout(() => {
      setCutting(false);
      setCakeCut(true);
      onCakeMilestone();
      void confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.65 },
        colors: ["#fde047", "#f25f5c", "#fffbeb"],
      });
    }, prefersReducedMotion ? 160 : 850);
  };

  return (
    <section
      id="cake"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full champagne-pill text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-emerald-950 mb-4">
            <Flame className="w-3.5 h-3.5 text-orange-500" />
            <span>Interactive Cake Ceremony</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-tropical-gradient">
            Light the Candles &amp; Make a Wish
          </h2>
          <p className="mt-3 text-emerald-950/80 max-w-xl mx-auto text-sm sm:text-base font-medium">
            Click individual beeswax candles to toggle them, blow them out for a
            wish burst, and slice the first piece!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative mt-10 sm:mt-14 linen-surface rounded-[2.5rem] px-4 py-12 sm:p-14 overflow-hidden"
        >
          <div className="absolute inset-3 rounded-[2rem] border border-amber-400/30 pointer-events-none" />
          <HibiscusFlower className="absolute top-4 left-4 opacity-90" variant="coral" size={44} />
          <HibiscusFlower className="absolute top-4 right-4 opacity-90" variant="sunset" size={44} />

          {/* Wind Gust */}
          <AnimatePresence>
            {blowing && (
              <motion.div
                aria-hidden="true"
                initial={{ x: -160, opacity: 0 }}
                animate={{ x: 190, opacity: [0, 0.95, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="absolute top-16 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none z-30"
              >
                <Wind className="w-10 h-10 text-teal-600" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated Cake Knife */}
          <AnimatePresence>
            {cutting && (
              <motion.div
                aria-hidden="true"
                initial={{ y: -110, x: 48, rotate: -22, opacity: 0 }}
                animate={{ y: 70, x: 24, rotate: -8, opacity: 1 }}
                exit={{ opacity: 0, y: -60 }}
                transition={{ duration: 0.75, ease: "easeInOut" }}
                className="absolute top-24 left-1/2 z-30 pointer-events-none flex items-center"
              >
                <div className="w-24 h-4 rounded-l-full bg-gradient-to-r from-slate-200 via-white to-slate-300 border border-slate-400 shadow-lg" />
                <div className="w-10 h-3 rounded-r-full bg-gradient-to-r from-amber-400 to-amber-600 border border-amber-200" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Rising Magic Wish Stars */}
          <AnimatePresence>
            {wishMade && (
              <div aria-hidden="true" className="absolute top-28 left-1/2 -translate-x-1/2 pointer-events-none z-20">
                {WISH_PARTICLES.map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                    animate={{
                      x: p.x,
                      y: p.y,
                      scale: [0, 1.3, 0.85],
                      opacity: [0, 1, 0],
                      rotate: [0, 160],
                    }}
                    transition={{ duration: 1.8, delay: p.delay, ease: "easeOut" }}
                    className="absolute"
                  >
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-amber-300 drop-shadow-[0_0_8px_rgba(245,158,11,0.85)]" />
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>

          <div
            aria-hidden="true"
            className={`mx-auto w-64 h-28 rounded-full blur-2xl transition-opacity duration-700 pointer-events-none -mb-20 ${
              anyLit ? "opacity-90 bg-amber-300/45" : "opacity-20 bg-rose-200/30"
            }`}
          />

          {/* Multi-Tier White & Coral Frosting Cake */}
          <div className="relative flex flex-col items-center justify-end mx-auto pt-12">
            {/* Clickable Candles */}
            <div className="relative z-20 flex items-end justify-center gap-4 sm:gap-6 -mb-1">
              {CANDLES.map((candle, idx) => {
                const isLit = litMap[idx];
                return (
                  <button
                    key={candle.id}
                    type="button"
                    onClick={() => toggleCandle(idx)}
                    aria-label={
                      isLit
                        ? `Candle ${candle.id} is lit. Click to extinguish.`
                        : `Candle ${candle.id} is unlit. Click to light.`
                    }
                    className="relative flex flex-col items-center cursor-pointer group focus:outline-none"
                  >
                    <div className="relative h-9 w-6 flex items-end justify-center">
                      <AnimatePresence mode="wait">
                        {isLit ? (
                          <motion.div
                            key="flame"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                              scale: blowing ? [1, 0.7, 0.3] : 1,
                              skewX: blowing ? 24 : 0,
                              opacity: 1,
                            }}
                            exit={{ scale: 0, opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="relative w-full h-full"
                          >
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-7 rounded-full bg-amber-400/55 blur-[4px]" />
                            <div
                              className="absolute bottom-0 left-1/2 w-3.5 h-6 rounded-[50%_50%_45%_45%] animate-candle-flame"
                              style={{
                                animationDelay: `${idx * 0.16}s`,
                                background:
                                  "radial-gradient(circle at 50% 72%, #ffffff 0%, #fef08a 38%, #f59e0b 78%, #ea580c 100%)",
                                boxShadow: "0 0 18px rgba(245, 158, 11, 0.95)",
                              }}
                            />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="smoke"
                            initial={{ opacity: 0.75, y: 0, scale: 0.6 }}
                            animate={{ opacity: 0, y: -24, scale: 1.5 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="w-2.5 h-5 rounded-full bg-slate-300/70 blur-[3px]"
                          />
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="w-0.5 h-1.5 bg-amber-950" />
                    <div
                      className={`w-3.5 sm:w-4 h-11 sm:h-12 rounded-t-md bg-gradient-to-b ${candle.stripe} border border-white/80 shadow-md relative overflow-hidden group-hover:scale-105 transition-transform`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-black/15" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Top Tier */}
            <div className="relative w-44 sm:w-52 h-16 sm:h-18 rounded-t-[1.5rem] rounded-b-lg border border-amber-200/80 overflow-visible shadow-[inset_0_4px_12px_rgba(255,255,255,0.8),0_10px_22px_rgba(247,127,0,0.16)] bg-gradient-to-r from-amber-50 via-white to-rose-50">
              <div className="absolute -top-2.5 left-4 w-4 h-5 rounded-[50%_50%_45%_45%] bg-gradient-to-b from-rose-500 to-red-700 border border-rose-200 shadow-sm">
                <div className="w-2.5 h-1 bg-emerald-500 rounded-full mx-auto -mt-0.5" />
              </div>
              <div className="absolute -top-2.5 right-4 w-4 h-5 rounded-[50%_50%_45%_45%] bg-gradient-to-b from-rose-500 to-red-700 border border-rose-200 shadow-sm">
                <div className="w-2.5 h-1 bg-emerald-500 rounded-full mx-auto -mt-0.5" />
              </div>
              <div className="absolute top-0 inset-x-0 h-5 bg-gradient-to-b from-rose-300/90 to-rose-400/85 rounded-t-[1.5rem]" />
              <div className="absolute top-4 left-5 w-3.5 h-5 rounded-b-full bg-rose-400/85" />
              <div className="absolute top-4 left-16 w-4 h-7 rounded-b-full bg-rose-400/85" />
              <div className="absolute top-4 right-14 w-3.5 h-6 rounded-b-full bg-rose-400/85" />
              <div className="absolute top-4 right-5 w-4 h-5 rounded-b-full bg-rose-400/85" />
            </div>

            {/* Middle Tier */}
            <div
              className="relative -mt-1 w-60 sm:w-72 h-20 sm:h-22 rounded-t-[1.5rem] rounded-b-lg border border-white/75 overflow-hidden shadow-[inset_0_4px_14px_rgba(255,255,255,0.45),0_12px_25px_rgba(214,40,57,0.18)]"
              style={{ background: "linear-gradient(90deg, #f25f5c 0%, #ff9e8a 36%, #ffe5ec 64%, #f25f5c 100%)" }}
            >
              <div className="absolute top-0 inset-x-0 h-5 bg-gradient-to-b from-white to-amber-50 rounded-b-xl" />
              <div className="absolute top-3.5 left-6 w-4 h-6 rounded-b-full bg-amber-50" />
              <div className="absolute top-3.5 left-20 w-5 h-8 rounded-b-full bg-amber-50" />
              <div className="absolute top-3.5 right-20 w-4 h-6 rounded-b-full bg-amber-50" />
              <div className="absolute top-3.5 right-7 w-4 h-7 rounded-b-full bg-amber-50" />
              <div className="absolute bottom-1.5 inset-x-2 flex justify-between px-1">
                {Array.from({ length: 11 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-amber-100 to-amber-500 shadow-[0_0_6px_rgba(253,224,71,0.85)]"
                  />
                ))}
              </div>
            </div>

            {/* Bottom Tier */}
            <div
              className="relative -mt-1 w-72 sm:w-88 h-22 sm:h-24 rounded-t-[1.5rem] rounded-b-xl border border-amber-200/80 overflow-hidden shadow-[inset_0_4px_16px_rgba(255,255,255,0.7),0_16px_30px_rgba(247,127,0,0.2)]"
              style={{ background: "linear-gradient(90deg, #fffbeb 0%, #fef3c7 34%, #fed7aa 66%, #fffbeb 100%)" }}
            >
              <div className="absolute top-0 inset-x-0 h-5 bg-gradient-to-b from-rose-400 to-rose-300 rounded-b-xl" />
              <div className="absolute top-3.5 left-8 w-5 h-7 rounded-b-full bg-rose-300" />
              <div className="absolute top-3.5 left-28 w-4 h-6 rounded-b-full bg-rose-300" />
              <div className="absolute top-3.5 right-28 w-5 h-8 rounded-b-full bg-rose-300" />
              <div className="absolute top-3.5 right-10 w-4 h-6 rounded-b-full bg-rose-300" />
              <div className="absolute bottom-3.5 inset-x-0 h-3 bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-400 border-y border-white/75" />
              <HibiscusFlower className="absolute bottom-1 left-4" variant="coral" size={26} />
              <HibiscusFlower className="absolute bottom-1 right-4" variant="turquoise" size={26} />
            </div>

            {/* Brushed Brass Cake Stand */}
            <div className="w-80 sm:w-96 h-4 rounded-full bg-gradient-to-r from-amber-600 via-yellow-200 to-amber-600 border border-white/85 shadow-[0_8px_24px_rgba(182,131,27,0.4)]" />
            <div className="w-16 h-6 bg-gradient-to-r from-amber-700 via-amber-300 to-amber-700" />
            <div className="w-36 h-3 rounded-full bg-gradient-to-r from-amber-600 via-yellow-200 to-amber-600 shadow-md" />
          </div>

          <AnimatePresence>
            {cakeCut && (
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12 }}
                className="mt-7 mx-auto max-w-md rounded-2xl bg-white/95 border border-amber-300 px-5 py-4 shadow-md flex items-center gap-4 text-left"
              >
                <div className="relative w-16 h-14 shrink-0 flex items-end justify-center">
                  <div className="w-14 h-2.5 rounded-full bg-amber-200 border border-amber-400" />
                  <div
                    className="absolute bottom-2 w-12 h-9 rounded-tr-lg"
                    style={{
                      clipPath: "polygon(0 100%, 100% 100%, 100% 0)",
                      background: "linear-gradient(180deg, #fffbeb 0%, #f25f5c 50%, #fde68a 100%)",
                    }}
                  />
                </div>
                <div>
                  <p className="font-script text-3xl text-rose-600 leading-none">
                    First Slice Served!
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-emerald-950 font-semibold">
                    Coral cream &amp; vanilla Chantilly—cheers to {birthdayName}&apos;s
                    sweetest year ahead!
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {anyLit ? (
                <motion.button
                  type="button"
                  onClick={handleBlowCandles}
                  disabled={blowing}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-extrabold text-sm sm:text-base text-white bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 shadow-[0_12px_30px_rgba(214,40,57,0.34)] cursor-pointer"
                >
                  <Wind className="w-5 h-5" />
                  <span>{blowing ? "Blowing Candles..." : "BLOW THE CANDLES"}</span>
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  onClick={handleLightAll}
                  whileHover={{ scale: 1.04 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm sm:text-base text-emerald-950 bg-amber-200 hover:bg-amber-300 border border-amber-400 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Light All Candles Again</span>
                </motion.button>
              )}

              <motion.button
                type="button"
                onClick={handleCutCake}
                disabled={cutting}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm sm:text-base text-amber-100 bg-emerald-950 hover:bg-emerald-800 shadow-[0_10px_28px_rgba(6,59,54,0.28)] cursor-pointer"
              >
                <Utensils className="w-4 h-4" />
                <span>
                  {cutting
                    ? "Slicing Cake..."
                    : cakeCut
                    ? "Serve Whole Cake"
                    : "Cut the Cake"}
                </span>
              </motion.button>
            </div>

            <p className="text-xs text-emerald-900/75 font-semibold">
              {litCount}/5 candles glowing — click any individual candle to toggle
            </p>

            <AnimatePresence>
              {wishMade && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-6 py-4 rounded-2xl bg-gradient-to-r from-amber-100 via-rose-100 to-teal-100 border border-amber-300 shadow-sm"
                >
                  <p className="font-script text-4xl sm:text-5xl text-rose-600">
                    MAKE A WISH!
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-emerald-950 font-semibold flex items-center justify-center gap-1.5">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-400" />
                    <span>Your birthday wish just soared into the Hawaiian stars!</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
