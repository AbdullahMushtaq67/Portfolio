import {useEffect,useMemo,useState,type FormEvent} from 'react';
import {ArrowUpRight,BookOpen,BriefcaseBusiness,Check,ChevronDown,Download,ExternalLink,FileDown,FileText,Globe,Mail,Search,ShieldCheck,X} from 'lucide-react';
import {profile,projects,work,articles,type UiLanguage} from '../data/royalCareer';
import {allCredentials} from '../data/royalCredentials';
import {projectTranslations,workTranslations} from '../data/premiumI18n';
import './royal.css';

const ui={
 en:{featured:'Featured credentials',credentials:'Credentials & verification',projects:'Selected engineering work',experience:'Professional experience',articles:'Writing & insights',resume:'Resume & professional card',contact:'Send a message',search:'Search qualifications',issuer:'All issuing organizations',field:'All specializations',view:'View original',verify:'Verify credential',noverify:'Verification link not supplied',details:'Project details',language:'Document language',classic:'Classic CV — minimal',executive:'Executive CV — emerald accents',print:'Print / save as PDF',card:'Professional sharing card',flip:'Flip card',name:'Name',email:'Email',company:'Company (optional)',message:'Message',send:'Send message',sent:'Your message was submitted.',error:'Could not deliver. Please use the email link.',select:'Select a language',status:'Status',close:'Close'},
 ar:{featured:'أبرز المؤهلات',credentials:'الشهادات والتحقق',projects:'المشاريع الهندسية',experience:'الخبرة المهنية',articles:'المقالات والمعرفة',resume:'السيرة الذاتية والبطاقة المهنية',contact:'إرسال رسالة',search:'ابحث في المؤهلات',issuer:'كل الجهات المانحة',field:'كل التخصصات',view:'عرض الوثيقة',verify:'التحقق من الشهادة',noverify:'لم يتم توفير رابط تحقق',details:'تفاصيل المشروع',language:'لغة المستند',classic:'سيرة كلاسيكية — بسيطة',executive:'سيرة تنفيذية — لمسات زمردية',print:'طباعة / حفظ PDF',card:'بطاقة التواصل المهنية',flip:'اقلب البطاقة',name:'الاسم',email:'البريد الإلكتروني',company:'المؤسسة (اختياري)',message:'الرسالة',send:'إرسال الرسالة',sent:'تم إرسال رسالتك.',error:'تعذر الإرسال. يرجى التواصل بالبريد الإلكتروني.',select:'اختر اللغة',status:'الحالة',close:'إغلاق'},
 de:{featured:'Ausgewählte Nachweise',credentials:'Zertifikate & Verifizierung',projects:'Ausgewählte Projekte',experience:'Berufserfahrung',articles:'Artikel & Einblicke',resume:'Lebenslauf & Visitenkarte',contact:'Nachricht senden',search:'Nachweise suchen',issuer:'Alle Anbieter',field:'Alle Fachbereiche',view:'Dokument ansehen',verify:'Zertifikat prüfen',noverify:'Kein Prüfungslink angegeben',details:'Projektdetails',language:'Dokumentsprache',classic:'Klassischer Lebenslauf — schlicht',executive:'Executive-Lebenslauf — Smaragdakzente',print:'Drucken / Als PDF speichern',card:'Digitale Visitenkarte',flip:'Karte umdrehen',name:'Name',email:'E-Mail',company:'Unternehmen (optional)',message:'Nachricht',send:'Nachricht senden',sent:'Nachricht wurde gesendet.',error:'Übertragung fehlgeschlagen. Bitte direkt per E-Mail kontaktieren.',select:'Sprache wählen',status:'Status',close:'Schließen'}
} as const;
const tr=(l:UiLanguage,k:keyof typeof ui.en):string=>ui[l][k]||ui.en[k];
const external=(value?:string)=>Boolean(value && /^https:\/\//i.test(value));

export function RoyalFeatured({lang}:{lang:UiLanguage}){
 const items=[{title:'Microsoft SC-200',detail:'Security Operations Analyst Associate',issuer:'Microsoft',keyword:'SC-200'},
 {title:'ISO/IEC 27001:2022',detail:'Lead Auditor',issuer:'ISO/IEC · Lead Auditor',keyword:'27001'},
 {title:'Stanford Code in Place',detail:'Programming education · 2026',issuer:'Stanford',keyword:'Stanford'}];
 return <section className="rh-featured" aria-labelledby="rh-featured-title" dir={lang==='ar'?'rtl':'ltr'}><div className="rh-shell">
 <div className="rh-kicker">PROFESSIONAL CREDENTIALS</div><h2 id="rh-featured-title">{tr(lang,'featured')}</h2>
 <div className="rh-featuregrid">{items.map((item,i)=><a className="rh-featurecard" key={item.title} href="#certifications"><span className="rh-featureindex">0{i+1}</span><span className="rh-feature-issuer">{item.issuer}</span><strong>{item.title}</strong><span>{item.detail}</span><ArrowUpRight size={18}/></a>)}</div>
 </div></section>;
}
export function RoyalCredentialExplorer({lang}:{lang:UiLanguage}){
 const [query,setQuery]=useState('');const [issuer,setIssuer]=useState('');const [field,setField]=useState('');const [selected,setSelected]=useState<typeof allCredentials[number]|null>(null);
 const issuers=useMemo(()=>Array.from(new Set(allCredentials.map(c=>c.issuer))).sort((a,b)=>a.localeCompare(b)),[]);
 const fields=useMemo(()=>Array.from(new Set(allCredentials.flatMap(c=>c.fields))).sort(),[]);
 const filtered=useMemo(()=>allCredentials.filter(c=>(!issuer||c.issuer===issuer)&&(!field||c.fields.includes(field))&&(!query||[c.name,c.issuer,...c.fields].join(' ').toLowerCase().includes(query.trim().toLowerCase()))),[issuer,field,query]);
 useEffect(()=>{if(!selected)return;const fn=(e:KeyboardEvent)=>{if(e.key==='Escape')setSelected(null)};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[selected]);
 return <section className="rh-section rh-credential" id="certifications" dir={lang==='ar'?'rtl':'ltr'}><div className="rh-shell">
 <div className="rh-kicker">CREDENTIALS / VERIFIED WHERE AVAILABLE</div><div className="rh-headingrow"><div><h2>{tr(lang,'credentials')}</h2><p>Browse actual issuer records and available certificate images. Links are shown only if a verification URL was supplied.</p></div><span className="rh-counter">{filtered.length} / {allCredentials.length}</span></div>
 <div className="rh-controls"><label className="rh-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={tr(lang,'search')} aria-label={tr(lang,'search')}/></label>
 <select aria-label={tr(lang,'issuer')} value={issuer} onChange={e=>setIssuer(e.target.value)}><option value="">{tr(lang,'issuer')}</option>{issuers.map(x=><option key={x} value={x}>{x}</option>)}</select>
 <select aria-label={tr(lang,'field')} value={field} onChange={e=>setField(e.target.value)}><option value="">{tr(lang,'field')}</option>{fields.map(x=><option key={x} value={x}>{x}</option>)}</select></div>
 <div className="rh-issuers">{['',...issuers].map(x=><button key={x} className={issuer===x?'is-active':''} onClick={()=>setIssuer(x)}>{x||tr(lang,'issuer')}</button>)}</div>
 {filtered.length===0?<p className="rh-empty">No credentials match these filters.</p>:<div className="rh-credentialgrid">{filtered.map(c=><article key={c.id} className="rh-certcard">
 <div className="rh-certthumb">{c.image?<img alt={c.name} src={c.image} loading="lazy"/>:<ShieldCheck size={38}/>}</div>
 <div className="rh-certcontent"><span className="rh-eyebrow">{c.issuer}{c.year?' · '+c.year:''}</span><h3>{c.name}</h3><div className="rh-tags">{c.fields.slice(0,2).map(f=><span key={f}>{f}</span>)}</div>
 <div className="rh-certactions">{c.image&&<button onClick={()=>setSelected(c)}>{tr(lang,'view')}</button>}{external(c.verify)?<a href={c.verify} target="_blank" rel="noopener noreferrer">{tr(lang,'verify')} <ArrowUpRight size={14}/></a>:<span>{tr(lang,'noverify')}</span>}</div></div></article>)}</div>}
 </div>
 {selected&&<div className="rh-modal" role="dialog" aria-modal="true" aria-label={selected.name} onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className="rh-modalcontent"><button className="rh-modalclose" onClick={()=>setSelected(null)} aria-label={tr(lang,'close')}><X/></button>{selected.image&&<img src={selected.image} alt={selected.name}/>}<h3>{selected.name}</h3><p>{selected.issuer}</p>{external(selected.verify)&&<a href={selected.verify} target="_blank" rel="noopener noreferrer">{tr(lang,'verify')} ↗</a>}</div></div>}
 </section>;
}
export function RoyalProjects({lang}:{lang:UiLanguage}){
 const [open,setOpen]=useState<string|null>(null);
 return <section className="rh-section rh-projects" id="projects" dir={lang==='ar'?'rtl':'ltr'}><div className="rh-shell"><div className="rh-kicker">ENGINEERING / SECURITY</div><h2>{tr(lang,'projects')}</h2><p className="rh-lead">Evidence-led case studies, without fabricated screenshots or unsupported performance claims.</p>
 <div className="rh-projectgrid">{projects.map((p,i)=><article className="rh-projectcard" key={p.id}><div className="rh-projecttop"><span className="rh-projectnumber">{String(i+1).padStart(2,'0')}</span><span className="rh-projectstatus">{p.status}</span></div><div className="rh-eyebrow">{p.category}</div><h3>{p.title}</h3><p>{p.summary}</p><div className="rh-tags">{p.stack.slice(0,5).map(s=><span key={s}>{s}</span>)}</div><button className="rh-detailtoggle" aria-expanded={open===p.id} onClick={()=>setOpen(open===p.id?null:p.id)}>{tr(lang,'details')} <ChevronDown className={open===p.id?'rh-rotated':''} size={17}/></button>{open===p.id&&<div className="rh-projectdetail"><h4>Problem</h4><p>{p.problem}</p><h4>Approach</h4><p>{p.approach}</p><h4>Result / status</h4><p>{p.outcome}</p>{p.url&&external(p.url)&&<a href={p.url} target="_blank" rel="noopener noreferrer">Repository <ExternalLink size={14}/></a>}</div>}</article>)}</div>
 </div></section>;
}
export function RoyalExperience({lang}:{lang:UiLanguage}){
 return <section className="rh-section rh-experience" id="experience" dir={lang==='ar'?'rtl':'ltr'}><div className="rh-shell"><div className="rh-kicker">CAREER TIMELINE</div><h2>{tr(lang,'experience')}</h2><div className="rh-worklist">{work.map(w=><article className="rh-workitem" key={w.id}><div><time>{w.dates}</time><span>{w.type}</span></div><div><h3>{w.role}</h3><strong>{w.organization}</strong><small>{w.place}</small><ul>{w.highlights.map((h,i)=><li key={i}>{h}</li>)}</ul></div></article>)}</div></div></section>;
}
export function RoyalArticles({lang}:{lang:UiLanguage}){
 return <section className="rh-section rh-articles" id="articles" dir={lang==='ar'?'rtl':'ltr'}><div className="rh-shell"><div className="rh-kicker">RESEARCH & WRITING</div><h2>{tr(lang,'articles')}</h2><div className="rh-articlegrid">{articles.map(a=><a href={a.url} target="_blank" rel="noopener noreferrer" key={a.url}><span>{a.date}</span><h3>{a.title}</h3><p>{a.excerpt}</p><strong>Read on Medium <ArrowUpRight size={16}/></strong></a>)}</div></div></section>
}
const languages=[['en','English'],['ar','العربية'],['de','Deutsch'],['zh','简体中文'],['fr','Français'],['es','Español'],['ur','اردو'],['pt','Português']] as const;
type DownloadLanguage=typeof languages[number][0];
const cvLabels:Record<DownloadLanguage,{summary:string;experience:string;projects:string;credentials:string;education:string;skills:string}> = {
 en:{summary:'Professional summary',experience:'Experience',projects:'Projects',credentials:'Certifications',education:'Education',skills:'Skills'},
 ar:{summary:'الملخص المهني',experience:'الخبرة',projects:'المشاريع',credentials:'الشهادات',education:'التعليم',skills:'المهارات'},
 de:{summary:'Profil',experience:'Berufserfahrung',projects:'Projekte',credentials:'Zertifikate',education:'Ausbildung',skills:'Kompetenzen'},
 zh:{summary:'专业简介',experience:'工作经历',projects:'项目',credentials:'认证',education:'教育',skills:'技能'},
 fr:{summary:'Profil professionnel',experience:'Expérience',projects:'Projets',credentials:'Certifications',education:'Formation',skills:'Compétences'},
 es:{summary:'Perfil profesional',experience:'Experiencia',projects:'Proyectos',credentials:'Certificaciones',education:'Educación',skills:'Competencias'},
 ur:{summary:'پیشہ ورانہ خلاصہ',experience:'تجربہ',projects:'منصوبے',credentials:'سرٹیفکیٹس',education:'تعلیم',skills:'مہارتیں'},
 pt:{summary:'Resumo profissional',experience:'Experiência',projects:'Projetos',credentials:'Certificações',education:'Formação',skills:'Competências'}
};
const qrSrc=(dest:string)=>dest===profile.linkedIn?'/royal/linkedin-qr.png':dest===profile.portfolio?'/royal/portfolio-qr.png':'/royal/resume-qr.png';
const destinations=[{key:'LinkedIn',url:profile.linkedIn},{key:'Portfolio',url:profile.portfolio},{key:'Download CV',url:profile.portfolio+'#resume'}];
export function RoyalResumeHub({lang}:{lang:UiLanguage}){
 const [docLang,setDocLang]=useState<DownloadLanguage|' '>(lang==='ar'?' ':lang);const [style,setStyle]=useState<'classic'|'executive'>('classic');const [flipped,setFlipped]=useState(false);
 useEffect(()=>setDocLang(lang==='ar'?' ':lang),[lang]);
 useEffect(()=>{if(location.hash==='#resume')document.getElementById('resume')?.scrollIntoView({block:'start'})},[]);
 const resolved=docLang===' '?'en':docLang;
 const print=(template:'classic'|'executive')=>{
 if(docLang===' ')return;
 setStyle(template);
 const cvSource=document.querySelector<HTMLElement>('.rh-print-'+template);
 if(!cvSource)return;
 const frame=document.createElement('iframe');
 frame.title='Resume print';
 frame.setAttribute('aria-hidden','true');
 frame.style.cssText='position:fixed;left:-9999px;top:0;width:820px;height:1100px;border:0;opacity:0;pointer-events:none';
 const direction=resolved==='ar'||resolved==='ur'?'rtl':'ltr';
 const content=cvSource.outerHTML; // Preserve Executive's separate classes and document layout in the isolated print frame.
 let disposed=false;let timer:number|undefined;
 const cleanup=()=>{
  if(disposed)return;disposed=true;
  if(timer!==undefined)window.clearTimeout(timer);
  frame.contentWindow?.removeEventListener('afterprint',cleanup);
  frame.remove();
 };
 frame.addEventListener('load',async()=>{
  const win=frame.contentWindow,doc=frame.contentDocument;
  if(!win||!doc){cleanup();return;}
  try{
   await Promise.all(Array.from(doc.images,img=>img.decode().catch(()=>{})));
   await doc.fonts.ready;
   win.addEventListener('afterprint',cleanup,{once:true});
   timer=window.setTimeout(cleanup,120000);
   win.focus();win.print();
  }catch{cleanup();}
 },{once:true});
 frame.srcdoc='<!doctype html><html lang="'+resolved+'" dir="'+direction+'"><head><meta charset="utf-8"><title>Professional resume</title><style>'+"@page{size:A4 portrait;margin:15mm}\n*{box-sizing:border-box}\nhtml,body{margin:0;padding:0;background:#fff;color:#182721;width:100%;font-family:Arial,'Noto Naskh Arabic','Noto Sans Arabic',sans-serif}\n.rh-print-sheet{display:block;width:100%;padding:0;margin:0;font:10.2pt/1.45 Arial,'Noto Naskh Arabic','Noto Sans Arabic',sans-serif;color:#182721}\n.rh-print-sheet h1{font-size:20pt;margin:0 0 5mm;line-height:1.1;letter-spacing:-.03em}\n.rh-print-sheet header{border-bottom:1px solid #8a938d;padding-bottom:6mm;margin-bottom:5mm}\n.rh-print-sheet header p{margin:1mm 0;font-size:9pt;overflow-wrap:anywhere}\n.rh-print-sheet section{margin:6mm 0;break-inside:auto}\n.rh-print-sheet h2{font-size:11pt;line-height:1.2;border-bottom:1px solid #bdc6bc;margin:3mm 0 3mm;padding-bottom:1.2mm;text-transform:uppercase;break-after:avoid}\n.rh-print-sheet article{margin:2.5mm 0;break-inside:avoid}\n.rh-print-sheet h3{font-size:10pt;margin:0 0 .8mm;break-after:avoid}\n.rh-print-sheet article p,.rh-print-sheet section>p{margin:1mm 0}\n.rh-print-sheet ul{margin:1mm 0 2mm;padding-inline-start:5mm}\n.rh-print-sheet li{margin:.3mm 0}\n.rh-print-sheet footer{border-top:1px solid #bec9bc;padding-top:3mm;margin-top:6mm;font-size:8pt;color:#536055}\n.rh-print-sheet footer img{height:12mm;width:12mm;object-fit:contain}\n.rh-print-executive header{border-bottom:3px solid #1e5541}\n.rh-print-executive h1,.rh-print-executive h2{color:#19503b}\n@media screen{body{max-width:210mm;margin:10mm auto;padding:12mm;box-shadow:0 0 20px #0002}}"+"\n/* Executive CV: a different document layout, not merely a recolored Classic CV. */\n.rh-executive-sheet{font-family:Arial,'Noto Naskh Arabic','Noto Sans Arabic',sans-serif}\n.rh-executive-sheet header{display:flex;align-items:center;justify-content:space-between;gap:10mm;background:#103e2e;color:white!important;padding:7mm 8mm;border:0;print-color-adjust:exact;-webkit-print-color-adjust:exact;margin-bottom:7mm}\n.rh-executive-sheet header h1{color:#fff!important;font-size:22pt;line-height:1.1}\n.rh-executive-sheet header p{color:#e4ede8!important;font-size:9pt}\n.rh-executive-sheet header img{width:32mm;height:35mm;object-fit:cover;object-position:center 24%;border-radius:3mm;border:1mm solid #c9b17a}\n.rh-executive-sheet .rh-exec-intro{background:#f2f6f3;border-left:2mm solid #bca06d;padding:4mm 5mm;margin-bottom:6mm}\n.rh-executive-sheet .rh-exec-intro h2{border:0;margin:0 0 2mm}\n.rh-executive-sheet .rh-exec-layout{display:grid;grid-template-columns:34% 1fr;gap:7mm;align-items:start}\n.rh-executive-sheet aside{background:#eff3ef;border-top:2mm solid #cfb275;padding:4mm 4mm;break-inside:avoid;color:#193d31}\n.rh-executive-sheet aside section{margin:0 0 6mm}\n.rh-executive-sheet aside h2{font-size:10.5pt;margin:0 0 2mm;color:#17513a}\n.rh-executive-sheet aside p{font-size:8.8pt;line-height:1.5;margin-bottom:2mm;overflow-wrap:anywhere}\n.rh-executive-sheet .rh-exec-main{min-width:0}\n.rh-executive-sheet .rh-exec-main article{margin-bottom:4mm;break-inside:avoid}\n.rh-executive-sheet .rh-exec-main h3{font-size:10.5pt;line-height:1.2}\n.rh-executive-sheet .rh-exec-main p,.rh-executive-sheet .rh-exec-main li{font-size:9pt}\n.rh-executive-sheet h2{color:#17513a!important}\n.rh-executive-sheet footer{margin-top:4mm}\n@media print{.rh-executive-sheet header{-webkit-print-color-adjust:exact;print-color-adjust:exact}}\n"+'</style></head><body>'+content+'</body></html>';
 document.body.appendChild(frame);
};
 const printCard=()=>{
 if(docLang===' ')return;
 const source=document.querySelector<HTMLElement>('.rh-print-card-sheet');
 if(!source)return;
 const cardSides=Array.from(source.querySelectorAll<HTMLElement>('.rh-exportcard'));
 if(cardSides.length!==2)return;
 const pages=cardSides.map(side=>'<div class="print-page">'+side.outerHTML+'</div>').join('');
 // Build a separate document: hidden page sections from the portfolio can no longer
 // take up space in print preview. Only these two card sides are in the print tree.
 const frame=document.createElement('iframe');
 frame.title='Professional card print';
 frame.setAttribute('aria-hidden','true');
 frame.style.cssText='position:fixed;left:-9999px;top:0;width:800px;height:1120px;border:0;opacity:0;pointer-events:none';
 let disposed=false;
 let timer:number|undefined;
 const cleanup=()=>{
  if(disposed)return;
  disposed=true;
  if(timer!==undefined)window.clearTimeout(timer);
  frame.contentWindow?.removeEventListener('afterprint',cleanup);
  frame.remove();
 };
 frame.addEventListener('load',async()=>{
  const win=frame.contentWindow,doc=frame.contentDocument;
  if(!win||!doc){cleanup();return;}
  try{
   await Promise.all(Array.from(doc.images,img=>img.decode().catch(()=>{})));
   await doc.fonts.ready;
   win.addEventListener('afterprint',cleanup,{once:true});
   timer=window.setTimeout(cleanup,120000);
   win.focus();
   win.print();
  }catch{cleanup();}
 },{once:true});
 frame.srcdoc='<!doctype html><html><head><meta charset="utf-8"><title>Professional sharing card</title><style>'+"@page{size:A4 portrait;margin:0}\n*{box-sizing:border-box}\nhtml,body{width:210mm;margin:0;padding:0;background:#fff;font-family:Arial,Helvetica,sans-serif;color:#153c2b}\n.print-page{width:210mm;height:296mm;margin:0;padding:0;display:flex;align-items:center;justify-content:center;overflow:hidden;page-break-after:always;break-after:page}\n.print-page:last-child{page-break-after:auto;break-after:auto}\n.rh-exportcard{position:relative;width:176mm;height:103mm;flex:none;overflow:hidden;border:1.1mm solid #bca474;border-radius:5mm;padding:11mm 12mm;print-color-adjust:exact;-webkit-print-color-adjust:exact}\n.rh-exportfront{background:linear-gradient(125deg,#092f26,#154c38 75%,#0c3129);color:#fff;display:flex;flex-direction:column}\n.rh-exportheading{display:flex;align-items:baseline;gap:5mm;color:#e3c785}\n.rh-exportlogo{display:block;width:55mm;height:19mm;object-fit:contain;object-position:left center;flex:none}\n.rh-exportheading span:last-child{font:600 9pt/1.4 Arial,sans-serif;letter-spacing:.15em}\n.rh-exportidentity{flex:1;display:flex;justify-content:space-between;align-items:flex-end;gap:10mm}\n.rh-exportidentity>div{flex:1;min-width:0}\n.rh-exportidentity h1{font:600 24pt/1.13 Georgia,'Times New Roman',serif;margin:0 0 4mm;overflow-wrap:anywhere}\n.rh-exportidentity p{font:11pt/1.45 Arial,sans-serif;color:#e8ece7;margin:0}\n.rh-exportidentity img{width:47mm;height:61mm;object-fit:cover;object-position:center 22%;border:1.5mm solid #e0c68b;border-radius:4mm;flex:none;background:#254638}\n.rh-exportback{background:#faf8f2;color:#123d30;display:flex;flex-direction:column}\n.rh-exportback h2{font:600 19pt/1.2 Georgia,'Times New Roman',serif;margin:0;text-align:center}\n.rh-exportqrs{flex:1;display:flex;justify-content:space-around;align-items:center;gap:5mm;margin-top:7mm}\n.rh-exportqrs>div{width:40mm;max-width:33%;display:flex;align-items:center;flex-direction:column;gap:2mm}\n.rh-exportqrs img{width:37mm;max-width:100%;height:37mm;object-fit:contain;background:#fff;border:.3mm solid #d7ddd3;padding:1.5mm}\n.rh-exportqrs span{font:700 10pt/1.2 Arial,sans-serif;text-align:center}\n.rh-exportback footer{text-align:center;font:10pt Arial,sans-serif;color:#486c57}\n@media screen{body{background:#edf0ed}.print-page{background:#fff;margin:10mm auto;box-shadow:0 3mm 12mm #0002}}"+'</style></head><body>'+pages+'</body></html>';
 document.body.appendChild(frame);
};
 const cvtitle=docLang==='ar'||docLang==='ur'?(docLang==='ar'?profile.nameArabic:'عبداللہ محمد مشتاق'):profile.name;
 const cv=cvLabels[resolved];
 const localizedWork=(w:typeof work[number])=>(resolved==='ar'||resolved==='de')?workTranslations[resolved][w.id]:undefined;
 const localizedProject=(p:typeof projects[number])=>(resolved==='ar'||resolved==='de')?projectTranslations[resolved][p.id]:undefined;
 const docSummary=resolved==='ar'?profile.summaryArabic:resolved==='de'?profile.summaryGerman:profile.summary;
 const docRole=resolved==='ar'?profile.roleArabic:resolved==='de'?'Security Analyst | IT-Infrastruktur & Cybersicherheit':profile.role;
 const documentEducation=resolved==='ar'?
   ['بكالوريوس علوم الحاسوب — جامعة إقراء (التخرج المتوقع 2027)','دبلوم تقنية معلومات الحاسوب (2022)','دبلوم إدارة الموارد البشرية — أليسون']:
   resolved==='de'?
   ['Bachelor of Computer Science — Iqra University (voraussichtlich 2027)','Diplom in Computer Information Technology (2022)','Diplom in Personalmanagement — Alison']:
   ['BS Computer Science — Iqra University (expected 2027)','Diploma of Associate Engineering in Computer Information Technology (2022)','Diploma in Human Resources Management — Alison'];
 const documentSkills=resolved==='ar'?'العمليات الأمنية · أنظمة SIEM · الحوكمة والمخاطر والامتثال · ISO 27001 · البنية التحتية · الشبكات · Python · مراقبة الأنظمة السحابية':
   resolved==='de'?'Security Operations · SIEM · Governance, Risk & Compliance · ISO 27001 · IT-Infrastruktur · Netzwerke · Python · Cloud-Observability':
   'Security Operations · SIEM · Governance, Risk & Compliance · ISO 27001 · IT Infrastructure · Networking · Python · Cloud Observability';
 return <section id="resume" className="rh-section rh-resume" dir={lang==='ar'?'rtl':'ltr'}><div className="rh-shell"><div className="rh-kicker">RECRUITER RESOURCES</div><h2>{tr(lang,'resume')}</h2>
 <div className="rh-resumegrid"><div className="rh-resumepanel"><label htmlFor="rh-doclang">{tr(lang,'language')}</label><select id="rh-doclang" value={docLang} onChange={e=>setDocLang(e.target.value as DownloadLanguage)}><option value=" ">{tr(lang,'select')}</option>{languages.map(([code,title])=><option key={code} value={code}>{title}</option>)}</select><div className="rh-cvoptions"><button disabled={docLang===' '} onClick={()=>print('classic')}><FileText size={21}/><span><strong>{tr(lang,'classic')}</strong><small>{tr(lang,'print')}</small></span><Download size={18}/></button><button disabled={docLang===' '} onClick={()=>print('executive')}><FileText size={21}/><span><strong>{tr(lang,'executive')}</strong><small>{tr(lang,'print')}</small></span><Download size={18}/></button></div></div>
 <div className="rh-cardcolumn"><h3>{tr(lang,'card')}</h3><button type="button" aria-label={tr(lang,'flip')} className={'rh-cardflip'+(flipped?' is-flipped':'')} onClick={()=>setFlipped(x=>!x)}><span className="rh-cardinner"><span className="rh-cardface rh-cardface-front"><img className="rh-cardportrait" src="/profile.webp" alt=""/><span className="rh-cardbrand"><img src="/brand-amm.png" className="rh-cardbrand-image" alt="AMM logo"/><span>{lang==='ar'?'الملف المهني':lang==='de'?'PROFIL':'PROFESSIONAL PROFILE'}</span></span><strong>{lang==='ar'?profile.nameArabic:profile.name}</strong><small>{lang==='ar'?profile.roleArabic:profile.role}</small><em>{lang==='ar'?'اقلب البطاقة لعرض روابط التواصل ورموز QR ↻':lang==='de'?'Karte für Links und QR-Codes umdrehen ↻':'View contact links and QR codes ↻'}</em></span><span className="rh-cardface rh-cardface-back"><strong>{lang==='ar'?'تواصل واستكشف':lang==='de'?'VERNETZEN / ENTDECKEN':'CONNECT / EXPLORE'}</strong><span className="rh-qrrow">{destinations.map(d=><span key={d.key}><img src={qrSrc(d.url)} alt={'QR to '+d.key} loading="lazy"/><small>{d.key}</small></span>)}</span><small>{profile.email}</small></span></span></button><div className="rh-cardlinks"><a href={profile.linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15}/></a></div><button type="button" className="rh-cardprint" disabled={docLang===' '} onClick={printCard}><FileDown size={16}/> {tr(lang,'print')} — {tr(lang,'card')}</button></div></div>
 </div>
 <div className="rh-print-sheet rh-print-classic" dir={resolved==='ar'||resolved==='ur'?'rtl':'ltr'}>
 <header><h1>{cvtitle}</h1><p>{docRole}</p><p>{profile.email} · {profile.linkedIn} · {profile.portfolio}</p></header>
 <section><h2>{cv.summary}</h2><p>{docSummary}</p></section>
 <section><h2>{cv.experience}</h2>{work.map(w=><article key={w.id}><h3>{localizedWork(w)?.role||w.role} — {w.organization}</h3><p>{w.dates} · {w.place.replace(/\s*· Confirm.*$/,'')}</p><ul>{(localizedWork(w)?.highlights||w.highlights).filter(h=>!/(pending owner confirmation|confirm exact role titles|Tätigkeitsdetails sind|Genaue Positionen|تُراجع تفاصيل|تحتاج المسميات)/i.test(h)).slice(0,2).map((h,i)=><li key={i}>{h}</li>)}</ul></article>)}</section>
 <section><h2>{cv.projects}</h2>{projects.filter(p=>p.featured).map(p=><article key={p.id}><h3>{p.title}</h3><p>{localizedProject(p)?.summary||p.summary} — {p.status}</p></article>)}</section>
 <section><h2>{cv.credentials}</h2><p>Microsoft Certified: Security Operations Analyst Associate (SC-200) · ISO/IEC 27001:2022 Lead Auditor · ISO/IEC 27701:2025 Lead Auditor · ISC2 CC · Stanford Code in Place</p></section>
 <section><h2>{cv.education}</h2>{documentEducation.map(e=><p key={e}>{e}</p>)}</section>
 <section><h2>{cv.skills}</h2><p>{documentSkills}</p></section>
 <footer>{resolved==='ar'?'الموقع والشهادات الحالية:':resolved==='de'?'Portfolio und aktuelle Qualifikationen:':'Portfolio and current credentials:'} {profile.portfolio} <img src="/royal/portfolio-qr.png" alt="Portfolio QR" style={{width:46,height:46,display:'inline-block',verticalAlign:'middle',marginInlineStart:12}} /></footer></div>

 <div className="rh-print-sheet rh-print-executive rh-executive-sheet" dir={resolved==='ar'||resolved==='ur'?'rtl':'ltr'}>
  <header><div><h1>{cvtitle}</h1><p>{docRole}</p><p>{profile.email}</p><p>{profile.linkedIn}</p></div><img src="/profile.webp" alt="Professional portrait"/></header>
  <div className="rh-exec-intro"><h2>{cv.summary}</h2><p>{docSummary}</p></div>
  <div className="rh-exec-layout">
   <aside>
    <section><h2>{cv.skills}</h2><p>{documentSkills}</p></section>
    <section><h2>{cv.credentials}</h2><p>Microsoft SC-200</p><p>ISO/IEC 27001:2022 Lead Auditor</p><p>ISO/IEC 27701:2025 Lead Auditor</p><p>ISC2 CC</p><p>Stanford Code in Place 2026</p></section>
    <section><h2>{cv.education}</h2>{documentEducation.map(entry=><p key={entry}>{entry}</p>)}</section>
   </aside>
   <div className="rh-exec-main">
    <section><h2>{cv.experience}</h2>{work.slice(0,4).map(w=><article key={w.id}><h3>{localizedWork(w)?.role||w.role} — {w.organization}</h3><p>{w.dates} · {w.place.replace(/\s*· Confirm.*$/,'')}</p><ul>{(localizedWork(w)?.highlights||w.highlights).filter(h=>!/(pending owner confirmation|confirm exact role titles|Tätigkeitsdetails sind|Genaue Positionen|تُراجع تفاصيل|تحتاج المسميات)/i.test(h)).slice(0,2).map((h,i)=><li key={i}>{h}</li>)}</ul></article>)}</section>
    <section><h2>{cv.projects}</h2>{projects.filter(p=>p.featured).slice(0,3).map(p=><article key={p.id}><h3>{p.title}</h3><p>{localizedProject(p)?.summary||p.summary}</p></article>)}</section>
   </div>
  </div>
  <footer>{profile.portfolio} <img src="/royal/portfolio-qr.png" alt="Portfolio QR" style={{width:44,height:44,display:'inline-block',verticalAlign:'middle',marginInlineStart:10}}/></footer>
 </div>

 <div className="rh-print-card-sheet" dir={resolved==='ar'||resolved==='ur'?'rtl':'ltr'}>
  <section className="rh-exportcard rh-exportfront"><div className="rh-exportheading"><img src="/brand-amm.png" className="rh-exportlogo" alt="AMM logo"/><span>{lang==='ar'?'الملف المهني':lang==='de'?'PROFIL':'PROFESSIONAL PROFILE'}</span></div>
   <div className="rh-exportidentity"><div><h1>{cvtitle}</h1><p>{resolved==='ar'?profile.roleArabic:profile.role}</p></div><img src="/profile.webp" alt="" /></div>
  </section>
  <section className="rh-exportcard rh-exportback"><h2>{lang==='ar'?'تواصل واستكشف':lang==='de'?'Vernetzen & entdecken':'Connect & explore'}</h2>
    <div className="rh-exportqrs">{destinations.map(d=><div key={d.key}><img src={qrSrc(d.url)} alt={'QR code: '+d.key}/><span>{d.key}</span></div>)}</div>
    <footer>{profile.email}</footer>
  </section>
 </div>
 </section>
}
export function RoyalContact({lang}:{lang:UiLanguage}){
 const empty={name:'',email:'',message:'',website:''};
 const [form,setForm]=useState(empty);
 const [state,setState]=useState<'idle'|'sending'|'sent'|'activation'|'error'>('idle');
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(form.website)return; // honeypot: ignore bot-filled submissions
  setState('sending');
  // Prefer the secure, same-origin mail backend if a verified sender is configured.
  // Until it is configured, use FormSubmit's email-confirmed AJAX delivery.
  let fallback=false;
  try{
   const response=await fetch('/api/contact',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(form)
   });
   if(response.ok){setForm(empty);setState('sent');return;}
   if(response.status===404||response.status===503){fallback=true;}
   else{setState('error');return;}
  }catch{fallback=true;}
  if(!fallback){setState('error');return;}
  try{
   const response=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(profile.email),{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({
     name:form.name,email:form.email,message:form.message,
     _subject:'New portfolio message from '+form.name,_honey:form.website
    })
   });
   const data:unknown=await response.json();
   const result=(typeof data==='object'&&data!==null?data:{} ) as {success?:boolean|string;message?:string};
   if(!response.ok||!(result.success===true||result.success==='true'))throw new Error('Email form did not accept the submission');
   setForm(empty);
   if(/activat|verify|confirm/i.test(result.message||''))setState('activation');
   else setState('sent');
  }catch{setState('error');}
 }
 return <div className="rh-contact" dir={lang==='ar'?'rtl':'ltr'}><form onSubmit={submit}>
  <h3>{tr(lang,'contact')}</h3>
  <div className="rh-twofields">
   <label>{tr(lang,'name')}<input name="name" required minLength={2} maxLength={90} autoComplete="name" value={form.name} onChange={e=>{setForm({...form,name:e.target.value});setState('idle')}}/></label>
   <label>{tr(lang,'email')}<input name="email" required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={e=>{setForm({...form,email:e.target.value});setState('idle')}}/></label>
  </div>
  <label>{tr(lang,'message')}<textarea name="message" required minLength={10} maxLength={5000} rows={5} value={form.message} onChange={e=>{setForm({...form,message:e.target.value});setState('idle')}}/></label>
  <div className="rh-honeypot" aria-hidden="true"><input tabIndex={-1} autoComplete="off" name="_honey" value={form.website} onChange={e=>setForm({...form,website:e.target.value})}/></div>
  <button type="submit" disabled={state==='sending'}><Mail size={17}/>{state==='sending'?'Sending…':tr(lang,'send')}</button>
  {state==='sent'&&<p role="status">{tr(lang,'sent')}</p>}
  {state==='activation'&&<p role="status">{lang==='ar'?'تم تقديم الرسالة. يبدأ التسليم بعد تأكيد مالك الموقع لعنوان بريده الإلكتروني.':lang==='de'?'Nachricht übermittelt. Die Zustellung beginnt nach Bestätigung der E-Mail-Adresse durch den Website-Inhaber.':'Your message was submitted. Delivery begins once the portfolio owner confirms their email address.'}</p>}
  {state==='error'&&<p role="alert">{tr(lang,'error')}</p>}
 </form></div>;
}
export function RoyalOrbitalSeal(){return <div className="rh-orbital" aria-hidden="true"><div className="rh-orbital-ring rh-ring-one"/><div className="rh-orbital-ring rh-ring-two"/><div className="rh-orbital-core"><ShieldCheck size={59} strokeWidth={1.4}/></div></div>}
