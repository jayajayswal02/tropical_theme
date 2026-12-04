"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Disc3,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { TROPICAL_PLAYLIST } from "@/utils/magicAudio";

interface MusicPlayerSectionProps {
  isPlaying: boolean;
  trackIndex: number;
  progressSec: number;
  volume: number;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onVolumeChange: (vol: number) => void;
  onSeek: (sec: number) => void;
  onSelectTrack: (idx: number) => void;
}

const VISUALIZER_BARS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  base: 24 + ((i * 19) % 52),
  peak: 60 + ((i * 23) % 40),
  dur: 0.45 + (i % 5) * 0.12,
}));

const FLOATING_NOTES = [
  { char: "♪", left: "10%", delay: 0 },
  { char: "♫", left: "26%", delay: 0.9 },
  { char: "♩", left: "72%", delay: 0.4 },
  { char: "♬", left: "88%", delay: 1.4 },
];

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function MusicPlayerSection({
  isPlaying,
  trackIndex,
  progressSec,
  volume,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onVolumeChange,
  onSeek,
  onSelectTrack,
}: MusicPlayerSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const track = TROPICAL_PLAYLIST[trackIndex];

  return (
    <section
      id="music"
      className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="lagoon-obsidian relative rounded-[2.5rem] p-6 sm:p-10 overflow-hidden"
        >
          {isPlaying && !prefersReducedMotion && (
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
              {FLOATING_NOTES.map((note, idx) => (
                <motion.span
                  key={idx}
                  className="absolute bottom-6 text-2xl sm:text-3xl text-amber-200/80 font-bold"
                  style={{ left: note.left }}
                  animate={{ y: [0, -210], opacity: [0, 1, 0], x: [0, idx % 2 === 0 ? 18 : -18] }}
                  transition={{ duration: 3.4, delay: note.delay, repeat: Infinity, ease: "easeOut" }}
                >
                  {note.char}
                </motion.span>
              ))}
            </div>
          )}

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex flex-col items-center shrink-0">
              <motion.div
                animate={isPlaying && !prefersReducedMotion ? { rotate: 360 } : undefined}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border-4 border-amber-200/80 shadow-[0_0_38px_rgba(252,191,73,0.45)] flex items-center justify-center relative"
                style={{
                  background:
                    "radial-gradient(circle, #fde68a 0%, #f25f5c 38%, #063b36 72%, #021d1a 100%)",
                }}
              >
                <div className="w-12 h-12 rounded-full bg-amber-100 border-2 border-amber-500 flex items-center justify-center">
                  <Disc3 className="w-6 h-6 text-rose-600" />
                </div>
              </motion.div>
              <span className="mt-3 px-3 py-1 rounded-full bg-white/12 border border-amber-200/40 text-amber-100 text-[11px] font-bold uppercase tracking-wider">
                {track.mood}
              </span>
            </div>

            <div className="flex-1 w-full text-center md:text-left text-white">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-amber-300 mb-1">
                <Music className="w-3.5 h-3.5" />
                <span>Hawaiian Soundbar</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
                {track.title}
              </h2>
              <p className="text-xs sm:text-sm text-teal-200 font-medium">
                {track.artist} • {track.bpm} BPM
              </p>

              <div aria-hidden="true" className="mt-5 h-12 flex items-end justify-center md:justify-start gap-1.5">
                {VISUALIZER_BARS.map((bar) => (
                  <motion.span
                    key={bar.id}
                    className="w-2 rounded-full bg-gradient-to-t from-rose-400 via-amber-300 to-teal-200"
                    animate={
                      isPlaying && !prefersReducedMotion
                        ? { height: [`${bar.base}%`, `${bar.peak}%`, `${bar.base}%`] }
                        : { height: "22%" }
                    }
                    transition={{
                      duration: bar.dur,
                      repeat: isPlaying ? Infinity : 0,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>

              <div className="mt-4">
                <input
                  type="range"
                  min={0}
                  max={track.durationSec}
                  value={Math.floor(progressSec)}
                  onChange={(e) => onSeek(Number(e.target.value))}
                  aria-label="Music track progress"
                  className="w-full accent-amber-300 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-semibold text-amber-100/85 tabular-nums mt-0.5">
                  <span>{formatTime(progressSec)}</span>
                  <span>{formatTime(track.durationSec)}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 mx-auto md:mx-0">
                  <button
                    type="button"
                    onClick={onPrevTrack}
                    aria-label="Previous track"
                    className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/22 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onTogglePlay}
                    aria-label={isPlaying ? "Pause music" : "Play music"}
                    className="w-13 h-13 rounded-full bg-gradient-to-br from-amber-200 to-orange-400 text-emerald-950 flex items-center justify-center shadow-[0_0_24px_rgba(252,191,73,0.6)] hover:scale-105 transition-transform cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={onNextTrack}
                    aria-label="Next track"
                    className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/22 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2 mx-auto md:mx-0 bg-white/10 rounded-full px-3.5 py-1.5 border border-white/20">
                  <button
                    type="button"
                    onClick={() => onVolumeChange(volume > 0 ? 0 : 0.6)}
                    aria-label={volume === 0 ? "Unmute music volume" : "Mute music volume"}
                    className="cursor-pointer"
                  >
                    {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(volume * 100)}
                    onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
                    aria-label="Music volume"
                    className="w-24 accent-amber-300 cursor-pointer"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-2">
                {TROPICAL_PLAYLIST.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTrack(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      idx === trackIndex
                        ? "bg-amber-300 text-emerald-950"
                        : "bg-white/12 hover:bg-white/20 text-amber-50 border border-white/20"
                    }`}
                  >
                    {idx + 1}. {item.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
