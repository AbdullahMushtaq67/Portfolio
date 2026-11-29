export type Lang = 'en' | 'ar' | 'de';

// ─── Shared types ────────────────────────────────────────────────────────────
export interface Project {
  title: string;
  date: string;
  association?: string;
  stack: string[];
  description: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface Translation {
  dir: 'ltr' | 'rtl';
  langName: string;

  // Nav
  navLabels: Record<string, string>;

  // Hero
  heroTagline: string;
  heroSubtitle: string;
  heroCta1: string;
  heroCta2: string;

  // About
  aboutHeading: string;
  aboutP1: string;
  aboutP2: string;
  aboutP3: string;
  aboutLocation: string;
  aboutLocationVal: string;
  aboutEmail: string;
  aboutLinkedIn: string;
  aboutLinkedInVal: string;
  aboutCerts: string;
  aboutCertsVal: string;
  aboutExp: string;
  aboutExpVal: string;
  aboutLangs: string;
  aboutLangsVal: string;

  // Education
  eduHeading: string;
  education: EducationEntry[];

  // Achievements
  achHeading: string;
  achLabels: string[];

  // Certifications
  certHeading: string;

  // Projects
  projHeading: string;
  projects: Project[];

  // Experience
  expHeading: string;
  experiences: Experience[];

  // Skills
  skillsHeading: string;
  skills: Record<string, string[]>;
  coreCompHeading: string;
  coreCompetencies: string[];

  // Achievements cards
  achItems: Array<{ issuer: string; type: string; desc: string }>;
  clickToView: string;

  // Contact
  contactHeading: string;
  contactDesc: string;
  contactCta: string;
  contactFooter: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGLISH
// ─────────────────────────────────────────────────────────────────────────────
const en: Translation = {
  dir: 'ltr',
  langName: 'English',

  navLabels: {
    home: 'Home', about: 'About', education: 'Education',
    achievements: 'Achievements', certifications: 'Certifications',
    projects: 'Projects', experience: 'Experience', skills: 'Skills', contact: 'Contact',
   resume: 'Resume', articles: 'Articles', },

  heroTagline: 'Cybersecurity  ·  GRC  ·  IT Infrastructure',
  heroSubtitle: 'Protecting critical infrastructure through cybersecurity expertise and strategic risk governance. Trusted to secure networks, lead compliance programs and architect resilient systems.',
  heroCta1: 'Get In Touch',
  heroCta2: 'View Projects',

  aboutHeading: 'About Me',
  aboutP1: "I am a Cybersecurity Engineer and IT Infrastructure professional with expertise in network administration, cloud computing, IT systems management, network architecture, and cybersecurity. Equipped with multiple certifications in Project Management, HR Associate, NEBOSH IGC, IT Support, Cloud Infrastructure, CEH, and Cybersecurity, I have a strong foundation to implement secure, scalable, and high-performance IT solutions across modern enterprises.",
  aboutP2: "My expertise spans Networking, Cloud Architecture, Cybersecurity, IT Systems Administration, Business Intelligence, Data Management, IT Project Coordination, Risk Management, and IT Support, providing a comprehensive understanding of enterprise IT and security frameworks. I also have exposure to HR processes, talent acquisition, recruiting, payroll management, and human resource operations, enabling me to integrate technology with organizational efficiency and optimize workforce management.",
  aboutP3: "I focus on driving results in cybersecurity, IT infrastructure, cloud computing, networking, IT operations, project management, and HR/talent processes, delivering solutions that combine technical expertise, operational efficiency, and human resource best practices.",
  aboutLocation: 'Location',
  aboutLocationVal: 'Islamabad, Pakistan',
  aboutEmail: 'Email',
  aboutLinkedIn: 'LinkedIn',
  aboutLinkedInVal: 'in/abdullah-mohammad-mushtaq',
  aboutCerts: 'Certifications',
  aboutCertsVal: 'See credential library',
  aboutExp: 'Experience',
  aboutExpVal: '4+ Years',
  aboutLangs: 'Languages',
  aboutLangsVal: 'EN · AR · UR',

  eduHeading: 'Education',
  education: [
    {
      degree: 'Bachelor of Computer Science',
      institution: 'Iqra University',
      period: '2023 – 2027',
      detail: 'Currently studying computer science and developing practical projects in cybersecurity, cloud infrastructure, networking and software systems.',
    },
    {
      degree: 'Diploma of Associate Engineering in Computer Information Technology',
      institution: 'Iqra College of Technology & Skills (under International Islamic University, Islamabad)',
      period: 'Jan 2019 – Jun 2022',
      detail: 'Grade: B · Rigorous curriculum combining in-depth theoretical knowledge with extensive practical applications. Developed proficiency in C++, Java and Python, with a strong focus on hardware, networking and IT systems.',
    },
    {
      degree: 'Diploma in Human Resources Management and Services',
      institution: 'Alison',
      period: 'Apr 2024 – Present',
      detail: 'Grade: Pass · Focus on employee relations, recruitment, performance management and strategic HR planning. Applied theoretical knowledge to complex organizational dynamics and HR challenges.',
    },
  ],

  achHeading: 'Achievements',
  achLabels: [
    'Professional Certifications',
    'Projects Delivered',
    'Years of Experience',
    'Industry Tools Mastered',
    'Languages Spoken',
    'Paperwork Reduced via Automation',
  ],

  certHeading: 'Certifications',

  projHeading: 'Projects',
  // Updated case studies are maintained in data/royalCareer.ts.
  projects: [],

  expHeading: 'Experience',
  // Updated employment is maintained in data/royalCareer.ts.
  experiences: [],

  skillsHeading: 'Skills',
  skills: {
    'Cybersecurity': ['Threat Intelligence', 'SIEM', 'Incident Response', 'Security Auditing', 'Vulnerability Assessment', 'Ethical Hacking'],
    'GRC': ['Risk Management', 'ISO 27001 Implementation', 'NIST Framework', 'Policy Development', 'Compliance Auditing'],
    'Networking': ['TCP/IP', 'VLANs', 'Routing & Switching', 'Network Security', 'Firewall Configuration', 'VPN'],
    'IT Infrastructure': ['Windows Server', 'Linux Administration', 'Active Directory', 'Cloud Infrastructure', 'System Hardening'],
    'AI & Data': ['Python', 'Machine Learning', 'TensorFlow', 'Data Analytics', 'Security Automation'],
    'Project Management': ['Agile', 'SDLC', 'Stakeholder Management', 'Digital Marketing', 'Team Leadership'],
  },
  coreCompHeading: 'Core Competencies',
  coreCompetencies: [
    'IT Support & Troubleshooting', 'Network Administration', 'Cloud Computing',
    'Cybersecurity & Threat Management', 'ISO 27001 Implementation', 'Digital Marketing',
    'Social Media Management', 'Business Intelligence', 'IT Project Management',
    'AI & Emerging Technologies', 'Cross-functional Team Collaboration', 'Stakeholder Management',
  ],

  achItems: [
    {
      issuer: 'GDGoC — FAST Islamabad',
      type: 'Certificate of Appreciation',
      desc: 'Awarded by Google Developer Groups on Campus (GDGoC) at FAST Islamabad for participating in Promptopia Ver 2.0 on November 21st, 2025. The event showcased creative AI prompt engineering where participants competed in designing effective prompts for real-world applications. Recognition was signed by Campus Lead Kainat Khalid in acknowledgment of active engagement and contribution to the AI community.',
    },
    {
      issuer: 'PakTech Nation',
      type: 'Featured Professional Recognition',
      desc: "Featured by PakTech Nation (Pakistan Digital Youth) in collaboration with Sitearche as a skilled professional in Cybersecurity & GRC, certified in ISO 27001:2022, from Islamabad, Pakistan. The spotlight highlights outstanding contributions to Pakistan's digital youth landscape and professional standing as a certified cybersecurity practitioner with demonstrated expertise in governance, risk, and compliance.",
    },
    {
      issuer: 'DataYard — Agentic AI Meetup',
      type: 'Certificate of Participation',
      desc: 'Issued by DataYard (Professional eLearning Partner) for participation in the Agentic AI Meetup Islamabad and successful completion of Claude and n8n masterclasses on AI-powered workflow automation. The event, co-hosted at CoWork with Cheezious, focused on practical agentic AI applications and automation pipelines. Signed by the Founder of AI DataYard and issued on 23rd May 2026.',
    },
    {
      issuer: 'Cyber Secure Pakistan / Jang Media Group',
      type: 'Certificate of Participation',
      desc: 'Awarded jointly by Jang Media Group, Cyber Secure Pakistan, Jang Cultural Wing, and the Government of Pakistan for successfully participating in the Cyber Secure Pakistan Conference 2026. Recognized for active interest and engagement in promoting cybersecurity awareness, digital innovation, and technological advancement across Pakistan. Dated 11th March 2026.',
    },
    {
      issuer: 'Ministry of IT & Telecom — Indus AI Week',
      type: 'Certificate of Participation',
      desc: 'Awarded for participating in the National AI Training Bootcamp organized under Indus AI Week, held from 9th–10th February 2026. The national-level initiative was organized by the Ministry of Information Technology & Telecom to enhance hands-on skills in Artificial Intelligence and emerging digital technologies. Delivered by leading industry experts in association with Tech Nation Pakistan and PSEB.',
    },
    {
      issuer: 'Stanford University — Code in Place 2026',
      type: 'Code in Place 2026 — Acceptance',
      desc: 'Accepted into Stanford Code in Place 2026, an online introductory programming education program. Participation is represented as a learning opportunity rather than a formal Stanford degree.',
    },
  ],
  clickToView: 'Click to view',

  contactHeading: "Let's Connect",
  contactDesc: 'Open to cybersecurity opportunities, GRC consulting, network architecture projects or knowledge exchange. Reach out through any channel below.',
  contactCta: 'Send Message',
  contactFooter: '© 2026 Abdullah Mohammad Mushtaq. All rights reserved.',
};

// ─────────────────────────────────────────────────────────────────────────────
// ARABIC
// ─────────────────────────────────────────────────────────────────────────────
const ar: Translation = {
  dir: 'rtl',
  langName: 'العربية',

  navLabels: {
    home: 'الرئيسية', about: 'عني', education: 'التعليم',
    achievements: 'الإنجازات', certifications: 'الشهادات',
    projects: 'المشاريع', experience: 'الخبرة', skills: 'المهارات', contact: 'تواصل',
   resume: 'السيرة الذاتية', articles: 'المقالات', },

  heroTagline: 'الأمن السيبراني  ·  إدارة المخاطر  ·  البنية التحتية لتقنية المعلومات',
  heroSubtitle: 'حماية البنية التحتية الحيوية من خلال الخبرة في الأمن السيبراني وحوكمة المخاطر الاستراتيجية. موثوق به لتأمين الشبكات وقيادة برامج الامتثال وتصميم أنظمة مرنة.',
  heroCta1: 'تواصل معي',
  heroCta2: 'استعرض المشاريع',

  aboutHeading: 'عني',
  aboutP1: "أنا مهندس أمن سيبراني ومتخصص في البنية التحتية لتقنية المعلومات، ولدي خبرة في إدارة الشبكات والحوسبة السحابية وإدارة الأنظمة وهندسة الشبكات والأمن السيبراني. أحمل عدة شهادات في إدارة المشاريع والموارد البشرية وNEBOSH IGC ودعم تقنية المعلومات والبنية التحتية السحابية والاختراق الأخلاقي والأمن السيبراني، مما يمنحني أساسًا قويًا لتنفيذ حلول تقنية آمنة وقابلة للتوسع وعالية الأداء في المؤسسات الحديثة.",
  aboutP2: "تشمل خبراتي الشبكات وهندسة الحوسبة السحابية والأمن السيبراني وإدارة الأنظمة وذكاء الأعمال وإدارة البيانات وتنسيق المشاريع التقنية وإدارة المخاطر والدعم الفني. كما لدي معرفة بعمليات الموارد البشرية واستقطاب المواهب والتوظيف وإدارة الرواتب، بما يتيح لي دمج التقنية مع الكفاءة التنظيمية وتحسين إدارة القوى العاملة.",
  aboutP3: "أركز على تحقيق النتائج في الأمن السيبراني والبنية التحتية والحوسبة السحابية والشبكات والعمليات التقنية وإدارة المشاريع والموارد البشرية واستقطاب المواهب، من خلال حلول تجمع بين الخبرة التقنية والكفاءة التشغيلية وأفضل ممارسات الموارد البشرية.",
  aboutLocation: 'الموقع',
  aboutLocationVal: 'إسلام آباد، باكستان',
  aboutEmail: 'البريد الإلكتروني',
  aboutLinkedIn: 'لينكد إن',
  aboutLinkedInVal: 'in/abdullah-mohammad-mushtaq',
  aboutCerts: 'الشهادات',
  aboutCertsVal: 'راجع مكتبة المؤهلات',
  aboutExp: 'الخبرة',
  aboutExpVal: 'أكثر من 4 سنوات',
  aboutLangs: 'اللغات',
  aboutLangsVal: 'EN · AR · UR',

  eduHeading: 'التعليم',
  education: [
    {
      degree: 'بكالوريوس علوم الحاسوب',
      institution: 'جامعة إقرا',
      period: '2023 – 2027',
      detail: 'يدرس علوم الحاسوب ويعمل على مشاريع عملية في الأمن السيبراني والحوسبة السحابية والشبكات وتطوير البرمجيات.',
    },
    {
      degree: 'دبلوم مهندس مشارك في تقنية معلومات الحاسوب',
      institution: 'كلية إقرا للتكنولوجيا والمهارات (تحت إشراف الجامعة الإسلامية العالمية، إسلام آباد)',
      period: 'يناير 2019 – يونيو 2022',
      detail: 'الدرجة: ب · منهج دراسي صارم يجمع بين المعرفة النظرية المعمقة والتطبيقات العملية الواسعة. اكتساب الكفاءة في C++ وJava وPython مع تركيز قوي على الأجهزة والشبكات وأنظمة تقنية المعلومات.',
    },
    {
      degree: 'دبلوم في إدارة الموارد البشرية والخدمات',
      institution: 'أليسون',
      period: 'أبريل 2024 – حتى الآن',
      detail: 'الدرجة: ناجح · التركيز على علاقات الموظفين والتوظيف وإدارة الأداء والتخطيط الاستراتيجي للموارد البشرية. تطبيق المعرفة النظرية على الديناميكيات التنظيمية المعقدة وتحديات الموارد البشرية.',
    },
  ],

  achHeading: 'الإنجازات',
  achLabels: [
    'شهادة مهنية',
    'مشروع منجز',
    'سنوات من الخبرة',
    'أداة صناعية متقنة',
    'لغة متحدث بها',
    'تقليص في الأعمال الورقية عبر الأتمتة',
  ],

  certHeading: 'الشهادات والمؤهلات',

  projHeading: 'المشاريع',
  // Updated case studies are maintained in data/royalCareer.ts.
  projects: [],

  expHeading: 'الخبرة العملية',
  // Updated employment is maintained in data/royalCareer.ts.
  experiences: [],

  skillsHeading: 'المهارات',
  skills: {
    'الأمن السيبراني': ['استخبارات التهديدات', 'SIEM', 'الاستجابة للحوادث', 'التدقيق الأمني', 'تقييم الثغرات', 'الاختراق الأخلاقي'],
    'إدارة المخاطر والامتثال': ['إدارة المخاطر', 'تطبيق ISO 27001', 'إطار NIST', 'تطوير السياسات', 'تدقيق الامتثال'],
    'الشبكات': ['TCP/IP', 'VLANs', 'التوجيه والتبديل', 'أمن الشبكات', 'تكوين جدار الحماية', 'VPN'],
    'البنية التحتية': ['Windows Server', 'إدارة Linux', 'Active Directory', 'البنية السحابية', 'تصليب الأنظمة'],
    'الذكاء الاصطناعي والبيانات': ['Python', 'التعلم الآلي', 'TensorFlow', 'تحليل البيانات', 'أتمتة الأمن'],
    'إدارة المشاريع': ['Agile', 'SDLC', 'إدارة أصحاب المصلحة', 'التسويق الرقمي', 'قيادة الفريق'],
  },
  coreCompHeading: 'الكفاءات الأساسية',
  coreCompetencies: [
    'دعم تقنية المعلومات واستكشاف الأخطاء',
    'إدارة الشبكات',
    'الحوسبة السحابية',
    'الأمن السيبراني وإدارة التهديدات',
    'تطبيق ISO 27001',
    'التسويق الرقمي',
    'إدارة وسائل التواصل الاجتماعي',
    'ذكاء الأعمال',
    'إدارة مشاريع تقنية المعلومات',
    'الذكاء الاصطناعي والتقنيات الناشئة',
    'التعاون بين الفرق المتعددة',
    'إدارة أصحاب المصلحة',
  ],

  achItems: [
    {
      issuer: 'GDGoC — FAST Islamabad',
      type: 'شهادة تقدير',
      desc: 'مُمنحة من مجموعات مطوري Google في الحرم الجامعي (GDGoC) بجامعة FAST إسلام آباد للمشاركة في فعالية Promptopia الإصدار 2.0 بتاريخ 21 نوفمبر 2025. أبرزت الفعالية هندسة مطالبات الذكاء الاصطناعي الإبداعية حيث تنافس المشاركون في تصميم مطالبات فعّالة للتطبيقات الواقعية. وُقِّعت الشهادة من قِبل قائدة الحرم الجامعي كيانات خالد تقديرًا للمشاركة الفعّالة والإسهام في مجتمع الذكاء الاصطناعي.',
    },
    {
      issuer: 'PakTech Nation',
      type: 'تقدير مهني مميز',
      desc: 'تم تسليط الضوء عليه من قِبل PakTech Nation (شباب باكستان الرقمي) بالتعاون مع Sitearche بوصفه متخصصًا ماهرًا في الأمن السيبراني وإدارة المخاطر والامتثال، وحاصلًا على شهادة ISO 27001:2022 من إسلام آباد، باكستان. يُبرز هذا التقدير المساهمات البارزة في مشهد الشباب الرقمي في باكستان والمكانة المهنية كممارس معتمد في الأمن السيبراني.',
    },
    {
      issuer: 'DataYard — Agentic AI Meetup',
      type: 'شهادة مشاركة',
      desc: 'صادرة عن DataYard (شريك التعليم الإلكتروني المحترف) للمشاركة في لقاء الذكاء الاصطناعي الوكيل إسلام آباد وإتمام دورتَي Claude وn8n المتخصصتين في أتمتة سير العمل المدعومة بالذكاء الاصطناعي. ركّز اللقاء المشترك في CoWork على تطبيقات الذكاء الاصطناعي الوكيل العملية وخطوط أنابيب الأتمتة. وقّعه مؤسس AI DataYard وصدر في 23 مايو 2026.',
    },
    {
      issuer: 'Cyber Secure Pakistan / Jang Media Group',
      type: 'شهادة مشاركة',
      desc: 'مُمنحة مشتركًا من مجموعة جانج الإعلامية وCyber Secure Pakistan والجناح الثقافي لجانج وحكومة باكستان للمشاركة في مؤتمر Cyber Secure Pakistan 2026. تُقدِّر الاهتمام النشط والمشاركة في تعزيز الوعي بالأمن السيبراني والابتكار الرقمي والتقدم التكنولوجي في باكستان. مؤرخة في 11 مارس 2026.',
    },
    {
      issuer: 'وزارة تكنولوجيا المعلومات — أسبوع إندوس للذكاء الاصطناعي',
      type: 'شهادة مشاركة',
      desc: 'مُمنحة للمشاركة في المعسكر التدريبي الوطني للذكاء الاصطناعي المنظَّم ضمن أسبوع إندوس للذكاء الاصطناعي خلال الفترة 9–10 فبراير 2026. نظّمت المبادرة الوطنية وزارة تكنولوجيا المعلومات والاتصالات لتعزيز المهارات العملية في الذكاء الاصطناعي والتقنيات الرقمية الناشئة، وأُسهم فيها خبراء صناعيون بارزون بالتعاون مع Tech Nation Pakistan وPSEB.',
    },
    {
      issuer: 'Stanford University — Code in Place 2026',
      type: 'قبول في برنامج Code in Place 2026',
      desc: 'تم قبوله في برنامج Stanford Code in Place 2026 لتعلّم أساسيات البرمجة عبر الإنترنت. ولا يُعد هذا البرنامج شهادة جامعية رسمية.',
    },
  ],
  clickToView: 'اضغط للعرض',

  contactHeading: 'تواصل معي',
  contactDesc: 'منفتح على فرص الأمن السيبراني واستشارات إدارة المخاطر ومشاريع بنية الشبكات وتبادل المعرفة. تواصل معي عبر أي قناة أدناه.',
  contactCta: 'أرسل رسالة',
  contactFooter: '© 2026 عبدالله محمد مشتاق. جميع الحقوق محفوظة.',
};

// ─────────────────────────────────────────────────────────────────────────────
// GERMAN
// ─────────────────────────────────────────────────────────────────────────────
const de: Translation = {
  dir: 'ltr',
  langName: 'Deutsch',

  navLabels: {
    home: 'Start', about: 'Über mich', education: 'Ausbildung',
    achievements: 'Leistungen', certifications: 'Zertifikate',
    projects: 'Projekte', experience: 'Erfahrung', skills: 'Fähigkeiten', contact: 'Kontakt',
   resume: 'Lebenslauf', articles: 'Artikel', },

  heroTagline: 'Cybersicherheit  ·  GRC  ·  IT-Infrastruktur',
  heroSubtitle: 'Schutz kritischer Infrastrukturen durch Cybersicherheits-Expertise und strategisches Risikomanagement. Vertrauenswürdig bei der Absicherung von Netzwerken, der Leitung von Compliance-Programmen und dem Aufbau widerstandsfähiger Systeme.',
  heroCta1: 'Kontakt aufnehmen',
  heroCta2: 'Projekte ansehen',

  aboutHeading: 'Über mich',
  aboutP1: "Ich bin Cybersecurity Engineer und IT-Infrastrukturspezialist mit Fachkenntnissen in Netzwerkadministration, Cloud Computing, IT-Systemmanagement, Netzwerkarchitektur und Cybersicherheit. Meine Zertifizierungen in Projektmanagement, Personalwesen, NEBOSH IGC, IT-Support, Cloud-Infrastruktur, Ethical Hacking und Cybersicherheit bilden eine solide Grundlage für sichere, skalierbare und leistungsfähige IT-Lösungen in modernen Unternehmen.",
  aboutP2: "Meine Fachkenntnisse umfassen Netzwerke, Cloud-Architektur, Cybersicherheit, IT-Systemadministration, Business Intelligence, Datenmanagement, IT-Projektkoordination, Risikomanagement und IT-Support. Darüber hinaus habe ich Einblicke in Personalprozesse, Talentgewinnung, Recruiting und Lohnabrechnung, um Technologie mit organisatorischer Effizienz und Personalmanagement zu verbinden.",
  aboutP3: "Mein Fokus liegt auf Ergebnissen in Cybersicherheit, IT-Infrastruktur, Cloud Computing, Netzwerken, IT-Betrieb, Projektmanagement und Personalprozessen. Dabei verbinde ich technische Expertise, betriebliche Effizienz und bewährte Praktiken im Personalwesen.",
  aboutLocation: 'Standort',
  aboutLocationVal: 'Islamabad, Pakistan',
  aboutEmail: 'E-Mail',
  aboutLinkedIn: 'LinkedIn',
  aboutLinkedInVal: 'in/abdullah-mohammad-mushtaq',
  aboutCerts: 'Zertifikate',
  aboutCertsVal: 'Nachweise ansehen',
  aboutExp: 'Erfahrung',
  aboutExpVal: '4+ Jahre',
  aboutLangs: 'Sprachen',
  aboutLangsVal: 'EN · AR · UR',

  eduHeading: 'Ausbildung',
  education: [
    {
      degree: 'Bachelor of Computer Science (Informatik)',
      institution: 'Iqra University',
      period: '2023 – 2027',
      detail: 'Informatikstudium mit praktischen Projekten in Cybersicherheit, Cloud-Infrastruktur, Netzwerken und Softwareentwicklung.',
    },
    {
      degree: 'Diplom Ingenieur für Computer-Informationstechnologie',
      institution: 'Iqra College of Technology & Skills (unter der Aufsicht der Internationalen Islamischen Universität Islamabad)',
      period: 'Jan. 2019 – Juni 2022',
      detail: 'Note: B · Strenges Curriculum, das fundiertes theoretisches Wissen mit umfangreichen praktischen Anwendungen verbindet. Kenntnisse in C++, Java und Python entwickelt, mit starkem Fokus auf Hardware, Netzwerke und IT-Systeme.',
    },
    {
      degree: 'Diplom in Personalmanagement und -dienstleistungen',
      institution: 'Alison',
      period: 'Apr. 2024 – heute',
      detail: 'Abschluss: Bestanden · Fokus auf Mitarbeiterbeziehungen, Rekrutierung, Leistungsmanagement und strategische Personalplanung. Theoretisches Wissen auf komplexe Organisationsdynamiken und HR-Herausforderungen angewendet.',
    },
  ],

  achHeading: 'Leistungen',
  achLabels: [
    'Berufliche Zertifikate',
    'Abgeschlossene Projekte',
    'Jahre Berufserfahrung',
    'Branchentools gemeistert',
    'Gesprochene Sprachen',
    'Papierkram durch Automatisierung reduziert',
  ],

  certHeading: 'Zertifizierungen',

  projHeading: 'Projekte',
  // Updated case studies are maintained in data/royalCareer.ts.
  projects: [],

  expHeading: 'Berufserfahrung',
  // Updated employment is maintained in data/royalCareer.ts.
  experiences: [],

  skillsHeading: 'Fähigkeiten',
  skills: {
    'Cybersicherheit': ['Bedrohungsintelligenz', 'SIEM', 'Vorfallreaktion', 'Sicherheitsaudits', 'Schwachstellenbewertung', 'Ethisches Hacking'],
    'GRC': ['Risikomanagement', 'ISO-27001-Implementierung', 'NIST-Framework', 'Richtlinienentwicklung', 'Compliance-Audits'],
    'Netzwerke': ['TCP/IP', 'VLANs', 'Routing & Switching', 'Netzwerksicherheit', 'Firewall-Konfiguration', 'VPN'],
    'IT-Infrastruktur': ['Windows Server', 'Linux-Administration', 'Active Directory', 'Cloud-Infrastruktur', 'Systemhärtung'],
    'KI & Daten': ['Python', 'Maschinelles Lernen', 'TensorFlow', 'Datenanalyse', 'Sicherheitsautomatisierung'],
    'Projektmanagement': ['Agile', 'SDLC', 'Stakeholder-Management', 'Digitales Marketing', 'Teamführung'],
  },
  coreCompHeading: 'Kernkompetenzen',
  coreCompetencies: [
    'IT-Support und Fehlerbehebung',
    'Netzwerkverwaltung',
    'Cloud-Computing',
    'Cybersicherheit und Bedrohungsmanagement',
    'ISO-27001-Implementierung',
    'Digitales Marketing',
    'Social-Media-Management',
    'Business Intelligence',
    'IT-Projektmanagement',
    'KI und aufkommende Technologien',
    'Funktionsübergreifende Teamarbeit',
    'Stakeholder-Management',
  ],

  achItems: [
    {
      issuer: 'GDGoC — FAST Islamabad',
      type: 'Anerkennungsurkunde',
      desc: 'Verliehen von den Google Developer Groups on Campus (GDGoC) an der FAST Islamabad für die Teilnahme an Promptopia Ver 2.0 am 21. November 2025. Die Veranstaltung präsentierte kreatives KI-Prompt-Engineering, bei dem die Teilnehmer im Entwerfen effektiver Prompts für reale Anwendungen wetteiferten. Die Auszeichnung wurde vom Campus Lead Kainat Khalid als Anerkennung für aktives Engagement und Beiträge zur KI-Community unterzeichnet.',
    },
    {
      issuer: 'PakTech Nation',
      type: 'Ausgezeichnete Fachkraft',
      desc: 'Von PakTech Nation (Pakistan Digital Youth) in Zusammenarbeit mit Sitearche als kompetenter Fachmann für Cybersicherheit und GRC, zertifiziert nach ISO 27001:2022, aus Islamabad, Pakistan, hervorgehoben. Der Beitrag unterstreicht herausragende Verdienste um Pakistans digitale Jugendlandschaft und die Stellung als zertifizierter Cybersicherheitspraktiker mit nachgewiesener Expertise in Governance, Risiko und Compliance.',
    },
    {
      issuer: 'DataYard — Agentic AI Meetup',
      type: 'Teilnahmezertifikat',
      desc: 'Ausgestellt von DataYard (Professional eLearning Partner) für die Teilnahme am Agentic AI Meetup Islamabad und den erfolgreichen Abschluss der Claude- und n8n-Masterkurse zur KI-gestützten Workflow-Automatisierung. Die gemeinsam in CoWork veranstaltete Veranstaltung konzentrierte sich auf praktische agentenbasierte KI-Anwendungen und Automatisierungs-Pipelines. Unterzeichnet vom Gründer von AI DataYard und ausgestellt am 23. Mai 2026.',
    },
    {
      issuer: 'Cyber Secure Pakistan / Jang Media Group',
      type: 'Teilnahmezertifikat',
      desc: 'Gemeinsam verliehen von der Jang Media Group, Cyber Secure Pakistan, dem kulturellen Flügel von Jang und der Regierung Pakistans für die erfolgreiche Teilnahme an der Cyber Secure Pakistan Conference 2026. Ausgezeichnet für aktives Interesse und Engagement bei der Förderung von Cybersicherheitsbewusstsein, digitaler Innovation und technologischem Fortschritt in Pakistan. Datiert am 11. März 2026.',
    },
    {
      issuer: 'Ministerium für IT & Telekommunikation — Indus AI Week',
      type: 'Teilnahmezertifikat',
      desc: 'Verliehen für die Teilnahme am Nationalen KI-Trainingsbootcamp im Rahmen der Indus AI Week vom 9. bis 10. Februar 2026. Die nationale Initiative wurde vom Ministerium für Informationstechnologie und Telekommunikation organisiert, um praktische Fähigkeiten in Künstlicher Intelligenz und aufkommenden digitalen Technologien zu fördern. Durchgeführt von führenden Branchenexperten in Zusammenarbeit mit Tech Nation Pakistan und PSEB.',
    },
    {
      issuer: 'Stanford University — Code in Place 2026',
      type: 'Aufnahme — Code in Place 2026',
      desc: 'Aufnahme in Stanford Code in Place 2026, ein Online-Lernprogramm für Programmiergrundlagen. Es handelt sich nicht um einen Universitätsabschluss.',
    },
  ],
  clickToView: 'Zum Ansehen klicken',

  contactHeading: 'In Kontakt treten',
  contactDesc: 'Offen für Cybersicherheits-Chancen, GRC-Beratung, Netzwerkarchitektur-Projekte oder Wissensaustausch. Nehmen Sie über einen der unten stehenden Kanäle Kontakt auf.',
  contactCta: 'Nachricht senden',
  contactFooter: '© 2026 Abdullah Mohammad Mushtaq. Alle Rechte vorbehalten.',
};

export const translations: Record<Lang, Translation> = { en, ar, de };
