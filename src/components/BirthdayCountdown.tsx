"use client";

import { ChangeEvent, useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Calendar, PartyPopper, Sparkles } from "lucide-react";
import { DEFAULT_BIRTHDAY_DATE } from "@/data/birthdayData";

const DATE_STORAGE_KEY = "tropical-birthday-date";
const DATE_EVENT = "tropical-birthday-date-change";

function subscribeDate(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(DATE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(DATE_EVENT, callback);
  };
}

function getDateSnapshot(): string {
  try {
    return window.localStorage.getItem(DATE_STORAGE_KEY) || DEFAULT_BIRTHDAY_DATE;
  } catch {
    return DEFAULT_BIRTHDAY_DATE;
  }
}

function getDateServerSnapshot(): string {
  return DEFAULT_BIRTHDAY_DATE;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeRemaining(targetIso: string, nowMs: number): TimeParts {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: false };
  }
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isComplete: false,
  };
}

function padTwo(val: number): string {
  return String(val).padStart(2, "0");
}

export function BirthdayCountdown() {
  const targetDate = useSyncExternalStore(
    subscribeDate,
    getDateSnapshot,
    getDateServerSnapshot
  );
  const [nowMs, setNowMs] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const updateNow = () => setNowMs(Date.now());
    const initial = window.setTimeout(updateNow, 0);
    const interval = window.setInterval(updateNow, 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, []);

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (!value) return;
    const formatted = `${value}T00:00:00`;
    try {
      window.localStorage.setItem(DATE_STORAGE_KEY, formatted);
      window.dispatchEvent(new Event(DATE_EVENT));
    } catch {
      // Ignore storage errors
    }
    setEditing(false);
  };

  const parts = nowMs !== null ? computeRemaining(targetDate, nowMs) : null;

  const units = [
    { label: "Days", value: parts ? padTwo(parts.days) : "--" },
    { label: "Hours", value: parts ? padTwo(parts.hours) : "--" },
    { label: "Minutes", value: parts ? padTwo(parts.minutes) : "--" },
    { label: "Seconds", value: parts ? padTwo(parts.seconds) : "--" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.2 }}
      className="relative z-30 flex flex-col items-center mt-4"
    >
      {parts?.isComplete ? (
        <div className="champagne-pill rounded-2xl px-5 py-3 flex flex-wrap items-center justify-center gap-2.5">
          <PartyPopper className="w-5 h-5 text-rose-600" />
          <span className="font-serif text-lg sm:text-xl font-bold text-emerald-950">
            Today Is The Tropical Birthday Celebration!
          </span>
          <button
            type="button"
            onClick={() => setEditing((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 hover:bg-amber-200 text-emerald-950 text-xs font-bold transition-colors cursor-pointer"
          >
            <Calendar className="w-3 h-3" />
            <span>Change Date</span>
          </button>
        </div>
      ) : (
        <div className="linen-surface rounded-2xl px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center justify-center gap-2 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-950">
              Island Celebration Countdown
            </span>
            <button
              type="button"
              onClick={() => setEditing((prev) => !prev)}
              aria-label="Set birthday countdown date"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-900 text-[11px] font-bold transition-colors cursor-pointer"
            >
              <Calendar className="w-3 h-3 text-rose-600" />
              <span>Set Date</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 sm:gap-3">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center justify-center min-w-[60px] sm:min-w-[74px] px-2.5 py-2 rounded-xl bg-white/95 border border-amber-200/90 shadow-xs"
              >
                <span className="font-serif text-2xl sm:text-3xl font-bold leading-none text-emerald-950 tabular-nums">
                  {unit.value}
                </span>
                <span className="mt-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-rose-600">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {editing && (
        <div className="mt-2 champagne-pill rounded-xl px-3.5 py-2 flex items-center gap-2 text-xs">
          <label htmlFor="birthday-date-input" className="font-bold text-emerald-950">
            Pick Date:
          </label>
          <input
            id="birthday-date-input"
            type="date"
            defaultValue={targetDate.slice(0, 10)}
            onChange={handleDateChange}
            className="rounded-lg border border-amber-300 bg-white px-2 py-1 text-emerald-950 font-semibold focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
      )}
    </motion.div>
  );
}
