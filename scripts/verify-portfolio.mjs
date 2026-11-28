import {existsSync,readFileSync,statSync} from 'node:fs';
import {join} from 'node:path';
const root=process.cwd();
const required=[
 'public/brand-amm.png','public/profile.webp','public/royal/linkedin-qr.png',
 'public/royal/portfolio-qr.png','public/royal/resume-qr.png',
 'public/logo-iu.png','public/logo-ict.jpg',
 'public/employers/secutec.webp','public/employers/al-mahira.webp','public/employers/orzala.webp','public/employers/secure-dev-labs.webp','public/projects/orbitwatch.webp',
 'public/proj-leafai.jpg','public/proj-network.jpg','public/proj-autopaper.jpg',
 'public/proj-phishing.jpg','public/proj-climacast.jpg','public/proj-encryption.jpg',
 'src/app/PremiumPortfolio.tsx','src/app/components/premium.css','src/app/data/premiumI18n.ts'
];
const credentials=readFileSync(join(root,'src/app/data/royalCredentials.ts'),'utf8');
for(const match of credentials.matchAll(/\b(?:image|document)\s*:\s*['"]\/([^'"]+)['"]/g))required.push('public/'+match[1]);
const careerSource=readFileSync(join(root,'src/app/data/royalCareer.ts'),'utf8');
for(const m of careerSource.matchAll(/"image":\s*"\/(ach-[^"]+)"/g))required.push('public/'+m[1]);
const missing=[...new Set(required)].filter(p=>!existsSync(join(root,p))||statSync(join(root,p)).size===0);
if(missing.length){console.error('Missing referenced public assets:',missing);process.exit(1)}
for(const projectAsset of [
 'public/projects/tuwaiq-shield.png',
 'public/projects/najd-recon.png',
 'public/projects/saqrintel.webp',
 'public/projects/phishguard.jpg',
 'public/projects/cybercrawler.webp'
])required.push(projectAsset);
const fromLinkedIn=(credentials.match(/"source":"LinkedIn"/g)||[]).length;
const fromExisting=(credentials.match(/"source":"Existing portfolio"/g)||[]).length;
const eventCount=(credentials.match(/"source":"Event \/ recognition"/g)||[]).length;
if(fromLinkedIn!==49||fromExisting!==4||eventCount!==4){
 console.error('Expected 49 LinkedIn non-event records + 4 existing records + 4 event records; got',fromLinkedIn,fromExisting,eventCount);
 process.exit(1);
}
const expectedDocuments=['09NE6SHTIWRE','C6BAGBISN5XV','D6NPZG1BGWFX','FNJGYEJG4LZ5','HO1CYE5BQASP','LGI1T1AEDYX0','SMJX5XW18SG0','U072E2UARDF6','UFQIGO8Q3ZFL','XF5RZZ1FJU19'];
for(const code of expectedDocuments){if(!credentials.includes('Coursera_'+code)){console.error('Credential PDF not mapped: '+code);process.exit(1)}}
const preview=readFileSync(join(root,'src/app/PremiumPortfolio.tsx'),'utf8');
const career=readFileSync(join(root,'src/app/data/royalCareer.ts'),'utf8');
if(!career.includes("id:'tuwaiq'")||!career.includes("id:'crawler'")||!career.includes("id:'mpi'")||!career.includes("Arduino Nano")){
 console.error('Required TUWAIQ, CyberCrawler, or MPI project details missing');process.exit(1);
}
for(const asset of ['tuwaiq-shield.png','najd-recon.png','saqrintel.webp','phishguard.jpg','cybercrawler.webp']){
 if(!preview.includes(asset)){console.error('Project image not wired: '+asset);process.exit(1)}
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
if(print.includes('/profile.jpg')||preview.includes('/profile.jpg')){console.error('Obsolete portrait reference found');process.exit(1)}
if(preview.includes('rp-about-portrait')){console.error('About contains duplicate photo');process.exit(1)}

if(print.includes('rh-disclosure')||print.includes('Two selectable-text, single-column CV layouts')){console.error('Unnecessary resume copy remains');process.exit(1)}
if(!print.includes('const pages=cardSides.map')||!print.includes('iframe')||!print.includes('brand-amm.png')){
 console.error('Two-page card printer / logo integration missing');process.exit(1);
}
console.log('Portfolio assets, source PDFs, brand, localization, light/dark and card-print integrations verified.');
