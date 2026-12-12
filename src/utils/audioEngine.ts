/**
 * SleepingEdge Sleep Audio Synthesizer
 * Procedural Web Audio API sound generator.
 * Sound is synthesised in the visitor's browser; no audio files are downloaded.
 * These sounds are listening options, not medical treatments.
 */

export type AmbientSoundType =
  | 'pink_noise'
  | 'brown_noise'
  | 'white_noise'
  | 'fan_noise'
  | 'mountain_wind'
  | 'deep_ocean'
  | 'binaural_delta'
  | 'rain_skylight'
  | 'forest_rain'
  | 'woodland_stream'
  | 'distant_thunder'
  | 'night_meadow'
  | 'fireplace_hearth'
  | 'campfire_woods'
  | 'glowing_embers'
  | 'rainy_cabin_fire'
  | 'ocean_shore_waves'
  | 'waterfall_cove'
  | 'heavy_rain_tent'
  | 'wind_chimes_bamboo'
  | 'songbird_dawn'
  | 'night_frogs_pond'
  | 'gentle_rain'
  | 'studio_campfire'
  | 'breathing_tide'
  | 'green_noise'
  | 'blue_noise'
  | 'blizzard_wind'
  | 'rainforest_canopy';

export interface SoundProfile {
  id: AmbientSoundType;
  name: string;
  tagline: string;
  category: 'Color Noise' | 'Soundscape' | 'Tonal Audio';
  recommendedFor: string;
  spectrum: string;
  audioFile?: string;
  loopStart?: number;
  loopEnd?: number;
}

export function getSoundAudioUrl(audioFile: string): string {
  const baseUrl =
    (typeof import.meta !== 'undefined' &&
      (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    '/';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}sounds/${audioFile}`;
}

// Sounds retired when the library was curated down to thirteen. Each maps to
// the nearest surviving sound by spectral character, so bookmarks, shared
// links and anything already indexed by a search engine still open a sensible
// player rather than silently falling back to the default.
export const RETIRED_SOUND_ALIASES: Record<string, AmbientSoundType> = {
  // Rain variants -> the two rain sounds that remain
  forest_rain: 'gentle_rain',
  rain_skylight: 'gentle_rain',
  rainy_cabin_fire: 'heavy_rain_tent',
  // Fire variants all sat near -5 dB/octave, the same niche as one another
  campfire_woods: 'studio_campfire',
  fireplace_hearth: 'studio_campfire',
  glowing_embers: 'studio_campfire',
  // Deep water
  breathing_tide: 'ocean_shore_waves',
  waterfall_cove: 'woodland_stream',
  // Intermittent night textures -> the steady one that remains
  night_frogs_pond: 'night_meadow',
  wind_chimes_bamboo: 'night_meadow',
  songbird_dawn: 'night_meadow',
  // Binaural beats require a different frequency in each ear, so they are not
  // binaural at all through a speaker, and the sleep evidence is weak even
  // with headphones. Retired rather than reworked.
  binaural_delta: 'pink_noise'
};

export const SOUND_PROFILES: SoundProfile[] = [
  // --- Studio-Rendered Seamless Loop Soundscapes ---
  {
    id: 'gentle_rain',
    name: 'Gentle Rain',
    tagline: 'Steady rainfall that rises and eases in showers',
    category: 'Soundscape',
    recommendedFor: 'Calm rainfall that swells and eases the way a real shower does, for quiet background masking.',
    spectrum: 'Synthesized rainfall with shower and gust movement'
  },
  {
    id: 'studio_campfire',
    name: 'Crackling Campfire',
    tagline: 'Wood fire crackle & warm ember bed',
    category: 'Soundscape',
    recommendedFor: 'Irregular wood-fire crackles over a warm ember bed.',
    spectrum: 'Synthesized fire crackle & ember bed'
  },
  {
    id: 'heavy_rain_tent',
    name: 'Rain on Canvas Tent',
    tagline: 'Sheltered rain pattering on canvas, in passing squalls',
    category: 'Soundscape',
    recommendedFor: 'A close, enveloping shelter sound where squalls pass over and ease again.',
    spectrum: 'Synthesized canvas drum & outer wash with squall movement'
  },
  {
    id: 'distant_thunder',
    name: 'Gentle Rain & Distant Thunder',
    tagline: 'Steady rain with low rolling distant thunder',
    category: 'Soundscape',
    recommendedFor: 'Soft rainfall paired with muted, echoing thunder rolls in the distance.',
    spectrum: 'Rain & thunder'
  },
  {
    id: 'ocean_shore_waves',
    name: 'Coastal Shoreline Surf',
    tagline: 'Rhythmic surf waves & receding shore foam',
    category: 'Soundscape',
    recommendedFor: 'Slow coastal waves rolling gently onto the shore and fading out.',
    spectrum: 'Shoreline surf'
  },
  {
    id: 'deep_ocean',
    name: 'Deep Ocean',
    tagline: 'Low-frequency ocean drone with slow swell',
    category: 'Soundscape',
    recommendedFor: 'A deep, low ocean-style wash with slow changes for steady masking.',
    spectrum: 'Low-frequency ocean'
  },
  {
    id: 'woodland_stream',
    name: 'Babbling Woodland Stream',
    tagline: 'Clear mountain brook flowing over smooth stones',
    category: 'Soundscape',
    recommendedFor: 'A gentle creek bed with soft bubbling water movement.',
    spectrum: 'Woodland stream'
  },
  {
    id: 'night_meadow',
    name: 'Warm Night Meadow',
    tagline: 'Still summer evening air & distant crickets',
    category: 'Soundscape',
    recommendedFor: 'Quiet twilight air accented by gentle, faraway evening crickets.',
    spectrum: 'Night meadow'
  },
  {
    id: 'mountain_wind',
    name: 'Mountain Wind',
    tagline: 'Soft alpine breeze',
    category: 'Soundscape',
    recommendedFor: 'An airy, wind-like texture for listeners who enjoy atmospheric sound.',
    spectrum: 'Mountain breeze'
  },
  {
    id: 'pink_noise',
    name: 'Pure Pink Noise',
    tagline: 'Balanced, soft warm noise texture',
    category: 'Color Noise',
    recommendedFor: 'A softer, lower-frequency noise texture; personal preference varies.',
    spectrum: 'Pink noise'
  },
  {
    id: 'white_noise',
    name: 'Pure White Noise',
    tagline: 'Smooth full-range masking noise',
    category: 'Color Noise',
    recommendedFor: 'Smooth broad sound shaped to reduce harsh hiss and mask steady noise.',
    spectrum: 'White noise'
  },
  {
    id: 'brown_noise',
    name: 'Deep Brown Noise',
    tagline: 'Deep, warm low-rumble noise',
    category: 'Color Noise',
    recommendedFor: 'A deeper, bass-heavy noise texture; choose it only if comfortable.',
    spectrum: 'Brown noise'
  },
  {
    id: 'fan_noise',
    name: 'Fan Noise',
    tagline: 'Oscillating fan: motor hum, blade rhythm & sweeping airflow',
    category: 'Soundscape',
    recommendedFor: 'An oscillating fan: low motor harmonics, an audible blade-pass rhythm and airflow that sweeps slowly across and back.',
    spectrum: 'Synthesized motor harmonics, blade pulse & sweeping filtered airflow'
  },
  {
    id: 'green_noise',
    name: 'Green Noise',
    tagline: 'Mid-weighted noise centred on the midrange',
    category: 'Color Noise',
    recommendedFor:
      'The noise colour weighted toward the midrange, where much of the natural world sits. Softer than white, less heavy than brown.',
    spectrum: 'Synthesized noise with a broad midrange emphasis'
  },
  {
    id: 'blue_noise',
    name: 'Blue Noise',
    tagline: 'Bright noise that rises toward the top end',
    category: 'Color Noise',
    recommendedFor:
      'The opposite tilt to pink: energy rises with frequency, giving a thin, airy hiss some people prefer for masking high-pitched sounds.',
    spectrum: 'Synthesized noise rising roughly 3 dB per octave'
  },
  {
    id: 'blizzard_wind',
    name: 'Blizzard & Snowstorm',
    tagline: 'Howling storm wind with driven snow',
    category: 'Soundscape',
    recommendedFor:
      'Storm wind that rises and falls in long gusts, with fine driven snow hissing across it.',
    spectrum: 'Synthesized gusting wind, howl resonance & fine snow hiss'
  },
  {
    id: 'rainforest_canopy',
    name: 'Rainforest Canopy',
    tagline: 'Rain on broad leaves, canopy drips & distant insects',
    category: 'Soundscape',
    recommendedFor:
      'Warm rain filtered through a dense canopy, with heavy leaf drips and a faint insect shimmer underneath.',
    spectrum: 'Synthesized canopy rain, leaf drips & insect shimmer'
  }
];

interface LayerRuntime {
  id: AmbientSoundType;
  sessionId: number;
  gainNode: GainNode;
  volume: number;
  nodes: AudioNode[];
  timeouts: number[];
}

export interface ActiveLayerInfo {
  id: AmbientSoundType;
  volume: number;
}

class SleepAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private limiter: DynamicsCompressorNode | null = null;
  private isRunning: boolean = false;
  private currentSound: AmbientSoundType = 'mountain_wind';
  private layers = new Map<AmbientSoundType, LayerRuntime>();
  private loadingSounds = new Set<AmbientSoundType>();
  private decodedBuffers = new Map<string, AudioBuffer>();
  private pendingDecodes = new Map<string, Promise<AudioBuffer>>();
  // A decoded file is roughly 35 MB of PCM at a 48 kHz context, so an idle
  // buffer is released rather than held for the whole session. Keeping one
  // around briefly makes toggling a layer off and on again free.
  private bufferEvictionTimers = new Map<string, number>();
  private static readonly BUFFER_IDLE_MS = 120000;
  private stateListeners = new Set<() => void>();
  private playbackSessionId: number = 0;
  private masterVolume: number = 0.5;
  private autoOffMinutes: number = 45;
  private autoOffDeadlineMs: number | null = null;
  private remainingSeconds: number | null = null;
  private autoOffTickId: number | null = null;
  private wakeLockSentinel: { release?: () => Promise<void> } | null = null;

  public subscribe(listener: () => void): () => void {
    this.stateListeners.add(listener);
    return () => {
      this.stateListeners.delete(listener);
    };
  }

  private emitStateChange() {
    this.stateListeners.forEach((listener) => {
      try {
        listener();
      } catch {
        // Ignore subscriber errors
      }
    });
  }

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      // Gentle master limiter prevents digital clipping across multi-layered nature sounds
      this.limiter = this.ctx.createDynamicsCompressor();
      this.limiter.threshold.setValueAtTime(-6, this.ctx.currentTime);
      this.limiter.knee.setValueAtTime(12, this.ctx.currentTime);
      this.limiter.ratio.setValueAtTime(4, this.ctx.currentTime);
      this.limiter.attack.setValueAtTime(0.01, this.ctx.currentTime);
      this.limiter.release.setValueAtTime(0.25, this.ctx.currentTime);

      this.masterGain.connect(this.limiter);
      this.limiter.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Resume errors can occur before user gesture
      });
    }
  }

  private acquireWakeLock() {
    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request?: (type: 'screen') => Promise<{ release?: () => Promise<void> }> };
      };
      if (nav.wakeLock?.request && !this.wakeLockSentinel) {
        void nav.wakeLock
          .request('screen')
          .then((sentinel) => {
            if (this.isRunning) {
              this.wakeLockSentinel = sentinel;
            } else {
              void sentinel.release?.().catch(() => {});
            }
          })
          .catch(() => {
            // Wake Lock is optional and may be blocked by browser policy
          });
      }
    } catch {
      // Optional browser capability
    }
  }

  private releaseWakeLock() {
    if (this.wakeLockSentinel) {
      try {
        void this.wakeLockSentinel.release?.().catch(() => {});
      } catch {
        // Safe cleanup
      }
      this.wakeLockSentinel = null;
    }
  }

  public setVolume(volume: number) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    if (this.masterGain && this.ctx) {
      const fadeFactor = this.getFadeFactor();
      this.masterGain.gain.setTargetAtTime(
        Math.max(0.0001, this.masterVolume * fadeFactor),
        this.ctx.currentTime,
        0.05
      );
    }
  }

  private getFadeFactor(): number {
    if (this.remainingSeconds !== null && this.remainingSeconds <= 90) {
      return Math.max(0, Math.min(1, this.remainingSeconds / 90));
    }
    return 1;
  }

  public setLayerVolume(type: AmbientSoundType, layerVolume: number) {
    const clamped = Math.max(0, Math.min(1, layerVolume));
    const layer = this.layers.get(type);
    if (layer && this.ctx) {
      layer.volume = clamped;
      layer.gainNode.gain.setTargetAtTime(Math.max(0.0001, clamped), this.ctx.currentTime, 0.05);
      this.emitStateChange();
    }
  }

  /** Starts a single sound cleanly (stops any previous layers). */
  public play(type: AmbientSoundType, volume: number = this.masterVolume) {
    this.playMix([{ id: type, volume: 1.0 }], volume);
  }

  /** Starts multiple layered sounds simultaneously at independent levels. */
  public playMix(
    entries: Array<{ id: AmbientSoundType; volume: number }>,
    masterVolume: number = this.masterVolume
  ) {
    const normalized = entries.length > 0 ? entries : [{ id: this.currentSound, volume: 1.0 }];
    this.stop();
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    this.playbackSessionId += 1;
    this.masterVolume = Math.max(0, Math.min(1, masterVolume));
    this.currentSound = normalized[normalized.length - 1].id;
    this.isRunning = true;

    // Gentle fade-in ramp so playback never startles at bedtime
    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.gain.setTargetAtTime(Math.max(0.0001, this.masterVolume), this.ctx.currentTime, 0.08);

    normalized.forEach((entry) => {
      this.startLayerInternal(entry.id, entry.volume);
    });

    this.startAutoOffTick();
    this.acquireWakeLock();
    this.emitStateChange();
  }

  public addLayer(
    type: AmbientSoundType,
    layerVolume: number = 0.7,
    masterVolume: number = this.masterVolume
  ) {
    if (!this.isRunning) {
      this.playMix([{ id: type, volume: layerVolume }], masterVolume);
      return;
    }
    this.initContext();
    if (!this.ctx || !this.masterGain) return;
    if (this.layers.has(type)) {
      this.setLayerVolume(type, layerVolume);
      this.currentSound = type;
      this.emitStateChange();
      return;
    }
    this.currentSound = type;
    this.startLayerInternal(type, layerVolume);
    this.emitStateChange();
  }

  public removeLayer(type: AmbientSoundType) {
    const layer = this.layers.get(type);
    if (!layer) return;

    this.layers.delete(type);
    this.loadingSounds.delete(type);
    this.cleanupLayerRuntime(layer);
    this.scheduleBufferEviction(type);

    if (this.layers.size === 0) {
      this.stop();
      return;
    }
    if (this.currentSound === type) {
      const remaining = Array.from(this.layers.keys());
      this.currentSound = remaining[remaining.length - 1];
    }
    this.emitStateChange();
  }

  /** Release a decoded buffer once nothing has used it for a while. */
  private scheduleBufferEviction(type: AmbientSoundType) {
    const audioFile = SOUND_PROFILES.find((profile) => profile.id === type)?.audioFile;
    if (!audioFile || !this.decodedBuffers.has(audioFile)) return;
    this.cancelBufferEviction(audioFile);
    const timer = window.setTimeout(() => {
      this.bufferEvictionTimers.delete(audioFile);
      // Still unused? Then drop it.
      const stillInUse = Array.from(this.layers.keys()).some(
        (active) => SOUND_PROFILES.find((profile) => profile.id === active)?.audioFile === audioFile
      );
      if (!stillInUse) this.decodedBuffers.delete(audioFile);
    }, SleepAudioEngine.BUFFER_IDLE_MS);
    this.bufferEvictionTimers.set(audioFile, timer);
  }

  private cancelBufferEviction(audioFile: string) {
    const timer = this.bufferEvictionTimers.get(audioFile);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      this.bufferEvictionTimers.delete(audioFile);
    }
  }

  private cleanupLayerRuntime(layer: LayerRuntime) {
    layer.sessionId = -1;
    layer.timeouts.forEach((id) => window.clearTimeout(id));
    layer.timeouts = [];

    layer.nodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // Safe disconnection cleanup
      }
    });
    layer.nodes = [];

    try {
      layer.gainNode.disconnect();
    } catch {
      // Safe cleanup
    }
  }

  private startLayerInternal(type: AmbientSoundType, layerVolume: number) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const clampedLayerVol = Math.max(0, Math.min(1, layerVolume));

    this.playbackSessionId += 1;
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
    gainNode.gain.setTargetAtTime(Math.max(0.0001, clampedLayerVol), ctx.currentTime, 0.05);
    gainNode.connect(this.masterGain);

    const layer: LayerRuntime = {
      id: type,
      sessionId: this.playbackSessionId,
      gainNode,
      volume: clampedLayerVol,
      nodes: [],
      timeouts: []
    };
    this.layers.set(type, layer);

    const profile = SOUND_PROFILES.find((p) => p.id === type);
    if (profile?.audioFile) {
      void this.startCachedLoopLayer(layer, profile);
      return;
    }

    switch (type) {
      case 'mountain_wind':
        this.startMountainWind(layer);
        break;
      case 'deep_ocean':
        this.startDeepOcean(layer);
        break;
      case 'ocean_shore_waves':
        this.startOceanShoreWaves(layer);
        break;
      case 'waterfall_cove':
        this.startWaterfallCove(layer);
        break;
      case 'heavy_rain_tent':
        this.startHeavyRainTent(layer);
        break;
      case 'wind_chimes_bamboo':
        this.startWindChimesBamboo(layer);
        break;
      case 'songbird_dawn':
        this.startSongbirdDawn(layer);
        break;
      case 'night_frogs_pond':
        this.startNightFrogsPond(layer);
        break;
      case 'green_noise':
        this.startGreenNoise(layer);
        break;
      case 'blue_noise':
        this.startBlueNoise(layer);
        break;
      case 'blizzard_wind':
        this.startBlizzardWind(layer);
        break;
      case 'rainforest_canopy':
        this.startRainforestCanopy(layer);
        break;
      case 'pink_noise':
        this.startPinkNoise(layer);
        break;
      case 'brown_noise':
        this.startBrownNoise(layer);
        break;
      case 'white_noise':
        this.startWhiteNoise(layer);
        break;
      case 'fan_noise':
        this.startFanNoise(layer);
        break;
      case 'binaural_delta':
        this.startBinauralDelta(layer);
        break;
      case 'rain_skylight':
        this.startRainSkylight(layer);
        break;
      case 'forest_rain':
        this.startForestRain(layer);
        break;
      case 'gentle_rain':
        // Was a 1.8MB mp3. Uses the rain synthesis that already shipped as the
        // forest_rain preset, so no audio file is served and nothing can be
        // downloaded.
        this.startForestRain(layer);
        break;
      case 'studio_campfire':
        // Was a 1.8MB mp3. Uses the campfire synthesis that already shipped as
        // the campfire_woods preset.
        this.startCampfireWoods(layer);
        break;
      case 'woodland_stream':
        this.startWoodlandStream(layer);
        break;
      case 'distant_thunder':
        this.startDistantThunder(layer);
        break;
      case 'night_meadow':
        this.startNightMeadow(layer);
        break;
      case 'fireplace_hearth':
        this.startFireplaceHearth(layer);
        break;
      case 'campfire_woods':
        this.startCampfireWoods(layer);
        break;
      case 'glowing_embers':
        this.startGlowingEmbers(layer);
        break;
      case 'rainy_cabin_fire':
        this.startRainyCabinFire(layer);
        break;
    }
  }

  private async loadAudioBuffer(audioFile: string): Promise<AudioBuffer> {
    this.cancelBufferEviction(audioFile);
    const cached = this.decodedBuffers.get(audioFile);
    if (cached) return cached;

    const existingPromise = this.pendingDecodes.get(audioFile);
    if (existingPromise) return existingPromise;

    const ctx = this.ctx!;
    const url = getSoundAudioUrl(audioFile);

    const decodePromise = fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch sound asset: ${res.status}`);
        }
        return res.arrayBuffer();
      })
      .then((arrayBuffer) => ctx.decodeAudioData(arrayBuffer))
      .then((decoded) => {
        this.decodedBuffers.set(audioFile, decoded);
        this.pendingDecodes.delete(audioFile);
        return decoded;
      })
      .catch((err) => {
        this.pendingDecodes.delete(audioFile);
        throw err;
      });

    this.pendingDecodes.set(audioFile, decodePromise);
    return decodePromise;
  }

  private async startCachedLoopLayer(layer: LayerRuntime, profile: SoundProfile) {
    const audioFile = profile.audioFile;
    if (!audioFile || !this.ctx) return;

    const expectedSession = layer.sessionId;
    if (!this.decodedBuffers.has(audioFile)) {
      this.loadingSounds.add(layer.id);
      this.emitStateChange();
    }

    try {
      const decodedBuffer = await this.loadAudioBuffer(audioFile);
      this.loadingSounds.delete(layer.id);

      if (!this.isLayerAlive(layer, expectedSession) || !this.ctx) {
        this.emitStateChange();
        return;
      }

      const source = this.ctx.createBufferSource();
      source.buffer = decodedBuffer;
      source.loop = true;

      const loopStart = profile.loopStart ?? 1.0;
      const rawLoopEnd = profile.loopEnd ?? 91.0;
      source.loopStart = loopStart;
      source.loopEnd = Math.min(rawLoopEnd, Math.max(loopStart + 1, decodedBuffer.duration - 0.05));

      source.connect(layer.gainNode);
      source.start(0, loopStart);
      layer.nodes.push(source);
      this.emitStateChange();
    } catch {
      this.loadingSounds.delete(layer.id);
      this.emitStateChange();
    }
  }

  public stop() {
    this.playbackSessionId += 1;

    if (this.autoOffTickId !== null) {
      window.clearInterval(this.autoOffTickId);
      this.autoOffTickId = null;
    }
    this.autoOffDeadlineMs = null;
    this.remainingSeconds = null;

    this.layers.forEach((layer) => {
      this.cleanupLayerRuntime(layer);
    });
    this.layers.clear();
    this.loadingSounds.clear();
    this.isRunning = false;
    this.releaseWakeLock();

    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend().catch(() => {});
    }

    this.emitStateChange();
  }

  private startAutoOffTick(durationSeconds?: number) {
    if (this.autoOffTickId !== null) {
      window.clearInterval(this.autoOffTickId);
      this.autoOffTickId = null;
    }
    const duration = durationSeconds ?? this.autoOffMinutes * 60;
    if (duration <= 0 || !this.isRunning) {
      this.autoOffDeadlineMs = null;
      this.remainingSeconds = null;
      return;
    }
    this.autoOffDeadlineMs = Date.now() + duration * 1000;
    this.remainingSeconds = Math.ceil(duration);

    this.autoOffTickId = window.setInterval(() => {
      if (!this.isRunning || this.autoOffDeadlineMs === null) return;
      const secs = Math.max(0, Math.ceil((this.autoOffDeadlineMs - Date.now()) / 1000));
      this.remainingSeconds = secs;

      // Smoothly fade master gain to zero over the final 90 seconds
      if (secs <= 90 && this.masterGain && this.ctx) {
        const factor = Math.max(0, secs / 90);
        this.masterGain.gain.setTargetAtTime(
          Math.max(0.0001, this.masterVolume * factor),
          this.ctx.currentTime,
          0.05
        );
      }

      if (secs <= 0) {
        this.stop();
        return;
      }
      this.emitStateChange();
    }, 1000);
  }

  /** Adds time to the current countdown without restarting playback. */
  public extendAutoOff(minutes: number = 10) {
    const extraSeconds = Math.max(1, Math.round(minutes)) * 60;
    const currentSeconds = this.isRunning && this.autoOffDeadlineMs !== null
      ? Math.max(0, Math.ceil((this.autoOffDeadlineMs - Date.now()) / 1000))
      : this.autoOffMinutes * 60;
    const extendedSeconds = Math.min(720 * 60, currentSeconds + extraSeconds);
    this.autoOffMinutes = Math.ceil(extendedSeconds / 60);
    if (this.isRunning) {
      this.startAutoOffTick(extendedSeconds);
      this.setVolume(this.masterVolume);
    } else {
      this.autoOffDeadlineMs = null;
      this.remainingSeconds = extendedSeconds;
    }
    this.emitStateChange();
  }

  public setAutoOff(minutes: number) {
    this.autoOffMinutes = Math.max(0, Math.min(720, Math.round(minutes)));
    if (this.isRunning) {
      this.startAutoOffTick();
      this.setVolume(this.masterVolume);
    } else {
      this.autoOffDeadlineMs = null;
      this.remainingSeconds = this.autoOffMinutes > 0 ? this.autoOffMinutes * 60 : null;
    }
    this.emitStateChange();
  }

  public getState() {
    return {
      isPlaying: this.isRunning,
      currentSound: this.currentSound,
      activeLayers: Array.from(this.layers.values()).map((l) => ({
        id: l.id,
        volume: l.volume
      })),
      loadingSounds: Array.from(this.loadingSounds),
      remainingSeconds: this.remainingSeconds,
      autoOffMinutes: this.autoOffMinutes
    };
  }

  private isLayerAlive(layer: LayerRuntime, expectedSession?: number): boolean {
    const active = this.layers.get(layer.id);
    const sessionCheck = expectedSession === undefined ? true : layer.sessionId === expectedSession;
    return this.isRunning && !!this.ctx && active === layer && layer.sessionId > 0 && sessionCheck;
  }

  /**
   * Generates a long (default 10s), decorrelated stereo buffer with an equal-power
   * cosine loop crossfade at the seam so listeners never perceive periodic repetition.
   */
  private createSeamlessStereoBuffer(
    kind: 'white' | 'pink' | 'brown',
    durationSec: number = 10
  ): AudioBuffer {
    const ctx = this.ctx!;
    const length = Math.floor(ctx.sampleRate * durationSec);
    const fadeSamples = Math.min(Math.floor(ctx.sampleRate * 0.25), Math.floor(length / 8));
    const totalGen = length + fadeSamples;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const temp = new Float32Array(totalGen);
      if (kind === 'white') {
        for (let i = 0; i < totalGen; i++) {
          temp[i] = (Math.random() * 2 - 1) * 0.22;
        }
      } else if (kind === 'pink') {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < totalGen; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          temp[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
          b6 = white * 0.115926;
        }
      } else {
        let lastOut = 0.0;
        for (let i = 0; i < totalGen; i++) {
          const white = Math.random() * 2 - 1;
          lastOut = (lastOut + 0.02 * white) / 1.02;
          temp[i] = lastOut * 3.6;
        }
      }

      const output = buffer.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        output[i] = temp[i];
      }
      // Crossfade the wrap seam with equal-power sin/cos curves
      for (let i = 0; i < fadeSamples; i++) {
        const t = i / fadeSamples;
        const fadeIn = Math.sin(t * Math.PI * 0.5);
        const fadeOut = Math.cos(t * Math.PI * 0.5);
        output[i] = temp[i] * fadeIn + temp[length + i] * fadeOut;
      }
    }

    return buffer;
  }

  private createPannerOrPassThrough(pan: number): AudioNode {
    const ctx = this.ctx!;
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), ctx.currentTime);
      return panner;
    }
    return ctx.createGain();
  }

  /**
   * Tracks only pending timers per layer. Fired timers are removed immediately so a long
   * listening session cannot grow the cleanup list without bound.
   */
  private scheduleTrackedTimeout(layer: LayerRuntime, callback: () => void, delayMs: number): number {
    let timeoutId = 0;
    const expectedSession = layer.sessionId;
    timeoutId = window.setTimeout(() => {
      layer.timeouts = layer.timeouts.filter((id) => id !== timeoutId);
      if (!this.isLayerAlive(layer, expectedSession)) return;
      callback();
    }, delayMs);
    layer.timeouts.push(timeoutId);
    return timeoutId;
  }

  /**
   * One-shot Web Audio nodes must be disconnected after playback. They are
   * created repeatedly by natural soundscapes and otherwise remain connected
   * to the destination graph after their source has ended.
   */
  private disconnectAfterEnded(layer: LayerRuntime, source: AudioScheduledSourceNode, nodes: AudioNode[] = []) {
    layer.nodes.push(source, ...nodes);

    source.addEventListener('ended', () => {
      layer.nodes = layer.nodes.filter(
        (node) => node !== source && !nodes.includes(node)
      );
      try {
        source.disconnect();
      } catch {
        // The node may already have been disconnected during stop().
      }
      nodes.forEach((node) => {
        try {
          node.disconnect();
        } catch {
          // Safe cleanup for nodes already disconnected.
        }
      });
    }, { once: true });
  }

  private scheduleRecurringEvent(
    layer: LayerRuntime,
    minDelayMs: number,
    maxDelayMs: number,
    fn: () => void
  ) {
    const expectedSession = layer.sessionId;
    const scheduleNext = () => {
      if (!this.isLayerAlive(layer, expectedSession)) return;
      const delay = minDelayMs + Math.random() * (maxDelayMs - minDelayMs);
      this.scheduleTrackedTimeout(layer, () => {
        if (!this.isLayerAlive(layer, expectedSession)) return;
        try {
          fn();
        } finally {
          scheduleNext();
        }
      }, delay);
    };
    scheduleNext();
  }

  private createShortNoiseBurstBuffer(durationSec: number = 0.08): AudioBuffer {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * durationSec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  /** Spawns a filtered noise tap droplet */
  private spawnNoiseDroplet(
    layer: LayerRuntime,
    dropBuffer: AudioBuffer,
    minFreq: number,
    maxFreq: number,
    peakGain: number
  ) {
    if (!this.ctx || !this.isLayerAlive(layer)) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = dropBuffer;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(minFreq + Math.random() * (maxFreq - minFreq), now);
    bp.Q.setValueAtTime(5.5 + Math.random() * 5.5, now);

    const env = ctx.createGain();
    const g = peakGain * (0.5 + Math.random() * 0.7);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(g, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.4);

    src.connect(bp);
    bp.connect(env);
    env.connect(panner);
    panner.connect(layer.gainNode);

    this.disconnectAfterEnded(layer, src, [bp, env, panner]);
    src.start(now);
    src.stop(now + 0.06);
  }

  /**
   * Physical acoustic water-drop plink: rising sine sweep caused by air bubble resonance.
   * Gives water scenes an unmistakable liquid realism distinct from noise beds.
   */
  private spawnLiquidPlink(layer: LayerRuntime, startHz: number, endHz: number, peakGain: number) {
    if (!this.ctx || !this.isLayerAlive(layer)) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startHz, now);
    osc.frequency.exponentialRampToValueAtTime(endHz, now + 0.032);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.3);

    osc.connect(env);
    env.connect(panner);
    panner.connect(layer.gainNode);

    this.disconnectAfterEnded(layer, osc, [env, panner]);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  // --- 1. Mountain Wind (Stereo alpine pass breeze with dual spatial resonant filters) ---
  private startMountainWind(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = this.createSeamlessStereoBuffer('pink', 11);
    noiseSource.loop = true;

    const gorgeFilter = ctx.createBiquadFilter();
    gorgeFilter.type = 'bandpass';
    gorgeFilter.frequency.setValueAtTime(215, ctx.currentTime);
    gorgeFilter.Q.setValueAtTime(2.0, ctx.currentTime);

    const ridgeFilter = ctx.createBiquadFilter();
    ridgeFilter.type = 'bandpass';
    ridgeFilter.frequency.setValueAtTime(510, ctx.currentTime);
    ridgeFilter.Q.setValueAtTime(3.1, ctx.currentTime);

    const lfo1 = ctx.createOscillator();
    lfo1.frequency.setValueAtTime(0.055, ctx.currentTime);
    const lfoGain1 = ctx.createGain();
    lfoGain1.gain.setValueAtTime(95, ctx.currentTime);
    lfo1.connect(lfoGain1);
    lfoGain1.connect(gorgeFilter.frequency);

    const lfo2 = ctx.createOscillator();
    lfo2.frequency.setValueAtTime(0.11, ctx.currentTime);
    const lfoGain2 = ctx.createGain();
    lfoGain2.gain.setValueAtTime(165, ctx.currentTime);
    lfo2.connect(lfoGain2);
    lfoGain2.connect(ridgeFilter.frequency);

    const merger = ctx.createGain();
    merger.gain.setValueAtTime(0.95, ctx.currentTime);

    noiseSource.connect(gorgeFilter);
    noiseSource.connect(ridgeFilter);
    gorgeFilter.connect(merger);
    ridgeFilter.connect(merger);
    merger.connect(layer.gainNode);

    noiseSource.start();
    lfo1.start();
    lfo2.start();

    layer.nodes.push(noiseSource, gorgeFilter, ridgeFilter, lfo1, lfo2, lfoGain1, lfoGain2, merger);
  }

  // --- 2. Deep Ocean (Submerged tidal swell & warm abyssal wash) ---
  private startDeepOcean(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const bodySource = ctx.createBufferSource();
    bodySource.buffer = this.createSeamlessStereoBuffer('brown', 12);
    bodySource.loop = true;

    const oceanFilter = ctx.createBiquadFilter();
    oceanFilter.type = 'lowpass';
    oceanFilter.frequency.setValueAtTime(195, ctx.currentTime);
    oceanFilter.Q.setValueAtTime(1.3, ctx.currentTime);

    const swellGain = ctx.createGain();
    swellGain.gain.setValueAtTime(0.55, ctx.currentTime);

    const swellLfo = ctx.createOscillator();
    swellLfo.frequency.setValueAtTime(0.095, ctx.currentTime); // ~10.5 sec deep swell
    const swellLfoGain = ctx.createGain();
    swellLfoGain.gain.setValueAtTime(0.36, ctx.currentTime);
    swellLfo.connect(swellLfoGain);
    swellLfoGain.connect(swellGain.gain);

    // The swell was audible in level but the 195 Hz lowpass never moved, so
    // every crest had the same tone as every trough. Water lifting toward a
    // crest carries more high frequency, so the same swell oscillator opens
    // the filter as it raises the level.
    const swellBrightness = ctx.createGain();
    swellBrightness.gain.setValueAtTime(65, ctx.currentTime);
    swellLfo.connect(swellBrightness);
    swellBrightness.connect(oceanFilter.frequency);

    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(46.0, ctx.currentTime);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.05, ctx.currentTime);

    bodySource.connect(oceanFilter);
    oceanFilter.connect(swellGain);
    swellGain.connect(layer.gainNode);

    subOsc.connect(subGain);
    subGain.connect(layer.gainNode);

    bodySource.start();
    swellLfo.start();
    subOsc.start();

    layer.nodes.push(
      bodySource, oceanFilter, swellGain, swellLfo, swellLfoGain,
      swellBrightness, subOsc, subGain
    );
  }

  // --- 3. Coastal Shoreline Surf (Asymmetric breaking surf waves & receding sand foam) ---
  private startOceanShoreWaves(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    // Warm low wave base
    const surfBody = ctx.createBufferSource();
    surfBody.buffer = this.createSeamlessStereoBuffer('brown', 12);
    surfBody.loop = true;

    const surfFilter = ctx.createBiquadFilter();
    surfFilter.type = 'lowpass';
    surfFilter.frequency.setValueAtTime(340, ctx.currentTime);

    const surfGain = ctx.createGain();
    surfGain.gain.setValueAtTime(0.45, ctx.currentTime);

    // Bright sea-foam fizz layer for shoreline crest
    const foamSource = ctx.createBufferSource();
    foamSource.buffer = this.createSeamlessStereoBuffer('pink', 11);
    foamSource.loop = true;

    const foamFilter = ctx.createBiquadFilter();
    foamFilter.type = 'bandpass';
    foamFilter.frequency.setValueAtTime(1450, ctx.currentTime);
    foamFilter.Q.setValueAtTime(0.6, ctx.currentTime);

    const foamGain = ctx.createGain();
    foamGain.gain.setValueAtTime(0.26, ctx.currentTime);

    // Primary slow wave cycle (~11.5 seconds) modulating both surf body and foam brightness
    const waveLfo = ctx.createOscillator();
    waveLfo.frequency.setValueAtTime(0.087, ctx.currentTime);

    const bodyDepth = ctx.createGain();
    bodyDepth.gain.setValueAtTime(0.32, ctx.currentTime);
    waveLfo.connect(bodyDepth);
    bodyDepth.connect(surfGain.gain);

    const foamDepth = ctx.createGain();
    foamDepth.gain.setValueAtTime(0.24, ctx.currentTime);
    waveLfo.connect(foamDepth);
    foamDepth.connect(foamGain.gain);

    const filterSweep = ctx.createGain();
    filterSweep.gain.setValueAtTime(850, ctx.currentTime);
    waveLfo.connect(filterSweep);
    filterSweep.connect(foamFilter.frequency);

    surfBody.connect(surfFilter);
    surfFilter.connect(surfGain);
    surfGain.connect(layer.gainNode);

    foamSource.connect(foamFilter);
    foamFilter.connect(foamGain);
    foamGain.connect(layer.gainNode);

    surfBody.start();
    foamSource.start();
    waveLfo.start();

    layer.nodes.push(
      surfBody, surfFilter, surfGain,
      foamSource, foamFilter, foamGain,
      waveLfo, bodyDepth, foamDepth, filterSweep
    );
  }

  // --- 4. Misty Woodland Waterfall (Full, uninterrupted dense cascade) ---
  private startWaterfallCove(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const basin = ctx.createBufferSource();
    basin.buffer = this.createSeamlessStereoBuffer('brown', 12);
    basin.loop = true;

    const basinFilter = ctx.createBiquadFilter();
    basinFilter.type = 'lowpass';
    basinFilter.frequency.setValueAtTime(260, ctx.currentTime);

    const basinGain = ctx.createGain();
    basinGain.gain.setValueAtTime(0.65, ctx.currentTime);

    const cascade = ctx.createBufferSource();
    cascade.buffer = this.createSeamlessStereoBuffer('pink', 11);
    cascade.loop = true;

    const cascadeBand = ctx.createBiquadFilter();
    cascadeBand.type = 'bandpass';
    cascadeBand.frequency.setValueAtTime(920, ctx.currentTime);
    cascadeBand.Q.setValueAtTime(0.45, ctx.currentTime);

    const cascadeGain = ctx.createGain();
    cascadeGain.gain.setValueAtTime(0.75, ctx.currentTime);

    const mist = ctx.createBufferSource();
    mist.buffer = this.createSeamlessStereoBuffer('white', 10);
    mist.loop = true;

    const mistFilter = ctx.createBiquadFilter();
    mistFilter.type = 'bandpass';
    mistFilter.frequency.setValueAtTime(2800, ctx.currentTime);
    mistFilter.Q.setValueAtTime(0.7, ctx.currentTime);

    const mistGain = ctx.createGain();
    mistGain.gain.setValueAtTime(0.085, ctx.currentTime);

    basin.connect(basinFilter);
    basinFilter.connect(basinGain);
    basinGain.connect(layer.gainNode);

    cascade.connect(cascadeBand);
    cascadeBand.connect(cascadeGain);
    cascadeGain.connect(layer.gainNode);

    mist.connect(mistFilter);
    mistFilter.connect(mistGain);
    mistGain.connect(layer.gainNode);

    basin.start();
    cascade.start();
    mist.start();

    layer.nodes.push(
      basin, basinFilter, basinGain,
      cascade, cascadeBand, cascadeGain,
      mist, mistFilter, mistGain
    );
  }

  // --- 6. Pure Pink Noise ---
  private startPinkNoise(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const source = ctx.createBufferSource();
    source.buffer = this.createSeamlessStereoBuffer('pink', 11);
    source.loop = true;

    const subCut = ctx.createBiquadFilter();
    subCut.type = 'highpass';
    subCut.frequency.setValueAtTime(28, ctx.currentTime);

    const silkLowpass = ctx.createBiquadFilter();
    silkLowpass.type = 'lowpass';
    silkLowpass.frequency.setValueAtTime(6800, ctx.currentTime);
    silkLowpass.Q.setValueAtTime(0.7, ctx.currentTime);

    source.connect(subCut);
    subCut.connect(silkLowpass);
    silkLowpass.connect(layer.gainNode);
    source.start();

    layer.nodes.push(source, subCut, silkLowpass);
  }

  // --- 7. Deep Brown Noise ---
  private startBrownNoise(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const source = ctx.createBufferSource();
    source.buffer = this.createSeamlessStereoBuffer('brown', 11);
    source.loop = true;

    const subGuard = ctx.createBiquadFilter();
    subGuard.type = 'highpass';
    subGuard.frequency.setValueAtTime(32, ctx.currentTime);

    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(460, ctx.currentTime);
    warmFilter.Q.setValueAtTime(0.7, ctx.currentTime);

    source.connect(subGuard);
    subGuard.connect(warmFilter);
    warmFilter.connect(layer.gainNode);
    source.start();

    layer.nodes.push(source, subGuard, warmFilter);
  }

  // --- 8. Pure White Noise ---
  private startWhiteNoise(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const source = ctx.createBufferSource();
    source.buffer = this.createSeamlessStereoBuffer('white', 11);
    source.loop = true;

    const subCut = ctx.createBiquadFilter();
    subCut.type = 'highpass';
    subCut.frequency.setValueAtTime(35, ctx.currentTime);

    const airShelf = ctx.createBiquadFilter();
    airShelf.type = 'highshelf';
    airShelf.frequency.setValueAtTime(5200, ctx.currentTime);
    airShelf.gain.setValueAtTime(-4.5, ctx.currentTime);

    const topCut = ctx.createBiquadFilter();
    topCut.type = 'lowpass';
    topCut.frequency.setValueAtTime(10500, ctx.currentTime);

    source.connect(subCut);
    subCut.connect(airShelf);
    airShelf.connect(topCut);
    topCut.connect(layer.gainNode);
    source.start();

    layer.nodes.push(source, subCut, airShelf, topCut);
  }

  // --- Green Noise (midrange-weighted noise colour) ---
  // Green noise is the colour weighted toward the middle of the spectrum,
  // roughly where the broadband sound of the natural world sits. It is built
  // here from pink noise with a broad midrange lift rather than a narrow
  // band, because a narrow band whistles and stops sounding like a noise
  // colour at all.
  private startGreenNoise(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const source = ctx.createBufferSource();
    source.buffer = this.createSeamlessStereoBuffer('pink', 11);
    source.loop = true;

    const subCut = ctx.createBiquadFilter();
    subCut.type = 'highpass';
    subCut.frequency.setValueAtTime(70, ctx.currentTime);
    subCut.Q.setValueAtTime(0.6, ctx.currentTime);

    const midLift = ctx.createBiquadFilter();
    midLift.type = 'peaking';
    midLift.frequency.setValueAtTime(500, ctx.currentTime);
    midLift.Q.setValueAtTime(0.85, ctx.currentTime);
    midLift.gain.setValueAtTime(9.5, ctx.currentTime);

    const topRolloff = ctx.createBiquadFilter();
    topRolloff.type = 'lowpass';
    topRolloff.frequency.setValueAtTime(1500, ctx.currentTime);
    topRolloff.Q.setValueAtTime(0.7, ctx.currentTime);

    // The midrange lift adds real energy, so this preset arrives louder than
    // the rest of the library at the same slider position. Trimmed to sit in
    // the same loudness band as the other colours, measured rather than
    // guessed, so switching presets at night is not a step change in level.
    const outputTrim = ctx.createGain();
    outputTrim.gain.setValueAtTime(0.78, ctx.currentTime);

    source.connect(subCut);
    subCut.connect(midLift);
    midLift.connect(topRolloff);
    topRolloff.connect(outputTrim);
    outputTrim.connect(layer.gainNode);
    source.start();

    layer.nodes.push(source, subCut, midLift, topRolloff, outputTrim);
  }

  // --- Blue Noise (energy rising with frequency) ---
  // Blue noise is pink inverted: power rises with frequency. A single shelf
  // cannot produce a true rising slope, so two staged shelves approximate the
  // tilt, and a lowpass keeps the very top from turning harsh over a night.
  private startBlueNoise(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const source = ctx.createBufferSource();
    source.buffer = this.createSeamlessStereoBuffer('white', 11);
    source.loop = true;

    const lowCut = ctx.createBiquadFilter();
    lowCut.type = 'highpass';
    lowCut.frequency.setValueAtTime(380, ctx.currentTime);
    lowCut.Q.setValueAtTime(0.6, ctx.currentTime);

    const tiltOne = ctx.createBiquadFilter();
    tiltOne.type = 'highshelf';
    tiltOne.frequency.setValueAtTime(1800, ctx.currentTime);
    tiltOne.gain.setValueAtTime(5, ctx.currentTime);

    const tiltTwo = ctx.createBiquadFilter();
    tiltTwo.type = 'highshelf';
    tiltTwo.frequency.setValueAtTime(5200, ctx.currentTime);
    tiltTwo.gain.setValueAtTime(4, ctx.currentTime);

    const harshGuard = ctx.createBiquadFilter();
    harshGuard.type = 'lowpass';
    harshGuard.frequency.setValueAtTime(12000, ctx.currentTime);

    // Two rising shelves make this the hottest preset in the library, and it
    // is also the brightest. Loud and bright together is the most fatiguing
    // combination and the one most worth being careful with at night, so this
    // is trimmed further than the others rather than merely into range.
    const outputTrim = ctx.createGain();
    outputTrim.gain.setValueAtTime(0.55, ctx.currentTime);

    source.connect(lowCut);
    lowCut.connect(tiltOne);
    tiltOne.connect(tiltTwo);
    tiltTwo.connect(harshGuard);
    harshGuard.connect(outputTrim);
    outputTrim.connect(layer.gainNode);
    source.start();

    layer.nodes.push(source, lowCut, tiltOne, tiltTwo, harshGuard, outputTrim);
  }

  // --- Blizzard & Snowstorm (gusting storm wind + driven snow) ---
  // Two things distinguish a blizzard from plain wind: the howl, a resonant
  // peak that appears only when a gust is strong, and the fine hiss of snow
  // being driven across surfaces. Both are tied to the gust envelope, so the
  // storm surges rather than hissing evenly.
  private startBlizzardWind(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const bodySource = ctx.createBufferSource();
    bodySource.buffer = this.createSeamlessStereoBuffer('brown', 12);
    bodySource.loop = true;

    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(760, ctx.currentTime);
    bodyFilter.Q.setValueAtTime(0.8, ctx.currentTime);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.5, ctx.currentTime);

    // The howl: a narrow resonance that only speaks on a strong gust.
    const howl = ctx.createBiquadFilter();
    howl.type = 'bandpass';
    howl.frequency.setValueAtTime(430, ctx.currentTime);
    howl.Q.setValueAtTime(5.5, ctx.currentTime);

    const howlGain = ctx.createGain();
    howlGain.gain.setValueAtTime(0.13, ctx.currentTime);

    // Driven snow: fine high hiss, quiet, riding the same gust.
    const snowSource = ctx.createBufferSource();
    snowSource.buffer = this.createSeamlessStereoBuffer('white', 10);
    snowSource.loop = true;

    const snowFilter = ctx.createBiquadFilter();
    snowFilter.type = 'bandpass';
    snowFilter.frequency.setValueAtTime(4200, ctx.currentTime);
    snowFilter.Q.setValueAtTime(0.75, ctx.currentTime);

    const snowGain = ctx.createGain();
    snowGain.gain.setValueAtTime(0.07, ctx.currentTime);

    const stormPanner = ctx.createStereoPanner();

    // Long gusts, plus a slower swell so no two gusts land the same way.
    const gust = ctx.createOscillator();
    gust.type = 'sine';
    gust.frequency.setValueAtTime(0.055, ctx.currentTime); // ~18 s gust

    const gustBody = ctx.createGain();
    gustBody.gain.setValueAtTime(0.3, ctx.currentTime);
    gust.connect(gustBody);
    gustBody.connect(bodyGain.gain);

    const gustHowl = ctx.createGain();
    gustHowl.gain.setValueAtTime(0.15, ctx.currentTime);
    gust.connect(gustHowl);
    gustHowl.connect(howlGain.gain);

    const gustHowlPitch = ctx.createGain();
    gustHowlPitch.gain.setValueAtTime(130, ctx.currentTime);
    gust.connect(gustHowlPitch);
    gustHowlPitch.connect(howl.frequency);

    const gustSnow = ctx.createGain();
    gustSnow.gain.setValueAtTime(0.065, ctx.currentTime);
    gust.connect(gustSnow);
    gustSnow.connect(snowGain.gain);

    const gustBrightness = ctx.createGain();
    gustBrightness.gain.setValueAtTime(260, ctx.currentTime);
    gust.connect(gustBrightness);
    gustBrightness.connect(bodyFilter.frequency);

    const gustPan = ctx.createGain();
    gustPan.gain.setValueAtTime(0.35, ctx.currentTime);
    gust.connect(gustPan);
    gustPan.connect(stormPanner.pan);

    const surge = ctx.createOscillator();
    surge.type = 'sine';
    surge.frequency.setValueAtTime(0.017, ctx.currentTime); // ~59 s surge
    const surgeDepth = ctx.createGain();
    surgeDepth.gain.setValueAtTime(0.14, ctx.currentTime);
    surge.connect(surgeDepth);
    surgeDepth.connect(bodyGain.gain);

    bodySource.connect(bodyFilter);
    bodyFilter.connect(bodyGain);
    bodyGain.connect(stormPanner);

    bodySource.connect(howl);
    howl.connect(howlGain);
    howlGain.connect(stormPanner);

    snowSource.connect(snowFilter);
    snowFilter.connect(snowGain);
    snowGain.connect(stormPanner);

    stormPanner.connect(layer.gainNode);

    bodySource.start();
    snowSource.start();
    gust.start();
    surge.start();

    layer.nodes.push(
      bodySource, bodyFilter, bodyGain, howl, howlGain,
      snowSource, snowFilter, snowGain, stormPanner,
      gust, gustBody, gustHowl, gustHowlPitch, gustSnow, gustBrightness, gustPan,
      surge, surgeDepth
    );
  }

  // --- Rainforest Canopy (rain through dense leaves + drips + insects) ---
  // Distinct from plain rainfall: a canopy absorbs the high end, so the rain
  // itself is darker, while the water that reaches the ground arrives as
  // large, slow, irregular drips rather than as fine patter. A faint insect
  // shimmer sits underneath and breathes, because insect choruses rise and
  // fall rather than holding a constant level.
  private startRainforestCanopy(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const canopyRain = ctx.createBufferSource();
    canopyRain.buffer = this.createSeamlessStereoBuffer('pink', 12);
    canopyRain.loop = true;

    const leafFilter = ctx.createBiquadFilter();
    leafFilter.type = 'bandpass';
    leafFilter.frequency.setValueAtTime(820, ctx.currentTime);
    leafFilter.Q.setValueAtTime(0.5, ctx.currentTime);

    const canopyGain = ctx.createGain();
    canopyGain.gain.setValueAtTime(0.8, ctx.currentTime);

    const floorBed = ctx.createBufferSource();
    floorBed.buffer = this.createSeamlessStereoBuffer('brown', 11);
    floorBed.loop = true;

    const floorFilter = ctx.createBiquadFilter();
    floorFilter.type = 'lowpass';
    floorFilter.frequency.setValueAtTime(300, ctx.currentTime);

    const floorGain = ctx.createGain();
    floorGain.gain.setValueAtTime(0.45, ctx.currentTime);

    // Insect shimmer: a narrow high band, kept quiet, breathing slowly.
    const insectSource = ctx.createBufferSource();
    insectSource.buffer = this.createSeamlessStereoBuffer('white', 10);
    insectSource.loop = true;

    const insectFilter = ctx.createBiquadFilter();
    insectFilter.type = 'bandpass';
    insectFilter.frequency.setValueAtTime(5600, ctx.currentTime);
    insectFilter.Q.setValueAtTime(7, ctx.currentTime);

    const insectGain = ctx.createGain();
    insectGain.gain.setValueAtTime(0.05, ctx.currentTime);

    const canopyPanner = ctx.createStereoPanner();

    const downpour = ctx.createOscillator();
    downpour.type = 'sine';
    downpour.frequency.setValueAtTime(0.019, ctx.currentTime); // ~53 s

    const downpourLevel = ctx.createGain();
    downpourLevel.gain.setValueAtTime(0.26, ctx.currentTime);
    downpour.connect(downpourLevel);
    downpourLevel.connect(canopyGain.gain);

    const downpourBrightness = ctx.createGain();
    downpourBrightness.gain.setValueAtTime(340, ctx.currentTime);
    downpour.connect(downpourBrightness);
    downpourBrightness.connect(leafFilter.frequency);

    const chorus = ctx.createOscillator();
    chorus.type = 'sine';
    chorus.frequency.setValueAtTime(0.041, ctx.currentTime);
    const chorusDepth = ctx.createGain();
    chorusDepth.gain.setValueAtTime(0.03, ctx.currentTime);
    chorus.connect(chorusDepth);
    chorusDepth.connect(insectGain.gain);

    const drift = ctx.createOscillator();
    drift.type = 'sine';
    drift.frequency.setValueAtTime(0.013, ctx.currentTime);
    const driftPan = ctx.createGain();
    driftPan.gain.setValueAtTime(0.22, ctx.currentTime);
    drift.connect(driftPan);
    driftPan.connect(canopyPanner.pan);

    canopyRain.connect(leafFilter);
    leafFilter.connect(canopyGain);
    canopyGain.connect(canopyPanner);

    floorBed.connect(floorFilter);
    floorFilter.connect(floorGain);
    floorGain.connect(layer.gainNode);

    insectSource.connect(insectFilter);
    insectFilter.connect(insectGain);
    insectGain.connect(canopyPanner);

    canopyPanner.connect(layer.gainNode);

    canopyRain.start();
    floorBed.start();
    insectSource.start();
    downpour.start();
    chorus.start();
    drift.start();

    // Canopy drips are larger and slower than open rainfall patter.
    const dripBurst = this.createShortNoiseBurstBuffer(0.09);
    this.scheduleRecurringEvent(layer, 220, 620, () => {
      this.spawnNoiseDroplet(layer, dripBurst, 380, 1020, 0.085);
      if (Math.random() < 0.55) {
        const startHz = 380 + Math.random() * 320;
        this.spawnLiquidPlink(layer, startHz, startHz * 1.5, 0.024);
      }
    });

    layer.nodes.push(
      canopyRain, leafFilter, canopyGain, floorBed, floorFilter, floorGain,
      insectSource, insectFilter, insectGain, canopyPanner,
      downpour, downpourLevel, downpourBrightness, chorus, chorusDepth, drift, driftPan
    );
  }

  // --- 9. Oscillating-fan ambience ---
  // A deliberately disclosed synthesis model: filtered airflow, a very subtle
  // three-blade passage pulse, low motor harmonics and soft mechanical body.
  // It is not presented as a field recording or a sample of a physical fan.
  private startFanNoise(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Continuous turbulent air, with the low rumble and harsh top end restrained.
    const airflow = ctx.createBufferSource();
    airflow.buffer = this.createSeamlessStereoBuffer('pink', 13);
    airflow.loop = true;

    const airflowHighPass = ctx.createBiquadFilter();
    airflowHighPass.type = 'highpass';
    airflowHighPass.frequency.setValueAtTime(72, now);
    airflowHighPass.Q.setValueAtTime(0.55, now);

    const airflowLowPass = ctx.createBiquadFilter();
    airflowLowPass.type = 'lowpass';
    airflowLowPass.frequency.setValueAtTime(2250, now);
    airflowLowPass.Q.setValueAtTime(0.62, now);

    const airflowGain = ctx.createGain();
    airflowGain.gain.setValueAtTime(0.66, now);

    // The sweep needs somewhere to move the sound to, so the airflow runs
    // through a panner. The motor and body stay centred: on a real fan the
    // casing noise does not travel with the head.
    const airflowPanner = ctx.createStereoPanner();
    airflowPanner.pan.setValueAtTime(0, now);

    airflow.connect(airflowHighPass);
    airflowHighPass.connect(airflowLowPass);
    airflowLowPass.connect(airflowGain);
    airflowGain.connect(airflowPanner);
    airflowPanner.connect(layer.gainNode);

    // Soft lower-frequency air/body resonance, separate from the motor tone.
    const body = ctx.createBufferSource();
    body.buffer = this.createSeamlessStereoBuffer('brown', 13);
    body.loop = true;

    const bodyHighPass = ctx.createBiquadFilter();
    bodyHighPass.type = 'highpass';
    bodyHighPass.frequency.setValueAtTime(34, now);

    const bodyLowPass = ctx.createBiquadFilter();
    bodyLowPass.type = 'lowpass';
    bodyLowPass.frequency.setValueAtTime(285, now);
    bodyLowPass.Q.setValueAtTime(0.72, now);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.19, now);

    body.connect(bodyHighPass);
    bodyHighPass.connect(bodyLowPass);
    bodyLowPass.connect(bodyGain);
    bodyGain.connect(layer.gainNode);

    // Blade chop. Three blades at roughly 250 RPM pass about 12.5 times a
    // second. The previous depth was 0.012 against an airflow gain of 0.66,
    // under 2% modulation, which is why this preset read as plain pink noise:
    // almost nothing moved. A fan you can actually identify has an audible
    // rhythm, so the fundamental is deeper and a second harmonic gives the
    // pulse a chopped edge rather than a pure sine wobble.
    const bladePulse = ctx.createOscillator();
    bladePulse.type = 'sine';
    bladePulse.frequency.setValueAtTime(12.5, now);

    const bladeDepth = ctx.createGain();
    bladeDepth.gain.setValueAtTime(0.055, now);
    bladePulse.connect(bladeDepth);
    bladeDepth.connect(airflowGain.gain);

    const bladeHarmonic = ctx.createOscillator();
    bladeHarmonic.type = 'sine';
    bladeHarmonic.frequency.setValueAtTime(25, now);

    const bladeHarmonicDepth = ctx.createGain();
    bladeHarmonicDepth.gain.setValueAtTime(0.018, now);
    bladeHarmonic.connect(bladeHarmonicDepth);
    bladeHarmonicDepth.connect(airflowGain.gain);

    // The oscillation sweep, which is what separates an oscillating fan from a
    // fixed one. The head turns away and back over about eleven seconds, and
    // three things change together as it does: the sound moves across the
    // stereo field, it gets quieter facing away, and it gets duller, because a
    // fan radiates its high frequencies forwards far more than sideways. The
    // brightness change is the strongest cue; level alone just sounds like
    // someone riding a volume fader.
    const oscillationSweep = ctx.createOscillator();
    oscillationSweep.type = 'sine';
    oscillationSweep.frequency.setValueAtTime(0.09, now);

    const sweepPanDepth = ctx.createGain();
    sweepPanDepth.gain.setValueAtTime(0.5, now);
    oscillationSweep.connect(sweepPanDepth);
    sweepPanDepth.connect(airflowPanner.pan);

    const sweepLevelDepth = ctx.createGain();
    sweepLevelDepth.gain.setValueAtTime(0.1, now);
    oscillationSweep.connect(sweepLevelDepth);
    sweepLevelDepth.connect(airflowGain.gain);

    const sweepBrightnessDepth = ctx.createGain();
    sweepBrightnessDepth.gain.setValueAtTime(850, now);
    oscillationSweep.connect(sweepBrightnessDepth);
    sweepBrightnessDepth.connect(airflowLowPass.frequency);

    // A slower, unrelated drift keeps successive sweeps from sounding stamped
    // from the same template over a full night.
    const slowDrift = ctx.createOscillator();
    slowDrift.type = 'sine';
    slowDrift.frequency.setValueAtTime(0.013, now);

    const driftDepth = ctx.createGain();
    driftDepth.gain.setValueAtTime(0.03, now);
    slowDrift.connect(driftDepth);
    driftDepth.connect(airflowGain.gain);

    // Quiet low motor tone and its second harmonic, used as a subtle design cue.
    // This is an illustrative synthesis choice, not a universal fan/mains specification.
    const motorFundamental = ctx.createOscillator();
    motorFundamental.type = 'sine';
    motorFundamental.frequency.setValueAtTime(50, now);

    const motorFundamentalGain = ctx.createGain();
    motorFundamentalGain.gain.setValueAtTime(0.016, now);

    const motorSecondHarmonic = ctx.createOscillator();
    motorSecondHarmonic.type = 'sine';
    motorSecondHarmonic.frequency.setValueAtTime(100, now);

    const motorSecondGain = ctx.createGain();
    motorSecondGain.gain.setValueAtTime(0.007, now);

    motorFundamental.connect(motorFundamentalGain);
    motorFundamentalGain.connect(layer.gainNode);
    motorSecondHarmonic.connect(motorSecondGain);
    motorSecondGain.connect(layer.gainNode);

    airflow.start(now);
    body.start(now);
    bladePulse.start(now);
    bladeHarmonic.start(now);
    oscillationSweep.start(now);
    slowDrift.start(now);
    motorFundamental.start(now);
    motorSecondHarmonic.start(now);

    layer.nodes.push(
      airflow, airflowHighPass, airflowLowPass, airflowGain, airflowPanner,
      body, bodyHighPass, bodyLowPass, bodyGain,
      bladePulse, bladeDepth, bladeHarmonic, bladeHarmonicDepth,
      oscillationSweep, sweepPanDepth, sweepLevelDepth, sweepBrightnessDepth,
      slowDrift, driftDepth,
      motorFundamental, motorFundamentalGain,
      motorSecondHarmonic, motorSecondGain
    );
  }

  // --- 10. Binaural Delta ---
  private startBinauralDelta(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const merger = ctx.createChannelMerger(2);

    const oscLeft = ctx.createOscillator();
    oscLeft.type = 'sine';
    oscLeft.frequency.setValueAtTime(108.0, ctx.currentTime);

    const oscRight = ctx.createOscillator();
    oscRight.type = 'sine';
    oscRight.frequency.setValueAtTime(110.5, ctx.currentTime);

    const gainL = ctx.createGain();
    const gainR = ctx.createGain();
    gainL.gain.setValueAtTime(0.24, ctx.currentTime);
    gainR.gain.setValueAtTime(0.24, ctx.currentTime);

    oscLeft.connect(gainL);
    oscRight.connect(gainR);

    gainL.connect(merger, 0, 0);
    gainR.connect(merger, 0, 1);

    merger.connect(layer.gainNode);

    oscLeft.start();
    oscRight.start();

    layer.nodes.push(oscLeft, oscRight, gainL, gainR, merger);
  }

  // --- 12. Midnight Rain on Glass ---
  private startRainSkylight(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const wash = ctx.createBufferSource();
    wash.buffer = this.createSeamlessStereoBuffer('pink', 11);
    wash.loop = true;

    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(1950, ctx.currentTime);
    bodyFilter.Q.setValueAtTime(0.6, ctx.currentTime);

    const washGain = ctx.createGain();
    washGain.gain.setValueAtTime(0.62, ctx.currentTime);

    wash.connect(bodyFilter);
    bodyFilter.connect(washGain);
    washGain.connect(layer.gainNode);
    wash.start();

    const roof = ctx.createBufferSource();
    roof.buffer = this.createSeamlessStereoBuffer('brown', 10);
    roof.loop = true;

    const roofFilter = ctx.createBiquadFilter();
    roofFilter.type = 'lowpass';
    roofFilter.frequency.setValueAtTime(290, ctx.currentTime);

    const roofGain = ctx.createGain();
    roofGain.gain.setValueAtTime(0.32, ctx.currentTime);

    roof.connect(roofFilter);
    roofFilter.connect(roofGain);
    roofGain.connect(layer.gainNode);
    roof.start();

    const dropBurst = this.createShortNoiseBurstBuffer(0.06);
    this.scheduleRecurringEvent(layer, 75, 230, () => {
      this.spawnNoiseDroplet(layer, dropBurst, 1150, 2900, 0.085);
      if (Math.random() < 0.35) {
        const startHz = 950 + Math.random() * 550;
        this.spawnLiquidPlink(layer, startHz, startHz * 1.45, 0.015);
      }
    });

    layer.nodes.push(wash, bodyFilter, washGain, roof, roofFilter, roofGain);
  }

  // --- 13. Rain on Canvas Tent (Cozy warm drum-roof resonance & dense patter) ---
  private startHeavyRainTent(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const drumRoof = ctx.createBufferSource();
    drumRoof.buffer = this.createSeamlessStereoBuffer('brown', 12);
    drumRoof.loop = true;

    const tentResonance = ctx.createBiquadFilter();
    tentResonance.type = 'lowpass';
    tentResonance.frequency.setValueAtTime(620, ctx.currentTime);
    tentResonance.Q.setValueAtTime(1.4, ctx.currentTime);

    const drumGain = ctx.createGain();
    drumGain.gain.setValueAtTime(0.85, ctx.currentTime);

    const outerWash = ctx.createBufferSource();
    outerWash.buffer = this.createSeamlessStereoBuffer('pink', 10);
    outerWash.loop = true;

    const outerFilter = ctx.createBiquadFilter();
    outerFilter.type = 'bandpass';
    outerFilter.frequency.setValueAtTime(750, ctx.currentTime);
    outerFilter.Q.setValueAtTime(0.8, ctx.currentTime);

    const outerGain = ctx.createGain();
    outerGain.gain.setValueAtTime(0.42, ctx.currentTime);

    // Rain on a tent arrives in squalls. The roof drum and the outer wash do
    // not move together: the wash outside picks up first and brightens, the
    // canvas answers a moment later and mostly in level, because fabric damps
    // the high end. Driving them from one oscillator with different depths,
    // and only brightening the outer wash, keeps that relationship.
    const squall = ctx.createOscillator();
    squall.type = 'sine';
    squall.frequency.setValueAtTime(0.031, ctx.currentTime); // ~32 s squall

    const squallDrum = ctx.createGain();
    squallDrum.gain.setValueAtTime(0.26, ctx.currentTime);
    squall.connect(squallDrum);
    squallDrum.connect(drumGain.gain);

    const squallWash = ctx.createGain();
    squallWash.gain.setValueAtTime(0.2, ctx.currentTime);
    squall.connect(squallWash);
    squallWash.connect(outerGain.gain);

    const squallBrightness = ctx.createGain();
    squallBrightness.gain.setValueAtTime(380, ctx.currentTime);
    squall.connect(squallBrightness);
    squallBrightness.connect(outerFilter.frequency);

    const tentGust = ctx.createOscillator();
    tentGust.type = 'sine';
    tentGust.frequency.setValueAtTime(0.097, ctx.currentTime);
    const tentGustDepth = ctx.createGain();
    tentGustDepth.gain.setValueAtTime(0.1, ctx.currentTime);
    tentGust.connect(tentGustDepth);
    tentGustDepth.connect(drumGain.gain);

    drumRoof.connect(tentResonance);
    tentResonance.connect(drumGain);
    drumGain.connect(layer.gainNode);

    outerWash.connect(outerFilter);
    outerFilter.connect(outerGain);
    outerGain.connect(layer.gainNode);

    drumRoof.start();
    outerWash.start();
    squall.start();
    tentGust.start();

    const tentDrop = this.createShortNoiseBurstBuffer(0.05);
    this.scheduleRecurringEvent(layer, 45, 130, () => {
      // Muted thump patter across tent fabric
      this.spawnNoiseDroplet(layer, tentDrop, 340, 880, 0.095);
    });

    layer.nodes.push(
      drumRoof, tentResonance, drumGain, outerWash, outerFilter, outerGain,
      squall, squallDrum, squallWash, squallBrightness, tentGust, tentGustDepth
    );
  }

  // --- 14. Rain on Forest Leaves ---
  private startForestRain(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const canopy = ctx.createBufferSource();
    canopy.buffer = this.createSeamlessStereoBuffer('pink', 12);
    canopy.loop = true;

    const foliageTone = ctx.createBiquadFilter();
    foliageTone.type = 'bandpass';
    foliageTone.frequency.setValueAtTime(1150, ctx.currentTime);
    foliageTone.Q.setValueAtTime(0.55, ctx.currentTime);

    const canopyGain = ctx.createGain();
    canopyGain.gain.setValueAtTime(0.85, ctx.currentTime);

    // A real shower is never level. It builds, holds, and eases over tens of
    // seconds, and when it builds it also gets brighter, because harder rain
    // strikes leaves and ground with more high-frequency energy. Level and
    // brightness therefore ride the same slow oscillator rather than drifting
    // independently, which is what keeps it from sounding like a fader move.
    const rainPanner = ctx.createStereoPanner();

    const showerSweep = ctx.createOscillator();
    showerSweep.type = 'sine';
    showerSweep.frequency.setValueAtTime(0.022, ctx.currentTime); // ~45 s shower

    const showerLevel = ctx.createGain();
    showerLevel.gain.setValueAtTime(0.3, ctx.currentTime);
    showerSweep.connect(showerLevel);
    showerLevel.connect(canopyGain.gain);

    const showerBrightness = ctx.createGain();
    showerBrightness.gain.setValueAtTime(520, ctx.currentTime);
    showerSweep.connect(showerBrightness);
    showerBrightness.connect(foliageTone.frequency);

    // A faster, shallower gust rides on top so successive showers are not
    // identical and the rain keeps moving between the slow swells.
    const gust = ctx.createOscillator();
    gust.type = 'sine';
    gust.frequency.setValueAtTime(0.085, ctx.currentTime);

    const gustLevel = ctx.createGain();
    gustLevel.gain.setValueAtTime(0.12, ctx.currentTime);
    gust.connect(gustLevel);
    gustLevel.connect(canopyGain.gain);

    const gustPan = ctx.createGain();
    gustPan.gain.setValueAtTime(0.25, ctx.currentTime);
    gust.connect(gustPan);
    gustPan.connect(rainPanner.pan);

    canopy.connect(foliageTone);
    foliageTone.connect(canopyGain);
    canopyGain.connect(rainPanner);
    rainPanner.connect(layer.gainNode);
    canopy.start();
    showerSweep.start();
    gust.start();

    const earthBed = ctx.createBufferSource();
    earthBed.buffer = this.createSeamlessStereoBuffer('brown', 11);
    earthBed.loop = true;

    const earthFilter = ctx.createBiquadFilter();
    earthFilter.type = 'lowpass';
    earthFilter.frequency.setValueAtTime(360, ctx.currentTime);

    const earthGain = ctx.createGain();
    earthGain.gain.setValueAtTime(0.5, ctx.currentTime);

    earthBed.connect(earthFilter);
    earthFilter.connect(earthGain);
    earthGain.connect(layer.gainNode);
    earthBed.start();

    const leafDropBurst = this.createShortNoiseBurstBuffer(0.065);
    this.scheduleRecurringEvent(layer, 130, 380, () => {
      this.spawnNoiseDroplet(layer, leafDropBurst, 620, 1480, 0.065);
      if (Math.random() < 0.45) {
        const startHz = 520 + Math.random() * 420;
        this.spawnLiquidPlink(layer, startHz, startHz * 1.6, 0.018);
      }
    });

    layer.nodes.push(
      canopy, foliageTone, canopyGain, earthBed, earthFilter, earthGain,
      rainPanner, showerSweep, showerLevel, showerBrightness, gust, gustLevel, gustPan
    );
  }

  // --- 15. Babbling Woodland Stream (Continuous creek eddies + liquid stone drops) ---
  private startWoodlandStream(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const waterSource = ctx.createBufferSource();
    waterSource.buffer = this.createSeamlessStereoBuffer('pink', 12);
    waterSource.loop = true;

    const bedFilter = ctx.createBiquadFilter();
    bedFilter.type = 'lowpass';
    bedFilter.frequency.setValueAtTime(1150, ctx.currentTime);

    const bedGain = ctx.createGain();
    bedGain.gain.setValueAtTime(0.35, ctx.currentTime);

    waterSource.connect(bedFilter);
    bedFilter.connect(bedGain);
    bedGain.connect(layer.gainNode);

    const bands = [
      { freq: 440, q: 3.4, lfoHz: 0.27, sweep: 130, pan: -0.5, gain: 0.36 },
      { freq: 820, q: 4.0, lfoHz: 0.43, sweep: 210, pan: 0.5, gain: 0.26 },
      { freq: 1360, q: 4.8, lfoHz: 0.61, sweep: 240, pan: 0.0, gain: 0.16 }
    ];

    bands.forEach((b) => {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(b.freq, ctx.currentTime);
      bp.Q.setValueAtTime(b.q, ctx.currentTime);

      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(b.lfoHz, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(b.sweep, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      const g = ctx.createGain();
      g.gain.setValueAtTime(b.gain, ctx.currentTime);

      const panner = this.createPannerOrPassThrough(b.pan);

      waterSource.connect(bp);
      bp.connect(g);
      g.connect(panner);
      panner.connect(layer.gainNode);

      lfo.start();
      layer.nodes.push(bp, lfo, lfoGain, g, panner);
    });

    waterSource.start();

    this.scheduleRecurringEvent(layer, 180, 540, () => {
      const startHz = 460 + Math.random() * 520;
      this.spawnLiquidPlink(layer, startHz, startHz * 1.65, 0.022);
    });

    layer.nodes.push(waterSource, bedFilter, bedGain);
  }

  // --- 16. Gentle Rain & Distant Thunder ---
  private startDistantThunder(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const expectedSession = layer.sessionId;

    const rain = ctx.createBufferSource();
    rain.buffer = this.createSeamlessStereoBuffer('pink', 11);
    rain.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.setValueAtTime(1550, ctx.currentTime);

    const rainGain = ctx.createGain();
    rainGain.gain.setValueAtTime(0.64, ctx.currentTime);

    rain.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(layer.gainNode);
    rain.start();

    const thunderBuffer = this.createSeamlessStereoBuffer('brown', 7);

    const triggerThunder = () => {
      if (!this.ctx || !this.isLayerAlive(layer, expectedSession)) return;
      const now = this.ctx.currentTime;

      const src = this.ctx.createBufferSource();
      src.buffer = thunderBuffer;

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(135, now);
      lp.frequency.exponentialRampToValueAtTime(48, now + 5.6);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.58, now + 0.8);
      env.gain.linearRampToValueAtTime(0.24, now + 1.9);
      env.gain.linearRampToValueAtTime(0.42, now + 2.8);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 6.4);

      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 0.85);

      src.connect(lp);
      lp.connect(env);
      env.connect(panner);
      panner.connect(layer.gainNode);

      this.disconnectAfterEnded(layer, src, [lp, env, panner]);
      src.start(now);
      src.stop(now + 6.6);
    };

    this.scheduleTrackedTimeout(layer, () => {
      if (!this.isLayerAlive(layer, expectedSession)) return;
      triggerThunder();
      this.scheduleRecurringEvent(layer, 13000, 22000, triggerThunder);
    }, 2200);

    layer.nodes.push(rain, rainFilter, rainGain);
  }

  // --- 17. Warm Night Meadow (Quiet evening stillness & soft nocturnal cricket trills) ---
  private startNightMeadow(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const expectedSession = layer.sessionId;

    const breeze = ctx.createBufferSource();
    breeze.buffer = this.createSeamlessStereoBuffer('brown', 11);
    breeze.loop = true;

    const breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = 'lowpass';
    breezeFilter.frequency.setValueAtTime(240, ctx.currentTime);

    const breezeGain = ctx.createGain();
    breezeGain.gain.setValueAtTime(0.24, ctx.currentTime);

    breeze.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(layer.gainNode);
    breeze.start();

    const triggerChirpCluster = () => {
      if (!this.ctx || !this.isLayerAlive(layer, expectedSession)) return;
      const now = this.ctx.currentTime;
      const baseFreq = 3250 + Math.random() * 550;
      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.4);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(4200, now);

      panner.connect(layer.gainNode);
      lp.connect(panner);

      const pulses = 3 + Math.floor(Math.random() * 2);
      for (let i = 0; i < pulses; i++) {
        const start = now + i * 0.055;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq, start);

        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.0001, start);
        env.gain.linearRampToValueAtTime(0.022, start + 0.012);
        env.gain.exponentialRampToValueAtTime(0.0001, start + 0.045);

        osc.connect(env);
        env.connect(lp);
        this.disconnectAfterEnded(layer, osc, i === pulses - 1 ? [env, lp, panner] : [env]);
        osc.start(start);
        osc.stop(start + 0.052);
      }
    };

    triggerChirpCluster();
    this.scheduleRecurringEvent(layer, 800, 1900, triggerChirpCluster);

    layer.nodes.push(breeze, breezeFilter, breezeGain);
  }

  // --- 18. Quiet Lakeside Night (Soft shore laps + distant evening pond chorus) ---
  private startNightFrogsPond(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const expectedSession = layer.sessionId;

    const water = ctx.createBufferSource();
    water.buffer = this.createSeamlessStereoBuffer('brown', 12);
    water.loop = true;

    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = 'lowpass';
    waterFilter.frequency.setValueAtTime(320, ctx.currentTime);

    const waterGain = ctx.createGain();
    waterGain.gain.setValueAtTime(0.28, ctx.currentTime);

    const lapLfo = ctx.createOscillator();
    lapLfo.frequency.setValueAtTime(0.18, ctx.currentTime);
    const lapDepth = ctx.createGain();
    lapDepth.gain.setValueAtTime(0.14, ctx.currentTime);
    lapLfo.connect(lapDepth);
    lapDepth.connect(waterGain.gain);

    water.connect(waterFilter);
    waterFilter.connect(waterGain);
    waterGain.connect(layer.gainNode);
    water.start();
    lapLfo.start();

    // Distant warm resonant pond ribbit / purr pair
    const triggerPondCall = () => {
      if (!this.ctx || !this.isLayerAlive(layer, expectedSession)) return;
      const now = this.ctx.currentTime;
      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.4);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(750, now);
      panner.connect(layer.gainNode);
      lp.connect(panner);

      const base = 190 + Math.random() * 110;
      for (let i = 0; i < 2; i++) {
        const start = now + i * 0.14;
        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(base, start);
        osc.frequency.exponentialRampToValueAtTime(base * 1.25, start + 0.08);

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, start);
        env.gain.linearRampToValueAtTime(0.032, start + 0.018);
        env.gain.exponentialRampToValueAtTime(0.0001, start + 0.11);

        osc.connect(env);
        env.connect(lp);
        this.disconnectAfterEnded(layer, osc, i === 1 ? [env, lp, panner] : [env]);
        osc.start(start);
        osc.stop(start + 0.12);
      }
    };

    this.scheduleTrackedTimeout(layer, () => {
      if (!this.isLayerAlive(layer, expectedSession)) return;
      triggerPondCall();
      this.scheduleRecurringEvent(layer, 1600, 3800, triggerPondCall);
    }, 900);

    layer.nodes.push(water, waterFilter, waterGain, lapLfo, lapDepth);
  }

  // --- 19. Breeze & Bamboo Chimes (Soft air + hollow pentatonic wooden chime notes) ---
  private startWindChimesBamboo(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const expectedSession = layer.sessionId;

    const air = ctx.createBufferSource();
    air.buffer = this.createSeamlessStereoBuffer('pink', 11);
    air.loop = true;

    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'bandpass';
    airFilter.frequency.setValueAtTime(340, ctx.currentTime);
    airFilter.Q.setValueAtTime(1.1, ctx.currentTime);

    const airGain = ctx.createGain();
    airGain.gain.setValueAtTime(0.28, ctx.currentTime);

    air.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(layer.gainNode);
    air.start();

    // Warm D-minor pentatonic low-octave bamboo pitches (gentle, non-jarring)
    const pentatonicHz = [220.0, 261.63, 293.66, 329.63, 392.0, 440.0];

    const triggerChime = () => {
      if (!this.ctx || !this.isLayerAlive(layer, expectedSession)) return;
      const now = this.ctx.currentTime;
      const freq = pentatonicHz[Math.floor(Math.random() * pentatonicHz.length)];

      const fund = this.ctx.createOscillator();
      fund.type = 'sine';
      fund.frequency.setValueAtTime(freq, now);

      // Soft hollow wooden partial
      const overtone = this.ctx.createOscillator();
      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2.0, now);

      const fundEnv = this.ctx.createGain();
      fundEnv.gain.setValueAtTime(0.0001, now);
      fundEnv.gain.linearRampToValueAtTime(0.065, now + 0.03);
      fundEnv.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

      const overEnv = this.ctx.createGain();
      overEnv.gain.setValueAtTime(0.0001, now);
      overEnv.gain.linearRampToValueAtTime(0.015, now + 0.02);
      overEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.1);
      panner.connect(layer.gainNode);

      fund.connect(fundEnv);
      overtone.connect(overEnv);
      fundEnv.connect(panner);
      overEnv.connect(panner);

      this.disconnectAfterEnded(layer, fund, [fundEnv, panner]);
      this.disconnectAfterEnded(layer, overtone, [overEnv]);

      fund.start(now);
      overtone.start(now);
      fund.stop(now + 2.7);
      overtone.stop(now + 0.9);
    };

    this.scheduleTrackedTimeout(layer, () => {
      if (!this.isLayerAlive(layer, expectedSession)) return;
      triggerChime();
      this.scheduleRecurringEvent(layer, 2600, 5600, triggerChime);
    }, 600);

    layer.nodes.push(air, airFilter, airGain);
  }

  // --- 20. Morning Drizzle & Birds (Gentle rain + muted distant valley songbird whistles) ---
  private startSongbirdDawn(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const expectedSession = layer.sessionId;

    const drizzle = ctx.createBufferSource();
    drizzle.buffer = this.createSeamlessStereoBuffer('pink', 11);
    drizzle.loop = true;

    const drizzleFilter = ctx.createBiquadFilter();
    drizzleFilter.type = 'lowpass';
    drizzleFilter.frequency.setValueAtTime(1400, ctx.currentTime);

    const drizzleGain = ctx.createGain();
    drizzleGain.gain.setValueAtTime(0.45, ctx.currentTime);

    drizzle.connect(drizzleFilter);
    drizzleFilter.connect(drizzleGain);
    drizzleGain.connect(layer.gainNode);
    drizzle.start();

    const triggerBirdPhrase = () => {
      if (!this.ctx || !this.isLayerAlive(layer, expectedSession)) return;
      const now = this.ctx.currentTime;
      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.3);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2700, now);
      panner.connect(layer.gainNode);
      lp.connect(panner);

      const noteCount = 2 + Math.floor(Math.random() * 2);
      const rootHz = 1750 + Math.random() * 550;

      for (let i = 0; i < noteCount; i++) {
        const start = now + i * 0.22;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        const f1 = rootHz * (1 + i * 0.12);
        const f2 = f1 * (Math.random() > 0.5 ? 1.15 : 0.9);
        osc.frequency.setValueAtTime(f1, start);
        osc.frequency.exponentialRampToValueAtTime(f2, start + 0.14);

        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.0001, start);
        env.gain.linearRampToValueAtTime(0.025, start + 0.03);
        env.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);

        osc.connect(env);
        env.connect(lp);
        this.disconnectAfterEnded(layer, osc, i === noteCount - 1 ? [env, lp, panner] : [env]);
        osc.start(start);
        osc.stop(start + 0.18);
      }
    };

    this.scheduleTrackedTimeout(layer, () => {
      if (!this.isLayerAlive(layer, expectedSession)) return;
      triggerBirdPhrase();
      this.scheduleRecurringEvent(layer, 3200, 6500, triggerBirdPhrase);
    }, 800);

    layer.nodes.push(drizzle, drizzleFilter, drizzleGain);
  }

  // --- 21. Warm Crackling Hearth (Ember air glow + two-stage wood crackles) ---
  private startFireplaceHearth(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    const draft = ctx.createBufferSource();
    draft.buffer = this.createSeamlessStereoBuffer('brown', 11);
    draft.loop = true;

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.setValueAtTime(260, ctx.currentTime);
    warmthFilter.Q.setValueAtTime(1.1, ctx.currentTime);

    const draftGain = ctx.createGain();
    draftGain.gain.setValueAtTime(0.68, ctx.currentTime);

    const flickerLfo = ctx.createOscillator();
    flickerLfo.frequency.setValueAtTime(0.28, ctx.currentTime);
    const flickerGain = ctx.createGain();
    flickerGain.gain.setValueAtTime(0.11, ctx.currentTime);
    flickerLfo.connect(flickerGain);
    flickerGain.connect(draftGain.gain);

    draft.connect(warmthFilter);
    warmthFilter.connect(draftGain);
    draftGain.connect(layer.gainNode);
    draft.start();
    flickerLfo.start();

    const crackleBurst = this.createShortNoiseBurstBuffer(0.035);
    this.scheduleRecurringEvent(layer, 95, 440, () => {
      if (!this.ctx || !this.isLayerAlive(layer)) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = crackleBurst;

      const isWarmPop = Math.random() < 0.45;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(
        isWarmPop ? 620 + Math.random() * 580 : 1850 + Math.random() * 2100,
        now
      );
      bp.Q.setValueAtTime(isWarmPop ? 2.4 : 3.6, now);

      const env = this.ctx.createGain();
      const peak = (isWarmPop ? 0.08 : 0.05) + Math.random() * 0.065;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.002);
      env.gain.exponentialRampToValueAtTime(0.0001, now + (isWarmPop ? 0.032 : 0.02));

      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 0.95);

      src.connect(bp);
      bp.connect(env);
      env.connect(panner);
      panner.connect(layer.gainNode);

      this.disconnectAfterEnded(layer, src, [bp, env, panner]);
      src.start(now);
      src.stop(now + 0.036);
    });

    layer.nodes.push(draft, warmthFilter, draftGain, flickerLfo, flickerGain);
  }

  // --- 22. Night Campfire (Open-air flame flutter + pine snaps + soft woods breeze) ---
  private startCampfireWoods(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    // Open-air flame roar (lighter low-mid flame movement than enclosed hearth)
    const flame = ctx.createBufferSource();
    flame.buffer = this.createSeamlessStereoBuffer('pink', 11);
    flame.loop = true;

    const flameFilter = ctx.createBiquadFilter();
    flameFilter.type = 'lowpass';
    flameFilter.frequency.setValueAtTime(410, ctx.currentTime);
    flameFilter.Q.setValueAtTime(0.85, ctx.currentTime);

    const flameGain = ctx.createGain();
    flameGain.gain.setValueAtTime(0.46, ctx.currentTime);

    const breathLfo = ctx.createOscillator();
    breathLfo.frequency.setValueAtTime(0.22, ctx.currentTime);
    const breathDepth = ctx.createGain();
    breathDepth.gain.setValueAtTime(0.14, ctx.currentTime);
    breathLfo.connect(breathDepth);
    breathDepth.connect(flameGain.gain);

    // Subtle outdoor night air bed
    const nightAir = ctx.createBufferSource();
    nightAir.buffer = this.createSeamlessStereoBuffer('brown', 12);
    nightAir.loop = true;

    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'lowpass';
    airFilter.frequency.setValueAtTime(190, ctx.currentTime);

    const airGain = ctx.createGain();
    airGain.gain.setValueAtTime(0.28, ctx.currentTime);

    flame.connect(flameFilter);
    flameFilter.connect(flameGain);
    flameGain.connect(layer.gainNode);

    nightAir.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(layer.gainNode);

    flame.start();
    breathLfo.start();
    nightAir.start();

    // Outdoor pine log snaps & dry twig ember crackles across wide stereo
    const snapBurst = this.createShortNoiseBurstBuffer(0.045);
    this.scheduleRecurringEvent(layer, 110, 480, () => {
      if (!this.ctx || !this.isLayerAlive(layer)) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = snapBurst;

      const isWoodSnap = Math.random() < 0.32;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(
        isWoodSnap ? 340 + Math.random() * 260 : 2100 + Math.random() * 2100,
        now
      );
      bp.Q.setValueAtTime(isWoodSnap ? 2.2 : 3.2, now);

      const env = this.ctx.createGain();
      const peak = (isWoodSnap ? 0.095 : 0.045) + Math.random() * 0.055;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.002);
      env.gain.exponentialRampToValueAtTime(0.0001, now + (isWoodSnap ? 0.042 : 0.022));

      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.25);

      src.connect(bp);
      bp.connect(env);
      env.connect(panner);
      panner.connect(layer.gainNode);

      this.disconnectAfterEnded(layer, src, [bp, env, panner]);
      src.start(now);
      src.stop(now + 0.048);
    });

    layer.nodes.push(
      flame, flameFilter, flameGain, breathLfo, breathDepth,
      nightAir, airFilter, airGain
    );
  }

  // --- 23. Glowing Embers (Pop-free radiant coal warmth & soft cinder shimmer) ---
  private startGlowingEmbers(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    // Deep radiant charcoal glow
    const coalBed = ctx.createBufferSource();
    coalBed.buffer = this.createSeamlessStereoBuffer('brown', 12);
    coalBed.loop = true;

    const coalFilter = ctx.createBiquadFilter();
    coalFilter.type = 'lowpass';
    coalFilter.frequency.setValueAtTime(175, ctx.currentTime);
    coalFilter.Q.setValueAtTime(1.1, ctx.currentTime);

    const coalGain = ctx.createGain();
    coalGain.gain.setValueAtTime(0.82, ctx.currentTime);

    const thermalLfo = ctx.createOscillator();
    thermalLfo.frequency.setValueAtTime(0.09, ctx.currentTime);
    const thermalDepth = ctx.createGain();
    thermalDepth.gain.setValueAtTime(0.14, ctx.currentTime);
    thermalLfo.connect(thermalDepth);
    thermalDepth.connect(coalGain.gain);

    // Warm mid-ember air shimmer
    const heatShimmer = ctx.createBufferSource();
    heatShimmer.buffer = this.createSeamlessStereoBuffer('pink', 11);
    heatShimmer.loop = true;

    const shimmerBand = ctx.createBiquadFilter();
    shimmerBand.type = 'bandpass';
    shimmerBand.frequency.setValueAtTime(360, ctx.currentTime);
    shimmerBand.Q.setValueAtTime(1.2, ctx.currentTime);

    const shimmerGain = ctx.createGain();
    shimmerGain.gain.setValueAtTime(0.24, ctx.currentTime);

    coalBed.connect(coalFilter);
    coalFilter.connect(coalGain);
    coalGain.connect(layer.gainNode);

    heatShimmer.connect(shimmerBand);
    shimmerBand.connect(shimmerGain);
    shimmerGain.connect(layer.gainNode);

    coalBed.start();
    thermalLfo.start();
    heatShimmer.start();

    // Very soft, muffled cinder sizzle (no sharp high pops)
    const cinderBurst = this.createShortNoiseBurstBuffer(0.05);
    this.scheduleRecurringEvent(layer, 260, 820, () => {
      this.spawnNoiseDroplet(layer, cinderBurst, 420, 1180, 0.032);
    });

    layer.nodes.push(
      coalBed, coalFilter, coalGain, thermalLfo, thermalDepth,
      heatShimmer, shimmerBand, shimmerGain
    );
  }

  // --- 24. Rainy Cabin Fireplace (Cozy woodstove warmth + muffled window rain) ---
  private startRainyCabinFire(layer: LayerRuntime) {
    if (!this.ctx) return;
    const ctx = this.ctx;

    // Warm indoor woodstove hearth base
    const stove = ctx.createBufferSource();
    stove.buffer = this.createSeamlessStereoBuffer('brown', 11);
    stove.loop = true;

    const stoveFilter = ctx.createBiquadFilter();
    stoveFilter.type = 'lowpass';
    stoveFilter.frequency.setValueAtTime(250, ctx.currentTime);

    const stoveGain = ctx.createGain();
    stoveGain.gain.setValueAtTime(0.56, ctx.currentTime);

    stove.connect(stoveFilter);
    stoveFilter.connect(stoveGain);
    stoveGain.connect(layer.gainNode);
    stove.start();

    // Soft muffled rain pattering outside cabin window
    const rainOutside = ctx.createBufferSource();
    rainOutside.buffer = this.createSeamlessStereoBuffer('pink', 12);
    rainOutside.loop = true;

    const windowGlassFilter = ctx.createBiquadFilter();
    windowGlassFilter.type = 'lowpass';
    windowGlassFilter.frequency.setValueAtTime(1080, ctx.currentTime);
    windowGlassFilter.Q.setValueAtTime(0.65, ctx.currentTime);

    const rainGain = ctx.createGain();
    rainGain.gain.setValueAtTime(0.42, ctx.currentTime);

    const rainPanner = this.createPannerOrPassThrough(0.28);
    rainOutside.connect(windowGlassFilter);
    windowGlassFilter.connect(rainGain);
    rainGain.connect(rainPanner);
    rainPanner.connect(layer.gainNode);
    rainOutside.start();

    // Gentle hearth crackles on the left-center + muted window drops on the right
    const crackleBurst = this.createShortNoiseBurstBuffer(0.035);
    this.scheduleRecurringEvent(layer, 160, 620, () => {
      if (!this.ctx || !this.isLayerAlive(layer)) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = crackleBurst;

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(750 + Math.random() * 1450, now);
      bp.Q.setValueAtTime(2.6, now);

      const env = this.ctx.createGain();
      const peak = 0.045 + Math.random() * 0.05;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.002);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

      const panner = this.createPannerOrPassThrough(-0.35 + (Math.random() - 0.5) * 0.45);
      src.connect(bp);
      bp.connect(env);
      env.connect(panner);
      panner.connect(layer.gainNode);

      this.disconnectAfterEnded(layer, src, [bp, env, panner]);
      src.start(now);
      src.stop(now + 0.034);
    });

    const windowDropBurst = this.createShortNoiseBurstBuffer(0.05);
    this.scheduleRecurringEvent(layer, 240, 680, () => {
      this.spawnNoiseDroplet(layer, windowDropBurst, 820, 1450, 0.038);
    });

    layer.nodes.push(
      stove, stoveFilter, stoveGain,
      rainOutside, windowGlassFilter, rainGain, rainPanner
    );
  }
}

export const sleepAudio = new SleepAudioEngine();
