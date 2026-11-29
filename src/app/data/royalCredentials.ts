/** Editable issuer catalogue. 53 professional / educational credential records:
 * 49 LinkedIn non-conference entries (including two separately dated Microsoft IT Support listings),
 * plus 4 entries from the previously provided portfolio records.
 * A source listing is not proof of current validity; only provide verification URLs when sourced.
 * Participation certificates are indexed separately and excluded from professionalCredentials.
 */
export type Credential = {name:string;year?:string;verify?:string;image?:string;document?:string;source?:string};
export const certifications: Record<string, Credential[]> = {
  "Red Team Leaders": [
    {"name":"Certified GRC Professional (CGRCP)","year":"2026","source":"LinkedIn","verify":"https://courses.redteamleaders.com/exam-completion/0e0c60504914ac81"}
  ],
  "Microsoft": [
    {"name":"Microsoft Certified: Security Operations Analyst Associate","year":"2026","source":"LinkedIn","verify":"https://learn.microsoft.com/en-us/users/abdullahmuhammadmushtaq-5885/credentials/898d6a2e877754"},
    {"name":"Microsoft Cybersecurity Analyst","year":"2025","source":"LinkedIn","verify":"https://coursera.org/verify/professional-cert/G43MERTFZ5SR"},
    {"name":"Microsoft IT Support Specialist","year":"2025","source":"LinkedIn"},
    {"name":"Microsoft Program Management","year":"2025","source":"LinkedIn"},
    {"name":"Microsoft IT Support Specialist","year":"2024","source":"LinkedIn"}
  ],
  "ISC2": [
    {"name":"Certified in Cybersecurity (CC)","year":"2026","source":"LinkedIn"},
    {"name":"IBM and ISC2 Certified Cybersecurity Specialist","year":"2025","source":"LinkedIn","verify":"https://coursera.org/verify/professional-cert/107GYEHK04EW"}
  ],
  "DeepLearning.AI": [
    {"name":"Specialization Deep Learning","year":"2026","source":"LinkedIn"}
  ],
  "Stanford Online": [
    {"name":"Specialization Machine Learning","year":"2026","source":"LinkedIn","verify":"https://coursera.org/verify/specialization/6E8YSVJTLV83"}
  ],
  "Stanford": [
    {"name":"Stanford Code in Place 2026","year":"2026","image":"/ach-stanford.jpg","source":"LinkedIn","verify":"https://codeinplace.stanford.edu/cip6/certificate/uqsro7"}
  ],
  "Mastermind": [
    {"name":"ISO/IEC 27701:2025 Lead Auditor","year":"2026","source":"LinkedIn"},
    {"name":"ISO/IEC 27001:2022 Lead Auditor","year":"2026","source":"LinkedIn"}
  ],
  "EU Cyber Academy": [
    {"name":"CSCSO – Certified SME Cyber Security Officer","year":"2026","image":"/certs/eu-cyber-academy/cscso.png","source":"LinkedIn"},
    {"name":"CRPO — Certified Ransomware Protection Officer","year":"2026","image":"/certs/eu-cyber-academy/crpo.png","source":"LinkedIn"}
  ],
  "Google": [
    {"name":"Google AI Professional Certificate","year":"2026","image":"/certs/google/google-ai.png","source":"LinkedIn","verify":"https://coursera.org/verify/professional-cert/4TZM43F4PX83"},
    {"name":"Google Cybersecurity","year":"2025","image":"/certs/google/google-cybersecurity.png","source":"LinkedIn","verify":"https://coursera.org/verify/professional-cert/NSL1871EICC8"},
    {"name":"Networking in Google Cloud","year":"2025","image":"/certs/google/networking-google-cloud.png","source":"LinkedIn","verify":"https://coursera.org/verify/specialization/J22CM5GAL07U"},
    {"name":"Google Project Management Professional Certificate","year":"2024","verify":"https://coursera.org/verify/professional-cert/HLAXBFUWNWFQ","image":"/certs/google/google-project-management.jpg","source":"LinkedIn"},
    {"name":"Google IT Support Professional Certificate","year":"2024","verify":"https://coursera.org/verify/professional-cert/DX8HA8WBDE41","image":"/certs/google/google-it-support.png","source":"LinkedIn"},
    {"name":"Fundamentals of Digital Marketing","year":"2020","verify":"https://learndigital.withgoogle.com/link/1qsdpcedm9s","image":"/certs/google/digital-marketing.jpg","source":"Existing portfolio"}
  ],
  "IBM": [
    {"name":"Cybersecurity IT Fundamentals Specialization","year":"2025","verify":"https://www.credly.com/badges/0c572a23-5a62-4c0f-880c-c62b8904cf61","image":"/certs/ibm/ibm-cyber-fundamentals.png","document":"/credential-documents/Coursera_UFQIGO8Q3ZFL_1780410618192.pdf","source":"LinkedIn"},
    {"name":"IBM Project Manager","year":"2025","verify":"https://coursera.org/verify/professional-cert/C6BAGBISN5XV","document":"/credential-documents/Coursera_C6BAGBISN5XV_1780410618188.pdf","source":"LinkedIn"},
    {"name":"IBM IT Project Manager","year":"2025","verify":"https://coursera.org/verify/professional-cert/LGI1T1AEDYX0","document":"/credential-documents/Coursera_LGI1T1AEDYX0_1780410618191.pdf","source":"LinkedIn"},
    {"name":"IBM AI Product Manager","year":"2025","verify":"https://coursera.org/verify/professional-cert/FNJGYEJG4LZ5","document":"/credential-documents/Coursera_FNJGYEJG4LZ5_1780410618190.pdf","source":"LinkedIn"},
    {"name":"IBM Systems Analyst","year":"2025","verify":"https://coursera.org/verify/professional-cert/D6NPZG1BGWFX","document":"/credential-documents/Coursera_D6NPZG1BGWFX_1780410618189.pdf","source":"LinkedIn"},
    {"name":"IBM Cybersecurity Analyst","year":"2025","verify":"https://coursera.org/verify/professional-cert/HO1CYE5BQASP","document":"/credential-documents/Coursera_HO1CYE5BQASP_1780410618190.pdf","source":"LinkedIn"},
    {"name":"IBM Certified IT Support","year":"2025","verify":"https://coursera.org/verify/professional-cert/XF5RZZ1FJU19","document":"/credential-documents/Coursera_XF5RZZ1FJU19_1780410618192.pdf","source":"LinkedIn"},
    {"name":"IBM Business Intelligence Analyst","year":"2024","verify":"https://coursera.org/verify/professional-cert/PVQEKBFXPK9E","image":"/certs/ibm/ibm-bi-analyst.jpg","source":"LinkedIn"},
    {"name":"IBM Certified Data Analyst","year":"2024","verify":"https://coursera.org/verify/professional-cert/7ZGAD8X8CI28","image":"/certs/ibm/ibm-data-analyst.jpg","source":"LinkedIn"}
  ],
  "University of Maryland": [
    {"name":"Specialization of Cybersecurity in the AI Era","year":"2025","source":"LinkedIn","verify":"https://coursera.org/verify/specialization/1JRRDSMOEXO3"}
  ],
  "Govt. of Punjab": [
    {"name":"Certified Ethical Hacker (CEH)","year":"2025","image":"/certs/govt-punjab/certified-ethical-hacker.png","source":"LinkedIn"}
  ],
  "Oracle": [
    {"name":"Oracle AI Vector Search Certified Professional Certification","year":"2025","source":"LinkedIn"},
    {"name":"Oracle Cloud Infrastructure 2025 Certified Generative AI Professional","year":"2025","source":"LinkedIn"},
    {"name":"Oracle Data Platform Certified Foundations Associate","year":"2025","source":"LinkedIn"},
    {"name":"Oracle Certified Foundations Associate","year":"2025","image":"/certs/batch-2026/oracle-foundations.webp","source":"LinkedIn"},
    {"name":"Oracle Cloud Infrastructure 2025 Certified Foundations Associate","year":"2025","image":"/certs/batch-2026/oracle-oci-foundations.webp","source":"LinkedIn"}
  ],
  "Dubai Future Foundation": [
    {"name":"1 Million Prompters","year":"2025","source":"LinkedIn"}
  ],
  "ICMPD": [
    {"name":"Soft Skills Training","year":"2025","image":"/certs/batch-2026/soft-skills.webp","source":"LinkedIn"}
  ],
  "Cisco": [
    {"name":"Cisco Networking Academy — Ethical Hacker","year":"2025","image":"/certs/cisco/ethical-hacker.jpg","source":"LinkedIn"},
    {"name":"Introduction to Cyber security","year":"2025","image":"/certs/cisco/intro-to-cybersecurity.jpg","source":"LinkedIn"}
  ],
  "OPSWAT": [
    {"name":"OPSWAT — Critical Infrastructure Protection","year":"2025","image":"/certs/batch-2026/opswat-cip.webp","source":"LinkedIn"}
  ],
  "HP LIFE": [
    {"name":"Agile Project Management Certifications","year":"2025","image":"/certs/hp-life/agile-project-management.jpg","source":"LinkedIn"},
    {"name":"Cyber security awareness","year":"2025","image":"/certs/hp-life/cybersecurity-awareness.jpg","source":"LinkedIn"}
  ],
  "University of Minnesota": [
    {"name":"Human Resource Management: HR for People Managers","year":"2024","image":"/certs/batch-2026/hr-people-managers.webp","source":"LinkedIn","verify":"https://coursera.org/verify/specialization/R77GKG6H5P17"}
  ],
  "Unilever": [
    {"name":"Unilever Supply Chain Data Analyst","year":"2024","image":"/certs/batch-2026/unilever-supply-chain.webp","source":"LinkedIn"}
  ],
  "ADP": [
    {"name":"ADP Payroll Specialist","year":"2024","verify":"https://coursera.org/verify/professional-cert/9AE6CICGP7NM","image":"/certs/other/adp-payroll-specialist.jpg","source":"LinkedIn"}
  ],
  "Rutgers": [
    {"name":"Advanced global procurement and sourcing specialization","year":"2024","verify":"https://coursera.org/verify/specialization/SMJX5XW18SG0","document":"/credential-documents/Coursera_SMJX5XW18SG0_1780260416817.pdf","source":"LinkedIn"},
    {"name":"Global procurement and sourcing specialization","year":"2024","verify":"https://coursera.org/verify/specialization/U072E2UARDF6","document":"/credential-documents/Coursera_U072E2UARDF6_1780260416818.pdf","source":"LinkedIn"},
    {"name":"Supply chain management specialization","year":"2024","verify":"https://coursera.org/verify/specialization/09NE6SHTIWRE","document":"/credential-documents/Coursera_09NE6SHTIWRE_1780260416816.pdf","source":"LinkedIn"}
  ],
  "HRCI": [
    {"name":"HRCI – Human Resource Associate","year":"2024","image":"/certs/other/hrci-human-resource-associate.png","source":"Existing portfolio"}
  ],
  "NEBOSH": [
    {"name":"International General Certificate in Occupational Health and Safety","image":"/certs/other/nebosh-igc.svg","source":"Existing portfolio"}
  ],
  "LEORON": [
    {"name":"ACGRC – Advanced Certificate in Governance, Risk and Compliance","source":"Existing portfolio"}
  ],
  "Events & Community": [
    {"name":"Cyber Secure Pakistan Conference 2026 — Participation","year":"2026","image":"/ach-cybersecure.jpg","source":"Event / recognition"},
    {"name":"Agentic AI Meetup Islamabad — Participation","year":"2026","image":"/ach-datayard.jpg","source":"Event / recognition"},
    {"name":"Promptopia V2.0 — Certificate of Appreciation","year":"2025","image":"/ach-gdgoc.jpg","source":"Event / recognition"},
    {"name":"National AI Training Bootcamp — Participation","year":"2026","image":"/ach-indusai.jpg","source":"Event / recognition"}
  ]
};
export function fieldsForCredential(name:string,issuer:string):string[] {
 const v=(name+' '+issuer).toLowerCase(); const found:string[]=[];
 if(/cyber|secur|threat|soc|ransom|ethical|hacker|incident|protection/.test(v))found.push('Cybersecurity');
 if(/grc|governance|compliance|risk|audit|iso|privacy|27001|27701/.test(v))found.push('Governance & GRC');
 if(/cloud|oracle|oci|network|routing|infrastructure/.test(v))found.push('Cloud & Networking');
 if(/ai|machine|data|analytics|intelligence|vector/.test(v))found.push('AI & Data');
 if(/project|manage|lead|business|hr|human resource|payroll|procurement|marketing/.test(v))found.push('Management');
 if(/it |information tech|it support|information system|computing|programming|digital/.test(v))found.push('IT & Technology');
 if(!found.length)found.push('IT & Technology');
 // IT is intentionally cross-issuer, covering cybersecurity, networking and cloud training.
 if(!found.includes('IT & Technology') && found.some(x=>['Cybersecurity','Cloud & Networking','AI & Data'].includes(x)))found.push('IT & Technology');
 return found;
}
export const professionalCredentials=Object.entries(certifications).filter(([issuer])=>issuer!=='Events & Community').flatMap(([issuer,items])=>items.map((credential,index)=>({
  ...credential,issuer,id:issuer.toLowerCase().replace(/[^a-z0-9]/g,'-')+'-'+index,fields:fieldsForCredential(credential.name,issuer)
})));
export const professionalCredentialCount=professionalCredentials.length;
export const allCredentials=Object.entries(certifications).flatMap(([issuer,items])=>items.map((credential,index)=>({
  ...credential,issuer,id:issuer.toLowerCase().replace(/[^a-z0-9]/g,'-')+'-'+index,fields:fieldsForCredential(credential.name,issuer)
})));
