import {existsSync,readFileSync,statSync} from 'node:fs';
import {join} from 'node:path';
const root=process.cwd();
const required=[
 'public/brand-amm.png','public/profile-hq.jpg','public/royal/linkedin-qr.png',
 'public/royal/portfolio-qr.png','public/royal/resume-qr.png',
 'public/logo-iu.png','public/logo-ict.jpg',
 'public/employers/secutec.webp','public/employers/al-mahira.webp','public/employers/orzala.webp','public/employers/secure-dev-labs.webp','public/projects/orbitwatch-logo.jpeg',
 'public/proj-leafai.jpg','public/proj-network.jpg','public/proj-autopaper.jpg',
 'public/proj-phishing.jpg','public/proj-climacast.jpg','public/proj-encryption.jpg',
 'src/app/PremiumPortfolio.tsx','src/app/components/premium.css','src/app/data/premiumI18n.ts'
];
const credentials=readFileSync(join(root,'src/app/data/royalCredentials.ts'),'utf8');
for(const match of credentials.matchAll(/["']?(?:image|document)["']?\s*:\s*['"]\/([^'"]+)['"]/g))required.push('public/'+match[1]);
const careerSource=readFileSync(join(root,'src/app/data/royalCareer.ts'),'utf8');
for(const m of careerSource.matchAll(/"image":\s*"\/(ach-[^"]+)"/g))required.push('public/'+m[1]);
for(const projectAsset of ['tuwaiq-shield.png','najd-recon.png','saqrintel.webp','phishguard.jpg','cybercrawler.webp','orbitwatch-logo.jpeg'])required.push('public/projects/'+projectAsset);
const missing=[...new Set(required)].filter(p=>!existsSync(join(root,p))||statSync(join(root,p)).size===0);
if(missing.length){console.error('Missing referenced public assets:',missing);process.exit(1)}

// Prevent uploading the same certificate twice when new images arrive.
const catalogue=JSON.parse(credentials.slice(credentials.indexOf('= {',credentials.indexOf('export const certifications'))+2,credentials.indexOf('\n};')+2));
const records=Object.values(catalogue).flat();
if(records.length!==42||new Set(records.map(c=>c.name.toLowerCase())).size!==42||records.some(c=>!c.image&&!c.document)||Object.values(catalogue).some(a=>!a.length)){console.error('Expected 42 distinct credentials with documents and nonempty issuer categories');process.exit(1)}
const preview=readFileSync(join(root,'src/app/PremiumPortfolio.tsx'),'utf8');
const career=readFileSync(join(root,'src/app/data/royalCareer.ts'),'utf8');
if(!career.includes("id:'tuwaiq'")||!career.includes("id:'crawler'")||!career.includes("id:'mpi'")||!career.includes("Arduino Nano")){
 console.error('Required TUWAIQ, CyberCrawler, or MPI project details missing');process.exit(1);
}
for(const asset of ['tuwaiq-shield.png','najd-recon.png','saqrintel.webp','phishguard.jpg','cybercrawler.webp']){
 if(!preview.includes(asset)){console.error('Project image not wired: '+asset);process.exit(1)}
}
// Project screenshots must correspond to their actual projects, and both evidence collections must open full-size.
const exactProjectMedia=[
 ["plant:{image:'/proj-autopaper.jpg'","Plant Disease Prediction / LeafScan UI"],
 ["network:{image:'/proj-phishing.jpg'","Cisco Packet Tracer topology"],
 ["projectMedia.autopaper={image:'/proj-leafai.jpg'}","Question Paper Formation Software"],
 ["projectMedia.urgov={image:'/proj-network.jpg'}","urGovernment login"],
 ["orbitwatch:{image:'/projects/orbitwatch-logo.jpeg'","OrbitWatch workspace"]
];
for(const [needle,desc] of exactProjectMedia){
 if(!preview.includes(needle)){console.error('Incorrect project screenshot mapping for '+desc);process.exit(1)}
}
for(const token of ['rp-cert-gallery-card','rp-cert-gallery-thumb','rp-document-open','rp-project-photo','setPreviewModal(true)']){
 if(!preview.includes(token)){console.error('Image gallery or full-size image viewer missing: '+token);process.exit(1)}
}
const styling=readFileSync(join(root,'src/app/components/premium.css'),'utf8');
for(const token of ['.rp-project-photo','.rp-cert-gallery-thumb','.rp-about-card-wide{box-sizing:border-box;width:100%;max-width:none','object-fit:contain']){
 if(!styling.includes(token)){console.error('Responsive image fit or About sizing missing: '+token);process.exit(1)}
}
if(!preview.includes('base.education.map')||!preview.includes('/logo-iu.png')||!preview.includes('/logo-ict.jpg')){console.error('Three education cards with matched issuer logos are required');process.exit(1)}
if(!preview.includes('rp-dark')||!preview.includes('data/royalCredentials')||!preview.includes('brand-amm.png')){
 console.error('Premium theme / credentials / brand integration missing');process.exit(1);
}
const i18n=readFileSync(join(root,'src/app/data/premiumI18n.ts'),'utf8');
for(const token of ['en:{','ar:{','de:{','projectTranslations','workTranslations']){
 if(!i18n.includes(token)){console.error('Localization missing '+token);process.exit(1)}
}
const print=readFileSync(join(root,'src/app/components/RoyalHybrid.tsx'),'utf8');
if(!print.includes('rh-exec-layout')||!print.includes('rh-print-classic')||!print.includes('rh-print-executive')||!print.includes("querySelector<HTMLElement>('.rh-print-'+template)")){
 console.error('Classic and Executive print templates must remain distinct and selectable');process.exit(1);
}
if(!print.includes('const content=cvSource.outerHTML')){console.error('CV printer must preserve Executive document classes');process.exit(1)}
if(print.includes('/profile.jpg')||preview.includes('/profile.jpg')){console.error('Obsolete portrait reference found');process.exit(1)}
if(preview.includes('rp-about-portrait')){console.error('About contains duplicate photo');process.exit(1)}

if(print.includes('rh-disclosure')||print.includes('Two selectable-text, single-column CV layouts')){console.error('Unnecessary resume copy remains');process.exit(1)}
if(!print.includes('const pages=cardSides.map')||!print.includes('iframe')||!print.includes('brand-amm.png')){
 console.error('Two-page card printer / logo integration missing');process.exit(1);
}
console.log('Portfolio assets, source PDFs, 42 curated credentials, deduplication, brand, localization, themes and CV/card-print templates verified.');
