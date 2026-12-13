import { describe, expect, test } from 'bun:test';
import { SOUND_PROFILES, RETIRED_SOUND_ALIASES } from '../../src/utils/audioEngine';

describe('Sleep audio presets', () => {
  test('includes calibrated white noise, pink noise, brown noise, and natural sleep soundscapes', () => {
    const ids = new Set(SOUND_PROFILES.map((p) => p.id));
    expect(ids.size).toBe(SOUND_PROFILES.length);

    // The curated library: thirteen sounds spanning the spectrum rather than
    // several variants of the same texture. Retired sounds must stay retired,
    // so both directions are asserted.
    const expected = [
      'white_noise',
      'pink_noise',
      'brown_noise',
      'fan_noise',
      'gentle_rain',
      'heavy_rain_tent',
      'distant_thunder',
      'ocean_shore_waves',
      'deep_ocean',
      'woodland_stream',
      'studio_campfire',
      'night_meadow',
      'mountain_wind',
      'green_noise',
      'blue_noise',
      'blizzard_wind',
      'rainforest_canopy'
    ] as const;

    for (const requiredId of expected) {
      expect(ids.has(requiredId)).toBe(true);
    }
    expect(SOUND_PROFILES.length).toBe(expected.length);

    for (const retiredId of [
      'forest_rain',
      'rain_skylight',
      'rainy_cabin_fire',
      'waterfall_cove',
      'campfire_woods',
      'fireplace_hearth',
      'glowing_embers',
      'night_frogs_pond',
      'wind_chimes_bamboo',
      'songbird_dawn',
      'binaural_delta',
      'breathing_tide'
    ]) {
      expect(ids.has(retiredId as never)).toBe(false);
      // and every retired id must still resolve, so old links keep working
      expect(RETIRED_SOUND_ALIASES[retiredId]).toBeDefined();
      expect(ids.has(RETIRED_SOUND_ALIASES[retiredId])).toBe(true);
    }

    const fanProfile = SOUND_PROFILES.find((p) => p.id === 'fan_noise');
    expect(fanProfile?.category).toBe('Soundscape');
    expect(fanProfile?.audioFile).toBeUndefined();
    expect(fanProfile?.spectrum).toContain('motor harmonics');
    expect(fanProfile?.tagline).toContain('blade rhythm');
    // The sweep is what distinguishes this from plain filtered noise.
    expect(fanProfile?.tagline).toContain('Oscillating');
    expect(fanProfile?.spectrum).toContain('sweeping');

    // Every sound is generated in the browser, so no profile may declare an
    // audio file. A file would be downloadable and would add weight back to a
    // build that dropped from 6.3MB to 1.1MB when the last three mp3s went.
    for (const profile of SOUND_PROFILES) {
      expect(profile.audioFile, `${profile.id} must not reference an audio file`).toBeUndefined();
      expect(profile.loopStart, `${profile.id} must not declare loop points`).toBeUndefined();
      expect(profile.loopEnd, `${profile.id} must not declare loop points`).toBeUndefined();
    }

    for (const removedId of ['solar_storm', 'celestial_drone', 'arctic_wind']) {
      expect(ids.has(removedId as never)).toBe(false);
    }
  });

  test('retired-sound aliases cannot resolve to inherited object members', () => {
    // A plain object literal answers RETIRED_SOUND_ALIASES['constructor'] with a
    // function, so ?sound=constructor handed a function to code expecting a
    // sound id. The table has a null prototype to make that impossible.
    for (const inherited of [
      'constructor',
      '__proto__',
      'toString',
      'hasOwnProperty',
      'valueOf',
      'isPrototypeOf',
      'propertyIsEnumerable'
    ]) {
      const resolved = (RETIRED_SOUND_ALIASES as Record<string, unknown>)[inherited];
      expect(resolved, `${inherited} must not resolve`).toBeUndefined();
    }

    // The real aliases still work, and none points at a sound that was removed.
    const liveIds = new Set(SOUND_PROFILES.map((profile) => profile.id));
    expect(Object.keys(RETIRED_SOUND_ALIASES).length).toBeGreaterThan(0);
    for (const [retired, target] of Object.entries(RETIRED_SOUND_ALIASES)) {
      expect(liveIds.has(target), `${retired} points at missing ${target}`).toBe(true);
      expect(liveIds.has(retired as never), `${retired} is retired, not live`).toBe(false);
    }
  });

  test('never marks any sound preset as premium or pro', () => {
    for (const profile of SOUND_PROFILES) {
      const combined = `${profile.id} ${profile.name} ${profile.tagline} ${profile.recommendedFor} ${profile.spectrum}`.toLowerCase();
      expect(combined).not.toContain('premium');
      expect(combined).not.toMatch(/\bpro\b/);
    }
  });
});
