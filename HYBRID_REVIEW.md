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
Set RESEND_API_KEY and CONTACT_FROM_EMAIL in Vercel (verified sender domain required); live delivery cannot be tested without these. QR images use an external QR rendering endpoint and should eventually be bundled locally. Resume PDF actions use the browser's Print/Save as PDF, not static PDF downloads. English project and role text remains untranslated in the AR/DE view and must be professionally localized before advertising full translation support.

## Owner edits
src/app/data/royalCareer.ts: email, name, links, jobs, projects, articles.
src/app/data/royalCredentials.ts: issuer records, original preview paths and verification URLs.
src/app/components/royal.css: design and responsive rules.
src/app/translations.ts: original website translations.
src/app/components/RoyalHybrid.tsx: views and interactive features.

## Mandatory review
Check facts and dates against employment and education documents. Confirm SecuTech role before publication. Test real Vercel preview, CV print in 8 languages, original videos, credential links and email delivery. No ATS can be guaranteed 100% compatible. Do not merge until the preview is accepted.
