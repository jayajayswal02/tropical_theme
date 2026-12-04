"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HibiscusFlower({
  className = "",
  variant = "coral",
  size = 44,
}: {
  className?: string;
  variant?: "coral" | "plumeria" | "sunset" | "turquoise";
  size?: number;
}) {
  const palette =
    variant === "coral"
      ? { outer: "#e63946", mid: "#f25f5c", inner: "#ffb5a7", stamen: "#fde047" }
      : variant === "plumeria"
      ? { outer: "#f8edeb", mid: "#fffcf7", inner: "#fde68a", stamen: "#f59e0b" }
      : variant === "sunset"
      ? { outer: "#e85d04", mid: "#f77f00", inner: "#ffba08", stamen: "#fffbeb" }
      : { outer: "#0b525b", mid: "#14b8a6", inner: "#99f6e4", stamen: "#fde047" };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className={`pointer-events-none select-none drop-shadow-[0_4px_10px_rgba(6,59,54,0.18)] ${className}`}
    >
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 40 40)`}>
          <path
            d="M40 38 C26 20, 25 6, 40 5 C55 6, 54 20, 40 38 Z"
            fill={palette.outer}
            opacity="0.96"
          />
          <path
            d="M40 37 C30 23, 30 11, 40 9 C50 11, 50 23, 40 37 Z"
            fill={palette.mid}
            opacity="0.92"
          />
          <path
            d="M40 38 C35 28, 36 20, 40 19 C44 20, 45 28, 40 38 Z"
            fill={palette.inner}
            opacity="0.72"
          />
        </g>
      ))}
      <circle cx="40" cy="40" r="7.5" fill={palette.stamen} />
      <line x1="40" y1="40" x2="56" y2="24" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="57" cy="23" r="3" fill="#f59e0b" />
      <circle cx="53" cy="21" r="2" fill="#fde047" />
      <circle cx="59" cy="27" r="2" fill="#fde047" />
    </svg>
  );
}

export function PalmSilhouette({
  side = "left",
  className = "",
  dark = true,
}: {
  side?: "left" | "right";
  className?: string;
  dark?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const fill = dark ? "#042623" : "#0b524a";

  return (
    <motion.div
      aria-hidden="true"
      animate={
        prefersReducedMotion
          ? undefined
          : { rotate: side === "left" ? [-1.8, 2.4, -1.8] : [1.8, -2.4, 1.8] }
      }
      transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "bottom center" }}
      className={`pointer-events-none select-none ${side === "right" ? "-scale-x-100" : ""} ${className}`}
    >
      <svg viewBox="0 0 280 460" className="w-full h-full overflow-visible">
        {/* Curved Textured Trunk */}
        <path
          d="M14 460 Q44 300 108 134 L126 138 Q78 300 48 460 Z"
          fill={fill}
        />
        {/* Articulated Palm Fronds */}
        <path d="M114 136 Q32 82 -26 132 Q36 108 114 136 Z" fill={fill} />
        <path d="M114 136 Q64 26 -8 46 Q56 68 114 136 Z" fill={fill} />
        <path d="M114 136 Q138 14 226 38 Q164 64 114 136 Z" fill={fill} />
        <path d="M114 136 Q192 58 262 114 Q182 94 114 136 Z" fill={fill} />
        <path d="M114 136 Q196 118 248 188 Q174 146 114 136 Z" fill={fill} />
        <path d="M114 136 Q42 140 -14 206 Q54 166 114 136 Z" fill={fill} />
        {/* Coconuts */}
        <circle cx="106" cy="144" r="7" fill="#5c2c0c" />
        <circle cx="118" cy="148" r="6.5" fill="#78350f" />
        <circle cx="111" cy="154" r="6" fill="#451a03" />
      </svg>
    </motion.div>
  );
}

export function FairyLightsGarland({
  className = "",
  partyColors = false,
}: {
  className?: string;
  partyColors?: boolean;
}) {
  const bulbs = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    const x = 18 + t * 964;
    const y = 14 + Math.sin(t * Math.PI) * 38;
    const colorPool = partyColors
      ? ["#fde68a", "#ff7e67", "#2dd4bf", "#fcbf49", "#fffbeb"]
      : ["#fef08a", "#fde047", "#fdba74"];
    return { x, y, color: colorPool[i % colorPool.length] };
  });

  return (
    <div aria-hidden="true" className={`w-full pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 1000 76" preserveAspectRatio="none" className="w-full h-12 sm:h-16 overflow-visible">
        <path
          d="M0 12 Q500 88 1000 12"
          fill="none"
          stroke="rgba(253, 230, 138, 0.55)"
          strokeWidth="1.8"
        />
        {bulbs.map((b, idx) => (
          <g key={idx}>
            <circle cx={b.x} cy={b.y} r="15" fill={b.color} opacity="0.22" />
            <circle cx={b.x} cy={b.y} r="6.5" fill={b.color} opacity="0.45" />
            <circle cx={b.x} cy={b.y} r="4.5" fill={b.color} />
            <circle cx={b.x - 1.4} cy={b.y - 1.4} r="1.5" fill="#ffffff" opacity="0.95" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function OceanSunsetWaves({
  className = "",
  shoreColor = "#fff8ef",
}: {
  className?: string;
  shoreColor?: string;
}) {
  return (
    <div aria-hidden="true" className={`w-full overflow-hidden pointer-events-none select-none ${className}`}>
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="w-[106%] -ml-[3%] h-24 sm:h-32 animate-wave-drift"
      >
        <defs>
          <linearGradient id="oceanBand1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0b525b" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#0d9488" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#064e3b" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="oceanBand2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#fde68a" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#ff7e67" stopOpacity="0.44" />
          </linearGradient>
        </defs>
        <path
          d="M0,58 C240,118 480,14 720,66 C960,118 1200,18 1440,62 L1440,160 L0,160 Z"
          fill="url(#oceanBand1)"
        />
        <path
          d="M0,96 C260,52 520,136 780,88 C1040,42 1260,118 1440,92 L1440,160 L0,160 Z"
          fill="url(#oceanBand2)"
        />
        <path
          d="M0,126 C340,104 640,148 960,122 C1180,104 1330,134 1440,124 L1440,160 L0,160 Z"
          fill={shoreColor}
        />
      </svg>
    </div>
  );
}
