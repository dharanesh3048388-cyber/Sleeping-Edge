import { describe, expect, test } from 'bun:test';
import { SOUND_PROFILES } from '../../src/utils/audioEngine';

describe('Sleep audio presets', () => {
  test('includes calibrated white noise, pink noise, brown noise, and natural sleep soundscapes', () => {
    const ids = new Set(SOUND_PROFILES.map((p) => p.id));
    expect(ids.size).toBe(SOUND_PROFILES.length);

    for (const requiredId of [
      'white_noise',
      'pink_noise',
      'brown_noise',
      'fan_noise',
      'forest_rain',
      'heavy_rain_tent',
      'rain_skylight',
      'distant_thunder',
      'ocean_shore_waves',
      'deep_ocean',
      'waterfall_cove',
      'woodland_stream',
      'campfire_woods',
      'fireplace_hearth',
      'glowing_embers',
      'rainy_cabin_fire',
      'gentle_rain',
      'studio_campfire',
      'breathing_tide',
      'night_meadow',
      'night_frogs_pond',
      'wind_chimes_bamboo',
      'songbird_dawn',
      'mountain_wind'
    ] as const) {
      expect(ids.has(requiredId)).toBe(true);
    }

    const fanProfile = SOUND_PROFILES.find((p) => p.id === 'fan_noise');
    expect(fanProfile?.category).toBe('Soundscape');
    expect(fanProfile?.audioFile).toBeUndefined();
    expect(fanProfile?.spectrum).toContain('motor harmonics');
    expect(fanProfile?.tagline).toContain('blade rhythm');

    for (const mp3Id of ['gentle_rain', 'studio_campfire', 'breathing_tide'] as const) {
      const profile = SOUND_PROFILES.find((p) => p.id === mp3Id);
      expect(profile?.audioFile).toBeTruthy();
      expect(profile?.loopStart).toBe(1.0);
      expect(profile?.loopEnd).toBe(91.0);
    }

    for (const removedId of ['solar_storm', 'celestial_drone', 'arctic_wind']) {
      expect(ids.has(removedId as never)).toBe(false);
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
