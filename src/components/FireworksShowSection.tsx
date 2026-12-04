"use client";

import { MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { PartyPopper, Sparkles, Star } from "lucide-react";
import { playMagicalChime } from "@/utils/magicAudio";

interface FireworksShowSectionProps {
  birthdayName: string;
  onFireworksMilestone: () => void;
  muted: boolean;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
}

const RISING_BALLOONS = [
  { left: "6%", color: "from-amber-200 via-yellow-400 to-amber-500", delay: 0, duration: 10 },
  { left: "18%", color: "from-rose-200 via-rose-400 to-red-500", delay: 1.8, duration: 12 },
  { left: "34%", color: "from-teal-200 via-teal-400 to-emerald-600", delay: 0.9, duration: 11 },
  { left: "68%", color: "from-orange-200 via-orange-400 to-rose-500", delay: 0.4, duration: 11.5 },
  { left: "82%", color: "from-amber-100 via-amber-300 to-orange-400", delay: 2.3, duration: 13 },
  { left: "92%", color: "from-rose-200 via-pink-400 to-rose-600", delay: 1.3, duration: 12 },
];

const FLOATING_WISH_RIBBONS = [
  "Endless Joy",
  "Golden Dreams",
  "Island Sunshine",
  "Cheers to You",
];

export function FireworksShowSection({
  birthdayName,
  onFireworksMilestone,
  muted,
}: FireworksShowSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnBurstRef = useRef<((xRatio?: number, yRatio?: number) => void) | null>(null);
  const [showActive, setShowActive] = useState(false);
  const [launchCount, setLaunchCount] = useState(0);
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

    const particles: FireworkParticle[] = [];
    const colors = ["#fde047", "#fcbf49", "#f25f5c", "#14b8a6", "#f77f00", "#ffffff"];

    const spawnBurst = (
      xRatio = 0.16 + Math.random() * 0.68,
      yRatio = 0.16 + Math.random() * 0.44
    ) => {
      const cx = width * xRatio;
      const cy = height * yRatio;
      const count = prefersReducedMotion ? 18 : 54;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 1.6 + Math.random() * 4.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 2 + Math.random() * 2.4,
        });
      }
    };

    spawnBurstRef.current = spawnBurst;

    const ambientInterval = window.setInterval(() => {
      if (!prefersReducedMotion && particles.length < 210) {
        spawnBurst();
      }
    }, showActive ? 900 : 1950);

    if (!prefersReducedMotion) {
      spawnBurst(0.24, 0.3);
      spawnBurst(0.76, 0.26);
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.036;
        p.vx *= 0.985;
        p.alpha -= 0.013;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      animId = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("resize", resize);
    return () => {
      window.clearInterval(ambientInterval);
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animId);
    };
  }, [prefersReducedMotion, showActive]);

  const handleSkyClick = (e: MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xRatio = (e.clientX - rect.left) / rect.width;
    const yRatio = (e.clientY - rect.top) / rect.height;
    spawnBurstRef.current?.(xRatio, yRatio);
    playMagicalChime("star", muted);
  };

  const handleStartCelebration = useCallback(() => {
    playMagicalChime("celebrate", muted);
    setShowActive(true);
    setLaunchCount((c) => c + 1);
    onFireworksMilestone();

    const burstPoints: [number, number][] = [
      [0.18, 0.28],
      [0.82, 0.25],
      [0.5, 0.2],
      [0.34, 0.4],
      [0.66, 0.38],
      [0.5, 0.32],
    ];
    burstPoints.forEach(([xr, yr], idx) => {
      window.setTimeout(() => {
        spawnBurstRef.current?.(xr, yr);
      }, idx * 140);
    });

    const colors = ["#fde047", "#f25f5c", "#f77f00", "#14b8a6", "#fffbeb"];
    void confetti({
      particleCount: 125,
      spread: 108,
      origin: { y: 0.65 },
      colors,
      ticks: 260,
    });

    window.setTimeout(() => {
      void confetti({ particleCount: 70, angle: 60, spread: 65, origin: { x: 0.06, y: 0.72 }, colors });
      void confetti({ particleCount: 70, angle: 120, spread: 65, origin: { x: 0.94, y: 0.72 }, colors });
    }, 240);
  }, [muted, onFireworksMilestone]);

  return (
    <section
      ref={sectionRef}
      id="fireworks"
      onClick={handleSkyClick}
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden cursor-crosshair"
      style={{
        background:
          "linear-gradient(180deg, rgba(250,243,232,0) 0%, #241033 14%, #6e183d 52%, #b9380b 88%, rgba(250,243,232,0) 100%)",
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {RISING_BALLOONS.map((b, idx) => (
          <motion.div
            key={idx}
            className="absolute -bottom-24 flex flex-col items-center opacity-85"
            style={{ left: b.left }}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -840], x: [0, idx % 2 === 0 ? 18 : -18, 0] }
            }
            transition={{
              duration: b.duration,
              delay: b.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className={`w-10 h-13 sm:w-12 sm:h-15 rounded-[50%_50%_46%_46%] bg-gradient-to-br ${b.color} border border-white/65 shadow-[0_8px_20px_rgba(242,95,92,0.28)]`} />
            <div className="w-px h-14 bg-amber-300/60" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          onClick={(e) => e.stopPropagation()}
          className="lagoon-obsidian rounded-[2.5rem] px-6 py-12 sm:p-16 relative overflow-hidden cursor-default"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span className="h-0.5 w-16 bg-gradient-to-r from-transparent to-amber-300" />
            <PartyPopper className="w-6 h-6 text-rose-300" />
            <span className="h-0.5 w-16 bg-gradient-to-l from-transparent to-amber-300" />
            <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-sunset-gold">
            THIS DAY IS ALL ABOUT YOU!
          </h2>
          <p className="mt-4 text-amber-50/90 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed font-medium">
            Click anywhere in the sunset sky to launch custom fireworks—or press below
            to ignite the grand show for{" "}
            <span className="text-amber-300 font-bold">{birthdayName}</span>!
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {FLOATING_WISH_RIBBONS.map((wish, idx) => (
              <motion.span
                key={wish}
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 3 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
                className="px-3.5 py-1.5 rounded-full bg-white/12 border border-amber-200/40 text-amber-100 text-xs font-bold backdrop-blur-sm"
              >
                {wish}
              </motion.span>
            ))}
          </div>

          <div className="mt-9 flex flex-col items-center gap-4">
            <motion.button
              type="button"
              onClick={handleStartCelebration}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full font-extrabold text-sm sm:text-base tracking-wider uppercase text-emerald-950 bg-gradient-to-r from-amber-200 via-yellow-300 to-orange-300 shadow-[0_14px_42px_rgba(252,191,73,0.55)] cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-rose-600" />
              <span>START THE CELEBRATION</span>
            </motion.button>

            <AnimatePresence>
              {showActive && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-6 py-4 rounded-2xl bg-white/12 border border-amber-200/45 backdrop-blur-md max-w-lg"
                >
                  <p className="font-script text-4xl sm:text-5xl text-amber-200">
                    Sky Full of Birthday Magic!
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-amber-50/90 font-medium">
                    {launchCount > 1
                      ? `Fireworks finale launched ${launchCount} times — keep clicking the sky!`
                      : "Fireworks, confetti cannons & balloons launched! Tap the sky for more."}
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
