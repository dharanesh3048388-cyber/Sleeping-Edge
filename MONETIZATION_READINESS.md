# SleepingEdge — monetisation and trust readiness

This is an operational checklist for the current GitHub Pages release. It is not a legal opinion, an AdSense approval guarantee or a promise of revenue.

## Current production truth
- Public site: https://dharanesh3048388-cyber.github.io/Sleeping-Edge/
- Hosting: GitHub Pages. No custom domain is configured.
- Public trust pages: About, Methodology, Privacy, Terms, Contact and Advertising & Affiliate Disclosure.
- Ads: no ad network, publisher ID, ad script or paid sponsorship is active.
- Affiliates: no affiliate programme, tracking ID or commission-generating link is active.
- Analytics: optional GA4 code is inactive until the owner configures `GA4_MEASUREMENT_ID`. When configured, it loads only after an affirmative analytics choice. The analytics preferences control is injected into the footer by the analytics script only when GA4 is configured. A fixed allowlist of interaction events is supported (sound play/pause/selection/layer/timer actions and calculator interactions); no calculator inputs, sleep schedules, caffeine quantities, selected times, slider values or result contents are sent.
- Calculator privacy: calculator inputs and results are not intentionally sent to a SleepingEdge application server or GA4.
- Contact: direct visitor-initiated mailto to the owner-supplied `IndianCreativeStudios@outlook.com`; no contact form, web form, message database or paid form service.
- Operator identity: supplied. SleepingEdge is operated by an individual, Dharanesh V, from India, contactable at IndianCreativeStudios@outlook.com. No company is registered and no business address exists, so none is published. Legal review of the policy wording, and the governing-law/forum clause, are still outstanding.
- No paid recurring tools, paid trials that auto-convert, pay-as-you-go APIs, paid SEO platforms, paid analytics platforms or paid CAPTCHA products are permitted by the project requirement.

## What is already in place
- Privacy-safe product interaction instrumentation emits fixed event names only; the GA4 loader ignores them until the visitor opts in. No event parameters contain user-entered or health-related values.
- Public About, Methodology, Privacy, Terms, Contact and Advertising/Affiliate Disclosure pages, linked from the production footer.
- Sitemap and robots.txt for the canonical GitHub Pages URL.
- Browser-based calculators without account registration or a SleepingEdge calculator-history database.
- A basic optional GA4 consent gate. It is not an advertising CMP and does not provide an IAB TCF consent string.
- Privacy and terms language that distinguishes the current inactive monetisation state from future possibilities.
- CI validation for public pages, canonical URLs, metadata, sitemap entries, contact flow and medical evidence transparency.

## Required owner/legal work before commercial launch
1. **Identify the actual operator.** ~~Decide whether SleepingEdge is operated by an individual or a registered business.~~ **Done:** an individual, Dharanesh V, operating from India, published on the About, Privacy and Terms pages. No company, office, registration number or professional qualification is claimed. Still open: whether a postal/business address is legally required for the operator's situation and for visitors outside India, and whether registering a sole proprietorship or company is worthwhile later. Both need professional advice, not assumption.
2. **Confirm legal jurisdiction and review.** Have a qualified professional review the Privacy Policy, Terms, advertising disclosures and consumer-facing claims for the actual operator and intended markets. The current pages are general working drafts, not legal certification. Determine which privacy, consumer, advertising and tax obligations apply.
3. **Review India DPDP commencement.** The Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 have a phased commencement schedule. Check the latest official Gazette notifications and MeitY material at launch and before each material data-processing change; do not assume all provisions commenced on the same date.
4. **Domain and ownership.** Choose a suitable custom domain later if desired, configure DNS/HTTPS/GitHub Pages and update canonical URLs, Open Graph URLs, robots.txt, sitemap.xml and Search Console together. Until the domain is actually connected and serving the site, the current GitHub Pages URL remains the only production canonical.
5. **Google AdSense application.** Apply only with truthful operator and payment details. Wait for site approval before adding ad code. Approval and revenue are not guaranteed. Keep content original, useful, accessible and maintained; avoid thin doorway pages and misleading SEO pages. Review Google Publisher Policies and AdSense Program Policies before and after approval.
6. **Ad placement and page suitability.** Do not put ads over, beside or in a way that resembles navigation, buttons, calculator inputs, sound controls, results or downloads. Do not encourage clicks. Avoid placing ads on pages that lack substantive content or are primarily utility/action surfaces if the provider's policy restricts those placements. Keep ads visibly labelled and reserve layout space to avoid layout shifts.
7. **Sensitive health-related advertising.** Sleep and caffeine use can reveal or imply health-related interests. Do not send calculator inputs/results or inferred health information to ad networks or use it to build personalised advertising audiences. Check current Google restrictions on personalised advertising and sensitive categories before configuring any ad product.
8. **Consent and regional advertising.** The current GA4 accept/reject prompt is only a basic analytics choice. It is not an advertising consent platform. If serving personalised Google ads to visitors in the EEA, UK or Switzerland, Google requires a Google-certified CMP integrated with the IAB Transparency and Consent Framework. Review Google's current certified CMP list and choose an eligible option that meets the zero-paid requirement; do not serve personalised ads in those regions until the correct consent implementation is in place. Review other regional consent requirements as well.
9. **Privacy update before tags.** Before any ad, affiliate tracking or new analytics provider is enabled, update the Privacy Policy to name the actual provider(s), describe cookies/similar technologies, data categories, purposes, recipients, retention and visitor choices. Link the relevant provider privacy information. Google's publisher policy requires clear disclosure of data use and third-party cookie/web-beacon/IP practices.
10. **Affiliate programme setup.** Join only programmes for which the operator is eligible. Use genuine approved IDs and permitted link formats. Add a plain-language commission disclosure close to each relevant link or recommendation, not only in the global policy. If enrolled in Amazon Associates, display the exact required statement: “As an Amazon Associate I earn from qualifying purchases.” Do not display it before actually joining.
11. **Editorial and health trust.** Keep source citations and limitations current. Do not claim “doctor reviewed”, “clinically proven”, medical efficacy or endorsement unless supported by genuine documented review/evidence and permission. Disclose material product relationships on the relevant page.
12. **Test after monetisation changes.** Re-run mobile/desktop browser tests, keyboard/accessibility checks, performance/Core Web Vitals, privacy-consent tests, ad-layout checks and link verification. Verify no ad request occurs before the required consent and that no calculator values are transmitted.

## Zero-paid-service implementation preference
- Use Google Search Console and standard GA4 directly where appropriate; both have free standard offerings.
- Do not purchase SEO tools, analytics platforms, spam services or paid CMP subscriptions without explicit owner approval. If no suitable free certified CMP is available for a region, do not serve personalised ads there until a compliant no-cost solution is confirmed.
- Do not insert ad tags, affiliate IDs, sample publisher IDs, placeholder tracking codes or fake legal identities into source control.
- A successful build or published policy page does not mean legal compliance, ad-network approval, indexing, rankings or income is guaranteed.

## Official policy references to re-check at launch
- Google Publisher Policies: https://support.google.com/adsense/answer/10502938
- AdSense Program Policies: https://support.google.com/adsense/answer/48182
- Google CMP requirements for EEA/UK/Switzerland publishers: https://support.google.com/adsense/answer/13554116
- FTC affiliate endorsement guidance: https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking
- Amazon Associates disclosure requirements: https://affiliate-program.amazon.in/help/node/topic/GPXFHVYZMTGPUMPE
- MeitY DPDP Rules, 2025: https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa
