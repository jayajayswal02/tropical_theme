"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Palmtree } from "lucide-react";
import { DEFAULT_BIRTHDAY_NAME } from "@/data/birthdayData";
import { musicEngine, TROPICAL_PLAYLIST } from "@/utils/magicAudio";
import { TropicalAtmosphere } from "./TropicalAtmosphere";
import { GrandEntranceOverlay } from "./GrandEntranceOverlay";
import { Navbar } from "./Navbar";
import { HeroTropicalSection } from "./HeroTropicalSection";
import { MultiGiftSurpriseSection } from "./MultiGiftSurpriseSection";
import { EventTimelineSection } from "./EventTimelineSection";
import { LivePartyStageSection } from "./LivePartyStageSection";
import { BirthdayCakeSection } from "./BirthdayCakeSection";
import { FireworksShowSection } from "./FireworksShowSection";
import { BirthdayActivitiesSection } from "./BirthdayActivitiesSection";
import { MemoryGallerySection } from "./MemoryGallerySection";
import { TropicalDinnerSection } from "./TropicalDinnerSection";
import { MusicPlayerSection } from "./MusicPlayerSection";
import { WishesWallSection } from "./WishesWallSection";
import { FloatingControlPanel } from "./FloatingControlPanel";
import { GrandFinaleSection } from "./GrandFinaleSection";

const NAME_STORAGE_KEY = "tropical-birthday-name";
const NAME_EVENT = "tropical-birthday-name-change";

function subscribeName(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(NAME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(NAME_EVENT, callback);
  };
}

function getNameSnapshot(): string {
  try {
    return window.localStorage.getItem(NAME_STORAGE_KEY) || DEFAULT_BIRTHDAY_NAME;
  } catch {
    return DEFAULT_BIRTHDAY_NAME;
  }
}

function getNameServerSnapshot(): string {
  return DEFAULT_BIRTHDAY_NAME;
}

export function BirthdayExperience() {
  const [showEntrance, setShowEntrance] = useState(true);
  const birthdayName = useSyncExternalStore(
    subscribeName,
    getNameSnapshot,
    getNameServerSnapshot
  );
  const [giftOpened, setGiftOpened] = useState(false);
  const [sfxMuted, setSfxMuted] = useState(false);
  const [celebrationMode, setCelebrationMode] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  // Music Player State (never autoplays before user interaction)
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [progressSec, setProgressSec] = useState(0);
  const [volume, setVolume] = useState(0.55);

  const handleNameChange = useCallback((name: string) => {
    try {
      window.localStorage.setItem(NAME_STORAGE_KEY, name);
      window.dispatchEvent(new Event(NAME_EVENT));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const markCompleted = useCallback((...ids: string[]) => {
    setCompletedIds((prev) => {
      const merged = new Set([...prev, ...ids]);
      return Array.from(merged);
    });
  }, []);

  // Music Playback Lifecycle
  useEffect(() => {
    if (!musicPlaying) {
      musicEngine.stop();
      return;
    }
    const track = TROPICAL_PLAYLIST[trackIndex];
    musicEngine.start(track, volume);

    const timer = window.setInterval(() => {
      setProgressSec((prev) => {
        if (prev + 1 >= track.durationSec) {
          setTrackIndex((idx) => (idx + 1) % TROPICAL_PLAYLIST.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(timer);
      musicEngine.stop();
    };
  }, [musicPlaying, trackIndex, volume]);

  useEffect(() => {
    musicEngine.setVolume(volume);
  }, [volume]);

  // Celebration Mode Ambient Confetti Pulses
  useEffect(() => {
    if (!celebrationMode) return;
    const colors = ["#fde047", "#fb7185", "#f97316", "#14b8a6"];
    void confetti({ particleCount: 70, spread: 95, origin: { y: 0.6 }, colors });

    const interval = window.setInterval(() => {
      void confetti({
        particleCount: 28,
        angle: 60,
        spread: 55,
        origin: { x: 0.05, y: 0.72 },
        colors,
      });
      void confetti({
        particleCount: 28,
        angle: 120,
        spread: 55,
        origin: { x: 0.95, y: 0.72 },
        colors,
      });
    }, 3800);

    return () => window.clearInterval(interval);
  }, [celebrationMode]);

  const handleEnterCelebration = (withMusic: boolean) => {
    setShowEntrance(false);
    markCompleted("entrance");
    if (withMusic) {
      setMusicPlaying(true);
    }
  };

  const handleNextTrack = () => {
    setProgressSec(0);
    setTrackIndex((idx) => (idx + 1) % TROPICAL_PLAYLIST.length);
  };

  const handlePrevTrack = () => {
    setProgressSec(0);
    setTrackIndex((idx) => (idx - 1 + TROPICAL_PLAYLIST.length) % TROPICAL_PLAYLIST.length);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <GrandEntranceOverlay
          visible={showEntrance}
          birthdayName={birthdayName}
          onNameChange={handleNameChange}
          onEnter={handleEnterCelebration}
          muted={sfxMuted}
        />

        <TropicalAtmosphere celebrationMode={celebrationMode} />

        <Navbar
          birthdayName={birthdayName}
          muted={sfxMuted}
          onToggleMute={() => setSfxMuted((m) => !m)}
          onReplayEntrance={() => setShowEntrance(true)}
        />

        <main className="relative z-10 flex-1">
          <HeroTropicalSection
            birthdayName={birthdayName}
            giftOpened={giftOpened}
            onGiftOpened={() => {
              setGiftOpened(true);
              markCompleted("gift");
            }}
            muted={sfxMuted}
          />

          <MultiGiftSurpriseSection
            birthdayName={birthdayName}
            mainGiftOpened={giftOpened}
            onUnlockMainGift={() => {
              setGiftOpened(true);
              markCompleted("gift");
            }}
            onGiftMilestone={() => markCompleted("gift")}
            muted={sfxMuted}
          />

          <EventTimelineSection completedIds={completedIds} />

          <LivePartyStageSection birthdayName={birthdayName} muted={sfxMuted} />

          <TropicalDinnerSection birthdayName={birthdayName} muted={sfxMuted} />

          <BirthdayCakeSection
            birthdayName={birthdayName}
            onCakeMilestone={() => markCompleted("candles", "wish", "cutting")}
            muted={sfxMuted}
          />

          <FireworksShowSection
            birthdayName={birthdayName}
            onFireworksMilestone={() => markCompleted("fireworks")}
            muted={sfxMuted}
          />

          <BirthdayActivitiesSection muted={sfxMuted} />

          <MemoryGallerySection muted={sfxMuted} />

          <MusicPlayerSection
            isPlaying={musicPlaying}
            trackIndex={trackIndex}
            progressSec={progressSec}
            volume={volume}
            onTogglePlay={() => setMusicPlaying((p) => !p)}
            onPrevTrack={handlePrevTrack}
            onNextTrack={handleNextTrack}
            onVolumeChange={setVolume}
            onSeek={(sec) => setProgressSec(sec)}
            onSelectTrack={(idx) => {
              setTrackIndex(idx);
              setProgressSec(0);
              setMusicPlaying(true);
            }}
          />

          <WishesWallSection birthdayName={birthdayName} muted={sfxMuted} />

          <GrandFinaleSection
            birthdayName={birthdayName}
            onReplayEntrance={() => setShowEntrance(true)}
            muted={sfxMuted}
          />
        </main>

        <FloatingControlPanel
          musicPlaying={musicPlaying}
          onToggleMusic={() => setMusicPlaying((p) => !p)}
          celebrationMode={celebrationMode}
          onToggleCelebrationMode={() => setCelebrationMode((c) => !c)}
          sfxMuted={sfxMuted}
          onToggleSfx={() => setSfxMuted((m) => !m)}
        />

        <footer className="relative z-10 border-t border-amber-200/70 bg-emerald-950 text-amber-50 py-8 px-4 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Palmtree className="w-4 h-4 text-amber-300" />
              <span>Aloha Tropical Paradise Birthday Festival</span>
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            </div>
            <p className="text-xs text-teal-200/85 font-medium">
              Crafted with Hawaiian sunsets, coral surprises, golden fireworks &amp; endless
              aloha for {birthdayName}.
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
