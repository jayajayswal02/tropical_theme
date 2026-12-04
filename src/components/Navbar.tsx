"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Palmtree, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { NAV_LINKS } from "@/data/birthdayData";

interface NavbarProps {
  birthdayName: string;
  muted: boolean;
  onToggleMute: () => void;
  onReplayEntrance: () => void;
}

export function Navbar({
  birthdayName,
  muted,
  onToggleMute,
  onReplayEntrance,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href)
    ).filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    setActiveHref(href);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 pointer-events-auto ${
          scrolled
            ? "champagne-pill shadow-[0_14px_38px_rgba(6,59,54,0.16)]"
            : "bg-white/80 backdrop-blur-lg border border-amber-200/80 shadow-[0_6px_24px_rgba(247,127,0,0.1)]"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 h-14 sm:h-16">
          {/* Brand */}
          <a
            href="#home"
            onClick={() => handleLinkClick("#home")}
            className="flex items-center gap-2.5 group rounded-lg px-1"
          >
            <span className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 via-orange-500 to-amber-400 border border-white/80 shadow-[0_4px_16px_rgba(249,115,22,0.3)] group-hover:scale-105 transition-transform">
              <Palmtree className="w-4 h-4 text-white" />
              <Sparkles className="w-2.5 h-2.5 text-amber-100 absolute -top-1 -right-1" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl font-bold text-tropical-gradient">
                Aloha Paradise
              </span>
              <span className="text-[10px] font-bold text-rose-600">
                For {birthdayName}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={`relative px-3 py-2 rounded-xl text-xs xl:text-sm font-bold transition-all duration-200 ${
                      isActive
                        ? "text-emerald-950 bg-gradient-to-r from-amber-200/80 via-rose-200/70 to-teal-100/75 shadow-xs"
                        : "text-emerald-950/75 hover:text-emerald-950 hover:bg-amber-100/60"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-dot"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReplayEntrance}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-emerald-950 text-xs font-bold transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              <span>Entrance</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
              className="flex items-center justify-center w-9 h-9 rounded-xl bg-rose-100/80 hover:bg-rose-200/80 border border-rose-200 text-emerald-950 transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-200 text-emerald-950 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-amber-200/60"
            >
              <ul className="grid grid-cols-2 p-3 gap-1.5">
                {NAV_LINKS.map((item) => {
                  const isActive = activeHref === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => handleLinkClick(item.href)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                          isActive
                            ? "bg-gradient-to-r from-amber-200/80 to-rose-200/80 text-emerald-950 border border-amber-300"
                            : "text-emerald-950/80 hover:bg-amber-100/60"
                        }`}
                      >
                        <span>{item.label}</span>
                        <Sparkles className="w-3 h-3 text-rose-500" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
