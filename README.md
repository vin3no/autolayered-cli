# autolayered-cli

Zero-dependency CLI for real-time website safety checks, hosting tech-stack detection, live CISA-KEV / NVD vulnerability lookups, and third-party JavaScript integrity auditing.

Powered by [AutoLayered Edge Intelligence](https://autolayered.com) | [Install Chrome Extension](https://chromewebstore.google.com/detail/dlnclcpodaacakjlgecngifkimnplncn).

## Quick Start

Run directly via npx without installation:

    npx autolayered-cli shopify.com

Or install globally:

    npm install -g autolayered-cli
    autolayered woocommerce.com

## Core Capabilities

- **Live Safety & Uptime Check:** Evaluates HTTP status, response latency, TLS enforcement, and browser security headers (CSP, HSTS, X-Frame-Options).
- **Hosting & Tech-Stack Fingerprinting:** Detects Cloudflare, AWS CloudFront/S3, Vercel, Nginx, Apache, LiteSpeed, Next.js, WordPress, WooCommerce, Shopify, Laravel, and Express.
- **Dynamic CISA-KEV & NVD Matching:** Cross-checks resolved host IPs, open ports, and detected runtimes against live CISA Known Exploited Vulnerabilities and NVD records.
- **Third-Party Script Supply-Chain Check:** Lists external JavaScript files loaded without Subresource Integrity (SRI) SHA-384 hashes.

## Web Tools & Browser Extension

- [AutoLayered Chrome Web Store Extension](https://chromewebstore.google.com/detail/dlnclcpodaacakjlgecngifkimnplncn)
- [AutoLayered Edge Web Console](https://autolayered.com)
- [Is Website Safe & Legit Checker](https://autolayered.com/tools/is-website-safe-checker)
- [Website Tech Stack & Hosting Detector](https://autolayered.com/tools/website-tech-stack-checker)
- [Universal package.json & Lockfile OSV CVE Scanner](https://autolayered.com/tools/package-json-cve-scanner)
- [Subresource Integrity (SRI) SHA-384 Hash Generator](https://autolayered.com/tools/sri-hash-generator)
- [Technical Prose Calibration Engine](https://autolayered.com/tools/ai-text-humanizer)
- [Public Audited Domain Directory](https://autolayered.com/directory)
- [Live Stack Benchmark Explorer](https://stackbenchmark.ai.studio)

## License

MIT

## Commercial API & Research
- [RapidAPI Marketplace](https://rapidapi.com/vin3no/api/autolayered-website-safety-tech-stack-live-cve-api)
- [CERN Zenodo Dataset](https://zenodo.org/records/24798507)
- [Telegram Bot](https://t.me/AutoLayeredCheckBot)


## Published Security Research
- [Dev.to: Auditing 500+ Production Websites](https://dev.to/autolayered/what-we-found-auditing-500-production-websites-for-unpinned-third-party-scripts-cisa-kev-exposure-3f5f)
- [Hashnode: Auditing 500+ Production Websites](https://autolayered.hashnode.dev/what-we-found-auditing-500-production-websites-for-unpinned-third-party-scripts-cisa-kev-exposure)

