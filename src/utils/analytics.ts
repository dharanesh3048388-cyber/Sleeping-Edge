/**
 * Privacy-safe interaction analytics.
 * Only fixed event names are emitted; never pass calculator values,
 * sleep schedules, caffeine quantities, or result contents.
 * The optional GA4 loader ignores events until the visitor has opted in.
 */
export type SleepingEdgeAnalyticsEvent =
  | 'sleep_calculator_mode_change'
  | 'nap_alarm_copied'
  | 'caffeine_preset_selected'
  | 'sleep_debt_tool_opened'
  | 'sound_play'
  | 'sound_pause'
  | 'sound_selected'
  | 'sound_layer_added'
  | 'sound_layer_removed'
  | 'sound_timer_changed';

export function trackSleepingEdgeEvent(eventName: SleepingEdgeAnalyticsEvent): void {
  if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') return;
  window.dispatchEvent(new CustomEvent('sleepingedge:analytics', {
    detail: { eventName }
  }));
}
