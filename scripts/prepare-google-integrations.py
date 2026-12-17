#!/usr/bin/env python3
"""Safely prepare an already-built SleepingEdge site for owner-configured Google tags.

No credentials or IDs are committed. Empty environment variables leave the site
without Google tags. The Search Console token is injected only into the homepage.
GA4 is activated only after a visitor accepts optional analytics in the browser.
"""
from __future__ import annotations

import os
import re
import sys
import tempfile
from pathlib import Path
from html import escape
import posixpath


GA4_PATTERN = re.compile(r"G-[A-Z0-9]+")
GSC_PATTERN = re.compile(r"[A-Za-z0-9_+=/.-]{10,200}")
ADSENSE_PATTERN = re.compile(r"ca-pub-\d{16}")

# AdSense is not a single script. The loader at pagead2 pulls in further
# scripts, iframes and beacons across several Google origins, so the CSP has to
# name all of them or ads fail silently in production. These are added to the
# policy only when a publisher ID is configured, so an unconfigured build keeps
# the tighter default policy.
ADSENSE_CSP = {
    "script-src": [
        "https://pagead2.googlesyndication.com",
        "https://*.googlesyndication.com",
        "https://partner.googleadservices.com",
        "https://www.googletagservices.com",
        "https://adservice.google.com",
        "https://googleads.g.doubleclick.net",
        "https://fundingchoicesmessages.google.com",
        "https://*.adtrafficquality.google",
    ],
    "img-src": [
        "https://pagead2.googlesyndication.com",
        "https://*.googlesyndication.com",
        "https://googleads.g.doubleclick.net",
        "https://*.g.doubleclick.net",
        "https://*.google.com",
        "https://*.adtrafficquality.google",
    ],
    "connect-src": [
        "https://pagead2.googlesyndication.com",
        "https://*.googlesyndication.com",
        "https://googleads.g.doubleclick.net",
        "https://*.g.doubleclick.net",
        "https://*.google.com",
        "https://*.adtrafficquality.google",
        "https://fundingchoicesmessages.google.com",
    ],
    # The default policy sets no frame-src at all, so ad iframes would fall back
    # to default-src 'self' and be blocked. This directive is introduced only
    # for AdSense builds.
    "frame-src": [
        "https://googleads.g.doubleclick.net",
        "https://tpc.googlesyndication.com",
        "https://*.googlesyndication.com",
        "https://*.adtrafficquality.google",
        "https://fundingchoicesmessages.google.com",
        "https://www.google.com",
    ],
}


def widen_csp_for_adsense(headers_text: str) -> str:
    """Add the AdSense origins to the Content-Security-Policy in a _headers file.

    frame-ancestors is deliberately untouched: it controls who may frame this
    site, which is unrelated to the ad iframes the site itself embeds.
    """
    def rewrite(match: re.Match[str]) -> str:
        indent, policy = match.group(1), match.group(2)
        directives = [d.strip() for d in policy.split(";") if d.strip()]
        seen = {d.split()[0]: i for i, d in enumerate(directives)}
        for name, origins in ADSENSE_CSP.items():
            if name in seen:
                index = seen[name]
                existing = directives[index]
                missing = [o for o in origins if o not in existing.split()]
                if missing:
                    directives[index] = existing + " " + " ".join(missing)
            else:
                directives.append(f"{name} {' '.join(origins)}")
        return f"{indent}Content-Security-Policy: {'; '.join(directives)}"

    updated, count = re.subn(
        r"^([ \t]*)Content-Security-Policy:[ \t]*(.+)$",
        rewrite,
        headers_text,
        flags=re.M,
    )
    if count != 1:
        raise ValueError(
            f"Expected exactly one Content-Security-Policy line in _headers, found {count}."
        )
    return updated


def inject_after_head_open(html: str, snippet: str, page: Path) -> str:
    """Place consent defaults before every third-party Google tag in the document."""
    if re.search(r"<head(?:\s[^>]*)?>", html, re.I) is None:
        raise ValueError(f"Missing opening <head> tag: {page}")
    return re.sub(r"<head(?:\s[^>]*)?>", lambda match: match.group(0) + "\n" + snippet,
                  html, count=1, flags=re.I)


def inject_before_head_end(html: str, snippet: str, page: Path) -> str:
    if re.search(r"</head\s*>", html, re.I) is None:
        raise ValueError(f"Missing closing </head> tag: {page}")
    return re.sub(r"</head\s*>", snippet + "\n</head>", html, count=1, flags=re.I)


def prepare_site(
    root: Path,
    verification_token: str = "",
    measurement_id: str = "",
    adsense_publisher_id: str = "",
) -> int:
    if not root.is_dir():
        raise FileNotFoundError(f"Build directory does not exist: {root}")

    verification_token = verification_token.strip()
    measurement_id = measurement_id.strip()
    adsense_publisher_id = adsense_publisher_id.strip()

    if verification_token and not GSC_PATTERN.fullmatch(verification_token):
        raise ValueError("GSC_VERIFICATION_TOKEN must contain 10–200 letters, digits, underscores or hyphens.")
    if measurement_id and not GA4_PATTERN.fullmatch(measurement_id):
        raise ValueError("GA4_MEASUREMENT_ID must have the format G-XXXXXXXXXX.")
    if adsense_publisher_id and not ADSENSE_PATTERN.fullmatch(adsense_publisher_id):
        raise ValueError("ADSENSE_PUBLISHER_ID must have the format ca-pub- followed by 16 digits.")

    pages = sorted(root.rglob("*.html"))
    if not pages:
        raise ValueError(f"No HTML pages found in {root}")

    analytics_asset = root / "site-analytics.js"
    if measurement_id and not analytics_asset.is_file():
        raise FileNotFoundError("GA4 is configured, but site-analytics.js is missing from the production build.")

    changed = 0
    for page in pages:
        relative_parts = page.relative_to(root).parts
        if "preview" in relative_parts:
            continue

        original = page.read_text(encoding="utf-8")
        content = original

        # Establish denied consent before any Google tag, including the
        # independently injected AdSense loader. The analytics banner controls
        # analytics only and is not an advertising consent platform.
        if measurement_id or adsense_publisher_id:
            marker = "window.SLEEPINGEDGE_CONSENT_DEFAULTS"
            if marker not in content:
                consent_defaults = """<script>
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  window.SLEEPINGEDGE_CONSENT_DEFAULTS = true;
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
</script>"""
                content = inject_after_head_open(content, consent_defaults, page)

        if page == root / "index.html" and verification_token:
            tag = f'<meta name="google-site-verification" content="{escape(verification_token, quote=True)}">'
            existing = re.search(
                r'<meta\s+name=["\']google-site-verification["\']\s+content=["\']([^"\']*)["\']\s*/?>',
                content,
                re.I,
            )
            if existing:
                if existing.group(1) != verification_token:
                    raise ValueError("A different Search Console verification token already exists in the homepage.")
            else:
                content = inject_before_head_end(content, "  " + tag, page)

        if measurement_id:
            if "window.SLEEPINGEDGE_GA4_ID" in content:
                if measurement_id not in content:
                    raise ValueError(f"A different GA4 measurement ID is already configured in {page}.")
            else:
                page_dir = page.parent.relative_to(root).as_posix()
                relative_script = posixpath.relpath("site-analytics.js", page_dir if page_dir != "." else ".")
                config = f'<script>window.SLEEPINGEDGE_GA4_ID="{measurement_id}";</script>'
                loader = f'<script defer src="{relative_script}"></script>'
                content = inject_before_head_end(content, "  " + config + "\n  " + loader, page)

        if adsense_publisher_id:
            if "adsbygoogle.js" not in content:
                loader = (
                    '<script async src="https://pagead2.googlesyndication.com/pagead/js/'
                    f'adsbygoogle.js?client={escape(adsense_publisher_id, quote=True)}"'
                    ' crossorigin="anonymous"></script>'
                )
                content = inject_before_head_end(content, "  " + loader, page)
            elif adsense_publisher_id not in content:
                raise ValueError(f"A different AdSense publisher ID is already configured in {page}.")

        if content != original:
            page.write_text(content, encoding="utf-8")
            changed += 1

    if adsense_publisher_id:
        # ads.txt declares who may sell this site's inventory. Without it AdSense
        # reports the site as unauthorised and withholds revenue. The file is
        # generated here rather than committed, so no publisher ID is ever in
        # source control.
        site_id = adsense_publisher_id.removeprefix("ca-")
        (root / "ads.txt").write_text(
            f"google.com, {site_id}, DIRECT, f08c47fec0942fa0\n", encoding="utf-8"
        )

        headers_file = root / "_headers"
        if not headers_file.is_file():
            raise FileNotFoundError(
                "AdSense is configured, but _headers is missing from the build: "
                "the ad scripts would be blocked by the Content Security Policy."
            )
        headers_file.write_text(
            widen_csp_for_adsense(headers_file.read_text(encoding="utf-8")), encoding="utf-8"
        )

    return changed


def self_test() -> None:
    with tempfile.TemporaryDirectory() as directory:
        root = Path(directory)
        (root / "sleep-calculator").mkdir()
        (root / "preview").mkdir()
        (root / "index.html").write_text("<html><head></head><body>home</body></html>", encoding="utf-8")
        (root / "sleep-calculator" / "index.html").write_text("<html><head></head><body>tool</body></html>", encoding="utf-8")
        (root / "preview" / "index.html").write_text("<html><head></head><body>preview</body></html>", encoding="utf-8")
        (root / "site-analytics.js").write_text("/* test asset */", encoding="utf-8")

        assert prepare_site(root) == 0, "An unconfigured site must remain unchanged."
        changed = prepare_site(root, "Abcdefghijklmnopqrstuvwxyz_123456", "G-ABC123")
        assert changed == 2, f"Expected homepage and calculator page to be changed, got {changed}."

        home = (root / "index.html").read_text(encoding="utf-8")
        tool = (root / "sleep-calculator" / "index.html").read_text(encoding="utf-8")
        preview = (root / "preview" / "index.html").read_text(encoding="utf-8")

        assert 'name="google-site-verification"' in home, "Search Console verification tag missing."
        assert "window.SLEEPINGEDGE_CONSENT_DEFAULTS" in home and "window.SLEEPINGEDGE_CONSENT_DEFAULTS" in tool, "Consent defaults must be present on every Google-tagged page."
        assert home.index("window.SLEEPINGEDGE_CONSENT_DEFAULTS") < home.index("SLEEPINGEDGE_GA4_ID"), "Consent defaults must precede the GA4 config."
        assert "window.SLEEPINGEDGE_CONSENT_DEFAULTS" not in preview, "Unconfigured preview must not receive Google consent code."
        assert "G-ABC123" in home and "G-ABC123" in tool, "GA4 measurement ID missing."
        assert 'src="site-analytics.js"' in home, "Homepage analytics loader path is wrong."
        assert 'src="../site-analytics.js"' in tool, "Nested analytics loader path is wrong."
        assert "google-site-verification" not in tool, "Verification tag must only be in homepage."
        assert "SLEEPINGEDGE_GA4_ID" not in preview, "Noindex preview must not be tracked."
        assert "G-ABC123" not in preview, "Noindex preview must not get a GA4 ID."

        try:
            prepare_site(root, "", "not-a-measurement-id")
        except ValueError:
            pass
        else:
            raise AssertionError("Invalid GA4 ID must be rejected.")

    # AdSense: an unconfigured build must be byte-for-byte untouched, and a
    # configured one must produce ads.txt, the loader and a widened CSP.
    with tempfile.TemporaryDirectory() as directory:
        root = Path(directory)
        (root / "sleep-calculator").mkdir()
        (root / "preview").mkdir()
        for sub in (".", "sleep-calculator", "preview"):
            (root / sub / "index.html").write_text(
                "<html><head></head><body>x</body></html>", encoding="utf-8"
            )
        baseline_csp = (
            "/*\n  Content-Security-Policy: default-src 'self'; script-src 'self' "
            "'unsafe-inline' https://www.googletagmanager.com; frame-ancestors 'none'\n"
        )
        (root / "_headers").write_text(baseline_csp, encoding="utf-8")

        assert prepare_site(root) == 0, "An unconfigured site must remain unchanged."
        assert not (root / "ads.txt").exists(), "ads.txt must not appear without a publisher ID."
        assert (root / "_headers").read_text(encoding="utf-8") == baseline_csp, \
            "_headers must be untouched without a publisher ID."

        (root / "site-analytics.js").write_text("/* test asset */", encoding="utf-8")
        prepare_site(root, "", "G-TEST123", "ca-pub-1234567890123456")

        ads_txt = (root / "ads.txt").read_text(encoding="utf-8")
        assert ads_txt == "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n", \
            f"ads.txt content is wrong: {ads_txt!r}"

        home = (root / "index.html").read_text(encoding="utf-8")
        tool = (root / "sleep-calculator" / "index.html").read_text(encoding="utf-8")
        preview = (root / "preview" / "index.html").read_text(encoding="utf-8")
        assert "ca-pub-1234567890123456" in home and "ca-pub-1234567890123456" in tool, \
            "AdSense loader missing from production pages."
        assert home.index("window.SLEEPINGEDGE_CONSENT_DEFAULTS") < home.index("SLEEPINGEDGE_GA4_ID") < home.index("adsbygoogle.js"), \
            "Consent defaults, GA4 config and AdSense loader are in the wrong order."
        assert "adsbygoogle" not in preview, "Noindex preview must not carry ad code."

        csp = (root / "_headers").read_text(encoding="utf-8")
        for required in (
            "https://pagead2.googlesyndication.com",
            "frame-src",
            "https://*.adtrafficquality.google",
        ):
            assert required in csp, f"CSP was not widened for AdSense: {required} missing."
        assert "frame-ancestors 'none'" in csp, "frame-ancestors must survive the CSP rewrite."
        assert csp.count("Content-Security-Policy:") == 1, "CSP line must not be duplicated."
        assert "default-src 'self'" in csp, "Existing directives must be preserved."

        # Running twice must not double up the loader or the directives.
        prepare_site(root, "", "G-TEST123", "ca-pub-1234567890123456")
        twice = (root / "index.html").read_text(encoding="utf-8")
        assert twice.count("adsbygoogle.js") == 1, "AdSense loader was injected twice."
        assert twice.count("window.SLEEPINGEDGE_CONSENT_DEFAULTS") == 1, "Consent defaults were injected twice."

        for bad in ("pub-1234567890123456", "ca-pub-123", "ca-pub-abcdefghijklmnop"):
            try:
                prepare_site(root, "", "", bad)
            except ValueError:
                pass
            else:
                raise AssertionError(f"Invalid AdSense publisher ID must be rejected: {bad}")

    print("Google integration preparation tests passed.")


if __name__ == "__main__":
    if len(sys.argv) == 2 and sys.argv[1] == "--self-test":
        self_test()
    elif len(sys.argv) == 2:
        build_dir = Path(sys.argv[1]).resolve()
        token = os.environ.get("GSC_VERIFICATION_TOKEN", "")
        measurement = os.environ.get("GA4_MEASUREMENT_ID", "")
        adsense = os.environ.get("ADSENSE_PUBLISHER_ID", "")
        count = prepare_site(build_dir, token, measurement, adsense)
        print(f"Google integration preparation complete: changed {count} production HTML page(s).")
        print(f"Search Console verification: {'configured' if token else 'not configured'}; GA4: {'consent-gated and configured' if measurement else 'not configured'}.")
        print(f"AdSense: {'configured, ads.txt written and CSP widened' if adsense else 'not configured'}.")
    else:
        raise SystemExit("Usage: prepare-google-integrations.py <built-site-dir> | --self-test")
