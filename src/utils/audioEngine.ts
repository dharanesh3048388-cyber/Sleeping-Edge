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
  | 'night_frogs_pond';

export interface SoundProfile {
  id: AmbientSoundType;
  name: string;
  tagline: string;
  category: 'Color Noise' | 'Soundscape' | 'Tonal Audio';
  recommendedFor: string;
  spectrum: string;
}

export const SOUND_PROFILES: SoundProfile[] = [
  // --- Natural & Atmospheric Soundscapes ---
  {
    id: 'forest_rain',
    name: 'Rain on Forest Leaves',
    tagline: 'Lush stereo rainfall over woodland canopy & leaf drips',
    category: 'Soundscape',
    recommendedFor: 'A warm, velvety rainfall texture softened by forest foliage with gentle water-drop accents.',
    spectrum: 'Warm canopy wash & soft water drops'
  },
  {
    id: 'heavy_rain_tent',
    name: 'Rain on Canvas Tent',
    tagline: 'Cozy sheltered rainfall pattering on warm canvas',
    category: 'Soundscape',
    recommendedFor: 'A close, enveloping shelter sound with warm mid-bass rain patter and muted highs.',
    spectrum: 'Sheltered canvas body (220 Hz–2.4 kHz)'
  },
  {
    id: 'rain_skylight',
    name: 'Midnight Rain on Glass',
    tagline: 'Organic rain wash & delicate skylight droplets',
    category: 'Soundscape',
    recommendedFor: 'A rain-like texture blending warm room resonance with crisp glass-tapping rain drops.',
    spectrum: 'Stereo rain wash & glass drops'
  },
  {
    id: 'distant_thunder',
    name: 'Gentle Rain & Distant Thunder',
    tagline: 'Sheltering stereo rain with low rolling sky thunder',
    category: 'Soundscape',
    recommendedFor: 'Steady soft rainfall paired with muted, echoing low-frequency thunder rolls in the distance.',
    spectrum: 'Sub-bass thunder echo (35–110 Hz) & rain'
  },
  {
    id: 'ocean_shore_waves',
    name: 'Coastal Shoreline Surf',
    tagline: 'Rhythmic breaking surf waves & receding shore foam',
    category: 'Soundscape',
    recommendedFor: 'Slow, cyclic coastal waves building toward a soft crest and dissolving smoothly across the shore.',
    spectrum: 'Cyclic surf crest & foam retreat'
  },
  {
    id: 'deep_ocean',
    name: 'Deep Ocean',
    tagline: 'Subsurface tidal swell & warm abyssal wash',
    category: 'Soundscape',
    recommendedFor: 'A deep, submerged tidal texture for listeners who prefer very low-frequency water sound.',
    spectrum: 'Tidal stereo swell (45–520 Hz)'
  },
  {
    id: 'waterfall_cove',
    name: 'Misty Woodland Waterfall',
    tagline: 'Dense, steady cascade with deep canyon basin rumble',
    category: 'Soundscape',
    recommendedFor: 'A full, uninterrupted water wall that smoothly masks sudden room or traffic noises.',
    spectrum: 'Full cascade body (90 Hz–3.0 kHz)'
  },
  {
    id: 'woodland_stream',
    name: 'Babbling Woodland Stream',
    tagline: 'Clear mountain brook flowing over smooth stones',
    category: 'Soundscape',
    recommendedFor: 'A lively yet gentle creek bed with bubbling river eddies and natural water plinks.',
    spectrum: 'Bubbling eddies & stone water drops'
  },
  {
    id: 'campfire_woods',
    name: 'Night Campfire',
    tagline: 'Open-air pine flame flutter & crisp outdoor wood crackles',
    category: 'Soundscape',
    recommendedFor: 'Outdoor evening campfire warmth with gentle flame breath, dry pine snaps, and soft night air.',
    spectrum: 'Open flame flutter & pine wood snaps'
  },
  {
    id: 'fireplace_hearth',
    name: 'Warm Crackling Hearth',
    tagline: 'Low chimney draft glow & organic indoor timber crackles',
    category: 'Soundscape',
    recommendedFor: 'Cozy indoor stone-hearth warmth combining deep draft resonance with natural two-stage wood pops.',
    spectrum: 'Chimney draft warmth & timber crackles'
  },
  {
    id: 'glowing_embers',
    name: 'Glowing Embers',
    tagline: 'Pop-free radiant coal bed warmth & quiet cinder shimmer',
    category: 'Soundscape',
    recommendedFor: 'Ultra-gentle fireside warmth with deep glowing coals and subtle ash sizzle, free of sharp snaps.',
    spectrum: 'Smooth coal bed glow (45–420 Hz)'
  },
  {
    id: 'rainy_cabin_fire',
    name: 'Rainy Cabin Fireplace',
    tagline: 'Warm woodstove crackles layered with soft window rain',
    category: 'Soundscape',
    recommendedFor: 'Sheltered wooden cabin atmosphere pairing a steady hearth fire with muted rain outside the glass.',
    spectrum: 'Warm fire crackle & muffled rain'
  },
  {
    id: 'night_meadow',
    name: 'Warm Night Meadow',
    tagline: 'Still summer evening air & soft distant crickets',
    category: 'Soundscape',
    recommendedFor: 'A quiet open-air twilight stillness accented by gentle, faraway nocturnal cricket trills.',
    spectrum: 'Calm night air & distant cricket shimmer'
  },
  {
    id: 'night_frogs_pond',
    name: 'Quiet Lakeside Night',
    tagline: 'Soft shoreline water laps & distant evening pond chorus',
    category: 'Soundscape',
    recommendedFor: 'Calm waterside lapping paired with low, muted nocturnal pond ambiance across stereo.',
    spectrum: 'Gentle shore laps & warm pond chorus'
  },
  {
    id: 'wind_chimes_bamboo',
    name: 'Breeze & Bamboo Chimes',
    tagline: 'Soft garden air & sparse warm wooden pentatonic tones',
    category: 'Soundscape',
    recommendedFor: 'Quiet garden breeze occasionally stirring soft, hollow bamboo chimes with gentle decay.',
    spectrum: 'Soft breeze & warm wooden overtones'
  },
  {
    id: 'songbird_dawn',
    name: 'Morning Drizzle & Birds',
    tagline: 'Light misty rain with soft, distant morning birdsong',
    category: 'Soundscape',
    recommendedFor: 'Gentle light rain accompanied by soft, far-off songbird calls echoing gently across a valley.',
    spectrum: 'Light drizzle & muted valley birdsong'
  },
  {
    id: 'mountain_wind',
    name: 'Mountain Wind',
    tagline: 'High-altitude pine & alpine pass stereo breeze',
    category: 'Soundscape',
    recommendedFor: 'An airy, wind-like texture for listeners who enjoy atmospheric sound.',
    spectrum: 'Dual-pole stereo resonant sweep'
  },

  // --- Calibrated Colour Noise & Tonal Audio ---
  {
    id: 'pink_noise',
    name: 'Pure Pink Noise',
    tagline: 'Studio-calibrated stereo 1/f equal energy per octave',
    category: 'Color Noise',
    recommendedFor: 'A softer, lower-frequency-weighted stereo noise texture; personal preference varies.',
    spectrum: 'Velvet stereo warmth (-3dB/oct)'
  },
  {
    id: 'white_noise',
    name: 'Pure White Noise',
    tagline: 'Smooth stereo full-spectrum acoustic shield',
    category: 'Color Noise',
    recommendedFor: 'Broad-spectrum sound shaped to reduce harsh sibilance; may mask steady background noise.',
    spectrum: 'Silk-smoothed stereo spectrum'
  },
  {
    id: 'brown_noise',
    name: 'Deep Brown Noise',
    tagline: 'Studio stereo 1/f² low-frequency acoustic warmth',
    category: 'Color Noise',
    recommendedFor: 'A bass-heavy stereo noise texture; choose it only if you find the sound comfortable.',
    spectrum: 'Warm deep stereo rumble (-6dB/oct)'
  },
  {
    id: 'binaural_delta',
    name: 'Binaural Delta (2.5 Hz)',
    tagline: '108 Hz + 110.5 Hz carrier sine waves',
    category: 'Tonal Audio',
    recommendedFor: 'A two-tone listening experiment; it is not proven to induce a particular sleep stage.',
    spectrum: 'Sub-harmonic stereo carrier'
  }
];

class SleepAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private limiter: DynamicsCompressorNode | null = null;
  private isRunning: boolean = false;
  private currentSound: AmbientSoundType = 'mountain_wind';
  private stopTimerId: number | null = null;
  private activeNodes: AudioNode[] = [];
  private activeIntervals: number[] = [];
  private activeTimeouts: number[] = [];
  private playbackSessionId: number = 0;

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
      this.ctx.resume();
    }
  }

  public setVolume(volume: number) {
    if (this.masterGain && this.ctx) {
      const clamped = Math.max(0, Math.min(1, volume));
      this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.08);
    }
  }

  public play(type: AmbientSoundType, volume: number = 0.35) {
    this.stop();
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    this.playbackSessionId += 1;
    const sessionId = this.playbackSessionId;
    this.currentSound = type;
    this.isRunning = true;

    // Gentle fade-in ramp so playback never startles at bedtime
    const clamped = Math.max(0, Math.min(1, volume));
    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.14);

    switch (type) {
      case 'mountain_wind':
        this.startMountainWind();
        break;
      case 'deep_ocean':
        this.startDeepOcean();
        break;
      case 'ocean_shore_waves':
        this.startOceanShoreWaves();
        break;
      case 'waterfall_cove':
        this.startWaterfallCove();
        break;
      case 'heavy_rain_tent':
        this.startHeavyRainTent(sessionId);
        break;
      case 'wind_chimes_bamboo':
        this.startWindChimesBamboo(sessionId);
        break;
      case 'songbird_dawn':
        this.startSongbirdDawn(sessionId);
        break;
      case 'night_frogs_pond':
        this.startNightFrogsPond(sessionId);
        break;
      case 'pink_noise':
        this.startPinkNoise();
        break;
      case 'brown_noise':
        this.startBrownNoise();
        break;
      case 'white_noise':
        this.startWhiteNoise();
        break;
      case 'binaural_delta':
        this.startBinauralDelta();
        break;
      case 'rain_skylight':
        this.startRainSkylight(sessionId);
        break;
      case 'forest_rain':
        this.startForestRain(sessionId);
        break;
      case 'woodland_stream':
        this.startWoodlandStream(sessionId);
        break;
      case 'distant_thunder':
        this.startDistantThunder(sessionId);
        break;
      case 'night_meadow':
        this.startNightMeadow(sessionId);
        break;
      case 'fireplace_hearth':
        this.startFireplaceHearth(sessionId);
        break;
      case 'campfire_woods':
        this.startCampfireWoods(sessionId);
        break;
      case 'glowing_embers':
        this.startGlowingEmbers(sessionId);
        break;
      case 'rainy_cabin_fire':
        this.startRainyCabinFire(sessionId);
        break;
    }
  }

  public stop() {
    this.playbackSessionId += 1;

    if (this.stopTimerId) {
      window.clearTimeout(this.stopTimerId);
      this.stopTimerId = null;
    }

    this.activeIntervals.forEach((id) => window.clearInterval(id));
    this.activeIntervals = [];

    this.activeTimeouts.forEach((id) => window.clearTimeout(id));
    this.activeTimeouts = [];

    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // Safe disconnection cleanup
      }
    });

    this.activeNodes = [];
    this.isRunning = false;
  }

  public setAutoOff(minutes: number) {
    if (this.stopTimerId) {
      window.clearTimeout(this.stopTimerId);
      this.stopTimerId = null;
    }
    if (minutes > 0) {
      this.stopTimerId = window.setTimeout(() => {
        this.stop();
      }, minutes * 60 * 1000);
    }
  }

  public getState() {
    return {
      isPlaying: this.isRunning,
      currentSound: this.currentSound
    };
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
   * Tracks only pending timers. Fired timers are removed immediately so a long
   * listening session cannot grow the cleanup list without bound.
   */
  private scheduleTrackedTimeout(callback: () => void, delayMs: number): number {
    let timeoutId = 0;
    timeoutId = window.setTimeout(() => {
      this.activeTimeouts = this.activeTimeouts.filter((id) => id !== timeoutId);
      callback();
    }, delayMs);
    this.activeTimeouts.push(timeoutId);
    return timeoutId;
  }

  /**
   * One-shot Web Audio nodes must be disconnected after playback. They are
   * created repeatedly by natural soundscapes and otherwise remain connected
   * to the destination graph after their source has ended.
   */
  private disconnectAfterEnded(source: AudioScheduledSourceNode, nodes: AudioNode[] = []) {
    // Register one-shot nodes with stop() too, so switching/stopping a preset
    // immediately silences any transient event that is still in progress.
    this.activeNodes.push(source, ...nodes);

    source.addEventListener('ended', () => {
      this.activeNodes = this.activeNodes.filter(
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
    sessionId: number,
    minDelayMs: number,
    maxDelayMs: number,
    fn: () => void
  ) {
    const scheduleNext = () => {
      if (!this.isRunning || sessionId !== this.playbackSessionId) return;
      const delay = minDelayMs + Math.random() * (maxDelayMs - minDelayMs);
      this.scheduleTrackedTimeout(() => {
        if (!this.isRunning || !this.ctx || !this.masterGain || sessionId !== this.playbackSessionId) return;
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
    dropBuffer: AudioBuffer,
    minFreq: number,
    maxFreq: number,
    peakGain: number
  ) {
    if (!this.ctx || !this.masterGain) return;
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
    panner.connect(this.masterGain);

    this.disconnectAfterEnded(src, [bp, env, panner]);
    src.start(now);
    src.stop(now + 0.06);
  }

  /**
   * Physical acoustic water-drop plink: rising sine sweep caused by air bubble resonance.
   * Gives water scenes an unmistakable liquid realism distinct from noise beds.
   */
  private spawnLiquidPlink(startHz: number, endHz: number, peakGain: number) {
    if (!this.ctx || !this.masterGain) return;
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
    panner.connect(this.masterGain);

    this.disconnectAfterEnded(osc, [env, panner]);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  // --- 1. Mountain Wind (Stereo alpine pass breeze with dual spatial resonant filters) ---
  private startMountainWind() {
    if (!this.ctx || !this.masterGain) return;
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
    merger.connect(this.masterGain);

    noiseSource.start();
    lfo1.start();
    lfo2.start();

    this.activeNodes.push(noiseSource, gorgeFilter, ridgeFilter, lfo1, lfo2, lfoGain1, lfoGain2, merger);
  }

  // --- 2. Deep Ocean (Submerged tidal swell & warm abyssal wash) ---
  private startDeepOcean() {
    if (!this.ctx || !this.masterGain) return;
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

    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(46.0, ctx.currentTime);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.05, ctx.currentTime);

    bodySource.connect(oceanFilter);
    oceanFilter.connect(swellGain);
    swellGain.connect(this.masterGain);

    subOsc.connect(subGain);
    subGain.connect(this.masterGain);

    bodySource.start();
    swellLfo.start();
    subOsc.start();

    this.activeNodes.push(bodySource, oceanFilter, swellGain, swellLfo, swellLfoGain, subOsc, subGain);
  }

  // --- 3. Coastal Shoreline Surf (Asymmetric breaking surf waves & receding sand foam) ---
  private startOceanShoreWaves() {
    if (!this.ctx || !this.masterGain) return;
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
    surfGain.connect(this.masterGain);

    foamSource.connect(foamFilter);
    foamFilter.connect(foamGain);
    foamGain.connect(this.masterGain);

    surfBody.start();
    foamSource.start();
    waveLfo.start();

    this.activeNodes.push(
      surfBody, surfFilter, surfGain,
      foamSource, foamFilter, foamGain,
      waveLfo, bodyDepth, foamDepth, filterSweep
    );
  }

  // --- 4. Misty Woodland Waterfall (Full, uninterrupted dense cascade) ---
  private startWaterfallCove() {
    if (!this.ctx || !this.masterGain) return;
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
    basinGain.connect(this.masterGain);

    cascade.connect(cascadeBand);
    cascadeBand.connect(cascadeGain);
    cascadeGain.connect(this.masterGain);

    mist.connect(mistFilter);
    mistFilter.connect(mistGain);
    mistGain.connect(this.masterGain);

    basin.start();
    cascade.start();
    mist.start();

    this.activeNodes.push(
      basin, basinFilter, basinGain,
      cascade, cascadeBand, cascadeGain,
      mist, mistFilter, mistGain
    );
  }


  // --- 6. Pure Pink Noise ---
  private startPinkNoise() {
    if (!this.ctx || !this.masterGain) return;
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
    silkLowpass.connect(this.masterGain);
    source.start();

    this.activeNodes.push(source, subCut, silkLowpass);
  }

  // --- 7. Deep Brown Noise ---
  private startBrownNoise() {
    if (!this.ctx || !this.masterGain) return;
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
    warmFilter.connect(this.masterGain);
    source.start();

    this.activeNodes.push(source, subGuard, warmFilter);
  }

  // --- 8. Pure White Noise ---
  private startWhiteNoise() {
    if (!this.ctx || !this.masterGain) return;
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
    topCut.connect(this.masterGain);
    source.start();

    this.activeNodes.push(source, subCut, airShelf, topCut);
  }

  // --- 10. Binaural Delta ---
  private startBinauralDelta() {
    if (!this.ctx || !this.masterGain) return;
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

    merger.connect(this.masterGain);

    oscLeft.start();
    oscRight.start();

    this.activeNodes.push(oscLeft, oscRight, gainL, gainR, merger);
  }

  // --- 12. Midnight Rain on Glass ---
  private startRainSkylight(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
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
    washGain.connect(this.masterGain);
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
    roofGain.connect(this.masterGain);
    roof.start();

    const dropBurst = this.createShortNoiseBurstBuffer(0.06);
    this.scheduleRecurringEvent(sessionId, 75, 230, () => {
      this.spawnNoiseDroplet(dropBurst, 1150, 2900, 0.085);
      if (Math.random() < 0.35) {
        const startHz = 950 + Math.random() * 550;
        this.spawnLiquidPlink(startHz, startHz * 1.45, 0.015);
      }
    });

    this.activeNodes.push(wash, bodyFilter, washGain, roof, roofFilter, roofGain);
  }

  // --- 13. Rain on Canvas Tent (Cozy warm drum-roof resonance & dense patter) ---
  private startHeavyRainTent(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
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

    drumRoof.connect(tentResonance);
    tentResonance.connect(drumGain);
    drumGain.connect(this.masterGain);

    outerWash.connect(outerFilter);
    outerFilter.connect(outerGain);
    outerGain.connect(this.masterGain);

    drumRoof.start();
    outerWash.start();

    const tentDrop = this.createShortNoiseBurstBuffer(0.05);
    this.scheduleRecurringEvent(sessionId, 45, 130, () => {
      // Muted thump patter across tent fabric
      this.spawnNoiseDroplet(tentDrop, 340, 880, 0.095);
    });

    this.activeNodes.push(drumRoof, tentResonance, drumGain, outerWash, outerFilter, outerGain);
  }

  // --- 14. Rain on Forest Leaves ---
  private startForestRain(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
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

    canopy.connect(foliageTone);
    foliageTone.connect(canopyGain);
    canopyGain.connect(this.masterGain);
    canopy.start();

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
    earthGain.connect(this.masterGain);
    earthBed.start();

    const leafDropBurst = this.createShortNoiseBurstBuffer(0.065);
    this.scheduleRecurringEvent(sessionId, 130, 380, () => {
      this.spawnNoiseDroplet(leafDropBurst, 620, 1480, 0.065);
      if (Math.random() < 0.45) {
        const startHz = 520 + Math.random() * 420;
        this.spawnLiquidPlink(startHz, startHz * 1.6, 0.018);
      }
    });

    this.activeNodes.push(canopy, foliageTone, canopyGain, earthBed, earthFilter, earthGain);
  }

  // --- 15. Babbling Woodland Stream (Continuous creek eddies + liquid stone drops) ---
  private startWoodlandStream(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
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
    bedGain.connect(this.masterGain);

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
      panner.connect(this.masterGain!);

      lfo.start();
      this.activeNodes.push(bp, lfo, lfoGain, g, panner);
    });

    waterSource.start();

    this.scheduleRecurringEvent(sessionId, 180, 540, () => {
      const startHz = 460 + Math.random() * 520;
      this.spawnLiquidPlink(startHz, startHz * 1.65, 0.022);
    });

    this.activeNodes.push(waterSource, bedFilter, bedGain);
  }

  // --- 16. Gentle Rain & Distant Thunder ---
  private startDistantThunder(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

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
    rainGain.connect(this.masterGain);
    rain.start();

    const thunderBuffer = this.createSeamlessStereoBuffer('brown', 7);

    const triggerThunder = () => {
      if (!this.isRunning || !this.ctx || !this.masterGain || sessionId !== this.playbackSessionId) return;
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
      panner.connect(this.masterGain);

      this.disconnectAfterEnded(src, [lp, env, panner]);
      src.start(now);
      src.stop(now + 6.6);
    };

    this.scheduleTrackedTimeout(() => {
      if (!this.isRunning || sessionId !== this.playbackSessionId) return;
      triggerThunder();
      this.scheduleRecurringEvent(sessionId, 13000, 22000, triggerThunder);
    }, 2200);

    this.activeNodes.push(rain, rainFilter, rainGain);
  }

  // --- 17. Warm Night Meadow (Quiet evening stillness & soft nocturnal cricket trills) ---
  private startNightMeadow(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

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
    breezeGain.connect(this.masterGain);
    breeze.start();

    const triggerChirpCluster = () => {
      if (!this.isRunning || !this.ctx || !this.masterGain || sessionId !== this.playbackSessionId) return;
      const now = this.ctx.currentTime;
      const baseFreq = 3250 + Math.random() * 550;
      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.4);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(4200, now);

      panner.connect(this.masterGain);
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
        osc.start(start);
        osc.stop(start + 0.052);
      }
    };

    triggerChirpCluster();
    this.scheduleRecurringEvent(sessionId, 800, 1900, triggerChirpCluster);

    this.activeNodes.push(breeze, breezeFilter, breezeGain);
  }

  // --- 18. Quiet Lakeside Night (Soft shore laps + distant evening pond chorus) ---
  private startNightFrogsPond(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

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
    waterGain.connect(this.masterGain);
    water.start();
    lapLfo.start();

    // Distant warm resonant pond ribbit / purr pair
    const triggerPondCall = () => {
      if (!this.isRunning || !this.ctx || !this.masterGain || sessionId !== this.playbackSessionId) return;
      const now = this.ctx.currentTime;
      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.4);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(750, now);
      panner.connect(this.masterGain);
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
        osc.start(start);
        osc.stop(start + 0.12);
      }
    };

    this.scheduleTrackedTimeout(() => {
      if (!this.isRunning || sessionId !== this.playbackSessionId) return;
      triggerPondCall();
      this.scheduleRecurringEvent(sessionId, 1600, 3800, triggerPondCall);
    }, 900);

    this.activeNodes.push(water, waterFilter, waterGain, lapLfo, lapDepth);
  }

  // --- 19. Breeze & Bamboo Chimes (Soft air + hollow pentatonic wooden chime notes) ---
  private startWindChimesBamboo(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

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
    airGain.connect(this.masterGain);
    air.start();

    // Warm D-minor pentatonic low-octave bamboo pitches (gentle, non-jarring)
    const pentatonicHz = [220.0, 261.63, 293.66, 329.63, 392.0, 440.0];

    const triggerChime = () => {
      if (!this.isRunning || !this.ctx || !this.masterGain || sessionId !== this.playbackSessionId) return;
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
      panner.connect(this.masterGain);

      fund.connect(fundEnv);
      overtone.connect(overEnv);
      fundEnv.connect(panner);
      overEnv.connect(panner);

      fund.start(now);
      overtone.start(now);
      fund.stop(now + 2.7);
      overtone.stop(now + 0.9);
    };

    this.scheduleTrackedTimeout(() => {
      if (!this.isRunning || sessionId !== this.playbackSessionId) return;
      triggerChime();
      this.scheduleRecurringEvent(sessionId, 2600, 5600, triggerChime);
    }, 600);

    this.activeNodes.push(air, airFilter, airGain);
  }

  // --- 20. Morning Drizzle & Birds (Gentle rain + muted distant valley songbird whistles) ---
  private startSongbirdDawn(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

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
    drizzleGain.connect(this.masterGain);
    drizzle.start();

    const triggerBirdPhrase = () => {
      if (!this.isRunning || !this.ctx || !this.masterGain || sessionId !== this.playbackSessionId) return;
      const now = this.ctx.currentTime;
      const panner = this.createPannerOrPassThrough((Math.random() - 0.5) * 1.3);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2700, now);
      panner.connect(this.masterGain);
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
        osc.start(start);
        osc.stop(start + 0.18);
      }
    };

    this.scheduleTrackedTimeout(() => {
      if (!this.isRunning || sessionId !== this.playbackSessionId) return;
      triggerBirdPhrase();
      this.scheduleRecurringEvent(sessionId, 3200, 6500, triggerBirdPhrase);
    }, 800);

    this.activeNodes.push(drizzle, drizzleFilter, drizzleGain);
  }

  // --- 21. Warm Crackling Hearth (Ember air glow + two-stage wood crackles) ---
  private startFireplaceHearth(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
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
    draftGain.connect(this.masterGain);
    draft.start();
    flickerLfo.start();

    const crackleBurst = this.createShortNoiseBurstBuffer(0.035);
    this.scheduleRecurringEvent(sessionId, 95, 440, () => {
      if (!this.ctx || !this.masterGain) return;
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
      panner.connect(this.masterGain);

      this.disconnectAfterEnded(src, [bp, env, panner]);
      src.start(now);
      src.stop(now + 0.036);
    });

    this.activeNodes.push(draft, warmthFilter, draftGain, flickerLfo, flickerGain);
  }

  // --- 22. Night Campfire (Open-air flame flutter + pine snaps + soft woods breeze) ---
  private startCampfireWoods(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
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
    flameGain.connect(this.masterGain);

    nightAir.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(this.masterGain);

    flame.start();
    breathLfo.start();
    nightAir.start();

    // Outdoor pine log snaps & dry twig ember crackles across wide stereo
    const snapBurst = this.createShortNoiseBurstBuffer(0.045);
    this.scheduleRecurringEvent(sessionId, 110, 480, () => {
      if (!this.ctx || !this.masterGain) return;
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
      panner.connect(this.masterGain);

      this.disconnectAfterEnded(src, [bp, env, panner]);
      src.start(now);
      src.stop(now + 0.048);
    });

    this.activeNodes.push(
      flame, flameFilter, flameGain, breathLfo, breathDepth,
      nightAir, airFilter, airGain
    );
  }

  // --- 23. Glowing Embers (Pop-free radiant coal warmth & soft cinder shimmer) ---
  private startGlowingEmbers(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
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
    coalGain.connect(this.masterGain);

    heatShimmer.connect(shimmerBand);
    shimmerBand.connect(shimmerGain);
    shimmerGain.connect(this.masterGain);

    coalBed.start();
    thermalLfo.start();
    heatShimmer.start();

    // Very soft, muffled cinder sizzle (no sharp high pops)
    const cinderBurst = this.createShortNoiseBurstBuffer(0.05);
    this.scheduleRecurringEvent(sessionId, 260, 820, () => {
      this.spawnNoiseDroplet(cinderBurst, 420, 1180, 0.032);
    });

    this.activeNodes.push(
      coalBed, coalFilter, coalGain, thermalLfo, thermalDepth,
      heatShimmer, shimmerBand, shimmerGain
    );
  }

  // --- 24. Rainy Cabin Fireplace (Cozy woodstove warmth + muffled window rain) ---
  private startRainyCabinFire(sessionId: number) {
    if (!this.ctx || !this.masterGain) return;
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
    stoveGain.connect(this.masterGain);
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
    rainPanner.connect(this.masterGain);
    rainOutside.start();

    // Gentle hearth crackles on the left-center + muted window drops on the right
    const crackleBurst = this.createShortNoiseBurstBuffer(0.035);
    this.scheduleRecurringEvent(sessionId, 160, 620, () => {
      if (!this.ctx || !this.masterGain) return;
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
      panner.connect(this.masterGain);

      this.disconnectAfterEnded(src, [bp, env, panner]);
      src.start(now);
      src.stop(now + 0.034);
    });

    const windowDropBurst = this.createShortNoiseBurstBuffer(0.05);
    this.scheduleRecurringEvent(sessionId, 240, 680, () => {
      this.spawnNoiseDroplet(windowDropBurst, 820, 1450, 0.038);
    });

    this.activeNodes.push(
      stove, stoveFilter, stoveGain,
      rainOutside, windowGlassFilter, rainGain, rainPanner
    );
  }
}

export const sleepAudio = new SleepAudioEngine();
