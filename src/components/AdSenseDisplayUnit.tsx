/**
 * AdSense display unit for SleepingEdge.
 *
 * Keep disabled until Google approves sleepingedge.com and the publisher
 * confirms the site is eligible to serve ads. The global AdSense loader is
 * injected by scripts/prepare-google-integrations.py from the protected
 * ADSENSE_PUBLISHER_ID build variable; do not add a second loader here.
 */
import React, { useEffect, useRef } from 'react';

const ADSENSE_DISPLAY_ENABLED = false;
const ADSENSE_SLOT_ID = '6748332906';
const ADSENSE_CLIENT_ID = 'ca-pub-5037865140940791';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export const AdSenseDisplayUnit: React.FC = () => {
  const adRef = useRef<HTMLModElement>(null);
  const requestedRef = useRef(false);

  useEffect(() => {
    if (!ADSENSE_DISPLAY_ENABLED || requestedRef.current || !adRef.current) return;

    // The loader is queued by the build-time Google integration. This push
    // requests the responsive ad only after the explicit enable switch is on.
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      requestedRef.current = true;
    } catch {
      // Ad blockers, network failures and ineligible accounts must not affect
      // the calculator or prevent the rest of the page from rendering.
    }
  }, []);

  if (!ADSENSE_DISPLAY_ENABLED) return null;

  return (
    <aside
      aria-label="Advertisement"
      className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6"
    >
      <div className="mx-auto w-full max-w-3xl overflow-hidden">
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={ADSENSE_SLOT_ID}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
};
