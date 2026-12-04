"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ButterflyProps {
  className?: string;
  color?: "gold" | "coral" | "turquoise" | "sunset";
  size?: number;
  delay?: number;
  duration?: number;
  driftX?: number;
  driftY?: number;
}

const PALETTES = {
  gold: {
    wingPrimary: "#fef08a",
    wingSecondary: "#f59e0b",
    glow: "rgba(251, 191, 36, 0.6)",
  },
  coral: {
    wingPrimary: "#fecdd3",
    wingSecondary: "#fb7185",
    glow: "rgba(251, 113, 133, 0.6)",
  },
  turquoise: {
    wingPrimary: "#ccfbf1",
    wingSecondary: "#14b8a6",
    glow: "rgba(20, 184, 166, 0.58)",
  },
  sunset: {
    wingPrimary: "#fed7aa",
    wingSecondary: "#f97316",
    glow: "rgba(249, 115, 22, 0.58)",
  },
};

export function Butterfly({
  className = "",
  color = "coral",
  size = 38,
  delay = 0,
  duration = 9,
  driftX = 28,
  driftY = 22,
}: ButterflyProps) {
  const prefersReducedMotion = useReducedMotion();
  const palette = PALETTES[color];

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      initial={{ x: 0, y: 0, rotate: -6 }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              x: [0, driftX, -driftX * 0.6, driftX * 0.4, 0],
              y: [0, -driftY, -driftY * 1.4, -driftY * 0.4, 0],
              rotate: [-6, 8, -10, 5, -6],
            }
      }
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        width: size,
        height: size,
        filter: `drop-shadow(0 0 10px ${palette.glow})`,
      }}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full overflow-visible">
        <motion.g
          style={{ transformOrigin: "32px 32px" }}
          animate={prefersReducedMotion ? undefined : { scaleX: [1, 0.35, 1] }}
          transition={{ duration: 0.48, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M31 30 C16 8, 4 18, 12 32 C16 38, 26 36, 31 33 Z"
            fill={palette.wingPrimary}
            fillOpacity="0.94"
            stroke={palette.wingSecondary}
            strokeWidth="1.2"
          />
          <path
            d="M31 34 C20 36, 12 46, 20 52 C26 56, 30 46, 31 36 Z"
            fill={palette.wingSecondary}
            fillOpacity="0.86"
          />
          <circle cx="17" cy="24" r="2.2" fill="#fffbeb" opacity="0.9" />
        </motion.g>

        <motion.g
          style={{ transformOrigin: "32px 32px" }}
          animate={prefersReducedMotion ? undefined : { scaleX: [1, 0.35, 1] }}
          transition={{ duration: 0.48, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M33 30 C48 8, 60 18, 52 32 C48 38, 38 36, 33 33 Z"
            fill={palette.wingPrimary}
            fillOpacity="0.94"
            stroke={palette.wingSecondary}
            strokeWidth="1.2"
          />
          <path
            d="M33 34 C44 36, 52 46, 44 52 C38 56, 34 46, 33 36 Z"
            fill={palette.wingSecondary}
            fillOpacity="0.86"
          />
          <circle cx="47" cy="24" r="2.2" fill="#fffbeb" opacity="0.9" />
        </motion.g>

        <ellipse cx="32" cy="34" rx="2" ry="9" fill="#fef3c7" />
        <path
          d="M31 25 Q27 17 24 16 M33 25 Q37 17 40 16"
          stroke="#fde68a"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
