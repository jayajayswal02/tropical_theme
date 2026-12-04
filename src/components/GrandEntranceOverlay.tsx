"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Edit3, Music, Palmtree, Sparkles } from "lucide-react";
import {
  FairyLightsGarland,
  HibiscusFlower,
  OceanSunsetWaves,
  PalmSilhouette,
} from "./TropicalDecor";
import { Butterfly } from "./Butterfly";
import { playMagicalChime } from "@/utils/magicAudio";

interface GrandEntranceOverlayProps {
  visible: boolean;
  birthdayName: string;
  onNameChange: (name: string) => void;
  onEnter: (withMusic: boolean) => void;
  muted: boolean;
}

const ENTRANCE_BALLOONS = [
  { left: "7%", grad: "from-amber-100 via-yellow-300 to-amber-500", delay: 0, duration: 10 },
  { left: "19%", grad: "from-rose-200 via-rose-400 to-red-500", delay: 1.6, duration: 11.5 },
  { left: "80%", grad: "from-orange-200 via-orange-400 to-rose-500", delay: 0.8, duration: 10.5 },
  { left: "91%", grad: "from-teal-200 via-teal-400 to-emerald-600", delay: 2.2, duration: 12 },
];

const PETALS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${5 + ((i * 6.5) % 90)}%`,
  delay: (i % 6) * 0.85,
  duration: 7.5 + (i % 4) * 1.4,
  color: i % 3 === 0 ? "#f25f5c" : i % 3 === 1 ? "#fde047" : "#f77f00",
}));

export function GrandEntranceOverlay({
  visible,
  birthdayName,
  onNameChange,
  onEnter,
  muted,
}: GrandEntranceOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [startMusic, setStartMusic] = useState(true);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(birthdayName);
  const [entering, setEntering] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = Array.from({ length: prefersReducedMotion ? 22 : 64 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.22 - Math.random() * 0.48,
      r: 1.3 + Math.random() * 2.5,
      a: 0.35 + Math.random() * 0.65,
      color: Math.random() > 0.3 ? "#fef08a" : "#ffb5a7",
    }));

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
        }
        ctx.save();
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [prefersReducedMotion, visible]);

  const handleEnterClick = () => {
    if (entering) return;
    setEntering(true);
    playMagicalChime("celebrate", muted);

    const colors = ["#fde047", "#f25f5c", "#f77f00", "#14b8a6", "#fffbeb"];
    void confetti({
      particleCount: 130,
      spread: 112,
      origin: { y: 0.56 },
      colors,
      ticks: 260,
    });
    window.setTimeout(() => {
      void confetti({
        particleCount: 70,
        angle: 60,
        spread: 72,
        origin: { x: 0.08, y: 0.68 },
        colors,
      });
      void confetti({
        particleCount: 70,
        angle: 120,
        spread: 72,
        origin: { x: 0.92, y: 0.68 },
        colors,
      });
    }, 180);

    window.setTimeout(() => {
      setEntering(false);
      onEnter(startMusic);
    }, prefersReducedMotion ? 160 : 750);
  };

  const handleSaveName = () => {
    const clean = draftName.trim();
    if (clean) onNameChange(clean);
    setEditingName(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Tropical Birthday Invitation Entrance"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              "linear-gradient(180deg, #1b0f30 0%, #7d193d 26%, #d62839 48%, #f77f00 72%, #fcbf49 88%, #0b525b 100%)",
          }}
        >
          {/* Radiant Sunset Sun Disc */}
          <div
            aria-hidden="true"
            className="absolute top-[18%] left-1/2 -translate-x-1/2 w-60 h-60 sm:w-88 sm:h-88 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, #ffffff 0%, #fef08a 30%, rgba(247,127,0,0.48) 65%, transparent 80%)",
              filter: "blur(6px)",
            }}
          />

          {/* Warm Fairy Light Canopy */}
          <div className="absolute top-0 inset-x-0 z-20">
            <FairyLightsGarland />
          </div>

          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none z-10" />

          {/* Drifting Hibiscus Petals */}
          {!prefersReducedMotion && (
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
              {PETALS.map((petal) => (
                <motion.div
                  key={petal.id}
                  className="absolute -top-8 w-4 h-2.5 rounded-full opacity-85"
                  style={{ left: petal.left, backgroundColor: petal.color }}
                  animate={{
                    y: ["0vh", "105vh"],
                    x: [0, 34, -24, 16],
                    rotate: [0, 220, 420],
                  }}
                  transition={{
                    duration: petal.duration,
                    delay: petal.delay,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              ))}
            </div>
          )}

          {/* Golden Balloons Floating Upward */}
          {!prefersReducedMotion && (
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
              {ENTRANCE_BALLOONS.map((b, idx) => (
                <motion.div
                  key={idx}
                  className="absolute -bottom-24 flex flex-col items-center opacity-92"
                  style={{ left: b.left }}
                  animate={{ y: [0, -1080], x: [0, idx % 2 === 0 ? 18 : -18, 0] }}
                  transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "linear" }}
                >
                  <div
                    className={`w-12 h-15 rounded-[50%_50%_46%_46%] bg-gradient-to-br ${b.grad} border border-white/70 shadow-[0_10px_28px_rgba(252,191,73,0.4)]`}
                  />
                  <div className="w-px h-14 bg-amber-100/75" />
                </motion.div>
              ))}
            </div>
          )}

          {/* Swaying Palms Framing Shore */}
          <PalmSilhouette
            side="left"
            className="absolute bottom-6 -left-10 sm:-left-4 w-44 sm:w-76 h-72 sm:h-[440px] z-20 opacity-95"
          />
          <PalmSilhouette
            side="right"
            className="absolute bottom-6 -right-10 sm:-right-4 w-44 sm:w-76 h-72 sm:h-[440px] z-20 opacity-95"
          />

          <div className="absolute bottom-0 inset-x-0 z-10">
            <OceanSunsetWaves shoreColor="#073b3a" />
          </div>

          <Butterfly className="hidden sm:block absolute top-[22%] left-[14%] z-20" color="gold" size={40} delay={0.2} />
          <Butterfly className="hidden sm:block absolute top-[24%] right-[14%] z-20" color="coral" size={38} delay={1.1} driftX={-24} />

          {/* Engraved Linen & Gold-Foil Invitation Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={
              entering
                ? { opacity: 0, scale: 1.1, y: -24 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30 mx-4 max-w-2xl w-full text-center p-2 sm:p-3 rounded-[2.4rem] bg-gradient-to-br from-amber-200/80 via-amber-400/60 to-rose-300/70 shadow-[0_36px_100px_rgba(4,28,33,0.6)]"
          >
            <div className="linen-surface relative rounded-[2rem] px-6 py-9 sm:px-12 sm:py-12 overflow-hidden">
              {/* Hairline Gold Inner Frame */}
              <div className="absolute inset-3 sm:inset-4 rounded-[1.5rem] border border-amber-500/35 pointer-events-none" />

              <HibiscusFlower className="absolute -top-4 -left-3" variant="coral" size={50} />
              <HibiscusFlower className="absolute -bottom-4 -right-3" variant="sunset" size={50} />

              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/90 border border-amber-400/50 text-emerald-950 text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase mb-5"
              >
                <Palmtree className="w-3.5 h-3.5 text-teal-700" />
                <span>Private Hawaiian Sunset Festival</span>
              </motion.div>

              <p className="text-xs sm:text-sm font-extrabold tracking-[0.26em] uppercase text-rose-600">
                YOU ARE INVITED TO A MAGICAL CELEBRATION
              </p>

              <h1 className="mt-3 font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-tropical-gradient leading-[1.06]">
                Happy Birthday, {birthdayName}!
              </h1>

              {/* Name Customizer */}
              <div className="mt-3 flex items-center justify-center">
                {!editingName ? (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftName(birthdayName);
                      setEditingName(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold text-emerald-900/80 hover:text-emerald-950 bg-amber-100/70 hover:bg-amber-200/80 border border-amber-300/60 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3 text-rose-600" />
                    <span>Personalize Guest Name</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 bg-white border border-amber-400 rounded-full px-3 py-1 shadow-xs">
                    <input
                      type="text"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSaveName();
                      }}
                      placeholder="Enter name..."
                      maxLength={24}
                      className="bg-transparent text-emerald-950 text-xs sm:text-sm font-bold px-2 py-0.5 focus:outline-none w-32 sm:w-44"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={handleSaveName}
                      className="px-3 py-0.5 rounded-full bg-emerald-900 text-amber-100 text-xs font-bold cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>

              <p className="mt-4 text-sm sm:text-base text-emerald-950/80 max-w-lg mx-auto font-medium leading-relaxed">
                Step onto the golden shore for an unforgettable evening of coral
                treasures, candlelit seaside dining, live festival lights &amp; ocean
                fireworks.
              </p>

              <div className="mt-7 flex flex-col items-center gap-4">
                <motion.button
                  type="button"
                  onClick={handleEnterClick}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-3 px-9 sm:px-11 py-4 rounded-full font-extrabold text-sm sm:text-base tracking-widest uppercase text-white bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 shadow-[0_14px_38px_rgba(214,40,57,0.38)] hover:shadow-[0_18px_48px_rgba(247,127,0,0.5)] transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>{entering ? "Opening Paradise..." : "ENTER THE CELEBRATION"}</span>
                  <Sparkles className="w-4 h-4 text-amber-200" />
                </motion.button>

                <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-950/80 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={startMusic}
                    onChange={(e) => setStartMusic(e.target.checked)}
                    className="accent-rose-600 w-4 h-4 rounded cursor-pointer"
                  />
                  <Music className="w-3.5 h-3.5 text-teal-700" />
                  <span>Begin with island sunset music</span>
                </label>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
