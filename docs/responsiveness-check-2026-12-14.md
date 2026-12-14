# Build Saudi responsive release check

The Arabic and English pages passed the checks below on the local production build on 14 December 2026. Browser tests used desktop engines with resized viewports and reduced motion.

## Coverage and results

- Chrome, Firefox and WebKit each covered both homepages at 320, 375, 390, 640, 641, 768, 850, 851, 900, 901, 1000, 1001, 1024, 1051, 1280, 1440, 1920 and 2560 CSS pixels. All 108 layouts passed the overflow, navigation and grid checks.
- An additional Chrome sweep covered 22 widths per language around the layout changes, including 767, 970, 971, 1049 and 1050 pixels. No horizontal overflow was detected.
- Chrome checked 23 routes across 320, 390, 768, 1001 and 1440 pixels. These included the two localized error pages, the Arabic Bani page, supplier registration and profile completion, quote requests, tracking, company information, warranty and legal pages.
- Automated axe checks found no outstanding violations in the tested states. The checks covered the WCAG A and AA tags on the page sample at 390 pixels, the homepages at 1440 pixels and open mobile menus. Automated checks do not establish full conformance.

## Layout changes

| Component | Width in CSS pixels | Expected layout |
| --- | --- | --- |
| Header | Up to 767 | Menu button, logo, language and quote action |
| Header | 768 to 1000 | Compact materials navigation |
| Header | From 1001 | Full navigation |
| Hero | Up to 900 | Illustration under the text |
| Hero | From 901 | Text and illustration side by side |
| Material categories | Up to 640, 641 to 1050, from 1051 | One, two and four columns respectively |
| Supply stages and guidance | Up to 850 | Stacked text and illustrations |

## Interaction checks

- Confirmed that Escape closes the menu in all three engines, including WebKit when the trigger has no focus. Material links bring the correct section into view from both the home and quote pages.
- Verified all five supply stages by keyboard, the four expandable guidance sections, language changes with the selected category, the email subject, and the WhatsApp destination and greeting.
- Tested direct tracking links, repeat searches, browser history and recovery from unknown references, rate limiting and service errors in both languages.
- Expanded the supplier form at 320, 390, 768 and 1440 pixels. Rechecked attachment instructions, file status contrast and submission in both languages with local test responses.

All submission and shipping checks used simulated external services. Physical devices and live carrier bookings are outside the test sample.
