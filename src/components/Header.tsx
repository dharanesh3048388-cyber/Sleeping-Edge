import React, { useState, useEffect, useRef } from 'react';
import { Moon, Sun, Volume2, SlidersHorizontal, Coffee, Bed, Clock, BatteryCharging, Brain } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  isDark,
  onToggleTheme,
  onOpenSettings,
  activeSection,
  onNavigate,
}) => {
  const headerRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState<number>(0);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const updateHeight = () => {
      setHeaderHeight(el.offsetHeight);
    };

    updateHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => updateHeight());
      ro.observe(el);
      return () => ro.disconnect();
    } else {
      window.addEventListener('resize', updateHeight);
      return () => window.removeEventListener('resize', updateHeight);
    }
  }, []);

  // The mobile nav is a horizontal strip wider than the screen, so the active
  // chip is frequently scrolled out of sight. Without this the highlight moves
  // to a chip the reader cannot see and the bar looks detached from the page.
  useEffect(() => {
    const scroller = mobileNavRef.current;
    if (!scroller) return;
    const chip = scroller.querySelector<HTMLElement>(`[data-nav-id="${activeSection}"]`);
    if (!chip) return;

    // scrollIntoView is avoided deliberately: it also scrolls ancestors, which
    // would yank the page itself while the reader is scrolling.
    const target = chip.offsetLeft - (scroller.clientWidth - chip.offsetWidth) / 2;
    const max = scroller.scrollWidth - scroller.clientWidth;
    const left = Math.max(0, Math.min(target, max));
    if (Math.abs(scroller.scrollLeft - left) < 2) return;

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
  }, [activeSection]);

  // Each id is the real DOM id of its target, so every href below resolves to an
  // element that exists. Previously these pointed at ids nothing rendered.
  // Listed in the order the sections actually appear on the page. Nap Optimizer
  // sits above Caffeine Calculator in the document, so listing Caffeine second
  // sent the reader backwards then forwards when working down the menu.
  const navItems = [
    { id: 'sleep-calculator', label: 'Sleep Calculator', icon: Bed },
    { id: 'nap-optimizer', label: 'Nap Optimizer', icon: Clock },
    { id: 'caffeine-calculator', label: 'Caffeine Calculator', icon: Coffee },
    { id: 'sleep-debt', label: 'Sleep Debt', icon: BatteryCharging },
    { id: 'sleep-stages', label: 'Sleep Stages', icon: Brain },
    { id: 'ambient-sounds', label: 'Sleep Sounds', icon: Volume2 }
  ];

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-40 w-full backdrop-blur-xl bg-white/85 dark:bg-[#07090e]/80 border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300 shadow-sm dark:shadow-none"
      >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Wordmark (Tap to refresh page) */}
        <a
          href={import.meta.env.BASE_URL}
          onClick={(e) => {
            e.preventDefault();
            window.location.reload();
          }}
          title="Refresh SleepingEdge"
          aria-label="SleepingEdge - Tap to refresh page"
          className="group flex items-center text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-emerald-400 rounded-md cursor-pointer select-none"
        >
          <span className="tracking-tight text-slate-900 dark:text-white">
            Sleeping<span className="text-sky-700 dark:text-emerald-400 font-semibold">Edge</span>
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium whitespace-nowrap shrink-0">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const className = `transition-colors py-1 cursor-pointer font-medium ${
              isActive
                ? 'text-sky-700 dark:text-emerald-400 border-b-2 border-sky-600 dark:border-emerald-400 font-semibold'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
            }`;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={className}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Sleep Sounds, Settings, Theme Toggle) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Preferences / Custom Settings */}
          <button
            type="button"
            onClick={onOpenSettings}
            title="Adjust cycle length and sleep onset latency"
            aria-label="Adjust sleep parameters"
            className="flex items-center justify-center h-10 w-10 text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border border-slate-300/80 dark:text-slate-300 dark:hover:text-white dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 rounded-xl transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
          </button>

          {/* Theme Toggle: Iconic dual-pill switch with Sun & Moon on all screens */}
          <button
            type="button"
            onClick={onToggleTheme}
            role="switch"
            aria-checked={isDark}
            title={isDark ? "Switch to Light Mode (Mann's Planet)" : 'Switch to Dark Mode (Northern Lights)'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex items-center p-1 rounded-full bg-slate-200/90 dark:bg-slate-900 border border-slate-300 dark:border-white/20 transition-all cursor-pointer shadow-inner focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-emerald-400 gap-0.5"
          >
            {/* Sun indicator */}
            <span
              className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 ${
                !isDark
                  ? 'bg-amber-400 text-amber-950 font-bold shadow-sm scale-105'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sun className="w-4 h-4" />
            </span>

            {/* Moon indicator */}
            <span
              className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 ${
                isDark
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(16,185,129,0.4)] scale-105'
                  : 'text-slate-600 hover:text-slate-700'
              }`}
            >
              <Moon className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Quick-Navigation Scrollable Bar */}
      <div
        ref={mobileNavRef}
        className="lg:hidden px-3 py-2 border-t border-slate-200/70 dark:border-white/5 overflow-x-auto scrollbar-none flex items-center gap-1.5 touch-pan-x"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = item.icon;
          const className = `inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer min-h-[38px] ${
            isActive
              ? 'bg-sky-700 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
              : 'bg-slate-100/90 text-slate-700 hover:bg-slate-200 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-white/10'
          }`;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-nav-id={item.id}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className={className}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </header>
    {/* Always a placeholder to preserve document layout and prevent content from jumping or hiding underneath */}
    <div
      className="w-full shrink-0 pointer-events-none h-[118px] lg:h-16"
      style={headerHeight ? { height: `${headerHeight}px` } : undefined}
      aria-hidden="true"
    />
  </>
);
};
