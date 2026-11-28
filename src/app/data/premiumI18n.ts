/** Editable UI translations for the premium portfolio.
 * Proper names, certificate titles and official article titles are left in their original language.
 * Human review is recommended for high-stakes CV usage.
 */
export type PremiumLanguage='en'|'ar'|'de';
export const premiumText={
en:{
 nav:{home:'Home',projects:'Projects',credentials:'Credentials',experience:'Experience',about:'About me',writing:'Writing',resume:'Resume hub',contact:'Contact'},
 langLabel:'Language',themeLight:'Switch to light mode',themeDark:'Switch to dark mode',menu:'Open menu',
 eyebrow:'CYBERSECURITY  •  INFRASTRUCTURE  •  GRC',intro:'Introducing',subtitle:'Security Analyst | IT Infrastructure & Cybersecurity',
 heroDesc:'Cybersecurity and IT infrastructure professional working across security operations, governance, risk management and practical engineering.',
 resumeCta:'Download résumé',projectsCta:'Explore projects',contactCta:'Get in touch',
 location:'Islamabad, Pakistan',trusted:'Security systems. Clear thinking. Practical engineering.',
 milestones:'CORE PROFESSIONAL MILESTONES',microsoft:'Microsoft',iso:'ISO/IEC 27001',stanford:'Stanford',seeCredentials:'Explore credentials',
 credentialsEyebrow:'01 / DISTINCTIVE CREDENTIALS',credentialsTitle:'Credentials worth verifying',credentialsDesc:'Select a qualification to inspect its original document and follow the issuing organization’s verification link, where provided.',
 credentialCollection:'THE CREDENTIAL COLLECTION',featured:'FEATURED / VERIFIED WHEN AVAILABLE',allCredentials:'Browse all credentials',
 search:'Search credentials',allIssuers:'All issuers',allFields:'All fields',verify:'Verify credential',viewDocument:'View original document',viewPreview:'View certificate',verificationPending:'Public verification link not provided',credentialNoImage:'Certificate preview not available',close:'Close',issuer:'Issued by',credentialCount:'Certificates',
 projectsEyebrow:'02 / PROJECT WORK',projectsTitle:'Selected work',projectsDesc:'Evidence-led engineering projects with real screenshots, repositories and clear development status.',allProjects:'Browse all projects',github:'View repository',caseStudy:'View details',projectProblem:'Challenge',projectApproach:'Implementation',projectOutcome:'Current result',projectStatus:'Status',noRepository:'Repository not supplied',viewMore:'View more',viewLess:'View less',
 trustEyebrow:'THE WAY I WORK',trustTitle:'Security is a trust.',trustDesc:'Reliable cybersecurity starts with disciplined engineering, responsible governance and clear communication.',trust1:'Operational clarity',trust1d:'Focused monitoring and understandable technical outcomes',trust2:'Resilient systems',trust2d:'Practical infrastructure, networking and cloud observability',trust3:'Responsible governance',trust3d:'Controls, audits and standards-aligned risk thinking',
 experienceEyebrow:'03 / CAREER',experienceTitle:'Professional experience',experienceDesc:'Technical operations, security education, IT management and infrastructure support.',allExperience:'Professional timeline',
 aboutEyebrow:'04 / BACKGROUND',aboutTitle:'About me',aboutLabel:'Technology, security and accountability',education:'Education',capabilities:'Technical capabilities',skills:'Core capabilities',languages:'Languages',languageValues:'English · Arabic · Urdu',currentBase:'Current base',certificateIssuer:'Issuing organization',
 writingEyebrow:'05 / PERSPECTIVES',writingTitle:'Writing & perspectives',writingDesc:'Articles on cybersecurity, career development and practical learning.',readMedium:'Read on Medium',viewAllWriting:'Read all articles',
 resumeEyebrow:'06 / PROFESSIONAL RESOURCES',resumeTitle:'Resume & professional card',resumeDesc:'Download-ready professional information and a scannable front-and-back business card.',resumeNote:'Select a document language before printing. All credentials and career details should be reviewed before job applications.',
 contactEyebrow:'07 / CONTACT',contactTitle:'Let’s work on something meaningful.',contactDesc:'Interested in SOC, GRC, cloud or enterprise IT opportunities? Get in touch directly.',emailLink:'Email me',socials:'Connect',formTitle:'Send a message',privacy:'Messages are delivered by an external form service after email activation.',footerTag:'Security · Systems · Trust',footerSummary:'Security operations, infrastructure and responsible governance.',backToTop:'Back to top',notUniversityDegree:'Online course participation, not a Stanford degree.'
},
ar:{
 nav:{home:'الرئيسية',projects:'المشاريع',credentials:'الشهادات',experience:'الخبرة',about:'نبذة عني',writing:'المقالات',resume:'السيرة الذاتية',contact:'تواصل معي'},
 langLabel:'اللغة',themeLight:'تفعيل الوضع الفاتح',themeDark:'تفعيل الوضع الداكن',menu:'فتح القائمة',
 eyebrow:'الأمن السيبراني • البنية التحتية • الحوكمة والمخاطر والامتثال',intro:'أعرّفكم بنفسي',subtitle:'محلل أمن سيبراني | البنية التحتية لتقنية المعلومات والأمن السيبراني',
 heroDesc:'متخصص في الأمن السيبراني والبنية التحتية لتقنية المعلومات، أعمل في مجالات العمليات الأمنية والحوكمة وإدارة المخاطر والهندسة التقنية التطبيقية.',
 resumeCta:'تنزيل السيرة الذاتية',projectsCta:'استكشاف المشاريع',contactCta:'تواصل معي',
 location:'إسلام آباد، باكستان',trusted:'أنظمة آمنة. تفكير واضح. هندسة عملية.',
 milestones:'أبرز المؤهلات المهنية',microsoft:'مايكروسوفت',iso:'ISO/IEC 27001',stanford:'ستانفورد',seeCredentials:'استكشاف الشهادات',
 credentialsEyebrow:'٠١ / الشهادات المهنية',credentialsTitle:'شهادات تستحق الاطلاع والتحقق',credentialsDesc:'اختر شهادة لعرض مستندها الأصلي واستخدام رابط التحقق لدى الجهة المانحة عند توفره.',
 credentialCollection:'مكتبة الشهادات',featured:'شهادات مميزة وقابلة للتحقق عند توفر الرابط',allCredentials:'تصفح جميع الشهادات',
 search:'البحث عن شهادة',allIssuers:'جميع الجهات المانحة',allFields:'جميع التخصصات',verify:'التحقق من الشهادة',viewDocument:'عرض المستند الأصلي',viewPreview:'عرض الشهادة',verificationPending:'لم يُقدَّم رابط تحقق عام',credentialNoImage:'لا تتوفر صورة للشهادة',close:'إغلاق',issuer:'الجهة المانحة',credentialCount:'شهادة',
 projectsEyebrow:'٠٢ / المشاريع',projectsTitle:'أعمال ومشاريع مختارة',projectsDesc:'مشاريع هندسية مع صور حقيقية ومستودعات برمجية وحالة تطوير موضّحة بدقة.',allProjects:'تصفح جميع المشاريع',github:'عرض المستودع البرمجي',caseStudy:'التفاصيل',projectProblem:'التحدي',projectApproach:'طريقة التنفيذ',projectOutcome:'النتيجة الحالية',projectStatus:'الحالة',noRepository:'لم يُقدَّم رابط المستودع',viewMore:'عرض المزيد',viewLess:'عرض أقل',
 trustEyebrow:'منهجي في العمل',trustTitle:'الأمن يبدأ بالثقة.',trustDesc:'يعتمد الأمن السيبراني الموثوق على الهندسة المنضبطة والحوكمة المسؤولة والتواصل الواضح.',trust1:'وضوح العمليات',trust1d:'مراقبة مركّزة ونتائج تقنية مفهومة',trust2:'أنظمة مرنة',trust2d:'بنية تحتية وشبكات ومراقبة تطبيقية للأنظمة السحابية',trust3:'حوكمة مسؤولة',trust3d:'ضوابط وتدقيق وإدارة مخاطر متوافقة مع المعايير',
 experienceEyebrow:'٠٣ / المسيرة المهنية',experienceTitle:'الخبرة المهنية',experienceDesc:'العمليات التقنية والتعليم الأمني وإدارة تقنية المعلومات ودعم البنية التحتية.',allExperience:'التسلسل الزمني للخبرة',
 aboutEyebrow:'٠٤ / نبذة شخصية',aboutTitle:'نبذة عني',aboutLabel:'تقنية وأمن ومسؤولية',education:'التعليم',capabilities:'القدرات التقنية',skills:'المهارات الأساسية',languages:'اللغات',languageValues:'الإنجليزية · العربية · الأردية',currentBase:'الموقع الحالي',certificateIssuer:'الجهة المانحة',
 writingEyebrow:'٠٥ / مقالات ورؤى',writingTitle:'مقالات ورؤى',writingDesc:'مقالات عن الأمن السيبراني والتطور المهني والتعلّم العملي.',readMedium:'القراءة على Medium',viewAllWriting:'عرض جميع المقالات',
 resumeEyebrow:'٠٦ / الموارد المهنية',resumeTitle:'السيرة الذاتية والبطاقة المهنية',resumeDesc:'معلومات مهنية قابلة للطباعة وبطاقة تعريفية بوجهيها مع رموز QR قابلة للمسح.',resumeNote:'اختر لغة المستند قبل الطباعة، وراجع جميع التفاصيل المهنية قبل التقديم للوظائف.',
 contactEyebrow:'٠٧ / التواصل',contactTitle:'لنعمل معاً على شيء ذي قيمة.',contactDesc:'هل لديك فرصة في العمليات الأمنية أو الحوكمة أو الحوسبة السحابية أو تقنية المعلومات؟ يسعدني تواصلك.',emailLink:'أرسل بريداً',socials:'حساباتي',formTitle:'إرسال رسالة',privacy:'تُرسل الرسائل عبر خدمة نماذج خارجية بعد تفعيل البريد الإلكتروني.',footerTag:'أمن · أنظمة · ثقة',footerSummary:'عمليات الأمن السيبراني والبنية التحتية والحوكمة المسؤولة.',backToTop:'العودة للأعلى',notUniversityDegree:'مشاركة في برنامج تعليمي عبر الإنترنت، وليست درجة جامعية من ستانفورد.'
},
de:{
 nav:{home:'Start',projects:'Projekte',credentials:'Zertifikate',experience:'Erfahrung',about:'Über mich',writing:'Artikel',resume:'Lebenslauf',contact:'Kontakt'},
 langLabel:'Sprache',themeLight:'Helles Design aktivieren',themeDark:'Dunkles Design aktivieren',menu:'Menü öffnen',
 eyebrow:'CYBERSICHERHEIT • INFRASTRUKTUR • GRC',intro:'Ich stelle mich vor',subtitle:'Security Analyst | IT-Infrastruktur & Cybersicherheit',
 heroDesc:'IT- und Cybersicherheitsexperte mit Schwerpunkten in Security Operations, Governance, Risikomanagement und praxisorientierter Systementwicklung.',
 resumeCta:'Lebenslauf herunterladen',projectsCta:'Projekte entdecken',contactCta:'Kontakt aufnehmen',
 location:'Islamabad, Pakistan',trusted:'Sichere Systeme. Klares Denken. Praxisnahe Technik.',
 milestones:'WICHTIGE QUALIFIKATIONEN',microsoft:'Microsoft',iso:'ISO/IEC 27001',stanford:'Stanford',seeCredentials:'Zertifikate ansehen',
 credentialsEyebrow:'01 / QUALIFIKATIONEN',credentialsTitle:'Nachweise, die Vertrauen schaffen',credentialsDesc:'Wählen Sie ein Zertifikat, um das Originaldokument einzusehen und – sofern vorhanden – den offiziellen Verifizierungslink zu öffnen.',
 credentialCollection:'ZERTIFIKATSÜBERSICHT',featured:'AUSGEWÄHLT / SOWEIT VERFÜGBAR VERIFIZIERBAR',allCredentials:'Alle Zertifikate',
 search:'Zertifikate durchsuchen',allIssuers:'Alle Anbieter',allFields:'Alle Fachbereiche',verify:'Zertifikat verifizieren',viewDocument:'Originaldokument ansehen',viewPreview:'Zertifikat ansehen',verificationPending:'Kein öffentlicher Prüfungslink angegeben',credentialNoImage:'Keine Vorschau verfügbar',close:'Schließen',issuer:'Aussteller',credentialCount:'Zertifikate',
 projectsEyebrow:'02 / PROJEKTE',projectsTitle:'Ausgewählte Projekte',projectsDesc:'Technische Projekte mit echten Screenshots, Repository-Links und transparentem Entwicklungsstand.',allProjects:'Alle Projekte anzeigen',github:'Repository öffnen',caseStudy:'Details',projectProblem:'Herausforderung',projectApproach:'Umsetzung',projectOutcome:'Aktuelles Ergebnis',projectStatus:'Status',noRepository:'Kein Repository-Link hinterlegt',viewMore:'Mehr anzeigen',viewLess:'Weniger anzeigen',
 trustEyebrow:'MEINE ARBEITSWEISE',trustTitle:'Sicherheit schafft Vertrauen.',trustDesc:'Verlässliche Cybersicherheit entsteht durch sorgfältiges Engineering, verantwortungsvolle Governance und klare Kommunikation.',trust1:'Klare Abläufe',trust1d:'Gezielte Überwachung und verständliche technische Ergebnisse',trust2:'Belastbare Systeme',trust2d:'Praxisorientierte Infrastruktur, Netzwerke und Cloud-Observability',trust3:'Verantwortungsvolle Governance',trust3d:'Kontrollen, Audits und standardorientierte Risikoanalysen',
 experienceEyebrow:'03 / KARRIERE',experienceTitle:'Berufserfahrung',experienceDesc:'Technischer Betrieb, Sicherheitsschulungen, IT-Management und Infrastruktur-Support.',allExperience:'Berufliche Stationen',
 aboutEyebrow:'04 / HINTERGRUND',aboutTitle:'Über mich',aboutLabel:'Technik, Sicherheit und Verantwortung',education:'Ausbildung',capabilities:'Technische Kompetenzen',skills:'Kernkompetenzen',languages:'Sprachen',languageValues:'Englisch · Arabisch · Urdu',currentBase:'Aktueller Standort',certificateIssuer:'Ausstellende Organisation',
 writingEyebrow:'05 / EINBLICKE',writingTitle:'Artikel & Perspektiven',writingDesc:'Beiträge zu Cybersicherheit, Karriereentwicklung und praxisorientiertem Lernen.',readMedium:'Auf Medium lesen',viewAllWriting:'Alle Artikel lesen',
 resumeEyebrow:'06 / BEWERBUNGSUNTERLAGEN',resumeTitle:'Lebenslauf & Visitenkarte',resumeDesc:'Druckfertige berufliche Informationen und eine beidseitige Visitenkarte mit scanbaren QR-Codes.',resumeNote:'Bitte vor dem Drucken die Sprache auswählen und die beruflichen Angaben vor einer Bewerbung prüfen.',
 contactEyebrow:'07 / KONTAKT',contactTitle:'Lassen Sie uns etwas Sinnvolles gestalten.',contactDesc:'Interesse an SOC, GRC, Cloud- oder Enterprise-IT-Projekten? Nehmen Sie gerne Kontakt auf.',emailLink:'E-Mail senden',socials:'Vernetzen',formTitle:'Nachricht senden',privacy:'Nachrichten werden nach der E-Mail-Aktivierung über einen externen Formulardienst zugestellt.',footerTag:'Sicherheit · Systeme · Vertrauen',footerSummary:'Security Operations, IT-Infrastruktur und verantwortungsvolle Governance.',backToTop:'Nach oben',notUniversityDegree:'Teilnahme an einem Online-Lernprogramm, kein Stanford-Hochschulabschluss.'
}
} as const;
type ProjectTranslation={summary:string;problem:string;approach:string;outcome:string};
export const projectTranslations:Record<'ar'|'de',Record<string,ProjectTranslation>>={
 ar:{
 orbitwatch:{summary:'منصة لمراقبة صحة الأنظمة السحابية وتحليل الأعطال باستخدام بيانات الرصد والذكاء الاصطناعي.',problem:'يصعب تشخيص الأعطال في الأنظمة السحابية عندما تكون بيانات المراقبة متفرقة.',approach:'إعداد بيئة محلية باستخدام Kubernetes وFastAPI وPrometheus وGrafana، مع تطوير التشخيص الذكي تدريجياً.',outcome:'اكتمل الأساس المحلي للمراقبة، والمشروع ليس نظاماً إنتاجياً بعد.'},
 najd:{summary:'أداة استطلاع دفاعي لتقييم سطح التعرض وتنظيم النتائج حسب الأولوية.',problem:'يصعب تحليل نتائج الاستطلاع الأمني عندما تكون متناثرة.',approach:'جمع نتائج التقييم المصرح به وعرضها ضمن سير عمل واضح.',outcome:'نموذج عملي أولي مع توثيق للمشروع.'},
 saqr:{summary:'منصة أولية لجمع معلومات المصادر المفتوحة وإعداد تقارير أمنية موجهة بالمخاطر.',problem:'تحتاج مؤشرات التهديد إلى سياق يساعد على ترتيب الأولويات.',approach:'تطبيق FastAPI وقاعدة SQLite مع تقييم للمخاطر وفق المعايير.',outcome:'وظائف أولية للتحليل والتقارير، وليست خدمة استخبارات مباشرة.'},
 phishguard:{summary:'تقييم مخاطر الروابط المشبوهة وإعداد تقارير واضحة بصيغتي PDF وJSON.',problem:'يحتاج المستخدم إلى تفسير مفهوم لمخاطر الروابط.',approach:'تحليل مؤشرات عنوان URL وتقديم تقرير منظم.',outcome:'نموذج تعليمي لا يحل محل حلول الحماية المؤسسية.'},
 climacast:{summary:'تطبيق طقس متجاوب يعمل على الويب ويمكن تغليفه لنظام Android.',problem:'يحتاج المستخدم إلى واجهة متسقة عبر الأجهزة.',approach:'تطوير الواجهة باستخدام React وTypeScript وTailwind وCapacitor.',outcome:'مشروع تطبيقي متعدد المنصات.'},
 plant:{summary:'نموذج تعلّم عميق للتعرف على أمراض النباتات من صور الأوراق.',problem:'قد تساعد صور الأوراق في اكتشاف علامات الإصابة مبكراً.',approach:'استخدام MobileNetV2 وStreamlit لتصنيف الصور.',outcome:'نموذج تعليمي يحتاج إلى تحقق ميداني قبل الاستخدام الزراعي الفعلي.'},
 network:{summary:'محاكاة لشبكة مؤسسية تضم بروتوكولات توجيه وخدمات متعددة.',problem:'تتطلب شبكات المؤسسات إعداد توجيه آمن ومنظم.',approach:'بناء مخطط على Cisco Packet Tracer مع DHCP وOSPF وEIGRP وRIP وقوائم ACL.',outcome:'تنفيذ إعدادات الشبكة ضمن بيئة محاكاة.'},
 crawler:{summary:'تجارب عملية في تطوير أدوات مرتبطة بالأمن السيبراني.',problem:'تُظهر إجراءات العمل القابلة للتكرار المهارات الهندسية بصورة أوضح.',approach:'تطوير مشروع تجريبي مع توثيق أساسي.',outcome:'عمل هندسي ضمن ملف المشاريع.'},
 encryption:{summary:'واجهة ويب تعليمية لتجربة التشفير وفك التشفير.',problem:'يسهل فهم التشفير عند تطبيقه عملياً.',approach:'استخدام Flask وPython لعرض عمليات التشفير.',outcome:'تطبيق تعليمي لمفاهيم التشفير.'},
 autopaper:{summary:'تطبيق لإنشاء أوراق الأسئلة مع اختيار الصف والمادة وتحديد الدرجات.',problem:'يستهلك إعداد أوراق الاختبارات يدوياً وقتاً وجهداً.',approach:'واجهة تتيح إضافة الأسئلة الموضوعية والمقالية ومراجعتها قبل إنشاء الملف.',outcome:'تُظهر الصورة واجهة المشروع وخصائص إعداد أوراق الأسئلة.'},
 urgov:{summary:'واجهة تسجيل دخول لتطبيق urGovernment.',problem:'تحتاج تطبيقات الخدمات إلى واجهة دخول واضحة.',approach:'تصميم نموذج تسجيل دخول باسم مستخدم وكلمة مرور.',outcome:'تتوفر صورة لواجهة تسجيل الدخول؛ ولم تُتحقق وظائف الخادم.'}
 },
 de:{
 orbitwatch:{summary:'Intelligente Zustandsüberwachung und Fehleranalyse für Cloud-native Infrastrukturen.',problem:'Verteilte Telemetriedaten erschweren die Fehlerdiagnose.',approach:'Lokale Basis mit Kubernetes, FastAPI, Prometheus und Grafana; KI-gestützte Diagnosen werden schrittweise entwickelt.',outcome:'Die lokale Monitoring-Basis ist vorhanden; das System ist noch kein Produktivdienst.'},
 najd:{summary:'Defensives Reconnaissance-Tool zur Erfassung und Priorisierung von Angriffsflächen.',problem:'Verteilte Reconnaissance-Ergebnisse erschweren eine systematische Bewertung.',approach:'Autorisierte Prüfungsergebnisse werden gesammelt und übersichtlich aufbereitet.',outcome:'Prototyp und Projektdokumentation erstellt.'},
 saqr:{summary:'OSINT-Prototyp für risikoorientierte Sicherheitsanalysen und Berichte.',problem:'Bedrohungsindikatoren müssen sinnvoll priorisiert werden.',approach:'FastAPI, SQLite und standardorientierte Risikobewertung.',outcome:'Prototyp für Bewertungen und Berichte; kein Live-Threat-Intelligence-Dienst.'},
 phishguard:{summary:'Analyse verdächtiger URLs mit nachvollziehbaren PDF- und JSON-Berichten.',problem:'Nutzer benötigen verständliche Erklärungen zu verdächtigen Links.',approach:'Heuristische Prüfung der URL-Merkmale mit strukturiertem Ergebnisbericht.',outcome:'Lernprototyp, kein Ersatz für professionelle Schutzlösungen.'},
 climacast:{summary:'Responsives Wetter-PWA mit Android-Verpackung.',problem:'Wetterinformationen sollen auf allen Geräten konsistent dargestellt werden.',approach:'Umsetzung mit React, TypeScript, Tailwind und Capacitor.',outcome:'Praxisprojekt für Web und Mobilgeräte.'},
 plant:{summary:'Bildklassifikation häufiger Pflanzenkrankheiten auf Basis von Blattfotos.',problem:'Blattbilder können Hinweise auf Pflanzenkrankheiten liefern.',approach:'MobileNetV2-basierte Klassifikation mit Streamlit-Oberfläche.',outcome:'Lernmodell; die diagnostische Genauigkeit muss im Feld geprüft werden.'},
 network:{summary:'Simulation eines Unternehmensnetzwerks mit mehreren Routing-Protokollen und Diensten.',problem:'Unternehmensnetzwerke benötigen geordnete und sichere Routing-Konfigurationen.',approach:'Cisco-Packet-Tracer-Topologie mit DHCP, OSPF, EIGRP, RIP und ACLs.',outcome:'Netzwerkkonfigurationen in einer Simulationsumgebung demonstriert.'},
 crawler:{summary:'Praxisorientiertes Experimentieren mit Cybersicherheits-Tools.',problem:'Wiederholbare Abläufe zeigen technische Kompetenzen besser.',approach:'Experimentelles Projekt mit technischer Dokumentation.',outcome:'Eigenständiges Engineering-Projekt.'},
 encryption:{summary:'Lehrorientierte Webanwendung zum Ver- und Entschlüsseln.',problem:'Kryptografie wird durch praktische Beispiele verständlicher.',approach:'Flask- und Python-basierte Demonstration von Verschlüsselungsverfahren.',outcome:'Lernanwendung für kryptografische Grundlagen.'},
 autopaper:{summary:'Software zur Erstellung von Prüfungsbögen mit Fach-, Klassen- und Punkteauswahl.',problem:'Die manuelle Vorbereitung von Prüfungsbögen kostet Zeit.',approach:'Oberfläche zum Erfassen und Bearbeiten von Multiple-Choice- und Freitextfragen.',outcome:'Der bereitgestellte Screenshot zeigt die verfügbaren Formularfunktionen.'},
 urgov:{summary:'Anmeldeoberfläche für eine Anwendung namens urGovernment.',problem:'Serviceanwendungen benötigen einen klaren Login-Prozess.',approach:'Entwurf einer Anmeldung mit Benutzername und Passwort.',outcome:'Ein Screenshot der Login-Oberfläche liegt vor; Backend-Funktionen sind nicht verifiziert.'}
 }
};
export const workTranslations:Record<'ar'|'de',Record<string,{role:string;highlights:string[]}>>={
 ar:{
  secut:{role:'محلل أمن سيبراني',highlights:['المساهمة في التحليل الأمني والعمليات التقنية المرتبطة بالأمن السيبراني.','تُراجع تفاصيل المهام المهنية مع صاحب الملف قبل النشر النهائي.']},
  mahira:{role:'مدير تقنية المعلومات والتسويق',highlights:['تنسيق أنظمة تقنية المعلومات ودعم المستخدمين والحلول الرقمية.','دعم القرارات التقنية والمبادرات التسويقية والتواصل بين الفرق.']},
  orzala:{role:'مدرّب أمن سيبراني',highlights:['شرح مفاهيم الأمن السيبراني والتدريب العملي بصورة واضحة.','دعم المتعلمين في اكتساب المهارات الأمنية الأساسية.']},
  soc:{role:'متدرب في مركز العمليات الأمنية',highlights:['التدرب تحت الإشراف على فرز التنبيهات ومراجعة السجلات ومراقبة الأمن.']},
  uni:{role:'مساعد دعم تقنية المعلومات والشؤون الإدارية',highlights:['المساعدة في معالجة مشكلات الأجهزة والبرمجيات.','إعداد التوثيق والتنسيق الإداري لدعم العمليات.']},
  naqvi:{role:'مستشار ودعم تقني',highlights:['المساهمة في دعم أنظمة تقنية المعلومات ومعالجة الأعطال.','تحتاج المسميات والتواريخ الدقيقة إلى مراجعة مستندات الخبرة.']}
 },
 de:{
  secut:{role:'Security Analyst',highlights:['Unterstützung von Sicherheitsanalysen und technischen Security-Operations-Aufgaben.','Tätigkeitsdetails sind vor Veröffentlichung mit dem Profilinhaber abzugleichen.']},
  mahira:{role:'IT- und Marketingmanager',highlights:['Koordination des IT-Betriebs, des Anwendersupports und digitaler Geschäftssysteme.','Unterstützung technischer Entscheidungen und bereichsübergreifender Zusammenarbeit.']},
  orzala:{role:'Dozent für Cybersicherheit',highlights:['Vermittlung praxisnaher Sicherheitskonzepte in verständlicher Form.','Begleitung von Lernenden bei grundlegenden Security-Themen.']},
  soc:{role:'SOC-Praktikant',highlights:['Betreute Übungen zu Alert-Triage, Log-Auswertung und Sicherheitsüberwachung.']},
  uni:{role:'IT-Support und Verwaltungsassistenz',highlights:['Fehlerbehebung bei Hardware und Software.','Technische Dokumentation und administrative Koordination.']},
  naqvi:{role:'IT-Beratung und technischer Support',highlights:['Unterstützung betrieblicher IT-Systeme und täglicher Fehlerbehebung.','Genaue Positionen und Zeiträume sind anhand der Beschäftigungsnachweise zu prüfen.']}
 }
};
export const articleSummaries:Record<'ar'|'de',string[]>={
 ar:['دليل عملي لبداية المسيرة المهنية في الأمن السيبراني.','تجربة الاستعداد لاختبار ISC2 CC ودخوله.','تجربة التحضير لاختبار Microsoft SC-200.','مخاطر استخدام الذكاء الاصطناعي التوليدي في الجرائم السيبرانية.','تطور الأمن السيبراني والتقنية في المملكة العربية السعودية.'],
 de:['Praxisnaher Leitfaden für den Einstieg in die Cybersicherheit.','Vorbereitung und Erfahrungen rund um die ISC2-CC-Prüfung.','Einblicke in die Vorbereitung auf Microsoft SC-200.','Risiken generativer KI im Bereich Cyberkriminalität.','Entwicklung der Cybersicherheit in Saudi-Arabien.']
};
