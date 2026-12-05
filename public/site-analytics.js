/* Optional SleepingEdge GA4 integration.
 * Google Analytics is not loaded until a visitor actively accepts.
 * Fixed-name product interaction events may also be sent after opt-in.
 * No calculator values, sleep schedules, caffeine inputs or result contents
 * are read or sent. Advertising measurement remains disabled.
 */
(() => {
  'use strict';

  const measurementId = window.SLEEPINGEDGE_GA4_ID;
  if (typeof measurementId !== 'string' || !/^G-[A-Z0-9]+$/.test(measurementId)) return;

  // Run once per page. Loading this script twice would append a second banner
  // with the same element id, so later includes are ignored.
  if (window.__sleepingEdgeAnalyticsReady) return;
  window.__sleepingEdgeAnalyticsReady = true;

  const consentKey = 'sleepingedge_analytics_consent_v1';
  const script = document.currentScript;
  const rootPath = script?.src ? new URL('.', script.src).pathname : '/';
  const privacyLink = Array.from(document.querySelectorAll('a')).find((link) =>
    link.textContent.trim().toLowerCase() === 'privacy'
  );
  const privacyUrl = privacyLink?.href || rootPath + 'privacy/';

  let loaded = false;
  let banner = null;

  function getChoice() {
    try {
      const value = localStorage.getItem(consentKey);
      return value === 'accepted' || value === 'rejected' ? value : null;
    } catch {
      return null;
    }
  }

  function saveChoice(value) {
    try {
      localStorage.setItem(consentKey, value);
    } catch {
      // Continue for this page view even when browser storage is disabled.
    }
  }

  function updateGoogleConsent(value) {
    if (typeof window.gtag !== 'function') return;
    const state = value === 'accepted' ? 'granted' : 'denied';
    window.gtag('consent', 'update', {
      analytics_storage: state,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
  }

  function loadAnalyticsAfterConsent() {
    if (loaded) {
      updateGoogleConsent('accepted');
      return;
    }
    loaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() {
      window.dataLayer.push(arguments);
    };

    // Basic consent mode: Google tags are not downloaded before opt-in.
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
    tag.onerror = () => {
      loaded = false;
    };
    document.head.appendChild(tag);
  }

  let themeWatcher = null;

  function removeBanner() {
    if (themeWatcher) {
      themeWatcher.disconnect();
      themeWatcher = null;
    }
    if (banner) {
      banner.remove();
      banner = null;
    }
  }

  // The 19 static pages pin color-scheme:dark in site-info.css and have no
  // toggle, so the banner stays dark there. The home page is rendered by the
  // app, which flips a .dark class on <html>, and the banner used to ignore it
  // entirely: a hard-coded dark panel sat over the light theme.
  function isDarkTheme() {
    const root = document.documentElement;
    if (root.classList.contains('dark')) return true;
    try {
      const scheme = window.getComputedStyle(root).colorScheme || '';
      return scheme.indexOf('dark') !== -1 && scheme.indexOf('light') === -1;
    } catch (error) {
      return true;
    }
  }

  // Both palettes clear WCAG AA against their own surface.
  const PALETTES = {
    dark: {
      surface: '#101827', text: '#f8fafc', muted: '#d1d5db', link: '#a7f3d0',
      edge: 'rgba(148,163,184,.45)', control: '#64748b', accept: '#065f46',
      reject: '#1e293b', onAccent: '#fff', quiet: '#e2e8f0',
      shadow: '0 16px 48px rgba(0,0,0,.35)'
    },
    light: {
      surface: '#ffffff', text: '#0f172a', muted: '#334155', link: '#0369a1',
      edge: 'rgba(15,23,42,.18)', control: '#94a3b8', accept: '#047857',
      reject: '#1e293b', onAccent: '#fff', quiet: '#334155',
      shadow: '0 16px 48px rgba(2,12,27,.18)'
    }
  };

  function applyChoice(choice) {
    saveChoice(choice);
    if (choice === 'accepted') {
      loadAnalyticsAfterConsent();
    } else if (loaded) {
      updateGoogleConsent('rejected');
    }
    removeBanner();
  }

  function paintButton(button, primary, palette) {
    button.style.cssText = [
      'min-height:40px',
      'padding:9px 14px',
      'border-radius:10px',
      'border:1px solid ' + palette.control,
      'background:' + (primary ? palette.accept : palette.reject),
      'color:' + palette.onAccent,
      'font:600 13px system-ui,sans-serif',
      'cursor:pointer'
    ].join(';');
  }

  function makeButton(label, choice, primary) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.dataset.primary = primary ? '1' : '';
    button.addEventListener('click', () => applyChoice(choice));
    return button;
  }

  function openPreferences() {
    removeBanner();

    banner = document.createElement('section');
    banner.id = 'sleepingedge-analytics-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'false');
    banner.setAttribute('aria-labelledby', 'sleepingedge-consent-title');
    const heading = document.createElement('strong');
    heading.id = 'sleepingedge-consent-title';
    heading.textContent = 'Your privacy choices';
    heading.style.cssText = 'display:block;font-size:15px;margin-bottom:6px';

    const description = document.createElement('p');
    description.textContent = 'With your permission, SleepingEdge uses Google Analytics to count page visits and understand which pages are useful. Analytics is optional and is not loaded unless you accept. Calculator inputs and results are never sent. Advertising measurement and personalised advertising remain disabled.';

    const privacy = document.createElement('a');
    privacy.href = privacyUrl;
    privacy.textContent = 'Read the Privacy Policy';
    privacy.rel = 'noopener';

    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:12px';

    actions.append(
      makeButton('Accept optional analytics', 'accepted', true),
      makeButton('Reject optional analytics', 'rejected', false)
    );

    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Close';
    close.addEventListener('click', removeBanner);
    actions.append(close);

    function paint() {
      const palette = PALETTES[isDarkTheme() ? 'dark' : 'light'];
      banner.style.cssText = [
        'position:fixed',
        'z-index:9999',
        'left:16px',
        'right:16px',
        'bottom:16px',
        'max-width:760px',
        'margin:0 auto',
        'padding:18px',
        'border:1px solid ' + palette.edge,
        'border-radius:16px',
        'background:' + palette.surface,
        'color:' + palette.text,
        'box-shadow:' + palette.shadow,
        'font:14px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif'
      ].join(';');
      description.style.cssText = 'margin:0 0 10px;color:' + palette.muted;
      // inline-flex + min-height so the link clears a 24px target (WCAG 2.5.8);
      // it rendered 17px tall as plain inline text.
      privacy.style.cssText =
        'display:inline-flex;align-items:center;min-height:24px;color:' + palette.link +
        ';text-decoration:underline;text-underline-offset:3px';
      close.style.cssText =
        'min-height:40px;padding:8px 14px;border-radius:10px;border:1px solid ' +
        palette.control + ';background:transparent;color:' + palette.quiet +
        ';font:600 13px system-ui;cursor:pointer';
      actions.querySelectorAll('button').forEach((button) => {
        if (button !== close) paintButton(button, button.dataset.primary === '1', palette);
      });
    }

    paint();

    // Repaint if the reader flips the theme while the banner is open.
    if (typeof MutationObserver === 'function') {
      themeWatcher = new MutationObserver(paint);
      themeWatcher.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'style']
      });
    }

    banner.append(heading, description, privacy, actions);
    document.body.appendChild(banner);
  }

  let awaitingFooter = false;

  // The home page is rendered by JavaScript, so its <footer> does not exist yet
  // when this script runs. Without this the preferences control appeared only on
  // the static pages, and visitors could not change their choice from the home
  // page at all - which the privacy policy says they can.
  function addPreferencesControlWhenFooterExists() {
    if (awaitingFooter || !document.body) return;
    awaitingFooter = true;
    const observer = new MutationObserver(() => {
      if (!document.querySelector('footer')) return;
      observer.disconnect();
      awaitingFooter = false;
      addPreferencesControl();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    // Never leave the observer running on a page that has no footer.
    window.setTimeout(() => {
      observer.disconnect();
      awaitingFooter = false;
    }, 20000);
  }

  function addPreferencesControl() {
    if (document.getElementById('sleepingedge-privacy-preferences')) return;
    const footer = document.querySelector('footer');
    if (!footer) {
      addPreferencesControlWhenFooterExists();
      return;
    }

    const button = document.createElement('button');
    button.id = 'sleepingedge-privacy-preferences';
    button.type = 'button';
    button.textContent = 'Analytics preferences';
    button.style.cssText = 'margin:12px 0 0;padding:4px 0;border:0;background:none;color:inherit;text-decoration:underline;text-underline-offset:3px;font:inherit;cursor:pointer';
    button.addEventListener('click', openPreferences);
    footer.appendChild(button);
  }

  const allowedEvents = new Set([
    'sleep_calculator_mode_change',
    'nap_alarm_copied',
    'caffeine_preset_selected',
    'sleep_debt_tool_opened',
    'sound_play',
    'sound_pause',
    'sound_selected',
    'sound_layer_added',
    'sound_layer_removed',
    'sound_timer_changed'
  ]);

  // App events contain only a fixed event name. They are ignored unless GA4
  // is configured, the visitor opted in, and the analytics tag is active.
  window.addEventListener('sleepingedge:analytics', (event) => {
    if (!loaded || getChoice() !== 'accepted' || typeof window.gtag !== 'function') return;
    const eventName = event?.detail?.eventName;
    if (typeof eventName === 'string' && allowedEvents.has(eventName)) {
      window.gtag('event', eventName);
    }
  });

  const choice = getChoice();
  if (choice === 'accepted') {
    loadAnalyticsAfterConsent();
  } else if (choice === null) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', openPreferences, { once: true });
    } else {
      openPreferences();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addPreferencesControl, { once: true });
  } else {
    addPreferencesControl();
  }
})();
