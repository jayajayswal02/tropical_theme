"use client";

import { MouseEvent, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, RotateCcw, Sparkles, Star } from "lucide-react";
import { HibiscusFlower, OceanSunsetWaves } from "./TropicalDecor";
import { playMagicalChime } from "@/utils/magicAudio";

interface GrandFinaleSectionProps {
  birthdayName: string;
  onReplayEntrance: () => void;
  muted: boolean;
}

const FINALE_LANTERNS = [
  { left: "10%", top: "18%", delay: 0 },
  { left: "24%", top: "30%", delay: 1.1 },
  { right: "22%", top: "24%", delay: 0.6 },
  { right: "10%", top: "16%", delay: 1.7 },
];

const FINALE_BALLOONS = [
  { left: "8%", grad: "from-amber-200 via-yellow-400 to-amber-500", delay: 0.2, duration: 12 },
  { left: "26%", grad: "from-rose-300 via-rose-500 to-orange-500", delay: 1.8, duration: 14 },
  { left: "74%", grad: "from-teal-200 via-teal-400 to-emerald-600", delay: 0.9, duration: 13 },
  { left: "90%", grad: "from-orange-200 via-amber-400 to-rose-500", delay: 2.6, duration: 11.5 },
];

export function GrandFinaleSection({
  birthdayName,
  onReplayEntrance,
  muted,
}: GrandFinaleSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnRef = useRef<((xr?: number, yr?: number) => void) | null>(null);
  const [replayed, setReplayed] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    const resize = () => {
      if (!canvas) return;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const sparks: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
      r: number;
    }[] = [];

    const stars = Array.from({ length: 75 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.68,
      r: 0.8 + Math.random() * 1.9,
      a: 0.4 + Math.random() * 0.6,
    }));

    const colors = ["#fde047", "#fcbf49", "#f25f5c", "#2dd4bf", "#fffbeb"];

    const spawnBurst = (
      xr = 0.15 + Math.random() * 0.7,
      yr = 0.14 + Math.random() * 0.36
    ) => {
      const cx = width * xr;
      const cy = height * yr;
      const count = prefersReducedMotion ? 16 : 44;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count;
        const spd = 1.4 + Math.random() * 3.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          alpha: 1,
          color: colors[i % colors.length],
          r: 1.8 + Math.random() * 2.3,
        });
      }
    };
    spawnRef.current = spawnBurst;

    const timer = window.setInterval(() => {
      if (!prefersReducedMotion && sparks.length < 180) spawnBurst();
    }, 1600);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        ctx.save();
        ctx.globalAlpha = s.a;
        ctx.fillStyle = "#fffbeb";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.alpha -= 0.013;
        if (p.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = window.requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("resize", resize);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animId);
    };
  }, [prefersReducedMotion]);

  const handleSkyClick = (e: MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    spawnRef.current?.((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
    playMagicalChime("star", muted);
  };

  const handleCelebrateAgain = () => {
    playMagicalChime("celebrate", muted);
    setReplayed((r) => r + 1);
    spawnRef.current?.(0.25, 0.28);
    window.setTimeout(() => spawnRef.current?.(0.75, 0.25), 180);
    window.setTimeout(() => spawnRef.current?.(0.5, 0.2), 360);

    const colors = ["#fde047", "#f25f5c", "#f77f00", "#14b8a6", "#fffbeb"];
    void confetti({
      particleCount: 145,
      spread: 118,
      origin: { y: 0.62 },
      colors,
      ticks: 280,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="finale"
      onClick={handleSkyClick}
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 sm:px-6 py-24 overflow-hidden text-white cursor-crosshair"
      style={{
        background:
          "linear-gradient(180deg, #041c21 0%, #091d2e 45%, #0b4145 78%, #042623 100%)",
      }}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      <div
        aria-hidden="true"
        className="absolute top-14 right-[12%] w-24 h-24 sm:w-32 sm:h-32 rounded-full pointer-events-none opacity-85"
        style={{
          background: "radial-gradient(circle, #fffbeb 0%, #fde68a 45%, transparent 78%)",
          boxShadow: "0 0 60px rgba(254, 240, 138, 0.45)",
        }}
      />

      {FINALE_LANTERNS.map((l, idx) => (
        <motion.div
          key={idx}
          aria-hidden="true"
          className="hidden sm:flex absolute flex-col items-center pointer-events-none z-10"
          style={{ left: l.left, right: l.right, top: l.top }}
          animate={prefersReducedMotion ? undefined : { y: [0, -16, 0] }}
          transition={{ duration: 4.8 + idx, delay: l.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-10 h-13 rounded-2xl bg-gradient-to-b from-amber-100 via-amber-400 to-orange-500 border border-amber-100/85 shadow-[0_0_32px_rgba(252,191,73,0.8)]" />
        </motion.div>
      ))}

      {!prefersReducedMotion && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {FINALE_BALLOONS.map((b, idx) => (
            <motion.div
              key={idx}
              className="absolute -bottom-24 flex flex-col items-center opacity-80"
              style={{ left: b.left }}
              animate={{ y: [0, -900], x: [0, idx % 2 === 0 ? 18 : -18, 0] }}
              transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "linear" }}
            >
              <div className={`w-11 h-14 rounded-[50%_50%_46%_46%] bg-gradient-to-br ${b.grad} border border-white/60`} />
              <div className="w-px h-14 bg-amber-200/50" />
            </motion.div>
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        onClick={(e) => e.stopPropagation()}
        className="lagoon-obsidian relative z-20 max-w-4xl w-full text-center px-6 py-12 sm:p-16 rounded-[2.5rem] cursor-default"
      >
        <HibiscusFlower className="absolute -top-6 -left-5" variant="coral" size={54} />
        <HibiscusFlower className="absolute -top-6 -right-5" variant="plumeria" size={52} />

        <div className="flex items-center justify-center gap-2 text-amber-300 mb-4">
          <Star className="w-5 h-5 fill-amber-300" />
          <Sparkles className="w-6 h-6" />
          <Star className="w-5 h-5 fill-amber-300" />
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-sunset-gold leading-[1.08]">
          HAPPY BIRTHDAY, {birthdayName.toUpperCase()}!
        </h2>

        <p className="mt-5 text-base sm:text-xl text-amber-50/95 max-w-2xl mx-auto leading-relaxed font-medium">
          May your life always be filled with sunshine, laughter, love, and endless
          beautiful memories.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <motion.button
            type="button"
            onClick={handleCelebrateAgain}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full font-extrabold text-sm sm:text-base tracking-wider uppercase text-emerald-950 bg-gradient-to-r from-amber-200 via-yellow-300 to-orange-300 shadow-[0_14px_42px_rgba(252,191,73,0.55)] cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-rose-600" />
            <span>CELEBRATE AGAIN!</span>
          </motion.button>

          <button
            type="button"
            onClick={onReplayEntrance}
            className="inline-flex items-center gap-2 px-6 py-4 rounded-full font-bold text-sm text-amber-100 bg-white/10 hover:bg-white/20 border border-amber-200/40 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay Grand Entrance</span>
          </button>
        </div>

        {replayed > 0 && (
          <p className="mt-5 text-xs sm:text-sm text-amber-200 font-semibold flex items-center justify-center gap-1.5">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            <span>Celebration encore #{replayed}—tap anywhere in the night sky for more fireworks!</span>
          </p>
        )}
      </motion.div>

      <div className="absolute bottom-0 inset-x-0 z-10 opacity-40">
        <OceanSunsetWaves shoreColor="#041c21" />
      </div>
    </section>
  );
}
