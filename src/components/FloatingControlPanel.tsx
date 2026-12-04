"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUp,
  Bell,
  BellOff,
  Maximize2,
  Minimize2,
  Music,
  PartyPopper,
} from "lucide-react";

interface FloatingControlPanelProps {
  musicPlaying: boolean;
  onToggleMusic: () => void;
  celebrationMode: boolean;
  onToggleCelebrationMode: () => void;
  sfxMuted: boolean;
  onToggleSfx: () => void;
}

export function FloatingControlPanel({
  musicPlaying,
  onToggleMusic,
  celebrationMode,
  onToggleCelebrationMode,
  sfxMuted,
  onToggleSfx,
}: FloatingControlPanelProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.aside
      aria-label="Floating Celebration Controls"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="fixed bottom-4 right-4 z-40 flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 p-2 rounded-2xl champagne-pill shadow-[0_16px_44px_rgba(6,59,54,0.28)]"
    >
      {/* Music On/Off */}
      <button
        type="button"
        onClick={onToggleMusic}
        title={musicPlaying ? "Pause Tropical Music" : "Play Tropical Music"}
        aria-label={musicPlaying ? "Pause Tropical Music" : "Play Tropical Music"}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
          musicPlaying
            ? "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-sm"
            : "bg-white/80 hover:bg-amber-100 text-emerald-950"
        }`}
      >
        <Music className="w-4 h-4" />
        <span className="hidden md:inline">{musicPlaying ? "Music On" : "Music Off"}</span>
      </button>

      {/* Celebration Mode */}
      <button
        type="button"
        onClick={onToggleCelebrationMode}
        title={celebrationMode ? "Turn Off Celebration Mode" : "Activate Celebration Mode"}
        aria-label={celebrationMode ? "Turn Off Celebration Mode" : "Activate Celebration Mode"}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
          celebrationMode
            ? "bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.55)]"
            : "bg-white/80 hover:bg-rose-100 text-emerald-950"
        }`}
      >
        <PartyPopper className="w-4 h-4" />
        <span className="hidden sm:inline">
          {celebrationMode ? "Party Max!" : "Party Mode"}
        </span>
      </button>

      {/* Sound Effects Toggle */}
      <button
        type="button"
        onClick={onToggleSfx}
        title={sfxMuted ? "Enable Sound Effects" : "Mute Sound Effects"}
        aria-label={sfxMuted ? "Enable Sound Effects" : "Mute Sound Effects"}
        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
          !sfxMuted
            ? "bg-amber-100 text-amber-900 border border-amber-300"
            : "bg-white/75 text-slate-500 border border-slate-200"
        }`}
      >
        {sfxMuted ? <BellOff className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
      </button>

      {/* Fullscreen Toggle */}
      <button
        type="button"
        onClick={toggleFullscreen}
        title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        className="w-9 h-9 rounded-xl bg-white/80 hover:bg-amber-100 text-emerald-950 flex items-center justify-center transition-colors cursor-pointer"
      >
        {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
      </button>

      {/* Back to Top */}
      <button
        type="button"
        onClick={scrollToTop}
        title="Back to Top"
        aria-label="Back to Top"
        className="w-9 h-9 rounded-xl bg-emerald-950 hover:bg-emerald-800 text-amber-200 flex items-center justify-center transition-colors cursor-pointer"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </motion.aside>
  );
}
