"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Butterfly } from "./Butterfly";
import { HibiscusFlower } from "./TropicalDecor";

interface TropicalAtmosphereProps {
  celebrationMode: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaDir: number;
  color: string;
  kind: "orb" | "star" | "petal";
  rot: number;
  vRot: number;
}

const AMBIENT_BALLOONS = [
  { left: "4%", color: "from-rose-300 via-rose-500 to-orange-400", delay: 0, duration: 15 },
  { left: "16%", color: "from-amber-200 via-yellow-400 to-amber-500", delay: 3.5, duration: 17 },
  { left: "82%", color: "from-teal-200 via-teal-400 to-emerald-600", delay: 1.8, duration: 16 },
  { left: "93%", color: "from-orange-200 via-rose-400 to-pink-500", delay: 5.2, duration: 14 },
];

const EXTRA_PARTY_BALLOONS = [
  { left: "28%", color: "from-yellow-200 via-amber-400 to-orange-500", delay: 0.9, duration: 13 },
  { left: "46%", color: "from-rose-200 via-pink-500 to-rose-600", delay: 2.2, duration: 12 },
  { left: "65%", color: "from-cyan-200 via-teal-400 to-cyan-600", delay: 1.1, duration: 13.5 },
  { left: "74%", color: "from-amber-200 via-orange-400 to-rose-500", delay: 4.1, duration: 11.5 },
];

export function TropicalAtmosphere({ celebrationMode }: TropicalAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();

    const palette = ["#fbbf24", "#fb7185", "#f97316", "#14b8a6", "#fde047"];
    const baseCount = width < 640 ? 34 : 64;
    const count = prefersReducedMotion ? 18 : celebrationMode ? baseCount + 45 : baseCount;

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (celebrationMode ? 0.65 : 0.35),
      vy: (celebrationMode ? 0.32 : 0.18) + Math.random() * 0.45,
      radius: 1.6 + Math.random() * 2.6,
      alpha: 0.25 + Math.random() * 0.55,
      alphaDir: Math.random() > 0.5 ? 0.008 : -0.008,
      color: palette[idx % palette.length],
      kind: idx % 5 === 0 ? "petal" : idx % 3 === 0 ? "star" : "orb",
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
    }));

    const drawStar = (cx: number, cy: number, r: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 2);
      ctx.lineTo(cx + r * 0.55, cy - r * 0.55);
      ctx.lineTo(cx + r * 2, cy);
      ctx.lineTo(cx + r * 0.55, cy + r * 0.55);
      ctx.lineTo(cx, cy + r * 2);
      ctx.lineTo(cx - r * 0.55, cy + r * 0.55);
      ctx.lineTo(cx - r * 2, cy);
      ctx.lineTo(cx - r * 0.55, cy - r * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha * 0.82;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.radius * 2.1, p.radius * 1.15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vRot;
          p.alpha += p.alphaDir;
          if (p.alpha >= 0.88 || p.alpha <= 0.18) p.alphaDir *= -1;
          if (p.y > height + 14) {
            p.y = -12;
            p.x = Math.random() * width;
          }
          if (p.x > width + 14) p.x = -12;
          if (p.x < -14) p.x = width + 12;
        }

        if (p.kind === "petal") {
          drawPetal(p);
        } else if (p.kind === "star") {
          drawStar(p.x, p.y, p.radius * 1.15, p.color, p.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [celebrationMode, prefersReducedMotion]);

  const activeBalloons = celebrationMode
    ? [...AMBIENT_BALLOONS, ...EXTRA_PARTY_BALLOONS]
    : AMBIENT_BALLOONS;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Sunset & Lagoon Ambient Aura */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : orbTopY }}
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.12, 1], x: [0, 30, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-24 w-[420px] h-[420px] sm:w-[640px] sm:h-[640px] rounded-full bg-orange-300/30 blur-[130px]"
      />
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : orbBottomY }}
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.14, 0.96, 1], x: [0, -35, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 -right-28 w-[380px] h-[380px] sm:w-[560px] sm:h-[560px] rounded-full bg-rose-300/28 blur-[130px]"
      />
      <motion.div
        animate={prefersReducedMotion ? undefined : { opacity: [0.3, 0.5, 0.3], scale: [0.95, 1.08, 0.95] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-140px] left-1/3 w-[440px] h-[440px] rounded-full bg-teal-300/25 blur-[130px]"
      />

      {/* Celebration Mode Rotating Party Beams */}
      {celebrationMode && !prefersReducedMotion && (
        <div className="absolute inset-0 opacity-35">
          <motion.div
            animate={{ rotate: [-18, 22, -18] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "top center" }}
            className="absolute -top-10 left-[18%] w-52 h-[95vh] bg-gradient-to-b from-amber-300/45 via-rose-400/15 to-transparent blur-2xl"
          />
          <motion.div
            animate={{ rotate: [20, -20, 20] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "top center" }}
            className="absolute -top-10 right-[18%] w-52 h-[95vh] bg-gradient-to-b from-teal-300/45 via-orange-300/15 to-transparent blur-2xl"
          />
        </div>
      )}

      {/* Golden Sparkles & Tropical Petals Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Rising Tropical Balloons */}
      {!prefersReducedMotion &&
        activeBalloons.map((b, idx) => (
          <motion.div
            key={`${b.left}-${idx}`}
            className="hidden md:flex absolute -bottom-24 flex-col items-center opacity-70"
            style={{ left: b.left }}
            animate={{
              y: [0, -1100],
              x: [0, idx % 2 === 0 ? 22 : -22, 0],
            }}
            transition={{
              duration: b.duration,
              delay: b.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div
              className={`w-10 h-13 rounded-[50%_50%_46%_46%] bg-gradient-to-br ${b.color} border border-white/60 shadow-[0_8px_22px_rgba(249,115,22,0.22)]`}
            />
            <div className="w-px h-12 bg-amber-500/45" />
          </motion.div>
        ))}

      {/* Tropical Butterflies */}
      <div className="hidden sm:block">
        <Butterfly className="absolute top-[22%] left-[6%]" color="gold" size={36} delay={0.3} duration={11} />
        <Butterfly className="absolute top-[50%] right-[5%]" color="coral" size={40} delay={1.6} duration={12} driftX={-30} />
        <Butterfly className="absolute bottom-[18%] left-[10%]" color="turquoise" size={34} delay={2.8} duration={10} />
      </div>

      {/* Subtle Corner Tropical Flowers */}
      <div className="hidden lg:block absolute top-28 left-4 opacity-50">
        <HibiscusFlower variant="coral" size={46} />
      </div>
      <div className="hidden lg:block absolute bottom-16 right-6 opacity-50">
        <HibiscusFlower variant="turquoise" size={48} />
      </div>

      <motion.div
        animate={prefersReducedMotion ? undefined : { opacity: [0.4, 0.85, 0.4], rotate: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-28 right-[14%] text-amber-500/55 hidden md:block"
      >
        <Sparkles className="w-6 h-6" />
      </motion.div>
    </div>
  );
}
