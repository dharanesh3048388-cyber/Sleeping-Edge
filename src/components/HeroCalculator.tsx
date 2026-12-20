import React, { useState, useEffect } from 'react';
import { trackSleepingEdgeEvent } from '../utils/analytics';
import {
  Sunrise,
  Moon,
  Clock,
  Sparkles,
  Info,
  ChevronDown,
  ChevronUp,
  Check,
  Copy,
  Share2
} from 'lucide-react';
import {
  calculateBedtimesForWake,
  calculateWakeTimesForBed,
  formatDurationHoursMinutes,
  formatTimeDisplay,
  CycleResult
} from '../utils/sleepScience';

type CalculatorMode = 'wake_at' | 'sleep_now' | 'sleep_at';

interface HeroCalculatorProps {
  latencyMinutes: number;
  cycleLength: number;
  is24Hour: boolean;
}

export const HeroCalculator: React.FC<HeroCalculatorProps> = ({
  latencyMinutes,
  cycleLength,
  is24Hour
}) => {
  const [mode, setMode] = useState<CalculatorMode>('wake_at');

  // Input states
  // Mode: wake_at (default: 7:00 AM)
  // Store hours internally in 24-hour format so toggling display format never changes the selected time.
  const [wakeHour, setWakeHour] = useState<number>(7);
  const [wakeMinute, setWakeMinute] = useState<number>(0);

  // Mode: sleep_at (default: 11:00 PM)
  const [bedHour, setBedHour] = useState<number>(23);
  const [bedMinute, setBedMinute] = useState<number>(0);

  // Real-time tick for sleep_now
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  const createNextOccurrence = (hours: number, minutes: number): Date => {
    const now = new Date();
    const target = new Date(now);
    target.setHours(hours, minutes, 0, 0);
    if (target.getTime() <= now.getTime()) target.setDate(target.getDate() + 1);
    return target;
  };
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showFormula, setShowFormula] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);



  // Generate results based on mode
  let results: CycleResult[] = [];
  let headingQuestion = '';
  let subPrompt = '';

  if (mode === 'wake_at') {
    const target24H = wakeHour;
    const targetDate = createNextOccurrence(target24H, wakeMinute);
    results = calculateBedtimesForWake(targetDate, latencyMinutes, cycleLength, is24Hour);
    headingQuestion = `To wake at ${formatTimeDisplay(targetDate, is24Hour)}, fall asleep at:`;
    // The "illustrative timing options" caveat used to sit here, directly under
    // the question, and repeated what the note beneath the grid already says.
    // Saying it twice made the answer harder to find, so it is said once, below.
    subPrompt = '';
  } else if (mode === 'sleep_now') {
    results = calculateWakeTimesForBed(currentTime, latencyMinutes, cycleLength, is24Hour);
    headingQuestion = `If you drift off to sleep right now:`;
    subPrompt = `Factoring in ${latencyMinutes} min to drift off to sleep`;
  } else {
    const bed24H = bedHour;
    const bedDate = createNextOccurrence(bed24H, bedMinute);
    results = calculateWakeTimesForBed(bedDate, latencyMinutes, cycleLength, is24Hour);
    headingQuestion = `If you go to bed at ${formatTimeDisplay(bedDate, is24Hour)}, set alarm for:`;
    subPrompt = '';
  }

  const handleCopy = (timeStr: string, index: number, cycles: number, bedMin: number) => {
    const text = `SleepingEdge Schedule: ${timeStr} (${cycles} cycles · ${formatDurationHoursMinutes(bedMin)} total). Calculated at sleepingedge.com`;
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section
      id="sleep-calculator"
      data-alias="sleep-calculator"
      className="w-full pt-3 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10 scroll-mt-20"
    >
      {/* Title & Tagline */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="text-sm sm:text-base font-bold tracking-widest uppercase text-white dark:text-emerald-400 mb-2 sm:mb-3 [text-shadow:0_1px_5px_rgba(2,12,27,0.95)] dark:[text-shadow:none]">
          Master Your Sleep Architecture
        </div>
        {/*
          The headline carries one idea. "With realistic estimates" is the
          honest qualifier, not the promise, so it sits under the headline at
          its own weight rather than competing with it for the same line. The
          brand gradient stays on it so the identity is unchanged.
        */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white dark:text-white mb-2 [text-shadow:0_2px_8px_rgba(2,12,27,0.95)] dark:[text-shadow:none]">
          Plan your sleep timing.
        </h1>
        <p data-testid="hero-accent" className="text-lg sm:text-2xl font-bold tracking-tight mb-3 sm:mb-4 text-white dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-emerald-300 dark:via-teal-200 dark:to-cyan-300 [text-shadow:0_2px_8px_rgba(2,12,27,0.95)] dark:[text-shadow:none]">
          With realistic estimates.
        </p>
        {/*
          Kept in full, deliberately. It is the honesty the site is built on,
          so it is never removed - but it is context rather than the headline,
          so it reads at a supporting size instead of competing with the tool.
        */}
        <p data-testid="sleep-cycle-disclaimer" className="max-w-xl mx-auto text-xs sm:text-sm text-white dark:text-slate-300 font-semibold leading-relaxed [text-shadow:0_1px_3px_rgba(2,12,27,0.95)] dark:[text-shadow:none]">
          Sleep cycles vary from person to person and from night to night. SleepingEdge provides flexible timing estimates, not predictions of sleep stages or guarantees about how refreshed you will feel.
        </p>
      </div>

      {/* Main Glassmorphism Console Card */}
      <div className="bg-white/85 dark:bg-[#0b111e]/85 backdrop-blur-2xl border border-sky-200/80 dark:border-white/10 rounded-2xl shadow-xl shadow-slate-900/5 dark:shadow-2xl p-4 sm:p-8 transition-all">
        {/* Mode Selector Tabs (Segmented Control) */}
        <div className="flex flex-col sm:flex-row p-1 bg-slate-100/90 dark:bg-slate-900/90 rounded-xl border border-slate-200/80 dark:border-white/10 gap-1 mb-6 sm:mb-8">
          <button
            type="button"
            onClick={() => { trackSleepingEdgeEvent('sleep_calculator_mode_change'); setMode('wake_at'); }}
            className={`flex-1 min-h-[52px] py-3.5 px-4 rounded-lg text-sm sm:text-base font-bold transition-all flex items-center justify-center gap-2.5 cursor-pointer ${
              mode === 'wake_at'
                ? 'bg-sky-700 text-white font-bold shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5'
            }`}
          >
            <Sunrise className="w-4 h-4 shrink-0" />
            <span className="whitespace-nowrap">I need to wake up at</span>
          </button>

          <button
            type="button"
            onClick={() => { trackSleepingEdgeEvent('sleep_calculator_mode_change'); setMode('sleep_now'); }}
            className={`flex-1 min-h-[52px] py-3.5 px-4 rounded-lg text-sm sm:text-base font-bold transition-all flex items-center justify-center gap-2.5 cursor-pointer ${
              mode === 'sleep_now'
                ? 'bg-sky-700 text-white font-bold shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5'
            }`}
          >
            <Clock className="w-4 h-4 shrink-0" />
            <span className="whitespace-nowrap">Going to bed now</span>
          </button>

          <button
            type="button"
            onClick={() => { trackSleepingEdgeEvent('sleep_calculator_mode_change'); setMode('sleep_at'); }}
            className={`flex-1 min-h-[52px] py-3.5 px-4 rounded-lg text-sm sm:text-base font-bold transition-all flex items-center justify-center gap-2.5 cursor-pointer ${
              mode === 'sleep_at'
                ? 'bg-sky-700 text-white font-bold shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5'
            }`}
          >
            <Moon className="w-4 h-4 shrink-0" />
            <span className="whitespace-nowrap">I plan to sleep at</span>
          </button>
        </div>

        {/* Primary Interactive Time Input Area */}
        {mode === 'wake_at' && (
          <div className="flex flex-col items-center justify-center py-2 sm:py-4 mb-6 sm:mb-8">
            <label className="text-xs font-semibold tracking-wider uppercase text-slate-600 dark:text-slate-400 mb-2 sm:mb-3">
              Target Wake Time
            </label>
            <div className="flex items-center gap-1.5 sm:gap-3 bg-slate-50/90 dark:bg-slate-950/70 border border-slate-300/80 dark:border-white/15 px-3 py-2.5 sm:px-5 sm:py-4 rounded-2xl shadow-inner max-w-full">
              {/* Hour Dropdown */}
              <select
                value={is24Hour ? wakeHour : (wakeHour % 12 || 12)}
                onChange={(e) => {
                  const selectedHour = Number(e.target.value);
                  setWakeHour(is24Hour ? selectedHour : (selectedHour % 12) + (wakeHour >= 12 ? 12 : 0));
                }}
                aria-label="Wake hour"
                className="bg-transparent text-2xl sm:text-4xl font-bold font-mono text-slate-900 dark:text-white text-center focus:outline-none cursor-pointer border-b border-transparent hover:border-sky-500 dark:hover:border-emerald-400 focus-visible:border-sky-500 dark:focus-visible:border-emerald-400 pb-0.5 sm:pb-1 appearance-none px-1"
              >
                {(is24Hour ? Array.from({ length: 24 }, (_, i) => i) : Array.from({ length: 12 }, (_, i) => i + 1)).map((h) => (
                  <option key={h} value={h} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                    {h < 10 ? `0${h}` : h}
                  </option>
                ))}
              </select>

              <span className="text-2xl sm:text-4xl font-bold text-slate-400 dark:text-slate-500 font-mono">:</span>

              {/* Minute Dropdown (5-min intervals) */}
              <select
                value={wakeMinute}
                onChange={(e) => setWakeMinute(Number(e.target.value))}
                aria-label="Wake minute"
                className="bg-transparent text-2xl sm:text-4xl font-bold font-mono text-slate-900 dark:text-white text-center focus:outline-none cursor-pointer border-b border-transparent hover:border-sky-500 dark:hover:border-emerald-400 focus-visible:border-sky-500 dark:focus-visible:border-emerald-400 pb-0.5 sm:pb-1 appearance-none px-1"
              >
                {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((m) => (
                  <option key={m} value={m} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                    {m < 10 ? `0${m}` : m}
                  </option>
                ))}
              </select>

              {/* AM / PM Toggle */}
              {!is24Hour && (
                <div className="flex bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/10 rounded-lg p-0.5 sm:p-1 ml-1 sm:ml-2">
                  <button
                    type="button"
                    onClick={() => setWakeHour(wakeHour % 12)}
                    className={`px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded cursor-pointer transition-colors ${
                      wakeHour < 12
                        ? 'bg-sky-700 text-white font-bold dark:bg-emerald-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    AM
                  </button>
                  <button
                    type="button"
                    onClick={() => setWakeHour((wakeHour % 12) + 12)}
                    className={`px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded cursor-pointer transition-colors ${
                      wakeHour >= 12
                        ? 'bg-sky-700 text-white font-bold dark:bg-emerald-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    PM
                  </button>
                </div>
              )}
            </div>

          </div>
        )}

        {mode === 'sleep_now' && (
          <div className="flex flex-col items-center justify-center py-3 sm:py-4 mb-4 sm:mb-5 text-center">
            <span className="text-xs font-semibold tracking-wider uppercase text-sky-700 dark:text-emerald-400 mb-2">
              Live Real-Time Clock
            </span>
            <div className="text-4xl sm:text-5xl font-mono font-bold text-slate-900 dark:text-white tracking-tight tabular-nums mb-2">
              {formatTimeDisplay(currentTime, is24Hour)}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
              If you go to bed now, these estimates include {latencyMinutes} min to fall asleep.
            </p>
          </div>
        )}

        {mode === 'sleep_at' && (
          <div className="flex flex-col items-center justify-center py-2 sm:py-4 mb-6 sm:mb-8">
            <label className="text-xs font-semibold tracking-wider uppercase text-slate-600 dark:text-slate-400 mb-2 sm:mb-3">
              Planned Bedtime
            </label>
            <div className="flex items-center gap-1.5 sm:gap-3 bg-slate-50/90 dark:bg-slate-950/70 border border-slate-300/80 dark:border-white/15 px-3 py-2.5 sm:px-5 sm:py-4 rounded-2xl shadow-inner max-w-full">
              <select
                value={is24Hour ? bedHour : (bedHour % 12 || 12)}
                onChange={(e) => {
                  const selectedHour = Number(e.target.value);
                  setBedHour(is24Hour ? selectedHour : (selectedHour % 12) + (bedHour >= 12 ? 12 : 0));
                }}
                aria-label="Bed hour"
                className="bg-transparent text-2xl sm:text-4xl font-bold font-mono text-slate-900 dark:text-white text-center focus:outline-none cursor-pointer border-b border-transparent hover:border-sky-500 dark:hover:border-emerald-400 focus-visible:border-sky-500 dark:focus-visible:border-emerald-400 pb-0.5 sm:pb-1 appearance-none px-1"
              >
                {(is24Hour ? Array.from({ length: 24 }, (_, i) => i) : Array.from({ length: 12 }, (_, i) => i + 1)).map((h) => (
                  <option key={h} value={h} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                    {h < 10 ? `0${h}` : h}
                  </option>
                ))}
              </select>

              <span className="text-2xl sm:text-4xl font-bold text-slate-400 dark:text-slate-500 font-mono">:</span>

              <select
                value={bedMinute}
                onChange={(e) => setBedMinute(Number(e.target.value))}
                aria-label="Bed minute"
                className="bg-transparent text-2xl sm:text-4xl font-bold font-mono text-slate-900 dark:text-white text-center focus:outline-none cursor-pointer border-b border-transparent hover:border-sky-500 dark:hover:border-emerald-400 focus-visible:border-sky-500 dark:focus-visible:border-emerald-400 pb-0.5 sm:pb-1 appearance-none px-1"
              >
                {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((m) => (
                  <option key={m} value={m} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                    {m < 10 ? `0${m}` : m}
                  </option>
                ))}
              </select>

              {!is24Hour && (
                <div className="flex bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/10 rounded-lg p-0.5 sm:p-1 ml-1 sm:ml-2">
                  <button
                    type="button"
                    onClick={() => setBedHour(bedHour % 12)}
                    className={`px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded cursor-pointer transition-colors ${
                      bedHour < 12
                        ? 'bg-sky-700 text-white font-bold dark:bg-emerald-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    AM
                  </button>
                  <button
                    type="button"
                    onClick={() => setBedHour((bedHour % 12) + 12)}
                    className={`px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded cursor-pointer transition-colors ${
                      bedHour >= 12
                        ? 'bg-sky-700 text-white font-bold dark:bg-emerald-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    PM
                  </button>
                </div>
              )}
            </div>

          </div>
        )}

        {/* Results Section */}
        <div className="border-t border-slate-200 dark:border-white/10 pt-4 sm:pt-5">
          {/*
            The question is the one thing a visitor needs here, so it gets the
            row to itself. The latency and cycle-length assumptions used to sit
            opposite it and were the first thing the eye met on the way to the
            answer; they are still shown, under the results, where someone who
            wants them will look and everyone else is not stopped by them.
          */}
          <div className="mb-3">
            <p className="text-sm sm:text-base font-bold text-sky-800 dark:text-emerald-300">
              {headingQuestion}
            </p>
            {subPrompt && (
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {subPrompt}
              </p>
            )}
          </div>

          {/* Cards Grid: 4 options */}
          <div data-testid="sleep-results-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {results.map((res, index) => {
              const isHero = res.quality === 'optimal';
              const isPeak = res.quality === 'recommended';

              return (
                <div
                  key={res.cycles}
                  className={`relative flex flex-col justify-between p-4 sm:p-4 rounded-xl border transition-all duration-200 shadow-sm ${
                    isHero
                      ? 'bg-sky-50/95 border-sky-400/80 ring-1 ring-sky-400/40 dark:bg-emerald-950/40 dark:border-emerald-400/60 dark:shadow-[0_0_20px_rgba(16,185,129,0.14)] dark:ring-emerald-400/20'
                      : isPeak
                      ? 'bg-teal-50/90 border-teal-300/80 dark:bg-teal-950/30 dark:border-teal-400/50 dark:shadow-[0_0_16px_rgba(45,212,191,0.10)]'
                      : res.quality === 'short'
                      ? 'bg-amber-50/70 border-amber-300/70 dark:bg-slate-900/50 dark:border-amber-400/35 dark:hover:border-amber-400/50'
                      : 'bg-slate-50/90 border-slate-200/90 hover:border-slate-300 dark:bg-slate-900/50 dark:border-white/10 dark:hover:border-white/20'
                  }`}
                >
                  {/* Top status indicator */}
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span
                      className={`font-bold tracking-wide ${
                        isHero
                          ? 'text-sky-800 dark:text-emerald-300'
                          : isPeak
                          ? 'text-teal-800 dark:text-teal-300'
                          : res.quality === 'sufficient'
                          ? 'text-slate-600 dark:text-slate-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {res.label}
                    </span>
                    <span className="font-mono text-slate-600 dark:text-slate-400 font-semibold">
                      {res.cycles} cycles
                    </span>
                  </div>

                  {/* Main Time Readout */}
                  <div className="mb-3">
                    <div className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums mb-1">
                      {res.timeStr}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-mono">
                      <span>{formatDurationHoursMinutes(res.sleepMinutes)} asleep</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDurationHoursMinutes(res.totalBedMinutes)} in bed</span>
                    </div>
                  </div>

                  <p className="mt-1.5 text-[10px] leading-snug text-slate-500 dark:text-slate-400" data-testid="cycle-explainer">
                    {res.cycles} sleep cycles · about {cycleLength} min each
                  </p>

                  {/*
                    Every card used to repeat two full sentences: an identical
                    line about sleep stages, and a paragraph of duration
                    guidance. Four cards side by side turned that into a wall
                    of near-identical text. The per-card judgement is now a
                    chip, and the sentence it stands for is written once below
                    the grid. The chip text is the accessible name, so a screen
                    reader hears "Below recommended" once per card rather than
                    the full paragraph four times; title carries the long
                    wording on hover.
                  */}
                  <div className="mb-4">
                    <span
                      title={res.summary}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        res.quality === 'short'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300'
                          : res.quality === 'sufficient'
                          ? 'bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-slate-300'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full ${
                          res.quality === 'short'
                            ? 'bg-amber-600 dark:bg-amber-400'
                            : res.quality === 'sufficient'
                            ? 'bg-slate-500 dark:bg-slate-400'
                            : 'bg-emerald-600 dark:bg-emerald-400'
                        }`}
                      />
                      {res.verdict}
                    </span>
                  </div>
                  <p className={`-mt-1 mb-3 text-[11px] leading-snug ${res.quality === 'short' ? 'text-amber-700 dark:text-amber-300' : isPeak ? 'text-teal-800 dark:text-teal-200' : 'text-slate-600 dark:text-slate-400'}`} data-testid="sleep-guidance">
                    {res.quality === 'short' ? 'Under 7 hours — often too little as a regular routine.' : isPeak ? 'Within the usual 7–9 hours suggested for most adults.' : 'A longer sleep window; personal needs can vary.'}
                  </p>

                  {/* Action row */}
                  <div className="pt-2 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleCopy(res.timeStr, index, res.cycles, res.totalBedMinutes)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                          <span className="text-emerald-700 dark:text-emerald-300 font-bold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-600" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 font-semibold">
                      {mode === 'wake_at' ? 'Bedtime' : 'Alarm'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/*
            Stated once for the whole grid rather than repeated inside every
            card. The chips above are the per-option judgement; this is the
            caveat and the key that applies to all of them equally.
          */}
          <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            These are timing options only — sleep stages are not estimated from this
            calculation.{' '}
            <span className="whitespace-nowrap">
              <span aria-hidden="true" className="inline-block w-1.5 h-1.5 rounded-full align-middle bg-emerald-600 dark:bg-emerald-400" />{' '}
              in recommended range
            </span>{' '}
            and{' '}
            <span className="whitespace-nowrap">
              <span aria-hidden="true" className="inline-block w-1.5 h-1.5 rounded-full align-middle bg-amber-600 dark:bg-amber-400" />{' '}
              below it
            </span>{' '}
            refer to commonly cited adult sleep-duration guidance. Individual needs vary.
          </p>

          {/* The two numbers the estimate rests on, stated plainly, after it. */}
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Assumes {latencyMinutes} min to fall asleep and {cycleLength} min sleep cycles.
          </p>

          {/* Interactive Formula Math Drawer */}
          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => setShowFormula(!showFormula)}
              className="flex items-center justify-between w-full text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors py-1 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-sky-700 dark:text-emerald-400" />
                <span>How the timing estimate works</span>
              </div>
              {showFormula ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showFormula && (
              <div className="mt-3 p-4 rounded-xl bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-slate-300 space-y-2">
                <div className="font-mono text-sky-800 dark:text-emerald-300 font-semibold text-sm">
                  {mode === 'wake_at'
                    ? `Bedtime = WakeTime - (Cycles × ${cycleLength} min + ${latencyMinutes} min latency)`
                    : `WakeTime = Bedtime + ${latencyMinutes} min latency + (Cycles × ${cycleLength} min)`}
                </div>
                <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                  This calculator adds or subtracts a selected interval and your estimated time to fall asleep. Sleep cycles are not fixed at 90 minutes: research describes typical cycles of roughly 80–100 minutes, with variation across the night and between people. These estimates cannot identify your sleep stage or guarantee an easier wake-up.
                </p>
                <div className="flex flex-wrap gap-4 text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-white/5 font-mono text-[11px]">
                  <span>1 cycle = {cycleLength} min</span>
                  <span>·</span>
                  <span>Onset latency buffer = {latencyMinutes} min</span>
                  <span>·</span>
                  <span>Adult guidance: regularly aim for at least 7 hours; individual needs vary</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
