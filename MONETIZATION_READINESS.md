# SleepingEdge — operational, monetisation and trust readiness

Last verified: 17 December 2026

This is an operational record, not legal advice, a Google approval guarantee, a ranking promise or a revenue forecast. Observed configuration is distinguished from owner-account settings that still need direct verification.

## Production and deployment
- Canonical production site: https://sleepingedge.com/; https://www.sleepingedge.com/ is also attached as an active custom domain.
- Hosting: Cloudflare Pages project sleepingedge; repository dharanesh3048388-cyber/Sleeping-Edge; production branch main.
- Latest observed production deployment: ccc75675-715a-4344-bbc8-df042feb3cef, published 13 December 2026 from commit c67e2f83f9bee25cff798ee6c0837e454641dd45; Cloudflare reported the deploy stage successful.
- Cloudflare automatic production deployments are OFF (production_deployments_enabled=false) and preview deployments are OFF (preview_deployment_setting=none). Keep both OFF. The GitHub Cloudflare deployment workflow is manual-only (workflow_dispatch).
- The latest commit's GitHub checks were successful: validate, browser-regression, Cloudflare Pages and bundle. This is CI evidence for that commit, not a substitute for a live browser smoke test.
- Do not publish GitHub repository links, tracking references or internal project metadata on the public website.

## Current integrations and monetisation state
- Google AdSense: the production publisher ID is configured in Cloudflare. The build preparation script injects the AdSense loader into production HTML, generates ads.txt in the build output and widens the Content Security Policy for AdSense. The loader and ads.txt do not prove account approval or that ads are serving; those statuses and Auto ads settings must be checked directly in the AdSense account. Public wording now avoids claiming that ads are inactive or that review is pending without account evidence.
- Affiliates and sponsorship: the public disclosure states that no affiliate tracking programme, commission-earning link or paid sponsorship is active. Do not add affiliate IDs or links until the operator has joined the programme and can meet its disclosure and programme rules.
- Google Analytics 4: a production measurement ID is configured in Cloudflare. The site loads GA4 only after affirmative analytics consent. The event allowlist contains fixed event names; calculator inputs, sleep schedules, caffeine amounts, selected times, slider values and results are not passed as event parameters. The public Privacy Policy states a 14-month retention setting; confirm this in GA4 administration because Cloudflare configuration cannot prove the Google-side retention setting.
- Consent: the page-head build bootstrap now sets Google Consent Mode defaults to denied for analytics_storage, ad_storage, ad_user_data and ad_personalization before the AdSense or GA4 tags can load. The optional SleepingEdge banner updates analytics_storage only and never grants or overwrites advertising consent. AdSense advertising consent is separate and must be managed by a Google-certified CMP integrated with the IAB Transparency and Consent Framework (TCF) for personalised ads in the EEA, UK and Switzerland. Whether the AdSense account has that CMP/message enabled, and whether US state privacy messages are configured, cannot be verified from source code; confirm both in AdSense before monetising those markets.
- Google Search Console: a verification token is configured for build-time injection and a verification file exists in public/. This is not the same as an OAuth connection. OpenSEO currently reports Search Console as disconnected, so query, page and URL Inspection data cannot be read there until the owner connects Google and binds the correct sc-domain:sleepingedge.com property.
- Contact: the public Contact page uses a visitor-initiated mailto link to hello@sleepingedge.com; no contact form or message database is used.

## Privacy implementation facts
- SleepingEdge has no user account system, application server or server-side calculator-history database. Core calculator calculations run in the visitor's browser.
- Browser local storage is used for calculator preferences (sleep-onset latency, assumed cycle length, 12/24-hour format and age group) and the optional analytics-consent choice.
- Theme selection is session-only; each fresh visit starts in dark mode. It is not stored in local storage.
- The old service worker has been retired. New visits do not register it; the retained public/sw.js exists only to remove legacy sleepingedge-* caches and unregister older installations when they update.
- The homepage requests Google Fonts. Cloudflare and external resource providers may process technical request information such as IP address, browser/device details, requested URLs and timestamps under their own policies.
- The public Privacy Policy is a working notice, not a legal compliance certification. It describes browser storage, retired service-worker cleanup and the page-head consent defaults; account-side CMP status and legal compliance remain unverified.

## SEO and indexing evidence
- Latest live OpenSEO crawl: 14 December 2026, 42 URLs crawled. The 25 canonical content pages all returned HTTP 200, were marked indexable and present in the sitemap, had one H1 and unique titles, and had 351–2,025 words and 6–31 internal links. The crawl reported no critical or warning-level issues.
- The same crawl found 17 query-string sound-player states. Each canonicalized to the homepage. These are player state URLs, not separate landing pages; the canonical behaviour is intentional and should not be changed simply to reduce Search Console's alternate-URL count.
- The 9 December 2026 Lighthouse sample scored the homepage 95 mobile and 99 desktop for performance; sampled SEO, accessibility and best-practices scores were 100. Other sampled pages scored 100 in the reported categories. This is a dated lab sample, not field Core Web Vitals or a current full-page test.
- The supplied Search Console coverage export's chart ends 11 December 2026: 47 known URLs, 20 indexed and 27 not indexed. The listed exclusions are 18 alternate pages with proper canonical tags, 3 redirect pages, 1 not-found page and 5 crawled-but-not-indexed pages.
- A plausible reconciliation is 20 indexed plus 5 crawled-not-indexed sitemap pages, with the other 22 URLs represented by canonical alternates, redirects and a 404. This is an inference only; the aggregate export does not expose exact URLs and cannot prove that mapping.
- Do not force canonical alternates into the index, redirect every 404 to the homepage, or change canonical tags without inspecting the exact affected URLs and intended destinations.

## Work in this audit branch
- Corrected the public Privacy Policy's browser-storage description in the previous release; this release corrects consent sequencing and the separation between analytics and advertising consent.
- Updated the About, Privacy, Terms and Advertising & Affiliate Disclosure pages to describe the installed AdSense loader without asserting unverified account approval or ad-serving status.
- Refreshed the internal readiness document in the previous release; this release adds consent-sequencing details and owner-side verification requirements.
- Corrected the white-noise landing page's instruction that referred to a player below the page when the actual call to action opens the homepage player.

## Remaining owner-side work
1. Connect the Google account to OpenSEO and bind the verified sc-domain:sleepingedge.com property. Then inspect the exact five crawled-not-indexed URLs, the 404, the three redirect examples and representative canonical alternates. Fix only verified causes and correct internal links to redirecting URLs where found.
2. Check AdSense account review, Auto ads and serving status directly. Confirm the Google-certified IAB TCF CMP/message and US-state privacy-message configuration before enabling or relying on personalised ads. Do not infer approval from the presence of the script or ads.txt.
3. Confirm GA4 data-retention and Enhanced Measurement settings in the GA4 account. Keep calculator values and sensitive health-related inputs out of analytics.
4. Obtain qualified legal review of the Privacy Policy, Terms, advertising disclosures, operator/address obligations, India DPDP commencement and obligations in target markets. The operator is described publicly as an individual in India; no company or postal address is claimed.
5. Recheck ad placement, consent behaviour, page suitability and layout stability after Google approves ads. Do not place ads where they resemble or interfere with sound controls, calculator inputs, results or navigation.
6. If affiliate links are introduced, join the programme first, use valid approved links and place clear commission disclosures beside each recommendation. If enrolled in Amazon Associates, display its required statement: As an Amazon Associate I earn from qualifying purchases. Add programme-specific statements only after enrolment.
7. Run a production browser smoke test and field Core Web Vitals review when real-user data is available. Current Lighthouse numbers are lab results only.

## Project constraints
- No paid recurring tools, paid SEO subscriptions, paid analytics platforms, pay-as-you-go APIs or paid CMP subscriptions without explicit owner approval.
- Preserve the free utility experience, dark-mode default, calculator/audio behaviour and privacy boundaries.
- Keep Cloudflare automatic deployments disabled. Use a reviewed branch and PR, require CI to pass, then perform a manual production deployment only after approval.
- Never claim Search Console indexing, AdSense approval, legal compliance, rankings or revenue without direct evidence.

## References
- Google Publisher Policies: https://support.google.com/adsense/answer/10502938
- AdSense Program Policies: https://support.google.com/adsense/answer/48182
- Google CMP requirements for EEA/UK/Switzerland publishers: https://support.google.com/adsense/answer/13554116
- FTC affiliate endorsement guidance: https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking
- Amazon Associates disclosure requirements: https://affiliate-program.amazon.in/help/node/topic/GPXFHVYZMTGPUMPE
- MeitY DPDP Rules, 2025: https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa
