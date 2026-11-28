# Credential image intake — owner editing guide

**Current catalogue:** 53 non-event professional/learning records and four separately labelled participation certificates. Add screenshots to the existing issuer/title entry rather than creating a second credential. The build test blocks duplicate title-and-year records.

## November 28, 2026 batch (14 uploaded images)
- Added original preview assets to existing records: Unilever Supply Chain Data Analyst, University of Minnesota Human Resource Management: HR for People Managers, OPSWAT Critical Infrastructure Protection, Oracle Certified Foundations Associate, Oracle Cloud Infrastructure 2025 Certified Foundations Associate and Soft Skills Training.
- Google Project Management, Networking in Google Cloud, and Cisco Ethical Hacker already have preview images, so originals are retained. IBM IT Support already has a full-resolution Coursera PDF and actual public verification URL; retain the PDF as the preferred document rather than replacing it with the tiny JPG.
- One Oracle Foundations image is a duplicate/near-duplicate; do not make a second record just because another image was uploaded.
- Three small certificate-of-completion photos are not legible enough to assign the exact course title confidently; leave them out until higher-resolution images or the actual verification link are available.
- Certificate screenshots show the owner's credentials and are displayed *as provided* (resized for space). The app must not fabricate a verify link when none is supplied.

## Next additions
1. Locate the matching issuing organization and certificate title in `src/app/data/royalCredentials.ts`.
2. If the credential already exists, update only its `image` or `document` and real `verify` URL; do **not** append a duplicate entry.
3. When a new unique credential is provided, confirm issuer, exact title, issue date, and verification URL. Change the expected catalogue count in the verifier only after accurately reconciling the records.
4. Keep original screenshots readable with `object-fit:contain` and open full documents on click. Avoid generating a fake certificate, a fake proof screenshot, or a fake credential URL.
