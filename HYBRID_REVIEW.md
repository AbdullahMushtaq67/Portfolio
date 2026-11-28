# Portfolio — Royal recruiter hybrid PR

This branch preserves the original React/Vite site, the AMM header logo, original Cloudinary hero and contact videos, and the EN/AR/DE interface switcher. It does not edit main.

## Changes
- Emerald/ivory/muted-gold corporate styling and a lightweight CSS 3D security ornament.
- Featured qualifications: Microsoft SC-200, ISO 27001 Lead Auditor, Stanford Code in Place.
- Existing original certificate catalogue moved into a central editable file with issuer + specialization search and all 14 supplied verification URL fields preserved.
- Modern, text-only status-labeled case studies and updated employment chronology in src/app/data/royalCareer.ts.
- Real Medium articles, language-aware resume print-to-PDF templates and a three-QR professional sharing card.
- Vercel serverless contact form for abdullah.mushtaq6876@gmail.com.

## Configuration
Set RESEND_API_KEY and CONTACT_FROM_EMAIL in Vercel (verified sender domain required); live delivery cannot be tested without these. The three scannable QR images are bundled as local PNG assets under public/royal/. Resume PDF actions use the browser's Print/Save as PDF, not static PDF downloads. English project and role text remains untranslated in the AR/DE view and must be professionally localized before advertising full translation support.

## Owner edits
src/app/data/royalCareer.ts: email, name, links, jobs, projects, articles.
src/app/data/royalCredentials.ts: issuer records, original preview paths and verification URLs.
src/app/components/royal.css: design and responsive rules.
src/app/translations.ts: original website translations.
src/app/components/RoyalHybrid.tsx: views and interactive features.

## Mandatory review
Check facts and dates against employment and education documents. Confirm SecuTech role before publication. Test real Vercel preview, CV print in 8 languages, original videos, credential links and email delivery. No ATS can be guaranteed 100% compatible. Do not merge until the preview is accepted.

## About & contact refinement (Nov 2026)
- About uses a gold-edged animated circular portrait and 18px justified description. The metadata panel shows only current location, general experience and EN / AR / UR.
- The card keeps all three printable QR destinations, but removes redundant in-page Website and CV Hub links. Its printable front uses the site's AMM wordmark.
- Contact is now Name + Email + Message. It attempts the Vercel Resend endpoint first; when the Resend sender is not configured (HTTP 503 or missing endpoint), the browser sends an AJAX request to FormSubmit.co using the public contact email. The visitor stays on-page.
- **Mandatory one-time FormSubmit activation:** submit the contact form yourself after preview deployment and click FormSubmit's activation link delivered to abdullah.mushtaq6876@gmail.com. Until the address is confirmed, delivery is pending. FormSubmit is a third-party processor; review its privacy terms before using it. Do not claim live email delivery until a second test message arrives.
- If Vercel Resend is later configured, the same-origin /api/contact endpoint takes precedence. Do not insert API keys into source code; use Vercel encrypted environment variables.

## Print card: fixed blank-page regression
The card print action now creates a temporary isolated iframe containing exactly two print pages. It waits for portrait/QR images and fonts before invoking the browser printer. It no longer prints the full React document with invisible sections taking up layout. A4 paper, background graphics enabled, and browser headers/footers off are recommended for the closest appearance. The standalone card pages are front and back; there are no intentionally blank pages.

## Gmail spam deliverability
For FormSubmit.co, finish the one-time email confirmation, then submit a test form. In Gmail, if the legitimate notification lands in Spam, select Not spam. A narrowly scoped filter on the verified sending address may help; avoid broadly trusting every sender or disabling spam protection. For stronger sender identity, configure a verified custom domain on Resend with SPF/DKIM/DMARC. Inbox delivery cannot be guaranteed or tested from the source repository alone.
