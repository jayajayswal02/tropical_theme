"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Disc3, Flame, Music2, PartyPopper, Sparkles } from "lucide-react";
import { FairyLightsGarland, HibiscusFlower } from "./TropicalDecor";
import { playMagicalChime } from "@/utils/magicAudio";

interface LivePartyStageSectionProps {
  birthdayName: string;
  muted: boolean;
}

type LightTheme = "sunset" | "luau" | "turquoise";

const LIGHT_THEMES: Record<
  LightTheme,
  { label: string; tiles: string[]; beamA: string; beamB: string }
> = {
  sunset: {
    label: "Sunset Disco",
    tiles: [
      "bg-rose-500/85",
      "bg-amber-400/90",
      "bg-orange-500/85",
      "bg-teal-400/85",
      "bg-pink-500/85",
      "bg-yellow-300/90",
    ],
    beamA: "from-rose-400/45 via-amber-300/15 to-transparent",
    beamB: "from-orange-400/45 via-yellow-200/15 to-transparent",
  },
  luau: {
    label: "Golden Luau",
    tiles: [
      "bg-amber-400/90",
      "bg-orange-500/85",
      "bg-rose-400/85",
      "bg-emerald-400/85",
      "bg-yellow-300/90",
      "bg-red-500/85",
    ],
    beamA: "from-amber-300/50 via-orange-400/15 to-transparent",
    beamB: "from-rose-400/45 via-amber-200/15 to-transparent",
  },
  turquoise: {
    label: "Lagoon Neon",
    tiles: [
      "bg-teal-400/90",
      "bg-cyan-400/90",
      "bg-emerald-400/85",
      "bg-amber-300/90",
      "bg-rose-400/85",
      "bg-teal-300/90",
    ],
    beamA: "from-teal-300/50 via-cyan-400/15 to-transparent",
    beamB: "from-amber-300/45 via-rose-400/15 to-transparent",
  },
};

const FLOATING_LANTERNS = [
  { left: "7%", top: "20%", delay: 0 },
  { left: "18%", top: "13%", delay: 1.2 },
  { right: "18%", top: "14%", delay: 0.7 },
  { right: "7%", top: "22%", delay: 1.8 },
];

export function LivePartyStageSection({
  birthdayName,
  muted,
}: LivePartyStageSectionProps) {
  const [theme, setTheme] = useState<LightTheme>("sunset");
  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [boostCount, setBoostCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const palette = LIGHT_THEMES[theme];

  const handleDanceBurst = () => {
    playMagicalChime("celebrate", muted);
    setBoostCount((c) => c + 1);
    void confetti({
      particleCount: 90,
      spread: 105,
      origin: { y: 0.68 },
      colors: ["#fde047", "#f25f5c", "#14b8a6", "#f77f00"],
    });
  };

  const handleTileTap = (idx: number) => {
    setActiveTile(idx);
    playMagicalChime("star", muted);
  };

  return (
    <section
      id="party"
      className="relative py-20 sm:py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(248,237,227,0) 0%, #092427 12%, #191233 52%, #5c1934 88%, rgba(248,237,227,0) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10 text-white"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-amber-300/40 text-amber-200 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] mb-4">
            <Disc3 className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: "5s" }} />
            <span>Act II • Beachfront Festival Stage</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-sunset-gold">
            Live Party Lights &amp; Tropical Dance Floor
          </h2>
          <p className="mt-3 text-amber-50/85 max-w-2xl mx-auto text-sm sm:text-base font-medium">
            Twin tiki torches, suspended Edison festoon lights, rotating spotlights,
            and an illuminated boardwalk dance floor built for celebration!
          </p>
        </motion.div>

        {/* Full-Width Twilight Stage Pavilion */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative lagoon-obsidian rounded-[2.5rem] overflow-hidden px-4 sm:px-10 pt-10 pb-12"
        >
          <div className="absolute top-0 inset-x-0 z-20">
            <FairyLightsGarland partyColors />
          </div>

          {/* Rotating Spotlights */}
          {!prefersReducedMotion && (
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
              <motion.div
                animate={{ rotate: [-28, 22, -28] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "top center" }}
                className={`absolute -top-6 left-[18%] w-52 sm:w-68 h-[540px] bg-gradient-to-b ${palette.beamA} blur-2xl`}
              />
              <motion.div
                animate={{ rotate: [26, -24, 26] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "top center" }}
                className={`absolute -top-6 right-[18%] w-52 sm:w-68 h-[540px] bg-gradient-to-b ${palette.beamB} blur-2xl`}
              />
            </div>
          )}

          {/* Floating Lanterns */}
          {FLOATING_LANTERNS.map((l, idx) => (
            <motion.div
              key={idx}
              aria-hidden="true"
              className="hidden sm:flex absolute flex-col items-center pointer-events-none z-10"
              style={{ left: l.left, right: l.right, top: l.top }}
              animate={prefersReducedMotion ? undefined : { y: [0, -14, 0] }}
              transition={{ duration: 4.5 + idx, delay: l.delay, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-8 h-11 rounded-xl bg-gradient-to-b from-amber-100 via-amber-400 to-orange-500 border border-amber-100/85 shadow-[0_0_26px_rgba(252,191,73,0.8)]" />
            </motion.div>
          ))}

          {/* Spinning Disco Ball */}
          <div className="relative z-20 flex flex-col items-center mt-4 mb-6">
            <div className="w-0.5 h-8 bg-amber-200/70" />
            <motion.div
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-amber-100/80 shadow-[0_0_40px_rgba(253,224,71,0.72)] relative overflow-hidden"
              style={{
                background:
                  "radial-gradient(circle at 32% 30%, #ffffff 0%, #fde68a 30%, #f25f5c 68%, #0b525b 100%)",
              }}
            >
              <div
                className="w-full h-full opacity-55"
                style={{
                  backgroundImage:
                    "linear-gradient(0deg, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.45) 1px, transparent 1px)",
                  backgroundSize: "10px 10px",
                }}
              />
            </motion.div>
          </div>

          {/* Neon Sign + Twin Tiki Torches */}
          <div className="relative z-20 flex items-center justify-center gap-4 sm:gap-8 mb-8">
            <div className="hidden md:flex flex-col items-center">
              <div className="w-6 h-8 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-white blur-[1px] animate-pulse shadow-[0_0_24px_#f77f00]" />
              <Flame className="w-6 h-6 text-amber-300 -mt-5" />
              <div className="w-3 h-20 teak-wood rounded-b-md border border-amber-300/30" />
            </div>

            <div className="relative px-7 sm:px-14 py-4 sm:py-6 rounded-3xl border-2 border-rose-300/75 bg-black/35 backdrop-blur-md shadow-[0_0_44px_rgba(242,95,92,0.45),inset_0_0_24px_rgba(252,191,73,0.22)] text-center">
              <HibiscusFlower className="absolute -top-5 -left-5" variant="coral" size={44} />
              <HibiscusFlower className="absolute -bottom-5 -right-5" variant="turquoise" size={44} />
              <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.28em] uppercase text-teal-200 neon-turquoise-text mb-1">
                {birthdayName}&apos;s Island Stage
              </p>
              <h3 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-white neon-sign-text animate-neon-pulse">
                LET&apos;S CELEBRATE!
              </h3>
            </div>

            <div className="hidden md:flex flex-col items-center">
              <div className="w-6 h-8 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-white blur-[1px] animate-pulse shadow-[0_0_24px_#f77f00]" />
              <Flame className="w-6 h-6 text-amber-300 -mt-5" />
              <div className="w-3 h-20 teak-wood rounded-b-md border border-amber-300/30" />
            </div>
          </div>

          {/* Light Theme Switcher */}
          <div className="relative z-20 flex flex-wrap items-center justify-center gap-2.5 mb-7">
            {(Object.keys(LIGHT_THEMES) as LightTheme[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setTheme(key);
                  playMagicalChime("envelope", muted);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  theme === key
                    ? "bg-amber-300 text-emerald-950 shadow-[0_0_22px_rgba(253,224,71,0.75)] scale-105"
                    : "bg-white/12 hover:bg-white/22 text-amber-50 border border-white/20"
                }`}
              >
                {LIGHT_THEMES[key].label}
              </button>
            ))}
          </div>

          {/* 3D Perspective Boardwalk Dance Floor */}
          <div className="relative z-20 max-w-2xl mx-auto">
            <div
              className="rounded-3xl p-3 sm:p-4 bg-black/50 border-2 border-amber-300/60 shadow-[0_24px_65px_rgba(0,0,0,0.5)]"
              style={{ transform: "perspective(820px) rotateX(16deg)" }}
            >
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {Array.from({ length: 18 }).map((_, idx) => {
                  const colorCls = palette.tiles[(idx + boostCount) % palette.tiles.length];
                  const isHighlighted = activeTile === idx;
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      onClick={() => handleTileTap(idx)}
                      aria-label={`Dance floor light tile ${idx + 1}`}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              opacity: isHighlighted ? 1 : [0.55, 0.96, 0.55],
                              scale: isHighlighted ? 1.08 : 1,
                            }
                      }
                      transition={{
                        duration: 1.4 + (idx % 4) * 0.35,
                        delay: (idx % 6) * 0.18,
                        repeat: isHighlighted ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                      whileHover={{ scale: 1.08 }}
                      className={`h-11 sm:h-14 rounded-xl ${colorCls} border border-white/55 shadow-[0_0_16px_rgba(255,255,255,0.28)] cursor-pointer flex items-center justify-center`}
                    >
                      {isHighlighted && <Sparkles className="w-4 h-4 text-white" />}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <motion.button
                type="button"
                onClick={handleDanceBurst}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-extrabold text-sm sm:text-base text-emerald-950 bg-gradient-to-r from-amber-200 via-yellow-300 to-orange-300 shadow-[0_12px_34px_rgba(252,191,73,0.5)] cursor-pointer"
              >
                <PartyPopper className="w-5 h-5 text-rose-600" />
                <span>Drop Confetti &amp; Party Lights</span>
              </motion.button>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-100/85">
                <Music2 className="w-4 h-4 text-teal-300" />
                <span>Tap any dance tile to pulse the floor</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
