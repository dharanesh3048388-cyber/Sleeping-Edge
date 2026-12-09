/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useLayoutEffect, useRef, Suspense, lazy } from 'react';
import { Header } from './components/Header';
import { HeroCalculator } from './components/HeroCalculator';
import { NapOptimizer } from './components/NapOptimizer';
import { CaffeineCutoff } from './components/CaffeineCutoff';
import { PreferencesDrawer } from './components/PreferencesDrawer';
import { Footer } from './components/Footer';

// Split out of the initial chunk so the calculator becomes interactive sooner.
// The background canvases are decorative and mount after first paint; the two
// below-fold sections keep a placeholder that carries their real DOM id, so
// deep links and in-page navigation still resolve before the chunk arrives.
const NorthernLightsCanvas = lazy(() =>
  import('./components/NorthernLightsCanvas').then((m) => ({ default: m.NorthernLightsCanvas })));
const MannsPlanetCanvas = lazy(() =>
  import('./components/MannsPlanetCanvas').then((m) => ({ default: m.MannsPlanetCanvas })));
const SleepDebtPlanner = lazy(() =>
  import('./components/SleepDebtPlanner').then((m) => ({ default: m.SleepDebtPlanner })));
const SleepArchitectureSection = lazy(() =>
  import('./components/SleepArchitectureSection').then((m) => ({ default: m.SleepArchitectureSection })));
const AmbientAudioBar = lazy(() =>
  import('./components/AmbientAudioBar').then((m) => ({ default: m.AmbientAudioBar })));

const loadSleepDebt = () => import('./components/SleepDebtPlanner');
const loadSleepStages = () => import('./components/SleepArchitectureSection');
const loadAudioBar = () => import('./components/AmbientAudioBar');

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

/** Run after the main thread is quiet, with a timeout so it always runs. */
const whenIdle = (cb: () => void, timeout = 1500): (() => void) => {
  const w = window as IdleWindow;
  if (typeof w.requestIdleCallback === 'function') {
    const handle = w.requestIdleCallback(cb, { timeout });
    return () => w.cancelIdleCallback?.(handle);
  }
  const handle = window.setTimeout(cb, 200);
  return () => window.clearTimeout(handle);
};
import { sleepAudio, AmbientSoundType, SOUND_PROFILES, RETIRED_SOUND_ALIASES } from './utils/audioEngine';
import { trackSleepingEdgeEvent } from './utils/analytics';

const readPreference = (key: string): string | null => {
  try { return window.localStorage.getItem(key); } catch { return null; }
};
const writePreference = (key: string, value: string): void => {
  try { window.localStorage.setItem(key, value); } catch { /* Continue with in-memory state. */ }
};
const removePreference = (key: string): void => {
  try { window.localStorage.removeItem(key); } catch { /* Continue with in-memory state. */ }
};

const getRequestedAmbientSound = (): AmbientSoundType | null => {
  try {
    const requested = new URLSearchParams(window.location.search).get('sound');
    const live = SOUND_PROFILES.find((profile) => profile.id === requested)?.id;
    if (live) return live;
    // A link to a sound retired in the library curation still opens the player,
    // on the nearest surviving sound, rather than appearing to do nothing.
    if (!requested) return null;
    return RETIRED_SOUND_ALIASES[requested] ?? null;
  } catch {
    return null;
  }
};

export default function App() {
  // Every fresh page load starts in Northern Lights dark mode. Visitors can still switch themes for the current session.
  const [isDark, setIsDark] = useState<boolean>(true);

  // Soundscape state. Deep links preselect and open a sound, but never autoplay it.
  const [selectedSound, setSelectedSound] = useState<AmbientSoundType>(() => getRequestedAmbientSound() ?? 'mountain_wind');
  const [isAudioOpen, setIsAudioOpen] = useState<boolean>(() => getRequestedAmbientSound() !== null);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  // Settings / Calibration state
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [latencyMinutes, setLatencyMinutes] = useState<number>(() => {
    const saved = Number(readPreference('sleepingedge_latency'));
    return Number.isFinite(saved) && saved >= 5 && saved <= 45 ? saved : 14;
  });
  const [cycleLength, setCycleLength] = useState<number>(() => {
    const saved = Number(readPreference('sleepingedge_cycle'));
    return Number.isFinite(saved) && saved >= 75 && saved <= 110 ? saved : 90;
  });
  const [is24Hour, setIs24Hour] = useState<boolean>(() => {
    return readPreference('sleepingedge_24h') === 'true';
  });
  const [ageGroup, setAgeGroup] = useState<string>(() => {
    return readPreference('sleepingedge_age') || 'adult';
  });

  const [activeSection, setActiveSection] = useState<string>('sleep-calculator');

  // While a click-driven smooth scroll is in flight the page passes through
  // every section in between, so the spy below stands down until it settles.
  const spyPausedUntilRef = useRef<number>(0);

  // Keep the header's active item in step with what is actually on screen.
  // Previously activeSection only changed on click, so scrolling left the
  // header pointing at a section the reader had long since passed.
  useEffect(() => {
    // #ambient-sounds is deliberately absent: it is a zero-height anchor for a
    // fixed overlay, not a region of the page that can be scrolled through.
    const sectionIds = [
      'sleep-calculator',
      'nap-optimizer',
      'caffeine-calculator',
      'sleep-debt',
      'sleep-stages',
    ];

    let frame = 0;

    const pickSection = () => {
      frame = 0;
      if (Date.now() < spyPausedUntilRef.current) return;

      // A quarter of the way down the viewport clears the fixed header at every
      // breakpoint (118px tall at its tallest), so it tracks what is being read
      // rather than what is tucked behind the bar.
      const probe = window.innerHeight * 0.25;
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;

      // Matched on real document position, never on the order of the list
      // above: the header's nav order and the page's visual order are not the
      // same (Nap Optimizer sits above Caffeine Calculator on the page), so
      // trusting list order would light the wrong item.
      const tops: Array<{ id: string; top: number }> = [];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) tops.push({ id, top: el.getBoundingClientRect().top });
      }
      if (!tops.length) return;

      // The section nearest the probe line from above is the one being read.
      let current = '';
      let best = -Infinity;
      for (const { id, top } of tops) {
        if (top <= probe && top > best) {
          best = top;
          current = id;
        }
      }

      // The final section is often too short to reach the probe line, so anchor
      // to whichever section sits lowest once the page can scroll no further.
      if (atBottom) {
        current = tops.reduce((a, b) => (b.top > a.top ? b : a)).id;
      }

      if (!current) return;
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    // Coalesce to one read per frame; scroll fires far more often than that.
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(pickSection);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Sync dark class on html tag
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    // Theme selection is session-only; a fresh visit always starts in dark mode.
  }, [isDark]);

  // Keep React playback state aligned with engine auto-off timer, keyboard shortcuts, and layer mixer
  useEffect(() => {
    return sleepAudio.subscribe(() => {
      const state = sleepAudio.getState();
      setIsAudioPlaying(state.isPlaying);
      setSelectedSound(state.currentSound);
    });
  }, []);

  // Register lightweight service worker caching fetched /sounds/ MP3 files for offline playback
  useEffect(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator) {
      const base = import.meta.env.BASE_URL || '/';
      const swUrl = `${base.endsWith('/') ? base : `${base}/`}sw.js`;
      navigator.serviceWorker.register(swUrl).catch(() => {
        // Optional offline enhancement
      });
    }
  }, []);

  // Persist preferences
  const handleLatencyChange = (val: number) => {
    setLatencyMinutes(val);
    writePreference('sleepingedge_latency', val.toString());
  };

  const handleCycleLengthChange = (val: number) => {
    setCycleLength(val);
    writePreference('sleepingedge_cycle', val.toString());
  };

  const handleToggle24Hour = (val: boolean) => {
    setIs24Hour(val);
    writePreference('sleepingedge_24h', val.toString());
  };

  const handleAgeGroupChange = (val: string) => {
    setAgeGroup(val);
    writePreference('sleepingedge_age', val);
  };

  const handleResetDefaults = () => {
    setLatencyMinutes(14);
    setCycleLength(90);
    setIs24Hour(false);
    setAgeGroup('adult');
    removePreference('sleepingedge_latency');
    removePreference('sleepingedge_cycle');
    removePreference('sleepingedge_24h');
    removePreference('sleepingedge_age');
  };

  // The aurora/planet background is decorative: let the calculator paint and
  // become interactive first, then mount it.
  const [isBackgroundReady, setIsBackgroundReady] = useState<boolean>(false);
  useEffect(() => whenIdle(() => setIsBackgroundReady(true)), []);

  // Warm the split chunks once the page is idle so scrolling never waits on them.
  useEffect(() => whenIdle(() => {
    void loadSleepDebt();
    void loadSleepStages();
    void loadAudioBar();
  }, 3000), []);

  // Deep linking and SEO direct navigation (e.g. #caffeine-calculator, #sleep-calculator, or ?tool=caffeine)
  useLayoutEffect(() => {
    const resolveTarget = () => {
      const hash = window.location.hash.toLowerCase().replace('#', '');
      const params = new URLSearchParams(window.location.search);
      const toolParam = params.get('tool')?.toLowerCase();
      const soundParam = params.get('sound');
      const hasSoundPreset = SOUND_PROFILES.some((profile) => profile.id === soundParam);

      if (hash.includes('ambient') || hasSoundPreset) {
        return 'ambient-sounds';
      }
      if (hash.includes('caffeine') || toolParam?.includes('caffeine')) {
        return 'caffeine-calculator';
      }
      if (hash.includes('nap') || toolParam?.includes('nap')) {
        return 'nap-optimizer';
      }
      if (hash.includes('debt') || hash.includes('recovery') || toolParam?.includes('debt')) {
        return 'sleep-debt';
      }
      if (hash.includes('science') || hash.includes('stage') || hash.includes('architecture')) {
        return 'sleep-stages';
      }
      if (hash.includes('calc') || toolParam?.includes('calc')) {
        return 'sleep-calculator';
      }
      return null;
    };

    const target = resolveTarget();
    if (!target) {
      // A normal reload should start at the top. Explicit hash/query deep links still work.
      window.scrollTo(0, 0);
      return;
    }
    if (target === 'ambient-sounds') {
      setActiveSection('ambient-sounds');
      setIsAudioOpen(true);
      // Keep the app at the top while the fixed, preselected sound player is opened.
      window.scrollTo(0, 0);
      return;
    }
    if (target) {
      setActiveSection(target);
      // The deep-link scroll is deferred and smooth, so cover both.
      spyPausedUntilRef.current = Date.now() + 2000;
      let cancelled = false;
      let highlightTimer = 0;

      // A lazily loaded section must exist before we scroll to it, so await its
      // chunk rather than racing a fixed timeout.
      const pending =
        target === 'sleep-debt' ? loadSleepDebt()
        : target === 'sleep-stages' ? loadSleepStages()
        : Promise.resolve();

      const scrollTimer = window.setTimeout(() => {
        void pending.then(() => {
          if (cancelled) return;
          // One more frame so the mounted section has its final height.
          requestAnimationFrame(() => {
            if (cancelled) return;
            const el = document.getElementById(target);
            if (!el) return;
            el.scrollIntoView({ behavior: 'smooth' });
            el.classList.add('transition-all', 'duration-500', 'ring-2', 'ring-sky-500/60', 'dark:ring-emerald-400/60');
            highlightTimer = window.setTimeout(() => {
              el.classList.remove('ring-2', 'ring-sky-500/60', 'dark:ring-emerald-400/60');
            }, 2400);
          });
        });
      }, 250);

      return () => {
        cancelled = true;
        window.clearTimeout(scrollTimer);
        window.clearTimeout(highlightTimer);
      };
    }
  }, []);

  const handleToggleAudio = (volume = 1) => {
    if (isAudioPlaying) {
      trackSleepingEdgeEvent('sound_pause');
      sleepAudio.stop();
      setIsAudioPlaying(false);
    } else {
      trackSleepingEdgeEvent('sound_play');
      setIsAudioOpen(true);
      sleepAudio.play(selectedSound, volume);
      setIsAudioPlaying(true);
    }
  };

  const handleSelectSound = (type: AmbientSoundType, volume: number) => {
    trackSleepingEdgeEvent('sound_selected');
    setSelectedSound(type);
    setIsAudioOpen(true);
    sleepAudio.play(type, volume);
    setIsAudioPlaying(true);
  };

  const handleCloseAudio = () => {
    sleepAudio.stop();
    setIsAudioPlaying(false);
    setIsAudioOpen(false);
  };

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    // Hold the chosen item lit until the smooth scroll lands.
    spyPausedUntilRef.current = Date.now() + 1200;
    if (section === 'ambient-sounds') {
      setIsAudioOpen(true);
      window.scrollTo(0, 0);
      return;
    }
    // Keep in-page navigation local to the current view. Do not persist a section hash,
    // otherwise a browser refresh restores the previous section instead of the page top.
    const element = document.getElementById(section);
    if (element) {
      // Calculate the document scroll position explicitly. scrollIntoView can
      // choose an unexpected ancestor when the app has horizontal overflow
      // clipping, which makes header taps appear to do nothing on some browsers.
      // Measuring the fixed header keeps the destination visible on mobile and
      // desktop even when the two-row mobile header changes height.
      const header = document.querySelector('header');
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
      const targetTop = window.scrollY + element.getBoundingClientRect().top - headerBottom - 12;
      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'instant' : 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen relative font-sans text-slate-900 dark:text-slate-100 overflow-x-hidden selection:bg-sky-500/30 dark:selection:bg-emerald-500/30 selection:text-sky-950 dark:selection:text-emerald-200">
      {/* Background Visual Themes (decorative, mounted after first paint) */}
      {isBackgroundReady && (
        <Suspense fallback={null}>
          <div className="se-bg-fade">
            {isDark ? <NorthernLightsCanvas /> : <MannsPlanetCanvas />}
          </div>
        </Suspense>
      )}

      {/* Main App Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          isDark={isDark}
          onToggleTheme={() => setIsDark(!isDark)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        <main className="flex-1 pb-16">
          <HeroCalculator
            latencyMinutes={latencyMinutes}
            cycleLength={cycleLength}
            is24Hour={is24Hour}
          />

          <NapOptimizer
            latencyMinutes={latencyMinutes}
            is24Hour={is24Hour}
          />

          <CaffeineCutoff
            is24Hour={is24Hour}
          />

          {/* Placeholders carry the real id and a measured height so navigation
              resolves and layout does not shift when the chunk arrives. */}
          <Suspense fallback={<div id="sleep-debt" aria-hidden="true" className="min-h-[1257px] lg:min-h-[888px]" />}>
            <SleepDebtPlanner />
          </Suspense>

          <Suspense fallback={<div id="sleep-stages" aria-hidden="true" className="min-h-[1031px] lg:min-h-[872px]" />}>
            <SleepArchitectureSection />
          </Suspense>
        </main>

        <Footer />
      </div>

      {/* Preferences Drawer / Modal */}
      <PreferencesDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        latencyMinutes={latencyMinutes}
        onChangeLatency={handleLatencyChange}
        cycleLength={cycleLength}
        onChangeCycleLength={handleCycleLengthChange}
        is24Hour={is24Hour}
        onToggle24Hour={handleToggle24Hour}
        ageGroup={ageGroup}
        onChangeAgeGroup={handleAgeGroupChange}
        onResetDefaults={handleResetDefaults}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
      />

      {/* Floating Sleep Sounds Control. The wrapper is always rendered so that
          the header's #ambient-sounds link points at an element that exists. */}
      <div id="ambient-sounds">
      <Suspense fallback={null}>
        <AmbientAudioBar
          isOpen={isAudioOpen}
          isPlaying={isAudioPlaying}
          currentSound={selectedSound}
          onSelectSound={handleSelectSound}
          onTogglePlay={handleToggleAudio}
          onClose={handleCloseAudio}
        />
      </Suspense>
      </div>
    </div>
  );
}
