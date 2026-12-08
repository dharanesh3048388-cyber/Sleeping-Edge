# Security policy

SleepingEdge is a static website. It has no application server, user accounts,
login or server-side calculator-history database. Calculator inputs and results
are processed in the visitor's browser and are not intentionally transmitted
to a SleepingEdge application server.

Optional Google Analytics 4 is configured for production and loads only after
a visitor affirmatively accepts analytics. When enabled, it processes limited
page-view, fixed-name interaction and technical usage information. Hosting
infrastructure may also process technical request information such as IP
addresses and request logs. See the Privacy Policy for the current data
practices and visitor choices.

## Reporting a vulnerability

Email **hello@sleepingedge.com**. Please include what you found, the steps
to reproduce it, and the impact as you see it.

Please do not open a public issue for a security report, and please do not
run automated scanners, load tests or denial-of-service tests against the
live site.

You can expect an acknowledgement within a few days. This is a solo project,
so there is no bounty programme, but credit is given gladly to anyone who
reports something real.

## What is in scope

- https://sleepingedge.com and its pages
- This repository's build and deployment configuration

## What is out of scope

- Findings that only apply to `*.pages.dev` hostnames. Those serve the same
  build and are marked `noindex`; the custom domain is the live site.
- Missing headers that are deliberate and documented in `public/_headers`.
- Reports produced solely by an automated scanner, with no demonstrated
  impact.

## Current posture

Response headers are defined in `public/_headers` and enforced in CI by
`scripts/validate-production-readiness.py`, which fails the build if a
required header is removed, if the Content Security Policy is weakened, or
if a page starts loading from a third-party origin the policy does not list.
