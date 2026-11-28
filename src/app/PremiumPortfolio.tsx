import {useEffect,useMemo,useState} from 'react';
import {ArrowDown,ArrowRight,ArrowUpRight,Check,ChevronDown,ChevronLeft,ChevronRight,Download,ExternalLink,FileText,Github,Globe,Instagram,Linkedin,Mail,MapPin,Menu,Moon,Search,ShieldCheck,Sun,X,Facebook} from 'lucide-react';
import {translations} from './translations';
import {profile,work,projects,articles,highlights,type PortfolioProject,type UiLanguage} from './data/royalCareer';
import {certifications,allCredentials,professionalCredentialCount} from './data/royalCredentials';
import {premiumText,projectTranslations,workTranslations,articleSummaries,type PremiumLanguage} from './data/premiumI18n';
import {RoyalResumeHub,RoyalContact} from './components/RoyalHybrid';
import './components/premium.css';

const heroVideo='https://res.cloudinary.com/da76ww9ps/video/upload/v1780159913/hero-bg-ikK1LdWz_cghkxm.mp4';
const contactVideo='https://res.cloudinary.com/da76ww9ps/video/upload/v1780397998/security-video-BYriqXQY_nfmcn0.webm';
const projectMedia:Record<string,{image?:string;url?:string}>={
 orbitwatch:{image:'/projects/orbitwatch.webp',url:'https://github.com/AbdullahMushtaq67/Orbit-Watch'},
 tuwaiq:{image:'/projects/tuwaiq-shield.png',url:'https://github.com/AbdullahMushtaq67/TUWAIQ-Shield'},
 najd:{image:'/projects/najd-recon.png',url:'https://github.com/AbdullahMushtaq67/NAJD-Recon'},
 saqr:{image:'/projects/saqrintel.webp',url:'https://github.com/AbdullahMushtaq67/SAQRIntel'},
 phishguard:{image:'/projects/phishguard.jpg',url:'https://github.com/AbdullahMushtaq67/PhishingGuard'},
 crawler:{image:'/projects/cybercrawler.webp'},
 climacast:{image:'/proj-climacast.jpg'},
 plant:{image:'/proj-autopaper.jpg',url:'https://github.com/AbdullahMushtaq67/LeafScan'},
 network:{image:'/proj-phishing.jpg'},
 encryption:{image:'/proj-encryption.jpg',url:'https://github.com/AbdullahMushtaq67/Encryption-App'},
};
const extraProjects:PortfolioProject[]=[
 {id:'autopaper',title:'Question Paper Formation Software',category:'Education technology',status:'Demonstrated interface',
  summary:'Question-paper creation software with subject, class, marks and question selection.',
  problem:'Manual exam preparation is time-consuming.',approach:'Design a form-based interface for multiple-choice and long questions, editing and paper generation.',
  outcome:'The uploaded screenshot demonstrates the project interface and its listed capabilities.',
  stack:['Web application','Education','Document generation']},
 {id:'urgov',title:'urGovernment App',category:'Web application',status:'Interface screenshot',
  summary:'A sign-in interface for a government-themed web application.',
  problem:'Service applications need clear account access screens.',approach:'A focused username-and-password entry interface.',
  outcome:'The supplied screenshot shows the sign-in screen. Server features have not been verified.',
  stack:['Web UI','Authentication interface']}
];
projectMedia.autopaper={image:'/proj-leafai.jpg'};
projectMedia.urgov={image:'/proj-network.jpg'};
const everyProject=[...projects,...extraProjects];
const experienceLogos:Record<string,{src:string;alt:string}>={
 secut:{src:'/employers/secutec.webp',alt:'SecuTech Arabia'},
 mahira:{src:'/employers/al-mahira.webp',alt:'Al-Mahira Workshop W.L.L.'},
 orzala:{src:'/employers/orzala.webp',alt:'Orzala Academy'},
 soc:{src:'/employers/secure-dev-labs.webp',alt:'Secure Dev Labs'}
};
const featuredIds=['orbitwatch','tuwaiq','najd','saqr','phishguard','crawler','plant','climacast','encryption'];
const siteSocials=[
 {label:'LinkedIn',url:profile.linkedIn,Icon:Linkedin},
 {label:'GitHub',url:profile.github,Icon:Github},
 {label:'Instagram',url:'https://www.instagram.com/am_2k2_?igsh=MWJyc2VtMHF6cHpzMQ%3D%3D&utm_source=qr',Icon:Instagram},
 {label:'Facebook',url:'https://www.facebook.com/share/1ESTADtLDz/?mibextid=wwXIfr',Icon:Facebook},
 {label:'X',url:'https://x.com/__abdullah20__?s=11',Icon:ExternalLink},
 {label:'Medium',url:profile.medium,Icon:FileText},
];
const safeExternal=(u?:string)=>Boolean(u&&/^https:\/\//i.test(u));
const isoFields:Record<string,Record<PremiumLanguage,string>>={
 'Cybersecurity':{en:'Cybersecurity',ar:'الأمن السيبراني',de:'Cybersicherheit'},
 'Governance & GRC':{en:'Governance & GRC',ar:'الحوكمة والمخاطر والامتثال',de:'Governance & GRC'},
 'Cloud & Networking':{en:'Cloud & Networking',ar:'الحوسبة السحابية والشبكات',de:'Cloud & Netzwerke'},
 'AI & Data':{en:'AI & Data',ar:'الذكاء الاصطناعي والبيانات',de:'KI & Daten'},
 'Management':{en:'Management',ar:'الإدارة',de:'Management'},
 'IT & Technology':{en:'IT & Technology',ar:'تقنية المعلومات',de:'IT & Technologie'}
};
const groupName=(key:string,lang:PremiumLanguage)=>isoFields[key]?.[lang]||key;

const categoryLabels:Record<string,{ar:string;de:string}>={
 'Adversarial AI Security':{ar:'أمن الذكاء الاصطناعي الهجومي',de:'Adversarial AI Security'},
 'Robotics & Embedded Systems':{ar:'الروبوتات والأنظمة المدمجة',de:'Robotik & Embedded Systems'},
 'Distributed Computing':{ar:'الحوسبة الموزعة',de:'Verteiltes Rechnen'},

 'Cloud observability':{ar:'مراقبة الأنظمة السحابية',de:'Cloud-Observability'},
 'Security engineering':{ar:'هندسة الأمن السيبراني',de:'Security Engineering'},
 'Threat intelligence':{ar:'استخبارات التهديدات',de:'Threat Intelligence'},
 'Security awareness':{ar:'التوعية الأمنية',de:'Sicherheitsbewusstsein'},
 'Application development':{ar:'تطوير التطبيقات',de:'Anwendungsentwicklung'},
 'Applied AI':{ar:'الذكاء الاصطناعي التطبيقي',de:'Angewandte KI'},
 Infrastructure:{ar:'البنية التحتية',de:'Infrastruktur'},
 Engineering:{ar:'الهندسة التقنية',de:'Engineering'},
 'Application security':{ar:'أمن التطبيقات',de:'Anwendungssicherheit'},
 'Education technology':{ar:'تقنيات التعليم',de:'Bildungstechnologie'},
 'Web application':{ar:'تطبيق ويب',de:'Webanwendung'}
};
const statusLabels:Record<string,{ar:string;de:string}>={
 'Research prototype':{ar:'نموذج بحثي أولي',de:'Forschungsprototyp'},
 'Built · Jul 2026':{ar:'مكتمل · يوليو ٢٠٢٦',de:'Umgesetzt · Juli 2026'},
 'University project · Jun 2026':{ar:'مشروع جامعي · يونيو ٢٠٢٦',de:'Hochschulprojekt · Juni 2026'},

 'In development · FYP':{ar:'قيد التطوير · مشروع التخرج',de:'In Entwicklung · Abschlussprojekt'},
 'Project source developed':{ar:'المصدر البرمجي متوفر',de:'Quellcode vorhanden'},
 Prototype:{ar:'نموذج أولي',de:'Prototyp'},
 'Working student prototype':{ar:'نموذج طلابي عملي',de:'Studentischer Funktionsprototyp'},
 Built:{ar:'تم التطوير',de:'Entwickelt'},
 'Student project':{ar:'مشروع طلابي',de:'Studienprojekt'},
 'Completed lab':{ar:'مختبر مكتمل',de:'Abgeschlossenes Laborprojekt'},
 'Project built':{ar:'تم تطوير المشروع',de:'Projekt umgesetzt'},
 'Demonstrated interface':{ar:'واجهة موثقة',de:'Demonstrierte Benutzeroberfläche'},
 'Interface screenshot':{ar:'صورة للواجهة',de:'Screenshot der Oberfläche'}
};
const translateLabel=(key:string,locale:PremiumLanguage,dict:Record<string,{ar:string;de:string}>)=>locale==='en'?key:dict[key]?.[locale]||key;
const formatPlace=(place:string,locale:PremiumLanguage)=>{
 const trimmed=place.replace(/\s*· Confirm.*$/,'');
 if(locale==='en')return trimmed;
 const parts=trimmed.split(' · ');
 const lookup:Record<string,{ar:string;de:string}>={
 'Saudi Arabia':{ar:'السعودية',de:'Saudi-Arabien'},Bahrain:{ar:'البحرين',de:'Bahrain'},
 Remote:{ar:'عن بُعد',de:'Remote'},Hybrid:{ar:'هجين',de:'Hybrid'},
 'Islamabad, Pakistan':{ar:'إسلام آباد، باكستان',de:'Islamabad, Pakistan'}
 };
 return parts.map(p=>lookup[p]?.[locale]||p).join(' · ');
};
const formatPeriod=(period:string,locale:PremiumLanguage)=>locale==='ar'?period.replace('Present','حتى الآن'):locale==='de'?period.replace('Present','heute'):period;


function Brand({inverse=false}:{inverse?:boolean}){
 return <span className={'rp-brand '+(inverse?'rp-brand-inverse':'')}>
  <img src="/brand-amm.png" alt="AMM — signature monogram" width="78" height="46"/>
  <span className="rp-brand-copy"><strong>Abdullah Mohammad Mushtaq</strong><small>Security · Systems · Trust</small></span>
 </span>;
}
function SectionIntro({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){
 return <div className="rp-sectionintro"><span className="rp-eyebrow">{eyebrow}</span><h2>{title}</h2>{description&&<p>{description}</p>}</div>;
}
export default function PremiumPortfolio(){
 const [lang,setLang]=useState<PremiumLanguage>('en');
 const [theme,setTheme]=useState<'light'|'dark'>('light');
 const [menuOpen,setMenuOpen]=useState(false);
 const [showAllProjects,setShowAllProjects]=useState(false);
 const [showAllCredentials,setShowAllCredentials]=useState(false);
 const [search,setSearch]=useState('');
 const [issuer,setIssuer]=useState('');
 const [field,setField]=useState('');
 const [selectedCredId,setSelectedCredId]=useState('');
 const [previewModal,setPreviewModal]=useState(false);
 const [imageZoom,setImageZoom]=useState(1);
 const [projectPreviewId,setProjectPreviewId]=useState<string|null>(null);
 const [highlightOpen,setHighlightOpen]=useState<string|null>(null);
 const [expandedProject,setExpandedProject]=useState<string|null>(null);
 useEffect(()=>{
  if(!previewModal&&!highlightOpen&&!projectPreviewId)return;
  const close=(event:KeyboardEvent)=>{if(event.key==='Escape'){setPreviewModal(false);setHighlightOpen(null);setProjectPreviewId(null)}};
  window.addEventListener('keydown',close);
  return ()=>window.removeEventListener('keydown',close);
 },[previewModal,highlightOpen,projectPreviewId]);
 useEffect(()=>{try{const saved=window.localStorage.getItem('abdullah-portfolio-theme');if(saved==='dark'||saved==='light')setTheme(saved)}catch{}},[]);
 useEffect(()=>{try{window.localStorage.setItem('abdullah-portfolio-theme',theme)}catch{}},[theme]);
 useEffect(()=>{document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.lang=lang},[lang]);
 useEffect(()=>{if(!previewModal&&!highlightOpen)return;function close(e:KeyboardEvent){if(e.key==='Escape'){setPreviewModal(false);setHighlightOpen(null)}}window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[previewModal,highlightOpen]);
 useEffect(()=>setImageZoom(1),[previewModal,projectPreviewId,selectedCredId]);
 const t=premiumText[lang],base=translations[lang];
 const orgs=useMemo(()=>Object.keys(certifications).sort((a,b)=>a.localeCompare(b)),[]);
 const fields=useMemo(()=>Array.from(new Set(allCredentials.flatMap(c=>c.fields))).sort(),[]);
 const matching=useMemo(()=>allCredentials.filter(c=>(!issuer||c.issuer===issuer)&&(!field||c.fields.includes(field))&&(!search||[c.name,c.issuer,...c.fields].join(' ').toLowerCase().includes(search.toLowerCase()))),[issuer,field,search]);
 const spotlight=allCredentials.find(c=>c.id===selectedCredId)||allCredentials.find(c=>c.name==='IBM Cybersecurity Analyst')||allCredentials.find(c=>c.document||c.image)||allCredentials[0];
 const filteredList=showAllCredentials?matching:matching.slice(0,9);
 const displayProjects=showAllProjects?everyProject:everyProject.filter(p=>featuredIds.includes(p.id));
 const featured=[{small:'Microsoft',title:'SC-200',hint:'Security Operations Analyst',find:'SC-200'},
  {small:'ISO/IEC 27001',title:'Lead Auditor',hint:'Information Security',find:'27001:2022'},
  {small:'Stanford',title:'Code in Place',hint:'Programming education',find:'Code in Place'}];
 const openCred=(c:typeof allCredentials[number])=>{setSelectedCredId(c.id);document.getElementById('credentials')?.scrollIntoView({behavior:'smooth',block:'start'})};
 const sourceFor=(c:typeof allCredentials[number])=>c.document||c.image;
 return <div className={'rp-site '+(theme==='dark'?'rp-dark':'rp-light')} dir={lang==='ar'?'rtl':'ltr'}>
  <a className="rp-skip" href="#home">Skip to content</a>
  <header className="rp-header">
   <div className="rp-container rp-header-inner">
    <a href="#home" aria-label="Home" className="rp-brand-link" onClick={()=>setMenuOpen(false)}><Brand/></a>
    <nav aria-label="Main navigation" className={'rp-nav '+(menuOpen?'rp-nav-open':'')}>
      {(['home','about','education','credentials','projects','experience','writing','resume','contact'] as const).map(id=><a key={id} href={'#'+id} onClick={()=>setMenuOpen(false)}>{t.nav[id]}</a>)}
    </nav>
    <div className="rp-toptools">
     <label className="rp-lang"><Globe size={14}/><span className="rp-sr-only">{t.langLabel}</span><select value={lang} onChange={e=>{setLang(e.target.value as PremiumLanguage);setMenuOpen(false)}} aria-label={t.langLabel}><option value="en">English</option><option value="ar">العربية</option><option value="de">Deutsch</option></select></label>
     <button type="button" className="rp-iconbutton rp-theme" onClick={()=>setTheme(v=>v==='light'?'dark':'light')} title={theme==='dark'?t.themeLight:t.themeDark} aria-label={theme==='dark'?t.themeLight:t.themeDark}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
     <button type="button" className="rp-iconbutton rp-menu-btn" onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={t.menu}>{menuOpen?<X size={20}/>:<Menu size={20}/>}</button>
    </div>
   </div>
  </header>

  <main>
   <section className="rp-hero" id="home">
    <video autoPlay muted loop playsInline preload="none" className="rp-hero-video" aria-hidden="true"><source src={heroVideo} type="video/mp4"/></video>
    <div className="rp-container rp-hero-grid">
      <div className="rp-hero-copy">
        <span className="rp-eyebrow">{t.eyebrow}</span>
        <span className="rp-introducing">{t.intro}</span>
        <h1>{lang==='ar'?profile.nameArabic:<>Abdullah<br/>Mohammad<br/><span>Mushtaq.</span></>}</h1>
        <h3>{t.subtitle}</h3>
        <p>{t.heroDesc}</p>
        <div className="rp-hero-actions"><a className="rp-button rp-primary" href="#resume"><Download size={16}/>{t.resumeCta}</a><a className="rp-button rp-outline" href="#projects">{t.projectsCta}<ArrowUpRight size={16}/></a><a className="rp-button rp-minimal" href="#contact">{t.contactCta}<ArrowRight size={16}/></a></div>
        <div className="rp-location"><MapPin size={15}/>{t.location}</div>
        <div className="rp-hero-credentials"><span>Microsoft SC-200</span><span>ISO 27001 LA</span><span>Stanford Code in Place</span></div>
      </div>
      <div className="rp-hero-art"><div className="rp-portrait-orbit"><div className="rp-portrait"><img src="/profile.webp" alt="Professional portrait" fetchPriority="high"/></div></div><span className="rp-portrait-vertical">SECURITY  ·  SYSTEMS  ·  TRUST</span><span className="rp-portrait-plaque"><ShieldCheck size={18}/><span>{t.trusted}</span></span></div>
    </div>
    <div className="rp-container rp-scroll-indicator"><ArrowDown size={13}/>{t.milestones}</div>
   </section>
   <div className="rp-milestone-section"><div className="rp-container rp-milestone-grid">
   {featured.map((item,i)=><a href="#credentials" key={item.title} onClick={()=>{const cred=allCredentials.find(c=>c.name.includes(item.find));if(cred)setSelectedCredId(cred.id)}}><span className="rp-milestone-index">{String(i+1).padStart(2,'0')}</span><div><small>{item.small}</small><strong>{item.title}</strong><span>{item.hint}</span></div><ArrowUpRight size={15}/></a>)}
   </div></div>

   {/* About and Education now precede the credentials, without changing other content. */}
   <section className="rp-section rp-about-section" id="about">
    <div className="rp-container">
      <SectionIntro eyebrow={t.aboutEyebrow} title={t.aboutTitle}/>
      <div className="rp-about-card rp-about-card-wide">
        
        <div className="rp-about-description">
          <strong>{t.aboutLabel}</strong>
          {[base.aboutP1,base.aboutP2,base.aboutP3].map((paragraph,i)=><p key={i}>{paragraph}</p>)}
          <div className="rp-about-facts">
            <span>{t.currentBase}<strong>{t.location}</strong></span>
            <span>{t.languages}<strong>{t.languageValues}</strong></span>
          </div>
        </div>
      </div>
    </div>
   </section>
   <section className="rp-section rp-education-section" id="education">
    <div className="rp-container">
      <SectionIntro eyebrow={t.educationEyebrow} title={t.educationTitle} description={t.educationDesc}/>
      <div className="rp-education rp-education-cards">
        {base.education.map((entry,i)=><article key={entry.degree}>
          <div className="rp-education-card-header">
            <span className="rp-education-logo">
              {i===0?<img src="/logo-iu.png" alt="Iqra University logo" loading="lazy"/>:
               i===1?<img src="/logo-ict.jpg" alt="Iqra College of Technology and Skills logo" loading="lazy"/>:
               <span className="rp-education-text-logo" aria-label="Alison">Alison</span>}
            </span>
            <span className="rp-education-index">{String(i+1).padStart(2,'0')}</span>
          </div>
          <strong>{entry.degree}</strong>
          <span>{entry.institution}</span>
          <small>{entry.period}</small>
        </article>)}
      </div>
    </div>
   </section>
   <section className="rp-section rp-credentials-section" id="credentials">
    <div className="rp-container">
     <div className="rp-sectiontop"><div><SectionIntro eyebrow={t.credentialsEyebrow} title={t.credentialsTitle} description={t.credentialsDesc}/><span className="rp-credential-total">{professionalCredentialCount} {lang==='ar'?'مؤهلاً مهنياً وتعليمياً':lang==='de'?'berufliche und fachliche Qualifikationen':'professional & learning credentials'}</span></div><button className="rp-textbutton" onClick={()=>setShowAllCredentials(true)}>{t.allCredentials}<ArrowUpRight size={16}/></button></div>
     <div className="rp-credential-showcase">
      <div className="rp-preview-pane">
       <div className="rp-preview-label"><span>{t.credentialCollection}</span><small>{String(allCredentials.indexOf(spotlight)+1).padStart(2,'0')} / {allCredentials.length}</small></div>
       <div className="rp-document-frame">
         {spotlight.image?<button type="button" className="rp-document-open" onClick={()=>setPreviewModal(true)} aria-label={t.viewDocument+' — '+spotlight.name}><img src={spotlight.image} alt={spotlight.name} loading="lazy"/><span className="rp-document-open-hint">{t.viewDocument}<ExternalLink size={15}/></span></button>:spotlight.document?<object data={spotlight.document+'#toolbar=0&navpanes=0'} type="application/pdf" aria-label={spotlight.name}><div className="rp-document-placeholder"><FileText size={48}/><span>{spotlight.name}</span></div></object>:<div className="rp-document-placeholder"><ShieldCheck size={46}/><span>{spotlight.issuer}</span><small>{t.credentialNoImage}</small></div>}
       </div>
       <div className="rp-preview-buttons"><button aria-label="Previous certificate" onClick={()=>setSelectedCredId(allCredentials[(allCredentials.indexOf(spotlight)-1+allCredentials.length)%allCredentials.length].id)}><ChevronLeft size={17}/></button><span>{t.viewPreview}</span><button aria-label="Next certificate" onClick={()=>setSelectedCredId(allCredentials[(allCredentials.indexOf(spotlight)+1)%allCredentials.length].id)}><ChevronRight size={17}/></button></div>
      </div>
      <div className="rp-preview-info"><span className="rp-eyebrow">{t.featured}</span><h3>{spotlight.name}</h3><p className="rp-issuer-line">{spotlight.issuer}{spotlight.year?' · '+spotlight.year:''}</p><p>{t.credentialsDesc}</p>
       <div className="rp-quick-credentials">{[...allCredentials.filter(c=>c.name.includes('SC-200')), ...allCredentials.filter(c=>c.name.includes('27001:2022')),...allCredentials.filter(c=>c.name.includes('Code in Place')), ...allCredentials.filter(c=>c.verify)].filter((c,i,a)=>a.findIndex(x=>x.id===c.id)===i).slice(0,4).map((c,i)=><button key={c.id} className={spotlight.id===c.id?'rp-quick-active':''} onClick={()=>setSelectedCredId(c.id)}><span>{String(i+1).padStart(2,'0')}</span>{c.name}<ArrowUpRight size={15}/></button>)}</div>
       <div className="rp-credential-actions">{safeExternal(spotlight.verify)?<a className="rp-button rp-primary" target="_blank" rel="noopener noreferrer" href={spotlight.verify}>{t.verify}<ExternalLink size={15}/></a>:<span className="rp-verification-note">{t.verificationPending}</span>}
       {sourceFor(spotlight)&&<button type="button" className="rp-button rp-outline" onClick={()=>setPreviewModal(true)}>{t.viewDocument}<ArrowUpRight size={15}/></button>}</div>
      </div>
     </div>
     <div className="rp-credential-filters"><label className="rp-credential-search"><Search size={17}/><input type="search" placeholder={t.search} aria-label={t.search} value={search} onChange={e=>setSearch(e.target.value)}/></label><select value={issuer} onChange={e=>setIssuer(e.target.value)} aria-label={t.allIssuers}><option value="">{t.allIssuers}</option>{orgs.map(o=><option key={o} value={o}>{o}</option>)}</select><select value={field} onChange={e=>setField(e.target.value)} aria-label={t.allFields}><option value="">{t.allFields}</option>{fields.map(f=><option key={f} value={f}>{groupName(f,lang)}</option>)}</select></div>
     <div className="rp-issuer-chips">{['',...orgs].map(o=><button key={o} className={issuer===o?'rp-active':''} onClick={()=>{setIssuer(o);setShowAllCredentials(false)}}>{o||t.allIssuers}</button>)}</div>
     <div className="rp-cert-list">{filteredList.map(c=><article className={'rp-cert-gallery-card '+(spotlight.id===c.id?'rp-selected':'')} key={c.id}>
       <button className="rp-cert-gallery-thumb" type="button" aria-label={(sourceFor(c)?t.viewDocument:t.viewPreview)+' — '+c.name} onClick={()=>{setSelectedCredId(c.id);if(sourceFor(c))setPreviewModal(true);else openCred(c)}}>
        {c.image?<img src={c.image} alt={c.name+' — '+c.issuer} loading="lazy" decoding="async"/>:c.document?<span className="rp-cert-gallery-fallback"><FileText size={39}/><small>PDF</small></span>:<span className="rp-cert-gallery-fallback"><ShieldCheck size={40}/><small>{t.credentialNoImage}</small></span>}
        {sourceFor(c)&&<span className="rp-cert-gallery-zoom"><ExternalLink size={15}/>{t.viewDocument}</span>}
       </button>
       <div className="rp-cert-gallery-body">
        <small className="rp-cert-gallery-issuer">{c.issuer}{c.year?' · '+c.year:''}</small>
        <button className="rp-cert-gallery-title" type="button" onClick={()=>openCred(c)}>{c.name}</button>
        <div className="rp-cert-gallery-actions">
         {safeExternal(c.verify)?<a href={c.verify} target="_blank" rel="noopener noreferrer" aria-label={t.verify+' — '+c.name}><Check size={14}/>{t.verify}</a>:<span>{t.verificationPending}</span>}
         {sourceFor(c)&&<button type="button" onClick={()=>{setSelectedCredId(c.id);setPreviewModal(true)}}>{t.viewDocument}<ArrowUpRight size={13}/></button>}
        </div>
       </div>
      </article>)}</div>
     {matching.length===0&&<p className="rp-empty">{lang==='ar'?'لا توجد شهادات مطابقة لخيارات البحث.':lang==='de'?'Keine passenden Zertifikate gefunden.':'No credentials match these filters.'}</p>}
     {matching.length>filteredList.length&&<button className="rp-loadmore" onClick={()=>setShowAllCredentials(true)}>{t.viewMore}<ChevronDown size={16}/></button>}
    </div>
   </section>

   <section className="rp-section rp-highlights-section" id="highlights">
     <div className="rp-container">
       <SectionIntro eyebrow={t.highlightsEyebrow} title={t.highlightsTitle} description={t.highlightsDesc}/>
       <div className="rp-highlights-grid">
         {highlights.map(h=><button type="button" className="rp-highlight-card" key={h.id} onClick={()=>setHighlightOpen(h.id)} aria-label={t.viewHighlight+' — '+h.title}>
           <img src={h.image} alt={h.title} loading="lazy"/>
           <span className="rp-highlight-meta">{h.type==='Participation'?t.highlightParticipation:h.type==='Appreciation'?t.highlightAppreciation:t.highlightCommunity} · {h.year}</span>
           <strong>{h.title}</strong>
           <span className="rp-highlight-view">{t.viewHighlight}<ArrowUpRight size={15}/></span>
         </button>)}
       </div>
     </div>
   </section>
   <section className="rp-section rp-projects-section" id="projects"><div className="rp-container">
     <div className="rp-sectiontop"><SectionIntro eyebrow={t.projectsEyebrow} title={t.projectsTitle} description={t.projectsDesc}/><button className="rp-textbutton" onClick={()=>setShowAllProjects(v=>!v)}>{showAllProjects?t.viewLess:t.allProjects}<ArrowUpRight size={16}/></button></div>
     <div className="rp-project-list">{displayProjects.map((p,i)=>{
      const localized=lang==='en'?p:projectTranslations[lang][p.id];
      const media=projectMedia[p.id];const expanded=expandedProject===p.id;
      return <article className={'rp-project-row '+(media?.image?'rp-with-image':'')} key={p.id}>
        <span className="rp-row-number">{String(i+1).padStart(2,'0')}</span>
        {media?.image&&<button className="rp-project-photo" type="button" aria-label={(lang==='ar'?'عرض الصورة':lang==='de'?'Bild ansehen':'View Image')+' — '+p.title} onClick={()=>setProjectPreviewId(p.id)}>
         <img className="rp-project-image" src={media.image} alt={p.id==='crawler'?'CyberCrawler exhibition photo with three contributors':p.id==='saqr'?'SAQRIntel FastAPI server running in a terminal':p.title+' original project screenshot'} loading="lazy"/>
         <span className="rp-project-photo-zoom"><ExternalLink size={14}/>{(lang==='ar'?'عرض الصورة':lang==='de'?'Bild ansehen':'View Image')}</span>
        </button>}
        <div className="rp-project-content"><small>{translateLabel(p.category,lang,categoryLabels)} · {translateLabel(p.status,lang,statusLabels)}</small><h3>{p.title}</h3><p>{localized?.summary||p.summary}</p><div className="rp-tech-tags">{p.stack.slice(0,5).map(x=><span key={x}>{x}</span>)}</div>
          {expanded&&<div className="rp-project-details"><strong>{t.projectProblem}</strong><p>{localized?.problem||p.problem}</p><strong>{t.projectApproach}</strong><p>{localized?.approach||p.approach}</p><strong>{t.projectOutcome}</strong><p>{localized?.outcome||p.outcome}</p></div>}</div>
        <div className="rp-project-actions">{safeExternal(media?.url)&&<a href={media!.url} target="_blank" rel="noopener noreferrer" aria-label={p.title+' GitHub'} title={t.github}><Github size={17}/></a>}<button type="button" aria-label={t.caseStudy+' — '+p.title} onClick={()=>setExpandedProject(expanded?null:p.id)}><ArrowUpRight size={17}/></button></div>
       </article>})}</div>
   </div></section>

   <section className="rp-trust-section"><div className="rp-container rp-trust-card"><div className="rp-trust-copy"><span className="rp-eyebrow">{t.trustEyebrow}</span><h2>{t.trustTitle}</h2><p>{t.trustDesc}</p><div className="rp-trust-points">{[[t.trust1,t.trust1d],[t.trust2,t.trust2d],[t.trust3,t.trust3d]].map(([title,desc],i)=><div key={title}><small>0{i+1}</small><strong>{title}</strong><span>{desc}</span></div>)}</div></div><div className="rp-trust-emblem"><div className="rp-trust-ring"><ShieldCheck size={92} strokeWidth={.65}/></div></div></div></section>

   <section className="rp-section rp-career-section" id="experience"><div className="rp-container rp-career-grid">
      <div><SectionIntro eyebrow={t.experienceEyebrow} title={t.experienceTitle} description={t.experienceDesc}/><div className="rp-career-list">{work.map((w,i)=>{const l=lang==='en'?null:workTranslations[lang][w.id];return <article key={w.id}><span className="rp-career-index">{String(i+1).padStart(2,'0')}</span><div className="rp-career-employer-logo">{experienceLogos[w.id]?<img src={experienceLogos[w.id].src} alt={experienceLogos[w.id].alt+" logo"} loading="lazy"/>:<span aria-hidden="true">{w.organization.slice(0,2).toUpperCase()}</span>}</div><div className="rp-career-copy"><h3>{l?.role||w.role}</h3><strong>{w.organization}</strong><small>{formatPlace(w.place,lang)} · {formatPeriod(w.dates,lang)}</small>{i<3&&<p>{l?.highlights[0]||w.highlights[0]}</p>}</div></article>})}</div></div>
   </div></section>

   <section className="rp-section rp-writing-section" id="writing"><div className="rp-container"><div className="rp-sectiontop"><SectionIntro eyebrow={t.writingEyebrow} title={t.writingTitle} description={t.writingDesc}/><a className="rp-textbutton" href={profile.medium} target="_blank" rel="noopener noreferrer">{t.viewAllWriting}<ArrowUpRight size={16}/></a></div><div className="rp-articles">{articles.map((a,i)=><a key={a.url} href={a.url} target="_blank" rel="noopener noreferrer"><span>{a.date} · MEDIUM</span><h3>{a.title}</h3><p>{lang==='en'?a.excerpt:articleSummaries[lang][i]}</p><strong>{t.readMedium}<ArrowUpRight size={16}/></strong></a>)}</div></div></section>

   <section className="rp-resume-section" aria-label={t.resumeTitle}><div className="rp-container"><SectionIntro eyebrow={t.resumeEyebrow} title={t.resumeTitle} description={t.resumeDesc}/></div><RoyalResumeHub lang={lang as UiLanguage}/></section>

   <section className="rp-contact-section" id="contact"><video autoPlay muted loop playsInline preload="none" aria-hidden="true" className="rp-contact-video"><source src={contactVideo} type="video/webm"/></video><div className="rp-container rp-contact-inner"><span className="rp-eyebrow">{t.contactEyebrow}</span><h2>{t.contactTitle}</h2><p>{t.contactDesc}</p><a className="rp-button rp-contact-email" href={'mailto:'+profile.email}>{t.emailLink}<Mail size={16}/></a><RoyalContact lang={lang as UiLanguage}/></div></section>
  </main>
  <footer className="rp-footer"><div className="rp-container"><div className="rp-footer-main"><div><Brand inverse/><p>{t.footerSummary}</p></div><div><strong>{t.socials}</strong><div className="rp-socials">{siteSocials.map(s=><a href={s.url} key={s.label} title={s.label} aria-label={s.label} target="_blank" rel="noopener noreferrer"><s.Icon size={18}/></a>)}</div></div><div><strong>{t.nav.contact}</strong><a href={'mailto:'+profile.email}>{profile.email}</a><a href={profile.linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn</a></div></div><div className="rp-footer-bottom"><small>© {new Date().getFullYear()} Abdullah Mohammad Mushtaq · {t.footerTag}</small><a href="#home">{t.backToTop}<ArrowUpRight size={14}/></a></div></div></footer>

  {highlightOpen&&highlights.find(h=>h.id===highlightOpen)&&(()=>{
   const selected=highlights.find(h=>h.id===highlightOpen)!;
   return <div className="rp-modal-overlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setHighlightOpen(null)}}>
     <div className="rp-modal rp-highlight-modal" role="dialog" aria-modal="true" aria-label={selected.title}>
       <button type="button" className="rp-modal-close" onClick={()=>setHighlightOpen(null)} aria-label={t.close}><X size={23}/></button>
       <h2>{selected.title}</h2>
       <img src={selected.image} alt={selected.title}/>
       <p>{selected.description}</p>
     </div>
   </div>;
  })()}
  {projectPreviewId&&everyProject.find(p=>p.id===projectPreviewId)&&projectMedia[projectPreviewId]?.image&&(()=>{
   const item=everyProject.find(p=>p.id===projectPreviewId)!;
   const media=projectMedia[projectPreviewId]!;
   return <div className="rp-modal-overlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setProjectPreviewId(null)}}>
    <div className="rp-modal rp-project-modal" role="dialog" aria-modal="true" aria-label={item.title}>
     <button type="button" className="rp-modal-close" onClick={()=>setProjectPreviewId(null)} aria-label={t.close}><X size={23}/></button>
     <h2>{item.title}</h2>
     <div className="rp-modal-links" style={{flexWrap:'wrap'}}><button type="button" className="rp-button rp-outline" aria-label="Zoom out" onClick={()=>setImageZoom(z=>Math.max(1,z-.5))}>−</button><button type="button" className="rp-button rp-outline" onClick={()=>setImageZoom(1)}>{Math.round(imageZoom*100)}%</button><button type="button" className="rp-button rp-outline" aria-label="Zoom in" onClick={()=>setImageZoom(z=>Math.min(4,z+.5))}>+</button></div><div style={{overflow:'auto',maxHeight:'70vh',background:'#fff',marginTop:12}}><img src={media.image} alt={item.title+' screenshot'} style={{display:'block',width:(imageZoom*100)+'%',maxWidth:'none',height:'auto',objectFit:'contain'}}/></div>
     <div className="rp-modal-links"><a href={media.image} target="_blank" rel="noopener noreferrer">{(lang==='ar'?'عرض الصورة':lang==='de'?'Bild ansehen':'View Image')}<ExternalLink size={14}/></a>{safeExternal(media.url)&&<a href={media.url} target="_blank" rel="noopener noreferrer">{t.github}<Github size={14}/></a>}</div>
    </div>
   </div>;
  })()}
  {previewModal&&spotlight&&<div className="rp-modal-overlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setPreviewModal(false)}}><div className="rp-modal" role="dialog" aria-modal="true" aria-label={spotlight.name}><button className="rp-modal-close" onClick={()=>setPreviewModal(false)} aria-label={t.close}><X size={23}/></button><h2>{spotlight.name}</h2>{spotlight.document?<iframe src={spotlight.document} title={spotlight.name} />:spotlight.image?<>{/* original image, no generated detail */}<div className="rp-modal-links" style={{flexWrap:'wrap'}}><button type="button" className="rp-button rp-outline" aria-label="Zoom out" onClick={()=>setImageZoom(z=>Math.max(1,z-.5))}>−</button><button type="button" className="rp-button rp-outline" onClick={()=>setImageZoom(1)}>{Math.round(imageZoom*100)}%</button><button type="button" className="rp-button rp-outline" aria-label="Zoom in" onClick={()=>setImageZoom(z=>Math.min(4,z+.5))}>+</button></div><div style={{overflow:'auto',maxHeight:'70vh',background:'#fff',marginTop:12}}><img src={spotlight.image} alt={spotlight.name} style={{display:'block',width:(imageZoom*100)+'%',maxWidth:'none',height:'auto',objectFit:'contain'}}/></div></>:null}<div className="rp-modal-links" style={{flexWrap:'wrap'}}><button className="rp-button rp-outline" onClick={()=>setSelectedCredId(allCredentials[(allCredentials.indexOf(spotlight)-1+allCredentials.length)%allCredentials.length].id)} aria-label="Previous certificate"><ChevronLeft size={16}/></button><button className="rp-button rp-outline" onClick={()=>setSelectedCredId(allCredentials[(allCredentials.indexOf(spotlight)+1)%allCredentials.length].id)} aria-label="Next certificate"><ChevronRight size={16}/></button>{sourceFor(spotlight)&&<a href={spotlight.document||spotlight.image} download>Download<Download size={14}/></a>}{spotlight.image&&<a href={spotlight.image} target="_blank" rel="noopener noreferrer">{t.viewDocument}<ExternalLink size={14}/></a>}{spotlight.document&&<a href={spotlight.document} target="_blank" rel="noopener noreferrer">{t.viewDocument}<ExternalLink size={14}/></a>}{safeExternal(spotlight.verify)&&<a href={spotlight.verify} target="_blank" rel="noopener noreferrer">{t.verify}<ExternalLink size={14}/></a>}</div></div></div>}
 </div>;
}
