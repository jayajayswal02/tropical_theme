"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Heart,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { MEMORIES, VIDEO_REELS } from "@/data/birthdayData";
import { HibiscusFlower } from "./TropicalDecor";
import { playMagicalChime } from "@/utils/magicAudio";

interface MemoryGallerySectionProps {
  muted: boolean;
}

export function MemoryGallerySection({ muted }: MemoryGallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isPlayingReel, setIsPlayingReel] = useState(false);
  const [reelProgress, setReelProgress] = useState(0);
  const [reelMuted, setReelMuted] = useState(false);
  const videoCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);

  const activeReel = VIDEO_REELS[activeReelIdx];
  const selectedMemory = selectedIndex !== null ? MEMORIES[selectedIndex] : null;

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + MEMORIES.length) % MEMORIES.length
    );
  }, []);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % MEMORIES.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose, handleNext, handlePrev, selectedIndex]);

  useEffect(() => {
    const canvas = videoCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let time = reelProgress * activeReel.duration;

    const renderScene = (t: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const [c1, c2, c3, c4] = activeReel.palette;

      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#0b2426");
      grad.addColorStop(0.45, c1);
      grad.addColorStop(0.8, c2);
      grad.addColorStop(1, c4);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const sunY = h * 0.42 + Math.sin(t * 0.4) * 10;
      const sunGrad = ctx.createRadialGradient(w / 2, sunY, 8, w / 2, sunY, 120);
      sunGrad.addColorStop(0, "#fffbeb");
      sunGrad.addColorStop(0.45, c3);
      sunGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(w / 2, sunY, 120, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(13, 148, 136, 0.55)";
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 16) {
        const y = h * 0.68 + Math.sin(x * 0.02 + t * 2) * 10;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      for (let i = 0; i < 16; i++) {
        const lx = ((i * 73 + t * 18) % (w + 40)) - 20;
        const ly = h - ((i * 53 + t * 28) % (h * 0.85));
        ctx.save();
        ctx.fillStyle = i % 2 === 0 ? "#fde047" : "#fffbeb";
        ctx.shadowBlur = 14;
        ctx.shadowColor = "#fcbf49";
        ctx.beginPath();
        ctx.arc(lx, ly, i % 3 === 0 ? 5 : 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    renderScene(time);
    if (!isPlayingReel) return;

    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      time += dt;
      if (time >= activeReel.duration) time = 0;
      setReelProgress(time / activeReel.duration);
      renderScene(time);
      animId = window.requestAnimationFrame(tick);
    };
    animId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(animId);
  }, [activeReel, isPlayingReel, reelProgress]);

  const togglePlayReel = () => {
    if (!isPlayingReel && !reelMuted && !muted) {
      playMagicalChime("envelope", false);
    }
    setIsPlayingReel((p) => !p);
  };

  const handleFullscreenReel = () => {
    const el = playerWrapperRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      void el.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  };

  return (
    <section
      id="memories"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full champagne-pill text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-emerald-950 mb-4">
            <Camera className="w-3.5 h-3.5 text-rose-600" />
            <span>Polaroid Boardwalk &amp; Cinema</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-tropical-gradient">
            Treasured Moments in Paradise
          </h2>
          <p className="mt-3 text-emerald-950/80 max-w-xl mx-auto text-sm sm:text-base font-medium">
            Instant Polaroid prints pinned with tropical blossoms—click any card for
            the lightbox, or stream the sunset highlight reels below.
          </p>
        </motion.div>

        {/* Twine String Across Polaroids */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-0 inset-x-4 h-0.5 bg-amber-800/30 rounded-full"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 pt-4">
            {MEMORIES.map((memory, idx) => (
              <motion.article
                key={memory.id}
                initial={{ opacity: 0, y: 28, rotate: memory.rotation }}
                whileInView={{ opacity: 1, y: 0, rotate: memory.rotation }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="group relative"
              >
                {/* Brass Clip Pin */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute -top-5 left-1/2 -translate-x-1/2 w-3.5 h-7 rounded-sm bg-gradient-to-b from-amber-300 to-amber-600 border border-amber-100 shadow-sm z-20"
                />

                <motion.button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
                  aria-label={`Open polaroid memory: ${memory.title}`}
                  className="w-full text-left rounded-xl p-3.5 pb-6 bg-[#fffdf8] border border-amber-200/90 shadow-[0_18px_44px_rgba(6,59,54,0.14)] hover:shadow-[0_24px_54px_rgba(247,127,0,0.22)] transition-all duration-300 cursor-pointer relative"
                >
                  <HibiscusFlower
                    className="absolute -top-4 -right-3 z-20 drop-shadow-sm"
                    variant={idx % 2 === 0 ? "coral" : "plumeria"}
                    size={36}
                  />

                  <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-orange-50 border border-amber-100">
                    <Image
                      src={memory.image}
                      alt={memory.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${memory.accent} opacity-0 group-hover:opacity-50 transition-opacity duration-500`}
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/92 text-emerald-950 border border-amber-200">
                      {memory.dateLabel}
                    </span>
                  </div>

                  <div className="pt-4 px-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-script text-3xl text-rose-600 leading-none">
                        {memory.title}
                      </h3>
                      <Heart className="w-4 h-4 text-rose-400 fill-rose-300 shrink-0" />
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-emerald-950/80 line-clamp-2 font-medium leading-relaxed">
                      {memory.caption}
                    </p>
                  </div>
                </motion.button>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Oceanfront Teak-Framed Cinema Screen */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-20 teak-wood rounded-[2.5rem] p-4 sm:p-8 border-2 border-amber-300/60 shadow-[0_28px_70px_rgba(69,26,3,0.3)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5 text-amber-50">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300">
                <Film className="w-4 h-4" />
                <span>Oceanfront Video Memories</span>
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                {activeReel.title}
              </h3>
              <p className="text-xs sm:text-sm text-amber-100/80 font-medium">
                {activeReel.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {VIDEO_REELS.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => {
                    setActiveReelIdx(idx);
                    setReelProgress(0);
                    setIsPlayingReel(true);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeReelIdx === idx
                      ? "bg-amber-300 text-emerald-950 shadow-sm"
                      : "bg-white/15 hover:bg-white/25 text-amber-50 border border-amber-200/30"
                  }`}
                >
                  Reel 0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={playerWrapperRef}
            className="relative rounded-2xl overflow-hidden bg-emerald-950 border-2 border-amber-300/65 shadow-xl"
          >
            <canvas
              ref={videoCanvasRef}
              width={960}
              height={460}
              className="w-full aspect-[16/8.2] object-cover block"
            />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-amber-200 text-xs font-bold border border-amber-200/30">
                {isPlayingReel ? "● PLAYING REEL" : "PAUSED • PRESS PLAY"}
              </span>
              <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-semibold tabular-nums">
                {Math.floor(reelProgress * activeReel.duration)}s / {activeReel.duration}s
              </span>
            </div>

            {!isPlayingReel && (
              <button
                type="button"
                onClick={togglePlayReel}
                aria-label="Play video memory reel"
                className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15 transition-colors cursor-pointer group"
              >
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-amber-300 to-rose-500 text-white flex items-center justify-center shadow-[0_0_36px_rgba(252,191,73,0.75)] group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-white ml-1" />
                </span>
              </button>
            )}

            <div className="bg-emerald-950/92 backdrop-blur-md px-4 py-3 flex items-center gap-3 text-white">
              <button
                type="button"
                onClick={togglePlayReel}
                aria-label={isPlayingReel ? "Pause reel" : "Play reel"}
                className="w-9 h-9 rounded-full bg-amber-400 text-emerald-950 flex items-center justify-center hover:bg-amber-300 transition-colors cursor-pointer shrink-0"
              >
                {isPlayingReel ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(reelProgress * 100)}
                onChange={(e) => setReelProgress(Number(e.target.value) / 100)}
                aria-label="Seek video memory progress"
                className="flex-1 accent-amber-400 cursor-pointer"
              />

              <button
                type="button"
                onClick={() => setReelMuted((m) => !m)}
                aria-label={reelMuted ? "Unmute video reel" : "Mute video reel"}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                {reelMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={handleFullscreenReel}
                aria-label="Fullscreen video player"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedMemory.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-emerald-950/75 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl linen-surface rounded-3xl p-4 sm:p-6 shadow-[0_30px_90px_rgba(4,28,33,0.5)]"
            >
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-rose-100 border border-amber-300 text-emerald-950 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-orange-50 border border-amber-200/70">
                <Image
                  src={selectedMemory.image}
                  alt={selectedMemory.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 768px"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600">
                    {selectedMemory.dateLabel}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-tropical-gradient mt-0.5">
                    {selectedMemory.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-emerald-950/85 font-medium">
                    {selectedMemory.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous memory"
                    className="w-10 h-10 rounded-full bg-amber-100 hover:bg-amber-200 border border-amber-300 text-emerald-950 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next memory"
                    className="w-10 h-10 rounded-full bg-amber-100 hover:bg-amber-200 border border-amber-300 text-emerald-950 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
