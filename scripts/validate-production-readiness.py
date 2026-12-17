from pathlib import Path
import json
import datetime
import re
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parents[1]
public = root / "public"
base_url = "https://sleepingedge.com/"
ci_workflow = (root / ".github" / "workflows" / "validate.yml").read_text(encoding="utf-8")
assert "\n  push:\n" in ci_workflow and "branches: [main]" in ci_workflow, "Main pushes must run the validation workflow"
assert not (public / "CNAME").exists(), "GitHub Pages CNAME must not be published with the Cloudflare Pages build"
assert not (root / ".github" / "workflows" / "deploy.yml").exists(), "GitHub Pages deployment workflow must remain retired"

trust_pages = ["about", "methodology", "privacy", "terms", "contact", "affiliate-disclosure"]
sound_pages = [
    "sleep-sounds", "white-noise-for-sleep", "pink-noise-for-sleep",
    "brown-noise-for-sleep", "fan-noise-for-sleep", "rain-sounds-for-sleep",
    "ocean-sounds-for-sleep", "wind-sounds-for-sleep",
    "green-noise-for-sleep", "blue-noise-for-sleep",
    "blizzard-sounds-for-sleep", "rainforest-sounds-for-sleep"
]
tool_pages = [
    "sleep-tools", "sleep-calculator", "nap-calculator",
    "caffeine-calculator", "sleep-debt-calculator", "sleep-stages"
]
required = trust_pages + sound_pages + tool_pages

titles = {}
descriptions = {}
canonicals = {}
for slug in required:
    page = public / slug / "index.html"
    assert page.is_file(), f"Missing production page: {page}"
    html = page.read_text(encoding="utf-8")

    title_match = re.search(r"<title>(.*?)</title>", html, re.I | re.S)
    description_match = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', html, re.I)
    canonical_match = re.search(r'<link[^>]*rel="canonical"[^>]*href="([^"]*)"', html, re.I)
    robots_match = re.search(r'<meta\s+name="robots"\s+content="([^"]*)"', html, re.I)
    h1_count = len(re.findall(r"<h1(?:\s[^>]*)?>", html, re.I))

    assert title_match and description_match, f"Missing title/description: {slug}"
    title = title_match.group(1).strip()
    description = description_match.group(1).strip()
    # 60, not 70: Google truncates search result titles around 60 characters,
    # so a 70-character ceiling permits titles that are cut off in the only
    # place they matter. A 63-character title shipped under the old limit.
    assert 20 <= len(title) <= 60, f"Title length outside guardrail ({len(title)}): {slug}"
    # 160, not 180: search results cut descriptions around 155-160 characters.
    assert 70 <= len(description) <= 160, f"Description length outside guardrail ({len(description)}): {slug}"
    assert robots_match and robots_match.group(1) == "index,follow", f"Page not indexable: {slug}"
    assert canonical_match and canonical_match.group(1) == f"{base_url}{slug}/", f"Canonical mismatch: {slug}"
    assert h1_count == 1, f"Expected exactly one H1 in {slug}; found {h1_count}"
    assert "YOURDOMAIN" not in html and "YOUR_EMAIL" not in html, f"Unresolved placeholder in {slug}"

    titles[slug] = title
    descriptions[slug] = description
    canonicals[slug] = canonical_match.group(1)

    if slug in tool_pages:
        assert re.search(r'<meta\s+property="og:title"', html), f"Missing Open Graph title: {slug}"
        assert re.search(r'<meta\s+property="og:description"', html), f"Missing Open Graph description: {slug}"
        assert re.search(r'<meta\s+name="twitter:card"', html), f"Missing Twitter card metadata: {slug}"
        # A shared link without an image renders as a bare text card, so the
        # social image is treated as required metadata rather than a nicety.
        assert 'property="og:image"' in html, f"Missing og:image: {slug}"
        assert 'content="summary_large_image"' in html, f"Twitter card should be summary_large_image: {slug}"
        scripts = re.findall(r'<script\s+type="application/ld\+json">(.*?)</script>', html, re.I | re.S)
        assert scripts, f"Missing JSON-LD: {slug}"
        parsed = [json.loads(script) for script in scripts]
        graph_types = {
            item.get("@type")
            for data in parsed
            for item in (data.get("@graph", []) if isinstance(data, dict) else [])
            if isinstance(item, dict)
        }
        assert "WebPage" in graph_types and "BreadcrumbList" in graph_types, f"Missing WebPage/BreadcrumbList JSON-LD: {slug}"
        assert 'aria-label="Breadcrumb"' in html, f"Missing visible breadcrumb navigation: {slug}"

assert len(set(titles.values())) == len(titles), "Duplicate SEO title detected"
assert len(set(descriptions.values())) == len(descriptions), "Duplicate meta description detected"
assert len(set(canonicals.values())) == len(canonicals), "Duplicate canonical URL detected"

robots = (public / "robots.txt").read_text(encoding="utf-8")
# Preview HTML carries noindex,nofollow. Crawlers must be allowed to fetch it
# so they can actually discover and honor that page-level directive.
assert f"Sitemap: {base_url}sitemap.xml" in robots, "robots.txt must point to the production sitemap"

sitemap_path = public / "sitemap.xml"
xml = ET.parse(sitemap_path).getroot()
ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
locs = [node.text or "" for node in xml.findall("sm:url/sm:loc", ns)]
assert len(locs) == len(set(locs)), "Duplicate URL in sitemap"
assert locs and all(url.startswith(base_url) for url in locs), "Sitemap contains an off-site URL"
assert not any("YOURDOMAIN" in url for url in locs), "Placeholder URL in sitemap"
for slug in required:
    assert f"{base_url}{slug}/" in locs, f"Sitemap missing {slug}"

# Calculator landing pages must lead directly to their matching, existing app section.
tool_targets = {
    "sleep-calculator": "../#sleep-calculator",
    "nap-calculator": "../#nap-optimizer",
    "caffeine-calculator": "../#caffeine-calculator",
    "sleep-debt-calculator": "../#sleep-debt",
    "sleep-stages": "../#sleep-stages",
}
for slug, target in tool_targets.items():
    html = (public / slug / "index.html").read_text(encoding="utf-8")
    assert f'href="{target}"' in html, f"Landing page does not deep-link to the matching app section: {slug}"
    assert "../sleep-tools/" in html, f"Landing page does not link back to the tool directory: {slug}"

hub = (public / "sleep-tools" / "index.html").read_text(encoding="utf-8")
for slug in tool_targets:
    assert f'href="../{slug}/"' in hub, f"Tool directory is missing {slug}"
assert 'href="../sleep-sounds/"' in hub, "Tool directory is missing sleep sounds library"

# Search landing pages must route directly to the exact existing sound preset.
sound_targets = {
    "white-noise-for-sleep": "white_noise",
    "pink-noise-for-sleep": "pink_noise",
    "brown-noise-for-sleep": "brown_noise",
    "fan-noise-for-sleep": "fan_noise",
    "rain-sounds-for-sleep": "heavy_rain_tent",
    "ocean-sounds-for-sleep": "deep_ocean",
    "wind-sounds-for-sleep": "mountain_wind",
}
for slug, preset in sound_targets.items():
    page = (public / slug / "index.html").read_text(encoding="utf-8")
    target = f'href="../?sound={preset}#ambient-sounds"'
    assert target in page, f"Sound landing page does not deep-link to {preset}: {slug}"
    assert "no autoplay" in page.lower() or "not play until you press play" in page.lower(), f"Missing autoplay disclosure: {slug}"
sound_hub = (public / "sleep-sounds" / "index.html").read_text(encoding="utf-8")
for slug in sound_targets:
    assert f'../{slug}/' in sound_hub, f"Sound hub does not link to {slug}"
# Presets the hub must expose beyond the six that have their own landing page.
# Kept in step with the curated library in audioEngine.ts; a sound retired from
# the library must also disappear from the hub rather than linger as a link to
# a preset that no longer exists.
extra_presets = [
    "gentle_rain", "studio_campfire",
    "heavy_rain_tent", "distant_thunder", "woodland_stream", "night_meadow", "fan_noise"
]
retired_presets = [
    "forest_rain", "rain_skylight", "rainy_cabin_fire", "waterfall_cove",
    "campfire_woods", "fireplace_hearth", "glowing_embers", "night_frogs_pond",
    "wind_chimes_bamboo", "songbird_dawn", "binaural_delta", "breathing_tide"
]
for preset in retired_presets:
    assert f'?sound={preset}' not in sound_hub, (
        f"Sound hub still links to retired preset {preset}; it no longer exists in the player"
    )
for preset in extra_presets:
    assert f'href="../?sound={preset}#ambient-sounds"' in sound_hub, f"Sound hub does not expose preset {preset}"


# Every sound landing page must be linked from the homepage. The homepage is
# the strongest internal link source on the site, and a page that is published,
# listed in the sitemap and linked from the hub but missing here is quietly
# starved of the authority that makes it rank. This drifted once already.
homepage_html = (root / "index.html").read_text(encoding="utf-8")
sound_landing_pages = sorted(
    d.name for d in public.iterdir()
    if d.is_dir() and d.name.endswith("-for-sleep")
)
for slug in sound_landing_pages:
    assert f'href="/{slug}/"' in homepage_html, (
        f"Homepage does not link to the {slug} landing page; "
        "every sound page must be reachable from the homepage"
    )


# Advertising claims must not contradict the deployed state. On 12 December 2026
# AdSense went live and four separate pages were left asserting that no
# advertising script, network or publisher ID existed: the privacy policy twice
# (its at-a-glance summary and its cookie section), the terms, and the about
# page. Each was true when written and false afterwards, and nothing caught the
# drift because the claims lived far apart from the integration that invalidated
# them. This gate fails the build on any page asserting the absence of
# advertising, unless the sentence is one of the narrower statements that
# remains true (no affiliate programme, no advert served during review, the
# site's own code setting no ad cookie, editorial independence from advertisers).
import re as _re

_AD_ABSENCE = _re.compile(
    r"[^.]*\bno\b[^.]{0,80}\b(advertising script|advertising network|ad network|ad-serving|publisher id)\b[^.]*\.",
    _re.I,
)
_STILL_TRUE = _re.compile(
    r"affiliate tracking code or paid sponsorship"
    r"|no advert is being served|no advert is being shown|no adverts are being shown"
    r"|no advertisement is served"
    r"|sets no advertising or affiliate-tracking cookie"
    r"|may pay to change",
    _re.I,
)
for _page in sorted(public.rglob("index.html")) + [root / "index.html"]:
    _raw = _page.read_text(encoding="utf-8", errors="ignore")
    _clean = _re.sub(r"<script.*?</script>|<style.*?</style>", " ", _raw, flags=_re.S)
    # Scan the page body only. The site title and nav contain the word
    # "Advertising" with no sentence-ending punctuation, so scanning the whole
    # document makes one unbounded pseudo-sentence out of the header.
    _main = _re.search(r"<main[^>]*>(.*?)</main>", _clean, _re.S)
    if not _main:
        continue
    _text = _re.sub(r"\s+", " ", _re.sub(r"<[^>]+>", " ", _main.group(1)))
    for _m in _AD_ABSENCE.finditer(_text):
        _sentence = _m.group(0).strip()
        assert _STILL_TRUE.search(_sentence), (
            f"{_page}: claims advertising is absent while AdSense is deployed -> {_sentence[:160]}"
        )


# Public-facing pages must never expose direct repository or issue-tracker links.
public_files = [root / "index.html", root / "src/components/Footer.tsx"] + [public / slug / "index.html" for slug in required]
for path in public_files:
    body = path.read_text(encoding="utf-8")
    assert "dharanesh3048388-cyber.github.io" not in body, f"Legacy GitHub Pages URL found in {path}"
    assert "/Sleeping-Edge/" not in body, f"Legacy GitHub Pages subpath found in {path}"
    assert "https://github.com/" not in body, f"Direct repository/tracker URL found in {path}"
    assert "Project repository" not in body, f"Repository promotion found in {path}"
    assert "issue tracker" not in body.lower(), f"Public issue tracker reference found in {path}"
    assert "github.com/" not in body.lower(), f"Clickable GitHub destination found in {path}"

readiness = (root / "MONETIZATION_READINESS.md").read_text(encoding="utf-8")
contact = (public / "contact" / "index.html").read_text(encoding="utf-8")
privacy = (public / "privacy" / "index.html").read_text(encoding="utf-8")
terms = (public / "terms" / "index.html").read_text(encoding="utf-8")
assert "mailto:hello@sleepingedge.com" in contact, "Contact page must offer the owner-approved email link"
assert "opens the email application" in contact.lower(), "Contact page must explain mailto behavior"
assert "<form" not in contact.lower(), "Contact must not introduce a website form"
assert "does not collect the message through a website form" in contact.lower(), "Contact privacy explanation is missing"
assert "recipient mailbox at hello@sleepingedge.com" in privacy, "Privacy policy must disclose email routing"
assert "The website is delivered through Cloudflare Pages." in privacy, "Privacy policy must identify the production host"
assert "Google Analytics 4 is configured for production" in privacy, "Privacy policy must match the configured production analytics integration"
assert "GitHub Pages" not in privacy, "Stale GitHub Pages hosting disclosure remains"
assert "opens your configured email application" in terms, "Terms must explain email contact"
assert "no contact form" in readiness.lower(), "Zero-cost contact approach must remain documented"
assert "public github issue tracker is provided" not in readiness.lower()

# Commercial transparency pages must describe the current inactive state and future safeguards.
about = (public / "about" / "index.html").read_text(encoding="utf-8")
affiliate = (public / "affiliate-disclosure" / "index.html").read_text(encoding="utf-8")
for phrase in ["not currently clinician-reviewed", "legal name of the operator", "commercial relationships"]:
    assert phrase in about.lower(), f"About page missing transparency statement: {phrase}"
# "no active display advertisements" was pinned here until AdSense went live on
# 12 December 2026, at which point the gate began enforcing a false claim.
for phrase in ["AdSense loader is installed", "does not prove that Google has approved", "near the relevant recommendation", "As an Amazon Associate I earn from qualifying purchases", "calculator inputs"]:
    assert phrase.lower() in affiliate.lower(), f"Advertising/affiliate disclosure missing: {phrase}"
# The policy used to be required to say there was "no advertising network".
# AdSense went live on 12 December 2026, so that gate began enforcing a false
# statement. It now asserts the opposite: that the live publisher ID and the
# consent position are actually disclosed to the reader.
for phrase in ["ca-pub-", "AdSense", "ad_personalization", "calculator inputs or results", "web beacons", "Analytics preferences", "legal name", "third-party"]:
    assert phrase.lower() in privacy.lower(), f"Privacy policy missing: {phrase}"
for phrase in ["AdSense loader is installed", "operator's legal identity", "not a medical provider", "commercial relationships"]:
    assert phrase.lower() in terms.lower(), f"Terms missing: {phrase}"
for phrase in ["Google-certified CMP", "IAB Transparency and Consent Framework", "sensitive health-related", "As an Amazon Associate I earn from qualifying purchases", "no paid"]:
    assert phrase.lower() in readiness.lower(), f"Monetisation checklist missing: {phrase}"

home = (root / "index.html").read_text(encoding="utf-8")
assert f'"https://sleepingedge.com/"' in home
assert "YOURDOMAIN" not in home
# Sleep evidence page must stay accurate about provenance and its lack of clinician review.
methodology = (public / "methodology" / "index.html").read_text(encoding="utf-8")
assert "not currently clinician-reviewed" in methodology.lower(), "Do not imply clinical review without a verified reviewer"
for source in [
    "https://www.cdc.gov/sleep/about/index.html",
    "https://aasm.org/resources/pdf/pressroom/adult-sleep-duration-consensus.pdf",
    "https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep",
    "https://pubmed.ncbi.nlm.nih.gov/36870101/",
]:
    assert source in methodology, f"Missing authoritative sleep reference: {source}"
assert "80–100 minutes" in methodology or "80-100 minutes" in methodology or "80–100" in methodology, "Sleep-cycle range must remain sourced"
assert "not a universal biological constant" in methodology, "90-minute setting must be described as an assumption"

# Homepage SEO positioning: the broad brand page should not compete with the dedicated calculator guide.
home_html = (root / "index.html").read_text(encoding="utf-8")
assert "<title>Sleep Calculator, Nap &amp; Sleep Debt Tools | SleepingEdge</title>" in home_html
assert '<meta name="keywords"' not in home_html, "Remove the obsolete meta keywords tag"
assert 'property="og:title" content="Sleep Calculator, Nap &amp; Sleep Debt Tools | SleepingEdge"' in home_html
assert '"isAccessibleForFree": true' in home_html

# Optional GA4 may only receive a fixed allowlist of interaction names, after opt-in.
analytics = (public / "site-analytics.js").read_text(encoding="utf-8")
analytics_events = [
    "sleep_calculator_mode_change", "nap_alarm_copied", "caffeine_preset_selected",
    "sleep_debt_tool_opened", "sound_play", "sound_pause", "sound_selected",
    "sound_layer_added", "sound_layer_removed", "sound_timer_changed"
]
for event_name in analytics_events:
    assert event_name in analytics, f"GA4 event is not allowlisted: {event_name}"
assert "getChoice() !== 'accepted'" in analytics, "Interaction analytics must require affirmative consent"
assert "window.gtag('event', eventName);" in analytics, "Analytics events must not include user-provided parameters"
consent_update = re.search(r"function updateGoogleConsent\(value\) \{([\s\S]*?)\n  \}", analytics)
assert consent_update and "analytics_storage" in consent_update.group(1), "Analytics consent update is missing."
assert "ad_storage" not in consent_update.group(1) and "ad_user_data" not in consent_update.group(1) and "ad_personalization" not in consent_update.group(1), "Analytics choice must not override advertising consent."
assert "window.gtag('consent', 'default'" not in analytics, "Consent defaults must be established before tags in the HTML head."
assert "calculator values" in privacy.lower() and "slider values" in privacy.lower(), "Privacy notice must explain that tool inputs are not sent"
assert "AdSense loader itself makes a request to Google" in privacy, "Privacy notice must disclose the AdSense request before ad approval."
assert "Google-certified consent management platform (CMP)" in privacy, "Privacy notice must explain the certified CMP requirement."
assert "window.SLEEPINGEDGE_CONSENT_DEFAULTS" in (root / "scripts" / "prepare-google-integrations.py").read_text(encoding="utf-8"), "Build preparation must inject early consent defaults."

# The sitemap is hand-maintained, so a new page can be added and silently never
# submitted to search engines. Nothing else catches that: the page builds, ships
# and simply never gets discovered. This compares what the site actually serves
# against what the sitemap claims.
sitemap_text = (public / "sitemap.xml").read_text(encoding="utf-8")
sitemap_paths = {
    loc.removeprefix(base_url.rstrip("/")).rstrip("/") or "/"
    for loc in re.findall(r"<loc>([^<]+)</loc>", sitemap_text)
}
served_paths = {"/"} | {
    "/" + page.parent.relative_to(public).as_posix()
    for page in public.glob("*/index.html")
}
missing_from_sitemap = sorted(served_paths - sitemap_paths)
assert not missing_from_sitemap, (
    "These pages are served but absent from sitemap.xml, so search engines will "
    f"not be told about them: {missing_from_sitemap}"
)
stale_in_sitemap = sorted(sitemap_paths - served_paths)
assert not stale_in_sitemap, (
    "sitemap.xml lists paths the site no longer serves, which wastes crawl budget "
    f"and can report errors in Search Console: {stale_in_sitemap}"
)

# IndexNow lets Bing, Yandex, Seznam and others be told the moment a page
# changes, instead of waiting to be recrawled. Ownership is proved by hosting
# a key file at the site root whose contents are exactly the key, so losing
# the file silently stops every future submission from being accepted.
indexnow_key = "507070dd0198491a9e71ab92080cadb4"
indexnow_file = public / f"{indexnow_key}.txt"
assert indexnow_file.exists(), (
    f"public/{indexnow_key}.txt is missing: IndexNow submissions would be rejected"
)
assert indexnow_file.read_text(encoding="utf-8").strip() == indexnow_key, (
    "The IndexNow key file must contain exactly the key and nothing else"
)

# security.txt tells researchers where to report a vulnerability (RFC 9116).
# The Expires field is the part that rots: a lapsed file is treated as stale,
# so the build fails while there is still time to renew it.
security_txt = public / ".well-known" / "security.txt"
assert security_txt.exists(), "public/.well-known/security.txt is missing"
security_txt_text = security_txt.read_text(encoding="utf-8")
assert "Contact:" in security_txt_text, "security.txt must declare a Contact field"
expires_match = re.search(r"^Expires:\s*(\S+)", security_txt_text, re.M)
assert expires_match, "security.txt must declare an Expires field"
expires_at = datetime.datetime.strptime(expires_match.group(1), "%Y-%m-%dT%H:%M:%SZ").replace(
    tzinfo=datetime.timezone.utc
)
days_left = (expires_at - datetime.datetime.now(datetime.timezone.utc)).days
assert days_left > 30, (
    f"security.txt expires in {days_left} days; renew the Expires field before it lapses"
)

# Security headers. These are the live site's only defence-in-depth layer --
# it is a static site with no server to enforce anything -- so a silent
# weakening here would not surface anywhere else.
headers_file = public / "_headers"
assert headers_file.exists(), "public/_headers is missing: security headers and the pages.dev noindex would both be lost"
headers_text = headers_file.read_text(encoding="utf-8")

for header in (
    "X-Frame-Options: DENY",
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy: strict-origin-when-cross-origin",
    "Cross-Origin-Opener-Policy: same-origin",
    "Content-Security-Policy:",
    "Permissions-Policy:",
):
    assert header in headers_text, f"Required security header missing from _headers: {header}"

csp_line = next(
    (l.strip() for l in headers_text.splitlines() if l.strip().startswith("Content-Security-Policy:")),
    "",
)

# Directives that cost nothing here and must never be relaxed: the site has no
# forms, no iframes, and calls neither eval nor new Function.
for directive in (
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "default-src 'self'",
):
    assert directive in csp_line, f"CSP must keep {directive}"

assert "'unsafe-eval'" not in csp_line, "CSP must never allow unsafe-eval"
assert "script-src" in csp_line and "*" not in csp_line.split("script-src")[1].split(";")[0], \
    "CSP script-src must not use a wildcard origin"

# Every third-party origin the pages actually load from has to be in the CSP.
# Without this, adding a CDN script would be silently blocked in production
# while passing every other check -- the failure would only appear to visitors.
origin_pattern = re.compile(r'<(?:script|link)\b[^>]*?(?:src|href)="(https://[^"/]+)', re.I)
scanned_pages = [root / "index.html"] + sorted(public.glob("*/index.html"))
own_origin = base_url.rstrip("/")
loaded_origins = {
    origin
    for page in scanned_pages
    for origin in origin_pattern.findall(page.read_text(encoding="utf-8"))
    # The site's own origin appears in rel="canonical" links. Those are not
    # subresource loads, and in production the document is served from that
    # origin anyway, so default-src 'self' already covers it.
    if origin != own_origin
}
for origin in sorted(loaded_origins):
    assert origin in csp_line, (
        f"{origin} is loaded by the site but absent from the CSP; "
        "add it to _headers or the browser will block it in production"
    )

# The project's own *.pages.dev hostname serves the identical site, which is
# duplicate content on a second host. _headers marks those hostnames noindex;
# losing the file would silently reopen that, and scoping it to the custom
# domain by mistake would deindex the real site.
headers_file = public / "_headers"
assert "X-Robots-Tag" in headers_text, "_headers must send X-Robots-Tag for *.pages.dev"
assert ":project.pages.dev" in headers_text, "_headers must scope the noindex rule to pages.dev"
# Only rule lines matter here. The file's own comments name the custom domain
# while explaining why it is excluded, which a plain substring check would
# have flagged.
headers_rules = [
    line.strip()
    for line in headers_text.splitlines()
    if line.strip() and not line.strip().startswith("#")
]
assert not any(
    line.startswith("https://") and "pages.dev" not in line for line in headers_rules
), "_headers must only target pages.dev hostnames, never the custom domain"

print(f"Production SEO/trust validation passed: {len(trust_pages)} trust pages, {len(sound_pages)} sound pages, {len(tool_pages)} tool pages and {len(locs)} sitemap URLs.")
