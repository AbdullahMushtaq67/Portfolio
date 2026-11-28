# Premium portfolio design and content review

This is a **draft pull request**. Main and production remain unchanged.

## Visual system
- Source-of-truth third monogram logo: `public/brand-amm.png`, cropped from the owner's original four-signature sheet. It is always the English AM monogram in EN/AR/DE.
- Light editorial ivory, emerald and muted gold, with persistent dark-mode toggle.
- Responsive project screenshots, actual repository links, issuer/group credential directory and 18px justified About text.
- Original subtle Cloudinary background videos remain in hero and contact.
- Arabic RTL and German translations cover the newly redesigned site. Original proper names and official credential titles are intentionally kept as issued.

## Credentials
- Credential content: `src/app/data/royalCredentials.ts` (issuer, title, original preview, verification URL, original PDF when available).
- Ten Coursera source PDFs now served from `public/credential-documents`, copied byte-for-byte from existing attached_assets blobs.
- Extracted original Coursera public verification URLs from the embedded PDF links; do not invent URLs for remaining credentials.
- Some certificates have only an image preview but no public verification URL. Those display clearly as such.

## Projects
- Use original project screenshot files already in `public/` with corrected subject associations.
- Genuine GitHub repository destinations are set in `src/app/PremiumPortfolio.tsx`, rather than user-profile placeholders.
- Current career summary and project implementation remain data-driven in `src/app/data/royalCareer.ts`.
- The project status and accuracy of claims must still be reviewed by the owner before final public launch.

## Resume and contact
- Reuses the working CV/document printing and the separate two-page QR business card print solution.
- Form sends to the same-origin Vercel endpoint when sender credentials are configured, otherwise through FormSubmit after Gmail address activation.
- Email deliverability cannot be guaranteed without a verified sender and live receipt test.
- Existing résumé in attached_assets includes outdated employer dates; do not publish it as a current CV until reviewed.

## To validate
- npm ci && npm run build; open Vercel preview; check EN/AR/DE, light/dark, 320px–desktop, credentials, links, card print and contact form.
- Human proofread professional Arabic and German translations before public publication.
- If visual/icon issues are found, correct on this review branch; do not merge into main without owner approval.

## Follow-up: section order and newly supplied materials
- Homepage now flows Home → About Me → standalone Education → Credentials; Experience remains its own later section. Existing dark/light colors, videos, brand, project and résumé features are preserved.
- The new photos were visually checked against the originals already in GitHub. The uploaded professional portrait is the same pictured subject as `public/profile.jpg`, and the encryption screenshot matches `public/proj-encryption.jpg`. They are reused, not duplicated.
- All four currently uploaded event/community images already exist as `public/ach-*.jpg`; original Indus AI participation certificate from earlier messages is also present. Added an editable highlight gallery with accurate 'participation', 'appreciation' and 'community feature' labels.
- Added participation certificates as a separate 'Events & Community' issuer group **without invented verification links**. The PakTech Nation feature is not classified as a certificate.
- The Coursera PDFs uploaded again are the same credential IDs already stored under `public/credential-documents`; no duplicate documents were committed.
