"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import { Butterfly } from "./Butterfly";
import { HibiscusFlower } from "./TropicalDecor";

export type GiftStage = "idle" | "shaking" | "untying" | "opening" | "opened";

interface MagicalGiftBox3DProps {
  stage: GiftStage;
  onBoxClick?: () => void;
}

const EXPLOSION_STARS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const distance = 120 + (i % 3) * 44;
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 45,
    scale: 0.75 + (i % 4) * 0.22,
    delay: (i % 5) * 0.03,
    isGold: i % 2 === 0,
  };
});

export function MagicalGiftBox3D({ stage, onBoxClick }: MagicalGiftBox3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const isUntyingOrLater =
    stage === "untying" || stage === "opening" || stage === "opened";
  const isLidOpen = stage === "opening" || stage === "opened";
  const isBursting = stage === "opening" || stage === "opened";

  return (
    <div
      className="relative flex items-center justify-center select-none pt-20 sm:pt-24 pb-6 [--box:158px] sm:[--box:196px] [--half:79px] sm:[--half:98px] [--lid:172px] sm:[--lid:212px] [--lidHalf:86px] sm:[--lidHalf:106px]"
      style={{ minHeight: "340px" }}
    >
      {/* Volumetric Coral & Champagne Glow */}
      <motion.div
        aria-hidden="true"
        animate={
          isBursting
            ? { scale: [1, 1.5, 1.28], opacity: [0.75, 1, 0.9] }
            : prefersReducedMotion
            ? undefined
            : { scale: [0.95, 1.09, 0.95], opacity: [0.58, 0.86, 0.58] }
        }
        transition={{
          duration: isBursting ? 1.1 : 4.2,
          repeat: isBursting ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-12 w-76 h-76 sm:w-[430px] sm:h-[430px] rounded-full pointer-events-none"
        style={{
          background: isBursting
            ? "radial-gradient(circle, rgba(254,240,138,0.95) 0%, rgba(242,95,92,0.5) 45%, rgba(13,148,136,0.22) 72%, transparent 82%)"
            : "radial-gradient(circle, rgba(252,191,73,0.6) 0%, rgba(242,95,92,0.34) 48%, rgba(247,127,0,0.2) 72%, transparent 82%)",
          filter: "blur(26px)",
        }}
      />

      <Butterfly className="absolute top-6 left-0 sm:-left-6 z-20" color="gold" size={34} delay={0.2} duration={7.5} />
      <Butterfly className="absolute top-10 right-0 sm:-right-6 z-20" color="turquoise" size={32} delay={1.1} duration={8.5} driftX={-22} />

      {/* Radiant Light Shafts on Open */}
      <AnimatePresence>
        {isBursting && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.35 }}
            animate={{ opacity: [0, 0.98, 0.78], scale: [0.35, 1.24, 1.06] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="absolute top-6 w-72 h-72 sm:w-96 sm:h-96 pointer-events-none"
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  "conic-gradient(from 230deg at 50% 65%, transparent 0deg, rgba(253,224,71,0.75) 20deg, transparent 42deg, rgba(247,127,0,0.55) 75deg, transparent 102deg, rgba(242,95,92,0.5) 132deg, transparent 160deg, rgba(254,240,138,0.65) 200deg, transparent 360deg)",
                filter: "blur(10px)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Outward Starlight Burst */}
      <AnimatePresence>
        {isBursting && (
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none flex items-center justify-center z-30">
            {EXPLOSION_STARS.map((star) => (
              <motion.div
                key={star.id}
                initial={{ x: 0, y: 20, scale: 0, opacity: 1 }}
                animate={{
                  x: star.x,
                  y: star.y,
                  scale: [0, star.scale * 1.35, star.scale * 0.7],
                  opacity: [0, 1, 0],
                  rotate: [0, 180],
                }}
                transition={{ duration: 1.5, delay: star.delay, ease: "easeOut" }}
                className="absolute"
              >
                {star.isGold ? (
                  <Star className="w-5 h-5 text-amber-400 fill-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.95)]" />
                ) : (
                  <Sparkles className="w-5 h-5 text-rose-500 drop-shadow-[0_0_8px_rgba(242,95,92,0.9)]" />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* 3D Interactive Coral Silk & Foil Gift Box */}
      <motion.button
        type="button"
        onClick={onBoxClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={
          stage === "idle"
            ? "Magical coral and gold 3D birthday gift box. Click to open your surprise."
            : "Magical tropical birthday gift box"
        }
        className="relative perspective-1200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-3xl p-4 cursor-pointer group"
        animate={
          stage === "shaking"
            ? { rotateZ: [0, -6, 6, -5, 5, -3, 3, 0], scale: [1, 1.05, 0.98, 1.06, 1] }
            : prefersReducedMotion
            ? undefined
            : { y: [0, -9, 0] }
        }
        transition={
          stage === "shaking"
            ? { duration: 0.6, ease: "easeInOut" }
            : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
        }
        whileHover={stage === "idle" ? { scale: 1.04 } : undefined}
      >
        <div
          className="relative preserve-3d transition-transform duration-700"
          style={{
            width: "var(--box)",
            height: "var(--box)",
            transform: isLidOpen
              ? "rotateX(-16deg) rotateY(-24deg) translateY(28px)"
              : hovered
              ? "rotateX(-12deg) rotateY(-20deg)"
              : "rotateX(-18deg) rotateY(-28deg)",
          }}
        >
          {/* Ground Shadow */}
          <div
            className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-4 w-[122%] h-12 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse, rgba(6,59,54,0.34) 0%, rgba(214,40,57,0.22) 52%, transparent 76%)",
              transform: "rotateX(82deg) translateZ(-36px)",
              filter: "blur(8px)",
            }}
          />

          {/* Front Face */}
          <div
            className="absolute inset-0 rounded-md border-2 border-amber-200/85 overflow-hidden"
            style={{
              transform: "translateZ(var(--half))",
              background: "linear-gradient(155deg, #ff9e8a 0%, #f25f5c 46%, #d62839 100%)",
              boxShadow: "inset 0 0 28px rgba(255,255,255,0.28), 0 0 22px rgba(252,191,73,0.4)",
            }}
          >
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10 border-x border-amber-50/85"
              style={{
                background:
                  "linear-gradient(90deg, #b6831b 0%, #fde047 34%, #fffbeb 52%, #fcbf49 72%, #b6831b 100%)",
                boxShadow: "0 0 22px rgba(251, 191, 36, 0.7)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rose-950/20 via-transparent to-white/20" />
          </div>

          {/* Back Face */}
          <div
            className="absolute inset-0 rounded-md border border-amber-200/50"
            style={{
              transform: "rotateY(180deg) translateZ(var(--half))",
              background: "linear-gradient(155deg, #b51734 0%, #881337 100%)",
            }}
          >
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10"
              style={{ background: "linear-gradient(90deg, #b6831b 0%, #fcbf49 50%, #b6831b 100%)" }}
            />
          </div>

          {/* Right Face */}
          <div
            className="absolute inset-0 rounded-md border-2 border-amber-200/80 overflow-hidden"
            style={{
              transform: "rotateY(90deg) translateZ(var(--half))",
              background: "linear-gradient(160deg, #f25f5c 0%, #d62839 55%, #a4133c 100%)",
            }}
          >
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10 border-x border-amber-50/75"
              style={{
                background:
                  "linear-gradient(90deg, #b6831b 0%, #fde047 34%, #fffbeb 52%, #fcbf49 72%, #b6831b 100%)",
                boxShadow: "0 0 18px rgba(251, 191, 36, 0.55)",
              }}
            />
          </div>

          {/* Left Face */}
          <div
            className="absolute inset-0 rounded-md border border-amber-200/60 overflow-hidden"
            style={{
              transform: "rotateY(-90deg) translateZ(var(--half))",
              background: "linear-gradient(160deg, #e63946 0%, #b51734 60%, #800f2f 100%)",
            }}
          >
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10 border-x border-amber-100/60"
              style={{ background: "linear-gradient(90deg, #b6831b 0%, #fcbf49 50%, #b6831b 100%)" }}
            />
          </div>

          {/* Bottom Face */}
          <div
            className="absolute inset-0 rounded-md"
            style={{ transform: "rotateX(-90deg) translateZ(var(--half))", background: "#780016" }}
          />

          {/* Glowing Interior Cavity */}
          <div
            className="absolute inset-0 rounded-md transition-all duration-700"
            style={{
              transform: "rotateX(90deg) translateZ(calc(var(--half) - 2px))",
              background: isBursting
                ? "radial-gradient(circle, #ffffff 14%, #fef08a 42%, #f25f5c 78%, #f77f00 100%)"
                : "radial-gradient(circle, #fef3c7 5%, #f25f5c 68%, #9f1239 100%)",
              boxShadow: isBursting
                ? "0 0 70px 26px rgba(253, 224, 71, 0.92)"
                : "inset 0 0 24px rgba(253, 224, 71, 0.35)",
            }}
          />

          {/* Rising Golden Orb */}
          <AnimatePresence>
            {isBursting && (
              <motion.div
                initial={{ opacity: 0, scale: 0.4, y: 10 }}
                animate={{ opacity: 1, scale: 1.25, y: -52 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: "easeOut" }}
                className="absolute left-1/2 top-0 -translate-x-1/2 w-28 h-28 sm:w-36 sm:h-36 rounded-full pointer-events-none"
                style={{
                  transform: "translateZ(0px)",
                  background:
                    "radial-gradient(circle, #ffffff 0%, #fef08a 42%, rgba(252,191,73,0.5) 72%, transparent 82%)",
                  filter: "blur(6px)",
                }}
              />
            )}
          </AnimatePresence>

          {/* 3D Hinged Lid */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 preserve-3d"
            style={{
              width: "var(--lid)",
              height: "36px",
              top: "-23px",
              transformOrigin: "50% 100% calc(var(--lidHalf) * -1)",
            }}
            animate={{
              rotateX: isLidOpen ? 84 : 0,
              y: isLidOpen ? -8 : 0,
            }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Lid Top Plate */}
            <div
              className="absolute left-0 rounded-md border-2 border-amber-200/90"
              style={{
                width: "var(--lid)",
                height: "var(--lid)",
                top: "calc(var(--lidHalf) * -1)",
                transform: "rotateX(90deg)",
                background: "linear-gradient(135deg, #ffb5a7 0%, #f25f5c 52%, #d62839 100%)",
                boxShadow: "inset 0 0 28px rgba(255, 255, 255, 0.3)",
              }}
            >
              <div
                className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10 border-x border-amber-50/75"
                style={{ background: "linear-gradient(90deg, #b6831b 0%, #fde047 38%, #fffbeb 52%, #fcbf49 75%, #b6831b 100%)" }}
              />
              <div
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 sm:h-10 border-y border-amber-50/75"
                style={{ background: "linear-gradient(180deg, #b6831b 0%, #fde047 38%, #fffbeb 52%, #fcbf49 75%, #b6831b 100%)" }}
              />
              <HibiscusFlower className="absolute top-2 left-2" variant="plumeria" size={36} />
              <HibiscusFlower className="absolute bottom-2 right-2" variant="sunset" size={36} />
            </div>

            {/* Lid Front Skirt */}
            <div
              className="absolute inset-0 rounded-t-md border-2 border-amber-200/85 overflow-hidden"
              style={{
                transform: "translateZ(var(--lidHalf))",
                background: "linear-gradient(180deg, #ff9e8a 0%, #d62839 100%)",
                boxShadow: "0 8px 18px rgba(159,18,57,0.3)",
              }}
            >
              <div
                className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10"
                style={{ background: "linear-gradient(90deg, #b6831b 0%, #fde047 45%, #fffbeb 55%, #b6831b 100%)" }}
              />
            </div>

            <div
              className="absolute inset-0 rounded-t-md border border-amber-200/40"
              style={{ transform: "rotateY(180deg) translateZ(var(--lidHalf))", background: "#9f1239" }}
            />

            <div
              className="absolute inset-0 rounded-t-md border-2 border-amber-200/75 overflow-hidden"
              style={{
                transform: "rotateY(90deg) translateZ(var(--lidHalf))",
                background: "linear-gradient(180deg, #f25f5c 0%, #b51734 100%)",
              }}
            >
              <div
                className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10"
                style={{ background: "linear-gradient(90deg, #b6831b 0%, #fde047 45%, #fffbeb 55%, #b6831b 100%)" }}
              />
            </div>

            <div
              className="absolute inset-0 rounded-t-md border border-amber-200/50 overflow-hidden"
              style={{ transform: "rotateY(-90deg) translateZ(var(--lidHalf))", background: "#b51734" }}
            >
              <div
                className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10"
                style={{ background: "linear-gradient(90deg, #b6831b 0%, #fcbf49 50%, #b6831b 100%)" }}
              />
            </div>

            {/* Golden Satin Bow + Fluttering Tails */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 -top-13 w-44 h-20 pointer-events-none preserve-3d"
              style={{ transform: "translateZ(0px)" }}
              animate={
                isUntyingOrLater
                  ? { y: -42, scale: 1.25, opacity: 0, rotateZ: 18 }
                  : { y: 0, scale: 1, opacity: 1, rotateZ: 0 }
              }
              transition={{ duration: 0.72, ease: "easeOut" }}
            >
              <div
                className="absolute left-3 top-2 w-16 h-10 rounded-full border-2 border-amber-50/95"
                style={{
                  transform: "rotate(-22deg)",
                  background: "linear-gradient(135deg, #fef08a 0%, #fcbf49 55%, #b6831b 100%)",
                  boxShadow: "0 0 24px rgba(252, 191, 73, 0.8)",
                }}
              />
              <div
                className="absolute right-3 top-2 w-16 h-10 rounded-full border-2 border-amber-50/95"
                style={{
                  transform: "rotate(22deg)",
                  background: "linear-gradient(225deg, #fef08a 0%, #fcbf49 55%, #b6831b 100%)",
                  boxShadow: "0 0 24px rgba(252, 191, 73, 0.8)",
                }}
              />
              <div
                className="absolute left-9 top-4 w-11 h-7 rounded-full border border-white/85"
                style={{ transform: "rotate(-10deg)", background: "linear-gradient(135deg, #fffbeb 0%, #f59e0b 80%)" }}
              />
              <div
                className="absolute right-9 top-4 w-11 h-7 rounded-full border border-white/85"
                style={{ transform: "rotate(10deg)", background: "linear-gradient(225deg, #fffbeb 0%, #f59e0b 80%)" }}
              />
              <div
                className="absolute left-1/2 -translate-x-1/2 top-4 w-9 h-9 rounded-full border-2 border-white"
                style={{
                  background: "radial-gradient(circle at 30% 30%, #ffffff 0%, #fde047 45%, #b6831b 100%)",
                  boxShadow: "0 0 28px rgba(253, 224, 71, 0.98)",
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
}
