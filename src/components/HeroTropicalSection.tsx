"use client";

import {
  ChangeEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowDown,
  Camera,
  Gift,
  Heart,
  Palmtree,
  RotateCcw,
  Sparkles,
  Sun,
} from "lucide-react";
import { HERO_PHOTO } from "@/data/birthdayData";
import { BirthdayCountdown } from "./BirthdayCountdown";
import { GiftStage, MagicalGiftBox3D } from "./MagicalGiftBox3D";
import {
  FairyLightsGarland,
  HibiscusFlower,
  OceanSunsetWaves,
  PalmSilhouette,
} from "./TropicalDecor";
import { playMagicalChime } from "@/utils/magicAudio";

interface HeroTropicalSectionProps {
  birthdayName: string;
  giftOpened: boolean;
  onGiftOpened: () => void;
  muted: boolean;
}

const HERO_BALLOONS = [
  { left: "2.5%", top: "24%", grad: "from-amber-100 via-yellow-300 to-amber-500", delay: 0 },
  { left: "6%", top: "54%", grad: "from-rose-200 via-rose-400 to-orange-500", delay: 0.9 },
  { right: "2.5%", top: "22%", grad: "from-teal-200 via-teal-400 to-emerald-600", delay: 0.5 },
  { right: "6%", top: "50%", grad: "from-orange-200 via-rose-300 to-rose-500", delay: 1.3 },
];

const HERO_PETALS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${7 + ((i * 8) % 86)}%`,
  delay: (i % 5) * 1.1,
  duration: 8 + (i % 4) * 1.5,
  color: i % 3 === 0 ? "#fb7185" : i % 3 === 1 ? "#fde047" : "#fb923c",
}));

const STORAGE_KEY = "tropical-hero-photo";
const PHOTO_EVENT = "tropical-hero-photo-change";

function subscribeHeroPhoto(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PHOTO_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PHOTO_EVENT, callback);
  };
}

function getHeroPhotoSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getHeroPhotoServerSnapshot(): string | null {
  return null;
}

export function HeroTropicalSection({
  birthdayName,
  giftOpened,
  onGiftOpened,
  muted,
}: HeroTropicalSectionProps) {
  const [stage, setStage] = useState<GiftStage>(giftOpened ? "opened" : "idle");
  const [sessionPhoto, setSessionPhoto] = useState<string | null>(null);
  const storedPhoto = useSyncExternalStore(
    subscribeHeroPhoto,
    getHeroPhotoSnapshot,
    getHeroPhotoServerSnapshot
  );
  const customPhoto = sessionPhoto ?? storedPhoto;
  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const fireBirthdayConfetti = useCallback(() => {
    if (typeof window === "undefined") return;
    const colors = ["#fde047", "#f25f5c", "#f77f00", "#14b8a6", "#fffbeb"];
    void confetti({
      particleCount: 130,
      spread: 100,
      origin: { y: 0.56 },
      colors,
      ticks: 260,
      scalar: 1.15,
    });
    const t1 = window.setTimeout(() => {
      void confetti({ particleCount: 70, angle: 60, spread: 70, origin: { x: 0.1, y: 0.65 }, colors });
      void confetti({ particleCount: 70, angle: 120, spread: 70, origin: { x: 0.9, y: 0.65 }, colors });
    }, 240);
    timersRef.current.push(t1);
  }, []);

  const handleOpenSurprise = useCallback(() => {
    if (stage !== "idle") return;
    clearTimers();
    playMagicalChime("gift", muted);

    if (prefersReducedMotion) {
      setStage("opened");
      fireBirthdayConfetti();
      onGiftOpened();
      return;
    }

    setStage("shaking");
    timersRef.current.push(
      window.setTimeout(() => setStage("untying"), 620),
      window.setTimeout(() => {
        setStage("opening");
        fireBirthdayConfetti();
      }, 1300),
      window.setTimeout(() => {
        setStage("opened");
        onGiftOpened();
      }, 2150)
    );
  }, [clearTimers, fireBirthdayConfetti, muted, onGiftOpened, prefersReducedMotion, stage]);

  const handleReplay = () => {
    clearTimers();
    setStage("idle");
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : null;
      if (!result) return;
      setSessionPhoto(result);
      try {
        window.localStorage.setItem(STORAGE_KEY, result);
        window.dispatchEvent(new Event(PHOTO_EVENT));
      } catch {
        // Ignore quota errors
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = () => {
    setSessionPhoto(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(PHOTO_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #1d0f33 0%, #6b183d 22%, #c93442 46%, #f07b26 68%, #fbd085 84%, #0d9488 94%, #faf3e8 100%)",
      }}
    >
      {/* Glowing Setting Sun & Warm Horizon Halo */}
      <div
        aria-hidden="true"
        className="absolute top-[16%] left-1/2 -translate-x-1/2 w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,253,240,0.95) 0%, rgba(254,240,138,0.62) 28%, rgba(247,127,0,0.32) 58%, transparent 78%)",
          filter: "blur(8px)",
        }}
      />

      {/* Overhead Fairy Lights Canopy */}
      <div className="absolute top-12 sm:top-14 inset-x-0 z-10 opacity-90">
        <FairyLightsGarland />
      </div>

      {/* Swaying Coconut Palm Canopies */}
      <PalmSilhouette
        side="left"
        className="hidden md:block absolute bottom-14 -left-14 lg:-left-8 w-52 lg:w-72 h-80 lg:h-[430px] z-10 opacity-85"
      />
      <PalmSilhouette
        side="right"
        className="hidden md:block absolute bottom-14 -right-14 lg:-right-8 w-52 lg:w-72 h-80 lg:h-[430px] z-10 opacity-85"
      />

      {/* Drifting Tropical Petals */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {HERO_PETALS.map((petal) => (
            <motion.div
              key={petal.id}
              className="absolute -top-6 w-3.5 h-2 rounded-full opacity-80"
              style={{ left: petal.left, backgroundColor: petal.color }}
              animate={{
                y: ["0vh", "95vh"],
                x: [0, 28, -22, 14],
                rotate: [0, 200, 380],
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

      {/* Floating Sunset Balloons */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-10">
        {HERO_BALLOONS.map((b, idx) => (
          <motion.div
            key={idx}
            className="hidden xl:flex absolute flex-col items-center opacity-90"
            style={{ left: b.left, right: b.right, top: b.top }}
            animate={prefersReducedMotion ? undefined : { y: [0, -18, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 5.5 + idx, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              className={`w-12 h-15 rounded-[50%_50%_46%_46%] bg-gradient-to-br ${b.grad} border border-white/75 shadow-[0_10px_28px_rgba(247,127,0,0.3)] relative`}
            >
              <div className="absolute top-2.5 left-2.5 w-3 h-4 rounded-full bg-white/55 -rotate-12" />
            </div>
            <svg width="16" height="44" viewBox="0 0 16 44" className="opacity-75">
              <path d="M8 0 Q12 14 7 26 T9 44" fill="none" stroke="#fde68a" strokeWidth="1.4" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* ==================== SPLIT EDITORIAL + INTERACTIVE STAGE ==================== */}
      <div className="relative z-20 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* LEFT COLUMN: Editorial Headline, Countdown & Actions */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/65 backdrop-blur-md border border-amber-200/45 text-amber-200 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] mb-4"
          >
            <Sun className="w-3.5 h-3.5 text-amber-300" />
            <span>Hawaiian Sunset Birthday Party</span>
            <Palmtree className="w-3.5 h-3.5 text-teal-300" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-serif text-4xl sm:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.04] text-sunset-gold drop-shadow-[0_6px_26px_rgba(0,0,0,0.35)]"
          >
            Happy Birthday,{" "}
            <span className="italic font-medium text-white">{birthdayName}!</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-4 max-w-xl text-sm sm:text-lg text-amber-50/95 font-medium leading-relaxed drop-shadow-sm"
          >
            Something magical is waiting for you on the shore—unwrap your coral
            treasure box, raise a seaside toast, light the candles, and watch the
            sunset sky burst into celebration.
          </motion.p>

          {/* Integrated Countdown */}
          <div className="mt-2 w-full flex justify-center lg:justify-start">
            <BirthdayCountdown />
          </div>

          {/* Primary Action Bar or Unlocked Celebration Banner */}
          <div className="mt-7 w-full flex flex-col items-center lg:items-start">
            <AnimatePresence mode="wait">
              {stage !== "opened" ? (
                <motion.div
                  key="hero-ctas"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
                >
                  <button
                    type="button"
                    onClick={handleOpenSurprise}
                    disabled={stage !== "idle"}
                    className="inline-flex items-center gap-2.5 px-7 sm:px-8 py-4 rounded-full font-extrabold text-xs sm:text-sm tracking-widest uppercase text-emerald-950 bg-gradient-to-r from-amber-200 via-yellow-300 to-orange-300 shadow-[0_14px_38px_rgba(252,191,73,0.5)] hover:shadow-[0_18px_50px_rgba(251,113,133,0.55)] hover:scale-[1.03] active:scale-[0.98] transition-all disabled:opacity-75 cursor-pointer"
                  >
                    <Gift className="w-4 h-4 text-rose-600" />
                    <span>
                      {stage === "idle"
                        ? "Open Your Magical Gift"
                        : stage === "shaking"
                        ? "Awakening Magic..."
                        : stage === "untying"
                        ? "Untying Ribbons..."
                        : "Bursting Starlight..."}
                    </span>
                  </button>

                  <a
                    href="#party"
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-full font-bold text-xs sm:text-sm tracking-wider uppercase text-amber-50 bg-emerald-950/60 hover:bg-emerald-950/80 border border-amber-200/45 backdrop-blur-md transition-colors"
                  >
                    <span>Explore The Party</span>
                    <ArrowDown className="w-4 h-4 text-amber-300" />
                  </a>
                </motion.div>
              ) : (
                <motion.div
                  key="hero-opened"
                  initial={{ opacity: 0, y: 14, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="linen-surface rounded-3xl px-6 py-5 max-w-lg text-center lg:text-left"
                >
                  <p className="font-script text-3xl sm:text-4xl text-rose-600 leading-none">
                    Something Magical Is Unlocked!
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-emerald-950/85 font-semibold">
                    Coral treasures, beach party lights, candlelit cake &amp; fireworks await below.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                    <a
                      href="#gifts"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-950 hover:bg-emerald-800 text-amber-100 text-xs font-bold transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Open More Surprises</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-amber-100 hover:bg-amber-200 border border-amber-300 text-emerald-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Wrap Again</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT COLUMN: Beachside 3D Gift Showcase + Tilted Polaroid Keepsake */}
        <div className="lg:col-span-6 relative flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-6">
          {/* 3D Coral & Gold Gift Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex flex-col items-center"
          >
            <MagicalGiftBox3D
              stage={stage}
              onBoxClick={stage === "idle" ? handleOpenSurprise : undefined}
            />
            {stage === "idle" && (
              <span className="-mt-2 px-3.5 py-1 rounded-full bg-emerald-950/65 backdrop-blur-md border border-amber-200/40 text-amber-100 text-[11px] font-bold tracking-wide">
                Tap the 3D gift box to untie
              </span>
            )}
          </motion.div>

          {/* Overlapping / Docked Tropical Keepsake Photo Polaroid */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 2.5 }}
            animate={{ opacity: 1, y: 0, rotate: 2.5 }}
            transition={{ duration: 0.75, delay: 0.32 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            className="relative w-full max-w-[290px] sm:max-w-[310px] lg:self-end lg:-mt-10 lg:mr-4 z-30"
          >
            <div className="absolute -top-3.5 -right-3 z-20 w-9 h-9 rounded-full bg-gradient-to-br from-rose-500 to-orange-500 text-white flex items-center justify-center shadow-md border-2 border-white">
              <Heart className="w-4 h-4 fill-white" />
            </div>
            <div className="absolute -bottom-3.5 -left-3.5 z-20">
              <HibiscusFlower variant="coral" size={40} />
            </div>

            <div className="linen-surface rounded-2xl p-2.5 sm:p-3 shadow-[0_24px_60px_rgba(4,28,33,0.4)]">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-orange-50 border border-amber-300/60">
                {customPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={customPhoto}
                    alt="Uploaded Birthday Hero Photo"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <Image
                    src={HERO_PHOTO.src}
                    alt={HERO_PHOTO.alt}
                    fill
                    priority
                    sizes="310px"
                    className="object-cover object-center"
                  />
                )}
                <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-white/92 text-emerald-950 text-[10px] font-extrabold tracking-wide border border-amber-200">
                  {HERO_PHOTO.badge}
                </span>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                aria-label="Upload birthday photo for hero section"
              />

              <div className="pt-2.5 pb-0.5 px-1 flex items-center justify-between gap-2">
                <div className="text-left">
                  <p className="font-script text-2xl text-rose-600 leading-none">
                    {HERO_PHOTO.title}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950 hover:bg-emerald-800 text-amber-100 text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Camera className="w-3 h-3" />
                    <span>Photo</span>
                  </button>
                  {customPhoto && (
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      className="px-2 py-1 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-900 text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Ocean Sunset Waves Horizon */}
      <div className="absolute bottom-0 inset-x-0 z-10 pointer-events-none">
        <OceanSunsetWaves shoreColor="#faf3e8" />
      </div>
    </section>
  );
}
