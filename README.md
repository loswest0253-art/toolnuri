# Toolnuri v22 — AdSense privacy disclosure compliance update

Based on v21; all existing tool pages, logic, navigation, SEO and ads code are retained.

## Modified files
- `ko/privacy/index.html` — explicit notice about advertising-related third-party cookies, web beacons, IP addresses, links to Google's partner-data-use information and ad controls.
- `en/privacy/index.html` — corresponding English disclosure.

## Important deployment checks
1. Keep Naver's verification HTML file in the GitHub repository; this ZIP does not contain it.
2. Confirm privacy pages load at `/ko/privacy/` and `/en/privacy/` after deployment.
3. Verify actual data processing against deployed ad integrations, server logs, and third-party scripts. This text is a code-based disclosure draft, not legal certification.
4. If serving personalized ads to users in the EEA, UK or Switzerland, Google's certified consent-management-platform requirements must be addressed separately in AdSense Privacy & messaging. This ZIP does not install a CMP.
5. Confirm whether GitHub Issues is enabled and accessible; the current contact link is an external channel, not a verified direct email address.

Policy reference: https://support.google.com/publisherpolicies/answer/10437794
CMP reference: https://support.google.com/adsense/answer/13554116

This update does not guarantee AdSense approval; the previously reported 'low-value content' rejection may have other causes.
