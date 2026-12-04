"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Gift,
  Heart,
  Mail,
  MailOpen,
  PartyPopper,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";
import { LUCKY_ENVELOPES, WHEEL_REWARDS } from "@/data/birthdayData";
import { playMagicalChime } from "@/utils/magicAudio";

interface BirthdayActivitiesSectionProps {
  muted: boolean;
}

type ActivityTab = "wheel" | "envelopes" | "balloons" | "stars";

interface BalloonItem {
  id: number;
  label: string;
  color: string;
  xOffset: number;
  popped: boolean;
  compliment: string;
}

const INITIAL_BALLOONS: BalloonItem[] = [
  { id: 1, label: "Aloha", color: "from-rose-300 via-rose-500 to-orange-500", xOffset: 0, popped: false, compliment: "You light up every room like a Hawaiian sunrise!" },
  { id: 2, label: "Magic", color: "from-amber-200 via-yellow-400 to-amber-500", xOffset: 10, popped: false, compliment: "A golden wish of pure joy is headed your way!" },
  { id: 3, label: "Smile", color: "from-teal-200 via-teal-400 to-emerald-600", xOffset: -8, popped: false, compliment: "Your laughter is the sweetest melody on the island!" },
  { id: 4, label: "Shine", color: "from-orange-200 via-orange-400 to-rose-500", xOffset: 6, popped: false, compliment: "This year will bring unforgettable adventures!" },
  { id: 5, label: "Dream", color: "from-pink-200 via-pink-500 to-rose-600", xOffset: -10, popped: false, compliment: "Keep dreaming big—magic follows wherever you go!" },
  { id: 6, label: "Cheers", color: "from-cyan-200 via-cyan-400 to-teal-600", xOffset: 8, popped: false, compliment: "Here is to love, sunshine & endless celebration!" },
];

interface CatchStar {
  id: number;
  x: number;
  y: number;
  isRare: boolean;
}

export function BirthdayActivitiesSection({ muted }: BirthdayActivitiesSectionProps) {
  const [activeTab, setActiveTab] = useState<ActivityTab>("wheel");
  const prefersReducedMotion = useReducedMotion();

  const [wheelAngle, setWheelAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [wheelResult, setWheelResult] = useState<(typeof WHEEL_REWARDS)[number] | null>(null);

  const [openedEnvelopeIds, setOpenedEnvelopeIds] = useState<string[]>([]);
  const [balloons, setBalloons] = useState<BalloonItem[]>(INITIAL_BALLOONS);
  const [lastCompliment, setLastCompliment] = useState<string | null>(null);

  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [stars, setStars] = useState<CatchStar[]>([]);
  const [gameFinished, setGameFinished] = useState(false);
  const starIdRef = useRef(1);

  const handleSpinWheel = () => {
    if (spinning) return;
    playMagicalChime("wheel", muted);
    setSpinning(true);
    setWheelResult(null);

    const sliceAngle = 360 / WHEEL_REWARDS.length;
    const winningIdx = Math.floor(Math.random() * WHEEL_REWARDS.length);
    const extraSpins = 5 * 360;
    const targetMod = 360 - (winningIdx * sliceAngle + sliceAngle / 2);
    const nextAngle = wheelAngle - (wheelAngle % 360) + extraSpins + targetMod;

    setWheelAngle(nextAngle);

    window.setTimeout(() => {
      setSpinning(false);
      setWheelResult(WHEEL_REWARDS[winningIdx]);
      playMagicalChime("celebrate", muted);
      void confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.65 },
        colors: ["#fde047", "#f25f5c", "#14b8a6", "#f77f00"],
      });
    }, prefersReducedMotion ? 250 : 3400);
  };

  const handleOpenEnvelope = (id: string) => {
    if (openedEnvelopeIds.includes(id)) return;
    playMagicalChime("envelope", muted);
    setOpenedEnvelopeIds((prev) => [...prev, id]);
  };

  const handlePopBalloon = (id: number) => {
    const target = balloons.find((b) => b.id === id);
    if (!target || target.popped) return;
    playMagicalChime("pop", muted);
    setBalloons((prev) => prev.map((b) => (b.id === id ? { ...b, popped: true } : b)));
    setLastCompliment(target.compliment);
    void confetti({
      particleCount: 28,
      spread: 55,
      origin: { y: 0.68 },
      colors: ["#fde047", "#f25f5c", "#14b8a6", "#f77f00"],
    });
  };

  useEffect(() => {
    if (!gameActive) return;

    const spawnTimer = window.setInterval(() => {
      const id = starIdRef.current++;
      setStars((prev) => [
        ...prev.slice(-7),
        {
          id,
          x: 10 + Math.random() * 80,
          y: 12 + Math.random() * 72,
          isRare: Math.random() > 0.78,
        },
      ]);
    }, 650);

    const countdown = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(spawnTimer);
          window.clearInterval(countdown);
          setGameActive(false);
          setGameFinished(true);
          setStars([]);
          playMagicalChime("celebrate", muted);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(spawnTimer);
      window.clearInterval(countdown);
    };
  }, [gameActive, muted]);

  const startStarGame = () => {
    setScore(0);
    setTimeLeft(25);
    setGameFinished(false);
    setStars([]);
    setGameActive(true);
    playMagicalChime("star", muted);
  };

  const catchStar = (star: CatchStar) => {
    playMagicalChime("star", muted);
    const points = star.isRare ? 25 : 10;
    setScore((prev) => {
      const next = prev + points;
      setBestScore((best) => Math.max(best, next));
      return next;
    });
    setStars((prev) => prev.filter((s) => s.id !== star.id));
  };

  const tabs: { id: ActivityTab; label: string }[] = [
    { id: "wheel", label: "Surprise Wheel" },
    { id: "envelopes", label: "Lucky Envelopes" },
    { id: "balloons", label: "Pop Balloons" },
    { id: "stars", label: "Catch Stars" },
  ];

  const poppedCount = balloons.filter((b) => b.popped).length;

  return (
    <section
      id="activities"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full champagne-pill text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-emerald-950 mb-4">
            <PartyPopper className="w-3.5 h-3.5 text-rose-600" />
            <span>Act IV • Lagoon Carnival Boardwalk</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-tropical-gradient">
            Birthday Games &amp; Interactive Surprises
          </h2>
          <p className="mt-3 text-emerald-950/80 max-w-2xl mx-auto text-sm sm:text-base font-medium">
            Spin the brass-rimmed wheel, unseal linen envelopes, pop sunset balloons,
            and catch falling lagoon stars!
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-emerald-950 text-amber-200 shadow-[0_10px_28px_rgba(6,59,54,0.25)] scale-[1.03]"
                  : "champagne-pill text-emerald-950 hover:bg-amber-100/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="linen-surface rounded-[2.5rem] p-6 sm:p-10 min-h-[460px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {activeTab === "wheel" && (
              <motion.div
                key="wheel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12"
              >
                <div className="relative flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[24px] border-t-emerald-950 drop-shadow-md"
                  />
                  <div className="relative w-72 h-72 sm:w-84 sm:h-84 rounded-full p-2.5 bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-700 shadow-[0_18px_46px_rgba(182,131,27,0.35)]">
                    <svg
                      viewBox="0 0 200 200"
                      className="w-full h-full rounded-full"
                      style={{
                        transform: `rotate(${wheelAngle}deg)`,
                        transition: spinning
                          ? "transform 3.4s cubic-bezier(0.15, 0.85, 0.2, 1)"
                          : "none",
                      }}
                    >
                      {WHEEL_REWARDS.map((item, idx) => {
                        const angle = 360 / WHEEL_REWARDS.length;
                        const startDeg = idx * angle - 90;
                        const endDeg = startDeg + angle;
                        const startRad = (startDeg * Math.PI) / 180;
                        const endRad = (endDeg * Math.PI) / 180;
                        const x1 = 100 + 100 * Math.cos(startRad);
                        const y1 = 100 + 100 * Math.sin(startRad);
                        const x2 = 100 + 100 * Math.cos(endRad);
                        const y2 = 100 + 100 * Math.sin(endRad);
                        const midDeg = startDeg + angle / 2;
                        return (
                          <g key={item.label}>
                            <path
                              d={`M100,100 L${x1},${y1} A100,100 0 0,1 ${x2},${y2} Z`}
                              fill={item.color}
                              stroke="#fffbeb"
                              strokeWidth="1.5"
                            />
                            <text
                              x="100"
                              y="100"
                              fill="#ffffff"
                              fontSize="7.4"
                              fontWeight="800"
                              textAnchor="end"
                              transform={`rotate(${midDeg} 100 100) translate(88, 3)`}
                            >
                              {item.label}
                            </text>
                          </g>
                        );
                      })}
                      <circle cx="100" cy="100" r="18" fill="#fffbeb" stroke="#b6831b" strokeWidth="3" />
                    </svg>
                  </div>
                </div>

                <div className="max-w-sm text-center lg:text-left">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
                    Spin the Paradise Wheel
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-emerald-950/80 font-medium">
                    Each wedge unlocks a custom Hawaiian birthday treat, spotlight, or
                    celebration surprise!
                  </p>
                  <button
                    type="button"
                    onClick={handleSpinWheel}
                    disabled={spinning}
                    className="mt-5 inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-extrabold text-white bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 shadow-[0_10px_28px_rgba(214,40,57,0.35)] hover:scale-[1.03] transition-transform disabled:opacity-70 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{spinning ? "Spinning..." : "SPIN THE WHEEL!"}</span>
                  </button>

                  {wheelResult && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="mt-5 p-4 rounded-2xl bg-white/95 border border-amber-300 shadow-sm"
                    >
                      <p className="text-xs font-extrabold uppercase tracking-wider text-rose-600">
                        You Won: {wheelResult.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-emerald-950">
                        {wheelResult.message}
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "envelopes" && (
              <motion.div
                key="envelopes"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="text-center"
              >
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
                  Open Your Lucky Envelopes
                </h3>
                <p className="mt-1.5 text-sm text-emerald-950/80 font-medium mb-8">
                  Click each wax-sealed envelope to unseal a hidden birthday blessing.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {LUCKY_ENVELOPES.map((env) => {
                    const isOpen = openedEnvelopeIds.includes(env.id);
                    return (
                      <div key={env.id} className="flex flex-col items-center">
                        <AnimatePresence mode="wait">
                          {!isOpen ? (
                            <motion.button
                              key="sealed"
                              type="button"
                              onClick={() => handleOpenEnvelope(env.id)}
                              whileHover={{ y: -5, scale: 1.03 }}
                              whileTap={{ scale: 0.97 }}
                              className={`relative w-full aspect-[16/11] rounded-3xl bg-gradient-to-br ${env.gradient} border-2 border-amber-100 shadow-[0_18px_40px_rgba(214,40,57,0.2)] flex flex-col items-center justify-center p-5 text-white cursor-pointer overflow-hidden`}
                            >
                              <div className="w-14 h-14 rounded-full bg-amber-100 text-rose-700 border-2 border-white flex items-center justify-center shadow-lg mb-3">
                                <Mail className="w-7 h-7" />
                              </div>
                              <p className="font-serif text-xl font-bold">{env.title}</p>
                              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-amber-100">
                                Tap to Unseal
                              </span>
                            </motion.button>
                          ) : (
                            <motion.div
                              key="opened"
                              initial={{ opacity: 0, scale: 0.92, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              className="w-full min-h-[210px] rounded-3xl bg-white/95 border-2 border-amber-300 p-5 text-left shadow-md flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between text-rose-600 mb-2">
                                  <span className="text-xs font-extrabold uppercase tracking-wider">
                                    {env.tag}
                                  </span>
                                  <MailOpen className="w-4 h-4" />
                                </div>
                                <p className="font-script text-2xl text-rose-600">
                                  {env.salutation}
                                </p>
                                <p className="mt-1.5 text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed">
                                  {env.wish}
                                </p>
                              </div>
                              <div className="mt-3 pt-2 border-t border-amber-200 flex items-center gap-1 text-[11px] font-bold text-teal-700">
                                <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-500" />
                                <span>Lucky Wish Unlocked</span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "balloons" && (
              <motion.div
                key="balloons"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="text-center"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="text-left">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
                      Pop the Party Balloons
                    </h3>
                    <p className="text-sm text-emerald-950/80 font-medium">
                      Click each floating balloon for confetti &amp; a hidden compliment ({poppedCount}/
                      {balloons.length} popped)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBalloons(INITIAL_BALLOONS);
                      setLastCompliment(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-100 hover:bg-amber-200 border border-amber-300 text-emerald-950 text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Refill Balloons</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 py-4">
                  {balloons.map((b, idx) => (
                    <div key={b.id} className="flex flex-col items-center justify-center min-h-[160px]">
                      {!b.popped ? (
                        <motion.button
                          type="button"
                          onClick={() => handlePopBalloon(b.id)}
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { y: [0, -14, 0], x: [0, b.xOffset, 0] }
                          }
                          transition={{
                            duration: 3.2 + (idx % 3) * 0.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.8 }}
                          className="flex flex-col items-center cursor-pointer focus:outline-none"
                        >
                          <div className={`w-16 h-20 sm:w-18 sm:h-22 rounded-[50%_50%_46%_46%] bg-gradient-to-br ${b.color} border-2 border-white/75 shadow-[0_12px_26px_rgba(247,127,0,0.28)] flex items-center justify-center relative`}>
                            <div className="absolute top-3 left-3 w-3.5 h-5 rounded-full bg-white/50 -rotate-12" />
                            <span className="text-xs font-extrabold text-white drop-shadow">
                              {b.label}
                            </span>
                          </div>
                          <div className="w-px h-10 bg-amber-700/50" />
                        </motion.button>
                      ) : (
                        <motion.div
                          initial={{ scale: 1.4, opacity: 1 }}
                          animate={{ scale: 1, opacity: 0.92 }}
                          className="p-3 rounded-2xl bg-amber-100/90 border border-amber-300 text-xs font-bold text-rose-600 flex flex-col items-center gap-1"
                        >
                          <Gift className="w-5 h-5 text-amber-500" />
                          <span>POP!</span>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>

                {lastCompliment && (
                  <motion.div
                    key={lastCompliment}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 max-w-lg mx-auto rounded-2xl bg-white/95 border border-rose-200 px-5 py-3.5 text-sm sm:text-base font-bold text-emerald-950 shadow-sm"
                  >
                    {lastCompliment}
                  </motion.div>
                )}
              </motion.div>
            )}

            {activeTab === "stars" && (
              <motion.div
                key="stars"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="text-center"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="text-left">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
                      Catch the Magical Lagoon Stars
                    </h3>
                    <p className="text-xs sm:text-sm text-emerald-950/80 font-medium">
                      Gold Stars = +10 pts • Rare Coral Gems = +25 pts!
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3.5 py-1.5 rounded-full bg-white border border-amber-300 text-xs font-extrabold text-emerald-950 tabular-nums">
                      Score: {score}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-rose-100 border border-rose-300 text-xs font-extrabold text-rose-800 tabular-nums">
                      Time: {timeLeft}s
                    </span>
                    {bestScore > 0 && (
                      <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-xs font-extrabold text-amber-900 inline-flex items-center gap-1">
                        <Trophy className="w-3.5 h-3.5" />
                        {bestScore}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className="relative w-full h-72 sm:h-80 rounded-3xl overflow-hidden border-2 border-amber-300/70 shadow-inner"
                  style={{
                    background:
                      "linear-gradient(180deg, #042426 0%, #0d2137 55%, #4c1733 100%)",
                  }}
                >
                  {!gameActive ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white z-20">
                      {gameFinished ? (
                        <>
                          <Trophy className="w-12 h-12 text-amber-300 mb-2" />
                          <p className="font-serif text-3xl font-bold text-amber-200">
                            Final Score: {score} Points!
                          </p>
                          <p className="mt-1 text-sm text-amber-50/90">
                            {score >= 120
                              ? "Island Starlight Champion!"
                              : "Wonderful catch! Ready to beat your score?"}
                          </p>
                        </>
                      ) : (
                        <>
                          <Star className="w-12 h-12 text-amber-300 fill-amber-300 mb-2" />
                          <p className="font-serif text-2xl sm:text-3xl font-bold text-amber-100">
                            25-Second Starlight Challenge
                          </p>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={startStarGame}
                        className="mt-4 px-7 py-3 rounded-full font-extrabold text-sm text-emerald-950 bg-gradient-to-r from-amber-200 via-yellow-300 to-orange-300 shadow-lg hover:scale-105 transition-transform cursor-pointer"
                      >
                        {gameFinished ? "Play Again!" : "Start Catching Stars!"}
                      </button>
                    </div>
                  ) : (
                    <AnimatePresence>
                      {stars.map((star) => (
                        <motion.button
                          key={star.id}
                          type="button"
                          onClick={() => catchStar(star)}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: [0.9, 1.2, 1], opacity: 1 }}
                          exit={{ scale: 1.6, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          style={{ left: `${star.x}%`, top: `${star.y}%` }}
                          aria-label={star.isRare ? "Catch rare coral star (+25)" : "Catch golden star (+10)"}
                          className="absolute -translate-x-1/2 -translate-y-1/2 p-2 cursor-pointer focus:outline-none"
                        >
                          {star.isRare ? (
                            <Sparkles className="w-8 h-8 text-rose-400 drop-shadow-[0_0_14px_rgba(242,95,92,0.95)]" />
                          ) : (
                            <Star className="w-7 h-7 text-amber-300 fill-amber-300 drop-shadow-[0_0_14px_rgba(253,224,71,0.95)]" />
                          )}
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
