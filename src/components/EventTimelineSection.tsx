"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { CELEBRATION_TIMELINE } from "@/data/birthdayData";

interface EventTimelineSectionProps {
  completedIds: string[];
}

export function EventTimelineSection({ completedIds }: EventTimelineSectionProps) {
  return (
    <section
      id="timeline"
      className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full champagne-pill text-[11px] font-extrabold uppercase tracking-[0.22em] text-emerald-950 mb-3">
              <Clock className="w-3.5 h-3.5 text-teal-700" />
              <span>Festival Itinerary</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-tropical-gradient">
              Evening Celebration Timeline
            </h2>
          </div>
          <p className="text-sm text-emerald-950/75 max-w-md font-medium">
            Every golden milestone of tonight&apos;s Hawaiian celebration—tap any
            chapter to jump straight to that moment.
          </p>
        </motion.div>

        {/* Horizontal Progress Ribbon + Cards */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-6 right-6 h-0.5 bg-gradient-to-r from-amber-300 via-rose-400 to-teal-500 opacity-50"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {CELEBRATION_TIMELINE.map((item, idx) => {
              const done = completedIds.includes(item.id);
              return (
                <motion.a
                  key={item.id}
                  href={item.targetHref}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  whileHover={{ y: -5 }}
                  className={`group relative rounded-2xl p-4 flex flex-col justify-between transition-all ${
                    done
                      ? "bg-emerald-950 text-amber-50 border border-amber-300/70 shadow-[0_14px_32px_rgba(6,59,54,0.22)]"
                      : "linen-surface hover:border-rose-400/70"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold ${
                          done
                            ? "bg-amber-300 text-emerald-950"
                            : "bg-amber-100 text-emerald-950 border border-amber-300"
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-4 h-4" /> : item.step}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          done ? "text-amber-200" : "text-rose-600"
                        }`}
                      >
                        {item.timeLabel.split("•")[0].trim()}
                      </span>
                    </div>

                    <h3
                      className={`font-serif text-lg font-bold leading-snug ${
                        done ? "text-white" : "text-emerald-950 group-hover:text-rose-600"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed font-medium ${
                        done ? "text-amber-100/80" : "text-emerald-950/75"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`mt-3 pt-2.5 border-t flex items-center justify-between text-[11px] font-bold ${
                      done
                        ? "border-white/15 text-amber-300"
                        : "border-amber-300/40 text-teal-800"
                    }`}
                  >
                    <span>{done ? "Completed" : "Jump"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
