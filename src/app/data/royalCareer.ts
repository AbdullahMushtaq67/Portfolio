/** Portfolio career content. Edit this file to change projects, employment or articles. */
export type UiLanguage = 'en' | 'ar' | 'de';
export const profile = {
 name: 'Abdullah Mohammad Mushtaq',
 nameArabic: 'عبدالله محمد مشتاق',
 role: 'Security Analyst | Cybersecurity & IT Infrastructure',
 roleArabic: 'محلل أمن المعلومات | الأمن السيبراني والبنية التحتية لتقنية المعلومات',
 email: 'abdullah.mushtaq6876@gmail.com',
 linkedIn: 'https://www.linkedin.com/in/abdullah-mohammad-mushtaq/',
 github: 'https://github.com/AbdullahMushtaq67',
 medium: 'https://medium.com/@abdullahalbishawi',
 portfolio: 'https://portfolio-abdullah-t-projects.vercel.app/',
 location: 'Islamabad, Pakistan · Saudi Arabia career focus',
 summary: 'Security operations, information security governance, enterprise IT infrastructure, and practical cloud-native engineering. Microsoft SC-200 certified with ISO/IEC 27001 lead-auditing training.',
 summaryArabic: 'مهتم بعمليات الأمن السيبراني وحوكمة أمن المعلومات والبنية التحتية لتقنية المعلومات وهندسة الأنظمة السحابية.',
 summaryGerman: 'Schwerpunkte: Security Operations, Informationssicherheits-Governance, IT-Infrastruktur und Cloud-Technologien.'
};
export interface Work {id:string;role:string;organization:string;dates:string;place:string;type:string;highlights:string[]}
export const work:Work[]=[
 {id:'secut',role:'Security Analyst',organization:'SecuTech Arabia',dates:'Nov 2026 – Present',place:'Saudi Arabia · Confirm employment details before publication',type:'Security operations',highlights:['Supporting security analysis and technical security operations.','Professional experience details pending owner confirmation.']},
 {id:'mahira',role:'IT & Marketing Manager',organization:'Al-Mahira Workshop W.L.L.',dates:'Jan 2025 – Oct 2026',place:'Bahrain · Hybrid',type:'IT management',highlights:['Coordinated IT operations, user support and digital business systems.','Supported technology decisions, marketing initiatives and cross-functional communication.']},
 {id:'orzala',role:'Cyber Security Instructor',organization:'Orzala Academy',dates:'Mar 2026 – Sep 2026',place:'Remote',type:'Cybersecurity education',highlights:['Delivered accessible cybersecurity training and practical security concepts.','Supported learners in developing foundational security skills.']},
 {id:'soc',role:'Security Operations Center Intern',organization:'Secure Dev Labs',dates:'Jul 2026 – Aug 2026',place:'Remote',type:'Security operations',highlights:['Practiced alert triage, log review and security monitoring in a supervised learning environment.']},
 {id:'uni',role:'IT Support & Administrative Assistant',organization:'UNI Technical Services',dates:'Jan 2024 – Dec 2024',place:'Remote',type:'IT support',highlights:['Helped users troubleshoot hardware, software and routine technical issues.','Maintained operational documentation and administrative coordination.']},
 {id:'naqvi',role:'IT Consultant / Technical Support',organization:'Naqvi Associates',dates:'2021 – 2023',place:'Islamabad, Pakistan',type:'IT support',highlights:['Supported business IT systems, troubleshooting and day-to-day operational technology tasks.','Confirm exact role titles and periods against employment letters.']}
];
export interface PortfolioProject {id:string;title:string;category:string;status:string;summary:string;problem:string;approach:string;outcome:string;stack:string[];featured?:boolean;url?:string}
export const projects:PortfolioProject[]=[
 {id:'orbitwatch',title:'OrbitWatch',category:'Cloud observability',status:'In development · FYP',featured:true,summary:'Intelligent observability and predictive health analysis for cloud-native infrastructure.',problem:'Cloud-native failures can be difficult to understand without consolidated telemetry.',approach:'Kubernetes, FastAPI, Prometheus and Grafana provide a local observability baseline. AI diagnostics and deployment hardening are implementation milestones.',outcome:'Local baseline established; not represented as a production system.',stack:['Kubernetes','Prometheus','Grafana','FastAPI','Python']},
 {id:'tuwaiq',title:'TUWAIQ Shield',category:'Adversarial AI Security',status:'Research prototype',featured:true,
 summary:'Local-first AI security platform for studying training-data poisoning, model resilience and defensive recovery.',
 problem:'Tampered training labels can undermine a classifier even when overall accuracy appears acceptable.',
 approach:'Built controlled local experiments with scikit-learn classifiers, TF-IDF features, SQLite evidence, SHA-256 fingerprints and automated PDF reports.',
 outcome:'LinkedIn project record reports 10 modules, 17 passing tests, and recovery after restoring 240 altered labels in a controlled SMS experiment.',
 stack:['Python','FastAPI','Scikit-learn','SQLite','ReportLab'],url:'https://github.com/AbdullahMushtaq67/TUWAIQ-Shield'},
 {id:'najd',title:'NAJD-Recon',category:'Security engineering',status:'Project source developed',featured:true,summary:'Reconnaissance and attack-surface analysis with prioritized findings.',problem:'Scattered reconnaissance results make defensive analysis difficult.',approach:'Collect and organize permitted security assessment findings into a readable workflow.',outcome:'Security assessment prototype and documentation developed.',stack:['Python','Reconnaissance','OSINT','Risk scoring'],url:'https://github.com/AbdullahMushtaq67'},
 {id:'saqr',title:'SAQRIntel',category:'Threat intelligence',status:'Prototype',featured:true,summary:'Open-source intelligence collection and risk-oriented security reporting.',problem:'Threat intelligence signals are difficult to prioritize without context.',approach:'FastAPI, SQLite, enrichment and standards-informed risk mapping.',outcome:'Prototype reporting and assessment features; not a live intelligence service.',stack:['FastAPI','SQLite','OSINT','ISO 27001']},
 {id:'phishguard',title:'PhishGuard',category:'Security awareness',status:'Working student prototype',featured:true,summary:'URL-based phishing risk assessment and structured security reports.',problem:'Suspicious links need clear, accessible explanations.',approach:'Evaluate URL heuristics and provide PDF/JSON reports of findings.',outcome:'Educational detection approach, not a substitute for enterprise threat protection.',stack:['Python','URL analysis','PDF','JSON']},
 {id:'climacast',title:'ClimaCast',category:'Application development',status:'Built',summary:'Responsive weather forecasting PWA with Android packaging.',problem:'Users benefit from a consistent weather interface across devices.',approach:'React, TypeScript, Tailwind and Capacitor for web/mobile.',outcome:'Practical cross-platform application project.',stack:['React','TypeScript','Tailwind','Capacitor']},
 {id:'plant',title:'Plant Disease Prediction',category:'Applied AI',status:'Student project',summary:'Image-classification project for common plant diseases.',problem:'Leaf imagery provides signals that can support early agricultural diagnosis.',approach:'MobileNetV2-based image classification and Streamlit presentation.',outcome:'Educational model; agricultural diagnosis requires field validation.',stack:['Python','MobileNetV2','TensorFlow','Streamlit']},
 {id:'network',title:'Enterprise Routing & Services Lab',category:'Infrastructure',status:'Completed lab',summary:'Simulation of multi-protocol routing, addressing and network services.',problem:'Enterprise network design requires secure, fault-aware routing.',approach:'Cisco Packet Tracer topology with DHCP, OSPF, EIGRP, RIP and ACLs.',outcome:'Demonstrated networking configuration in a simulated environment.',stack:['Cisco Packet Tracer','OSPF','EIGRP','RIP','ACL']},
 {id:'crawler',title:'CyberCrawler',category:'Robotics & Embedded Systems',status:'Built · Jul 2026',
 summary:'Tracked, voice- and web-controlled RC vehicle built with Yasir and Umer.',
 problem:'Create a compact tracked vehicle that can receive movement commands without a dedicated mobile app.',
 approach:'Arduino Nano with HM-10 Bluetooth module, MX1508 motor driver and two N20 motors; laser-cut PVC chassis, 3D-printed mounts and tracks, and 2S Li-ion power with BMS.',
 outcome:'Working hardware prototype documented in a university exhibition photo with the three contributors.',
 stack:['Arduino Nano','HM-10 Bluetooth','MX1508','3D Printing','Embedded Systems']},
 {id:'mpi',title:'MPI-Based MapReduce Engine',category:'Distributed Computing',status:'University project · Jun 2026',
 summary:'MapReduce engine implemented in C++ using MPI for parallel processing and inter-process communication.',
 problem:'Distributed data processing needs efficient workload distribution and reliable communication between workers.',
 approach:'Implemented partitioning, message passing and aggregation manually using MPI and C++ rather than relying on a MapReduce framework.',
 outcome:'LinkedIn project record describes the implementation as an educational distributed-computing engine.',
 stack:['C++','MPI','MapReduce','Parallel Computing']},
 {id:'encryption',title:'Smart Encryption Web App',category:'Application security',status:'Completed lab',summary:'Practical demonstration of encryption and decryption through a web interface.',problem:'Security concepts are more understandable when tested in working interfaces.',approach:'Flask and symmetric-encryption workflows with beginner-friendly examples.',outcome:'Educational cryptography demonstration.',stack:['Flask','Python','Cryptography']}
];
export interface Article {title:string;date:string;excerpt:string;url:string}
export const articles:Article[]=[
 {title:'Cybersecurity Career Roadmap 2026: Teams, Jobs, Skills & Certifications',date:'Nov 2026',excerpt:'A practical cybersecurity career and learning guide.',url:'https://medium.com/@abdullahalbishawi/cybersecurity-career-roadmap-2026-the-teams-jobs-skills-certifications-every-beginner-should-bc4faa813b67'},
 {title:'How I Passed the ISC2 CC Exam',date:'Oct 2026',excerpt:'Preparation, identification checks and exam experience.',url:'https://medium.com/@abdullahalbishawi/how-i-passed-the-isc2-cc-exam-but-getting-into-the-exam-room-was-a-story-of-its-own-f8df6b801d5b'},
 {title:'I Passed Microsoft SC-200',date:'Oct 2026',excerpt:'Learning and preparation for the security operations examination.',url:'https://medium.com/@abdullahalbishawi/i-passed-microsoft-certified-security-operations-center-associate-sc-200-c957b64a3a0b'},
 {title:'The Dark Side of Generative AI in Cybercrime',date:'Feb 2026',excerpt:'Risks of generative AI in contemporary cybercrime.',url:'https://medium.com/@abdullahalbishawi/the-dark-side-of-generative-ai-in-cybercrime-b0f0d06275bd'},
 {title:'Cybersecurity on the Rise in Saudi Arabia',date:'Nov 2025',excerpt:'Technology, cybersecurity and Saudi Vision 2030.',url:'https://medium.com/@abdullahalbishawi/cybersecurity-on-the-rise-in-saudi-arabia-489288749e71'}
];

/** Editable community and professional highlights; do not confuse participation with earned professional credentials. */
export interface Highlight {id:string;title:string;type:'Participation'|'Appreciation'|'Community feature';year:string;image:string;description:string}
export const highlights:Highlight[]=[
  {
    "id": "cybersecure",
    "title": "Cyber Secure Pakistan Conference 2026",
    "type": "Participation",
    "year": "2026",
    "image": "/ach-cybersecure.jpg",
    "description": "Participation in the Cyber Secure Pakistan Conference on 11 March 2026."
  },
  {
    "id": "datayard",
    "title": "Agentic AI Meetup Islamabad",
    "type": "Participation",
    "year": "2026",
    "image": "/ach-datayard.jpg",
    "description": "Participated in the meetup and Claude / n8n masterclasses, organized by DataYard."
  },
  {
    "id": "gdgoc",
    "title": "Promptopia V2.0 — GDGoC FAST Islamabad",
    "type": "Appreciation",
    "year": "2025",
    "image": "/ach-gdgoc.jpg",
    "description": "Certificate of appreciation for participation on 21 November 2025."
  },
  {
    "id": "indusai",
    "title": "National AI Training Bootcamp",
    "type": "Participation",
    "year": "2026",
    "image": "/ach-indusai.jpg",
    "description": "Participation in training activities organized during Indus AI Week (9–10 February 2026)."
  },
  {
    "id": "paktech",
    "title": "PakTech Nation — Community Feature",
    "type": "Community feature",
    "year": "2026",
    "image": "/ach-paktech.jpg",
    "description": "Professional community spotlight on cybersecurity and GRC; not a certification."
  }
];
