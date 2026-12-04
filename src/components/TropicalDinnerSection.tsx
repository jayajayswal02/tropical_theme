"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, Wine } from "lucide-react";
import { FairyLightsGarland, HibiscusFlower, OceanSunsetWaves } from "./TropicalDecor";
import { playMagicalChime } from "@/utils/magicAudio";

interface TropicalDinnerSectionProps {
  birthdayName: string;
  muted: boolean;
}

export function TropicalDinnerSection({
  birthdayName,
  muted,
}: TropicalDinnerSectionProps) {
  const [toasted, setToasted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleToast = () => {
    playMagicalChime("clink", muted);
    setToasted(true);
    void confetti({
      particleCount: 60,
      spread: 75,
      origin: { y: 0.65 },
      colors: ["#fde047", "#fffbeb", "#f25f5c"],
    });
  };

  return (
    <section
      id="dinner"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full champagne-pill text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-emerald-950 mb-4">
            <Wine className="w-3.5 h-3.5 text-amber-600" />
            <span>Act III • Beachfront Sunset Feast</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-tropical-gradient">
            Candlelit Tropical Dinner by the Sea
          </h2>
          <p className="mt-3 text-emerald-950/80 max-w-2xl mx-auto text-sm sm:text-base font-medium">
            A long teak dining table set right on warm sand—glowing brass lanterns,
            tropical fruit arrangements, fresh hibiscus bouquets, centerpiece cake &amp;
            crystal champagne flutes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2.5rem] overflow-hidden border-2 border-amber-300/75 shadow-[0_30px_85px_rgba(124,58,19,0.25)]"
          style={{
            background:
              "linear-gradient(180deg, #2b0f36 0%, #9d174d 34%, #e85d04 58%, #fcbf49 78%, #e5be86 100%)",
          }}
        >
          <div className="relative z-20">
            <FairyLightsGarland />
          </div>

          {/* Ocean Sunset Horizon */}
          <div className="relative h-48 sm:h-60 flex flex-col items-center justify-end overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-3 left-1/2 -translate-x-1/2 w-36 h-36 sm:w-52 sm:h-52 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, #ffffff 0%, #fef08a 40%, rgba(247,127,0,0.4) 76%, transparent 90%)",
              }}
            />
            <div className="relative z-10 w-full">
              <OceanSunsetWaves shoreColor="#e3bd84" />
            </div>
          </div>

          {/* Sandy Shore + Wooden Teak Table */}
          <div className="relative z-20 px-4 sm:px-10 pb-12 pt-4 bg-gradient-to-b from-[#e3bd84] via-[#d7ab6a] to-[#be8a47]">
            <div className="relative max-w-5xl mx-auto">
              {/* Table Setting Props Row */}
              <div className="relative z-20 flex flex-wrap items-end justify-around gap-4 px-4 -mb-3">
                {/* Brass Lantern Left */}
                <motion.div
                  animate={prefersReducedMotion ? undefined : { opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="flex flex-col items-center"
                >
                  <div className="w-10 h-13 rounded-xl bg-gradient-to-b from-amber-100 via-amber-400 to-orange-500 border-2 border-amber-900/60 shadow-[0_0_28px_rgba(253,224,71,0.85)] flex items-center justify-center">
                    <div className="w-2.5 h-4 rounded-full bg-white blur-[1px]" />
                  </div>
                </motion.div>

                {/* Tropical Fruit Platter */}
                <div className="flex items-end gap-1.5 bg-amber-50/95 border border-amber-300 rounded-full px-4 py-2 shadow-md">
                  <span className="text-2xl sm:text-3xl" title="Pineapple">🍍</span>
                  <span className="text-xl sm:text-2xl" title="Mango">🥭</span>
                  <span className="text-xl sm:text-2xl" title="Strawberries">🍓</span>
                  <span className="text-xl sm:text-2xl" title="Coconut">🥥</span>
                </div>

                {/* Floral Bouquet */}
                <div className="relative flex items-center -space-x-2">
                  <HibiscusFlower variant="coral" size={42} />
                  <HibiscusFlower variant="plumeria" size={36} />
                  <HibiscusFlower variant="sunset" size={40} />
                </div>

                {/* Mini Centerpiece Cake */}
                <div className="flex flex-col items-center">
                  <div className="flex gap-1.5 mb-0.5">
                    <span className="w-1.5 h-3 rounded-full bg-amber-300 shadow-[0_0_8px_#fde047]" />
                    <span className="w-1.5 h-3 rounded-full bg-amber-300 shadow-[0_0_8px_#fde047]" />
                  </div>
                  <div className="w-16 h-7 rounded-t-xl bg-gradient-to-r from-rose-300 via-white to-rose-300 border border-amber-200" />
                  <div className="w-22 h-8 rounded-t-lg bg-gradient-to-r from-rose-400 via-pink-300 to-rose-400 border border-white/80" />
                  <div className="w-26 h-2 rounded-full bg-amber-400" />
                </div>

                {/* Interactive Crystal Champagne Flutes */}
                <motion.button
                  type="button"
                  onClick={handleToast}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Clink champagne glasses for a birthday toast"
                  className="flex items-center gap-2 bg-white/90 hover:bg-amber-50 border border-amber-300 rounded-2xl px-4 py-2 shadow-md cursor-pointer"
                >
                  <motion.span
                    animate={toasted ? { rotate: [0, 14, 0] } : undefined}
                    className="text-2xl sm:text-3xl inline-block"
                  >
                    🥂
                  </motion.span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-950">
                    {toasted ? "Cheers!" : "Clink Toast"}
                  </span>
                </motion.button>

                {/* Brass Lantern Right */}
                <motion.div
                  animate={prefersReducedMotion ? undefined : { opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 2.8, delay: 0.4, repeat: Infinity }}
                  className="hidden sm:flex flex-col items-center"
                >
                  <div className="w-10 h-13 rounded-xl bg-gradient-to-b from-amber-100 via-amber-400 to-orange-500 border-2 border-amber-900/60 shadow-[0_0_28px_rgba(253,224,71,0.85)] flex items-center justify-center">
                    <div className="w-2.5 h-4 rounded-full bg-white blur-[1px]" />
                  </div>
                </motion.div>
              </div>

              {/* Teak Wood Table Plank */}
              <div className="teak-wood relative z-10 h-16 sm:h-18 rounded-2xl border-2 border-amber-950/40 shadow-[0_22px_45px_rgba(69,26,3,0.45)] flex items-center justify-center overflow-hidden">
                <div className="w-3/4 h-full bg-amber-50/20 border-x border-amber-200/40 flex items-center justify-center">
                  <span className="font-script text-2xl sm:text-3xl text-amber-100 drop-shadow">
                    Reserved for {birthdayName}&apos;s Sunset Feast
                  </span>
                </div>
              </div>
              <div className="flex justify-between px-12 sm:px-28">
                <div className="w-6 h-12 bg-amber-950 rounded-b-lg" />
                <div className="w-6 h-12 bg-amber-950 rounded-b-lg" />
              </div>
            </div>

            <AnimatePresence>
              {toasted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 max-w-md mx-auto rounded-2xl bg-white/95 border border-amber-300 px-5 py-3 text-center shadow-sm"
                >
                  <p className="text-xs sm:text-sm font-bold text-emerald-950 flex items-center justify-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>A golden sunset toast to {birthdayName}—may every wish come true!</span>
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
