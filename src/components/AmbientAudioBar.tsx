import React, { useEffect, useState } from 'react';
import { trackSleepingEdgeEvent } from '../utils/analytics';
import {
  Volume2,
  X,
  Timer,
  ChevronDown,
  ChevronUp,
  Play,
  Pause,
  Plus,
  Check,
  Info,
  Loader2,
  Layers
} from 'lucide-react';
import {
  sleepAudio,
  AmbientSoundType,
  SOUND_PROFILES,
  ActiveLayerInfo
} from '../utils/audioEngine';

interface AmbientAudioBarProps {
  isOpen: boolean;
  isPlaying: boolean;
  currentSound: AmbientSoundType;
  onSelectSound: (type: AmbientSoundType, volume: number) => void;
  onTogglePlay: (volume?: number) => void;
  onClose: () => void;
}

function formatCountdown(totalSeconds: number | null): string | null {
  if (totalSeconds === null || totalSeconds <= 0) return null;
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const AmbientAudioBar: React.FC<AmbientAudioBarProps> = ({
  isOpen,
  isPlaying,
  currentSound,
  onSelectSound,
  onTogglePlay,
  onClose
}) => {
  const [volume, setVolume] = useState<number>(1);
  const [timerMinutes, setTimerMinutes] = useState<number>(45);
  const [customTimerInput, setCustomTimerInput] = useState<string>('120');
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'soundscapes' | 'noise'>('all');
  const [mixLayers, setMixLayers] = useState<ActiveLayerInfo[]>(() => [
    { id: currentSound, volume: 1.0 }
  ]);
  const [loadingSounds, setLoadingSounds] = useState<AmbientSoundType[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [showAboutNotes, setShowAboutNotes] = useState<boolean>(false);
  const [announcement, setAnnouncement] = useState<string>('');

  useEffect(() => {
    const syncFromEngine = () => {
      const state = sleepAudio.getState();
      setLoadingSounds(state.loadingSounds);
      setRemainingSeconds(state.remainingSeconds);
      setTimerMinutes(state.autoOffMinutes);
      if (state.isPlaying && state.activeLayers.length > 0) {
        setMixLayers(state.activeLayers);
      }
    };
    syncFromEngine();
    return sleepAudio.subscribe(syncFromEngine);
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      setMixLayers((prev) => {
        if (prev.length === 1 && prev[0].id !== currentSound) {
          return [{ id: currentSound, volume: 1.0 }];
        }
        return prev;
      });
    }
  }, [currentSound, isPlaying]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const isFormControl =
        tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A';

      if (e.key === 'Escape' && isPlaying) {
        e.preventDefault();
        sleepAudio.stop();
        setAnnouncement('Sleep sounds paused');
        return;
      }

      if (e.code === 'Space' && !isFormControl) {
        e.preventDefault();
        if (isPlaying) {
          sleepAudio.stop();
          setAnnouncement('Sleep sounds paused');
        } else {
          sleepAudio.playMix(mixLayers, volume);
          setAnnouncement('Sleep sounds playing');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isPlaying, mixLayers, volume]);

  if (!isOpen) return null;

  const activeProfile = SOUND_PROFILES.find((s) => s.id === currentSound) || SOUND_PROFILES[0];
  const isSelectedLoading = loadingSounds.includes(activeProfile.id);
  const countdownText = isPlaying ? formatCountdown(remainingSeconds) : null;

  const handleSelectSound = (type: AmbientSoundType) => {
    setMixLayers([{ id: type, volume: 1.0 }]);
    onSelectSound(type, volume);
    const chosen = SOUND_PROFILES.find((p) => p.id === type);
    setAnnouncement(`Playing ${chosen?.name ?? type}`);
  };

  const handleToggleLayer = (type: AmbientSoundType) => {
    const profile = SOUND_PROFILES.find((p) => p.id === type);
    const exists = mixLayers.some((l) => l.id === type);

    if (exists) {
      if (mixLayers.length === 1) {
        if (isPlaying) {
          sleepAudio.stop();
          setAnnouncement(`Paused ${profile?.name ?? type}`);
        } else {
          sleepAudio.playMix(mixLayers, volume);
          setAnnouncement(`Playing ${profile?.name ?? type}`);
        }
        return;
      }
      trackSleepingEdgeEvent('sound_layer_removed');
      const next = mixLayers.filter((l) => l.id !== type);
      setMixLayers(next);
      if (isPlaying) {
        sleepAudio.removeLayer(type);
      }
      setAnnouncement(`Removed ${profile?.name ?? type} from mix`);
      return;
    }

    trackSleepingEdgeEvent('sound_layer_added');
    const nextLayer: ActiveLayerInfo = { id: type, volume: 0.7 };
    const next = [...mixLayers, nextLayer];
    setMixLayers(next);
    if (isPlaying) {
      sleepAudio.addLayer(type, 0.7, volume);
    } else {
      sleepAudio.playMix(next, volume);
    }
    setAnnouncement(`Added ${profile?.name ?? type} to mix`);
  };

  const handleLayerVolumeChange = (type: AmbientSoundType, newVol: number) => {
    const stepped = Math.round(Math.max(0, Math.min(1, newVol)) * 100) / 100;
    setMixLayers((prev) => prev.map((l) => (l.id === type ? { ...l, volume: stepped } : l)));
    if (isPlaying) {
      sleepAudio.setLayerVolume(type, stepped);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    const stepped = Math.round(Math.max(0, Math.min(1, newVol)) * 100) / 100;
    setVolume(stepped);
    sleepAudio.setVolume(stepped);
  };

  const handleTimerChange = (min: number) => {
    const safeMinutes = Math.max(0, Math.min(720, Math.round(min)));
    trackSleepingEdgeEvent('sound_timer_changed');
    setTimerMinutes(safeMinutes);
    sleepAudio.setAutoOff(safeMinutes);
    setAnnouncement(safeMinutes === 0 ? 'Auto-off timer turned off' : `Auto-off timer set to ${safeMinutes} minutes`);
  };

  const handleExtendTimer = () => {
    sleepAudio.extendAutoOff(10);
    const state = sleepAudio.getState();
    setTimerMinutes(state.autoOffMinutes);
    setRemainingSeconds(state.remainingSeconds);
    trackSleepingEdgeEvent('sound_timer_changed');
    setAnnouncement('Added 10 minutes to the sleep sound timer');
  };

  const handleCustomTimer = () => {
    const minutes = Number(customTimerInput);
    if (!Number.isFinite(minutes) || minutes < 1 || minutes > 720) {
      setAnnouncement('Enter a timer between 1 and 720 minutes');
      return;
    }
    handleTimerChange(minutes);
    setAnnouncement(`Custom sleep timer set to ${Math.round(minutes)} minutes`);
  };

  const handleMasterToggle = () => {
    if (isPlaying) {
      trackSleepingEdgeEvent('sound_pause');
      onTogglePlay(volume);
      setAnnouncement('Sleep sounds paused');
    } else {
      trackSleepingEdgeEvent('sound_play');
      sleepAudio.playMix(mixLayers, volume);
      setAnnouncement('Sleep sounds playing');
    }
  };

  const filteredProfiles = SOUND_PROFILES.filter((p) => {
    if (activeCategoryFilter === 'soundscapes') return p.category === 'Soundscape';
    if (activeCategoryFilter === 'noise') return p.category === 'Color Noise';
    return true;
  });

  return (
    <div
      id="ambient-sounds"
      role="region"
      aria-label="Sleep sounds player"
      className="fixed bottom-3 right-3 left-3 sm:left-auto sm:right-4 sm:bottom-4 z-40 max-w-md w-auto sm:w-[24.5rem] bg-white/95 dark:bg-[#0b111e]/95 backdrop-blur-2xl border border-sky-300/70 dark:border-emerald-500/30 rounded-2xl p-3.5 sm:p-4 shadow-2xl text-xs transition-all duration-300 ring-1 ring-sky-400/20 dark:ring-emerald-400/10 max-h-[84vh] overflow-y-auto"
    >
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      {/* Header bar */}
      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-200 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div
            className={`w-2.5 h-2.5 rounded-full ${
              isPlaying
                ? 'bg-sky-500 dark:bg-emerald-400'
                : 'bg-slate-400 dark:bg-slate-600'
            }`}
          />
          <span className="font-bold text-slate-900 dark:text-white">Sleep Sounds</span>
          {mixLayers.length > 1 && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 dark:bg-emerald-500/15 dark:text-emerald-300 text-[10px] font-semibold">
              <Layers className="w-3 h-3" />
              {mixLayers.length} mixed
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsMinimized(!isMinimized)}
            className="min-w-[34px] min-h-[34px] flex items-center justify-center text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            title={isMinimized ? 'Expand controls' : 'Minimize player'}
            aria-label={isMinimized ? 'Expand player' : 'Minimize player'}
          >
            {isMinimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {isMinimized && (
            <button
              type="button"
              onClick={handleMasterToggle}
              className="min-w-[36px] min-h-[34px] px-2 flex items-center justify-center gap-1 rounded-lg font-bold text-white dark:text-slate-950 bg-emerald-700 dark:bg-emerald-400 hover:bg-emerald-800 dark:hover:bg-emerald-300 transition-colors cursor-pointer"
              title={isPlaying ? 'Pause sleep sounds' : 'Play selected sleep sound'}
              aria-label={isPlaying ? 'Pause sleep sounds' : 'Play sleep sounds'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-w-[34px] min-h-[34px] flex items-center justify-center text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            title="Close sleep sounds player"
            aria-label="Close sleep sounds player"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <div className="space-y-3">
          {/* Active sound summary */}
          <div className="p-2.5 rounded-xl border bg-sky-50/80 dark:bg-slate-900/60 border-sky-200/50 dark:border-white/10">
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <span className="font-bold text-slate-900 dark:text-white text-sm truncate">
                {activeProfile.name}
              </span>
              {isSelectedLoading && (
                <span className="inline-flex items-center gap-1 text-[10px] text-sky-700 dark:text-emerald-300 shrink-0">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Loading…
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
              {activeProfile.recommendedFor}
            </p>
            {!isPlaying && (
              <p className="mt-1 text-[11px] text-sky-700 dark:text-emerald-300">
                Ready when you are. Press Play to start.
              </p>
            )}
          </div>

          {/* Primary transport. The header keeps a compact copy for the
              minimized state; when the panel is open this is the one control
              that matters, so it gets the accent colour the rest of the app
              uses for an active choice and a full-width target. */}
          <button
            type="button"
            onClick={handleMasterToggle}
            className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-xl font-bold text-sm text-white dark:text-slate-950 bg-emerald-700 dark:bg-emerald-400 hover:bg-emerald-800 dark:hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400 transition-colors cursor-pointer"
            title={isPlaying ? 'Pause sleep sounds' : 'Play selected sleep sound'}
            aria-label={isPlaying ? 'Pause sleep sounds' : 'Play sleep sounds'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>

          {/* Layer balance controls (shown only when combining 2+ sounds) */}
          {mixLayers.length > 1 && (
            <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-slate-900/40 p-2 space-y-1.5">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Active Mix Layers
              </div>
              {mixLayers.map((layer) => {
                const prof = SOUND_PROFILES.find((p) => p.id === layer.id);
                if (!prof) return null;
                return (
                  <div key={layer.id} className="flex items-center gap-2 text-[11px]">
                    <span className="w-28 truncate text-slate-800 dark:text-slate-200 font-medium">
                      {prof.name}
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={layer.volume}
                      onChange={(e) => handleLayerVolumeChange(layer.id, Number(e.target.value))}
                      aria-label={`${prof.name} layer volume`}
                      aria-valuetext={`${Math.round(layer.volume * 100)}%`}
                      className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-800 rounded appearance-none cursor-pointer accent-sky-600 dark:accent-emerald-400"
                    />
                    <span className="w-8 text-right font-mono text-[10px] text-slate-700 dark:text-slate-300">
                      {Math.round(layer.volume * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleLayer(layer.id)}
                      aria-label={`Remove ${prof.name} from mix`}
                      className="p-0.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Category Filter Chips */}
          <div className="flex items-center gap-1.5 text-[10px] font-semibold">
            <button
              type="button"
              onClick={() => setActiveCategoryFilter('all')}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                activeCategoryFilter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-400 hover:dark:text-white'
              }`}
            >
              All ({SOUND_PROFILES.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveCategoryFilter('soundscapes')}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                activeCategoryFilter === 'soundscapes'
                  ? 'bg-sky-700 text-white dark:bg-emerald-500 dark:text-slate-950 font-bold shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-400 hover:dark:text-white'
              }`}
            >
              Soundscapes ({SOUND_PROFILES.filter((s) => s.category === 'Soundscape').length})
            </button>
            <button
              type="button"
              onClick={() => setActiveCategoryFilter('noise')}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                activeCategoryFilter === 'noise'
                  ? 'bg-sky-700 text-white dark:bg-emerald-500 dark:text-slate-950 font-bold shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-400 hover:dark:text-white'
              }`}
            >
              Color Noise ({SOUND_PROFILES.filter((s) => s.category === 'Color Noise').length})
            </button>
          </div>

          {/* Sound selector grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-44 overflow-y-auto pr-0.5">
            {filteredProfiles.map((p) => {
              const isInMix = mixLayers.some((l) => l.id === p.id);
              const isFocused = currentSound === p.id;
              return (
                <div
                  key={p.id}
                  className={`flex items-stretch rounded-lg border transition-all overflow-hidden ${
                    isInMix || isFocused
                      ? 'bg-sky-700 text-white border-sky-500 shadow-sm dark:bg-emerald-500/25 dark:border-emerald-400 dark:text-white'
                      : 'bg-slate-100/70 dark:bg-slate-900/60 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSound(p.id)}
                    className="flex-1 min-w-0 py-1.5 pl-2 pr-1 text-left text-[11px] font-medium cursor-pointer"
                  >
                    <span className="block truncate">
                      {p.name.replace('Pure ', '').replace('Deep ', '')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleLayer(p.id)}
                    aria-label={isInMix ? `Remove ${p.name} layer` : `Add ${p.name} layer to mix`}
                    title={isInMix ? 'In mix' : `Layer ${p.name}`}
                    className="px-1.5 flex items-center justify-center opacity-80 hover:opacity-100 border-l border-black/10 dark:border-white/10 cursor-pointer"
                  >
                    {isInMix ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Master volume slider (1% increments) */}
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-600 dark:text-slate-400 pt-1">
            <Volume2 className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300 shrink-0" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Volume level"
              aria-valuetext={`${Math.round(volume * 100)}%`}
              className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-800 rounded appearance-none cursor-pointer accent-sky-600 dark:accent-emerald-400"
            />
            <span className="w-9 text-right text-slate-800 dark:text-slate-200 font-bold">
              {Math.round(volume * 100)}%
            </span>
          </div>

          {/* Simple sleep timer controls */}
          <div className="pt-2 border-t border-slate-200 dark:border-white/5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-1.5 min-w-0">
                <Timer className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300 shrink-0" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">Sleep timer</span>
                {countdownText && <span className="font-mono text-[11px] text-sky-700 dark:text-emerald-400 font-bold">{countdownText} left</span>}
              </div>
              <button type="button" onClick={handleExtendTimer} className="inline-flex items-center justify-center gap-1 min-h-[36px] px-3 rounded-lg bg-sky-700 text-white dark:bg-emerald-500 dark:text-slate-950 font-bold text-[11px] shadow-sm" aria-label="Add 10 minutes to the sleep timer">
                <Plus className="w-3.5 h-3.5" /> +10 min
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[15, 30, 45, 60, 90, 120, 180, 240, 360, 0].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleTimerChange(m)}
                  aria-pressed={timerMinutes === m}
                  aria-label={m === 0 ? 'Turn sleep timer off' : `Set sleep timer to ${m} minutes`}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-[11px] font-semibold font-mono cursor-pointer touch-manipulation transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-emerald-400 ${
                    timerMinutes === m
                      ? m === 0
                        ? 'bg-slate-800 text-white border-slate-800 dark:bg-white dark:text-slate-900 dark:border-white shadow-sm'
                        : 'bg-sky-700 text-white border-sky-600 dark:bg-emerald-400 dark:text-slate-950 dark:border-emerald-400 shadow-sm'
                      : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-white/10 dark:hover:bg-slate-800'
                  }`}>
                  {m === 0 ? 'Off' : `${m} min`}
                </button>
              ))}
            </div>
            <div className="flex items-end gap-2">
              <label className="flex-1 min-w-0 text-[10px] text-slate-600 dark:text-slate-400">
                Custom time (1–720 minutes)
                <input type="number" inputMode="numeric" min="1" max="720" step="1" value={customTimerInput} onChange={(event) => setCustomTimerInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') handleCustomTimer(); }} aria-label="Custom sleep timer in minutes" className="mt-1 w-full min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-emerald-400" />
              </label>
              <button type="button" onClick={handleCustomTimer} className="min-h-[36px] px-3 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-[11px] font-semibold">Set timer</button>
            </div>
            <p className="text-[10px] text-slate-600 dark:text-slate-400">Choose a preset, set your own time, or add 10 minutes while listening.</p>
          </div>
          {/* Subtle safe volume disclosure */}
          <div className="pt-1 border-t border-slate-200/60 dark:border-white/5">
            <button
              type="button"
              onClick={() => setShowAboutNotes((prev) => !prev)}
              className="flex items-center gap-1.5 text-[10px] text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
            >
              <Info className="w-3 h-3" />
              <span>Safe volume note</span>
            </button>

            {showAboutNotes && (
              <p className="mt-1.5 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/50 rounded-lg p-2 border border-slate-200/70 dark:border-white/5">
                Keep playback low—just enough to soften background noise—and use the fade-out timer instead of playing all night. For babies or children, place the device as far away as possible. Listening options are not medical treatments.
              </p>
            )}
          </div>
        </div>
      )}

      {isMinimized && (
        <div className="flex items-center justify-between pt-1 text-[11px]">
          <span className="text-slate-800 dark:text-slate-200 font-semibold truncate">
            {mixLayers.length > 1 ? `${mixLayers.length} sounds mixed` : activeProfile.name}
          </span>
          <span className="text-slate-600 dark:text-slate-400 font-mono">
            {Math.round(volume * 100)}%
            {countdownText ? ` · ${countdownText}` : ''}
          </span>
        </div>
      )}
    </div>
  );
};
