/** Single editable issuer catalogue, adapted from the existing Portfolio repository. Verification links below are original user-supplied URLs; validate before relying on them. */
export type Credential = {name:string;year?:string;verify?:string;image?:string;document?:string};
export const certifications: Record<string, Credential[]> = {
    IBM: [
      { name: 'Cybersecurity IT Fundamentals Specialization',  year: '2025', verify: 'https://www.credly.com/badges/0c572a23-5a62-4c0f-880c-c62b8904cf61', image: '/certs/ibm/ibm-cyber-fundamentals.png' },
      { name: 'IBM AI Product Manager',                        year: '2025', verify: 'https://coursera.org/verify/professional-cert/FNJGYEJG4LZ5', document: '/credential-documents/Coursera_FNJGYEJG4LZ5_1780410618190.pdf' },
      { name: 'IBM Business Intelligence (BI) Analyst',        year: '2024', verify: 'https://coursera.org/verify/professional-cert/PVQEKBFXPK9E', image: '/certs/ibm/ibm-bi-analyst.jpg' },
      { name: 'IBM Cybersecurity Analyst',                     year: '2025', verify: 'https://coursera.org/verify/professional-cert/HO1CYE5BQASP', document: '/credential-documents/Coursera_HO1CYE5BQASP_1780410618190.pdf' },
      { name: 'IBM Data Analyst',                              year: '2024', verify: 'https://coursera.org/verify/professional-cert/7ZGAD8X8CI28', image: '/certs/ibm/ibm-data-analyst.jpg' },
      { name: 'IBM IT Project Manager',                        year: '2025', verify: 'https://coursera.org/verify/professional-cert/LGI1T1AEDYX0', document: '/credential-documents/Coursera_LGI1T1AEDYX0_1780410618191.pdf' },
      { name: 'IBM IT Support',                                year: '2025', verify: 'https://coursera.org/verify/professional-cert/XF5RZZ1FJU19', document: '/credential-documents/Coursera_XF5RZZ1FJU19_1780410618192.pdf' },
      { name: 'IBM Project Manager',                           year: '2025', verify: 'https://coursera.org/verify/professional-cert/C6BAGBISN5XV', document: '/credential-documents/Coursera_C6BAGBISN5XV_1780410618188.pdf' },
      { name: 'IBM Systems Analyst',                           year: '2025', verify: 'https://coursera.org/verify/professional-cert/D6NPZG1BGWFX', document: '/credential-documents/Coursera_D6NPZG1BGWFX_1780410618189.pdf' },
      { name: 'IT Fundamentals for Cybersecurity',             year: '2025', verify: 'https://coursera.org/verify/specialization/UFQIGO8Q3ZFL', document: '/credential-documents/Coursera_UFQIGO8Q3ZFL_1780410618192.pdf' },
    ],
    Microsoft: [
      { name: 'Microsoft Certified: Security Operations Analyst Associate (SC-200)', year: '2026' },
      { name: 'AI Product Manager' },
      { name: 'Cybersecurity Analyst' },
      { name: 'IT Support Specialist' },
      { name: 'Program Management' },
    ],
    Google: [
      { name: 'Google AI Professional Certificate',           year: '2026', image: '/certs/google/google-ai.png' },
      { name: 'Google Cybersecurity Professional Certificate', year: '2025', image: '/certs/google/google-cybersecurity.png' },
      { name: 'Google IT Support Professional Certificate',    year: '2024', verify: 'https://coursera.org/verify/professional-cert/DX8HA8WBDE41', image: '/certs/google/google-it-support.png' },
      { name: 'Google Project Management Certificate',         year: '2024', verify: 'https://coursera.org/verify/professional-cert/HLAXBFUWNWFQ', image: '/certs/google/google-project-management.jpg' },
      { name: 'Networking in Google Cloud',                    year: '2025', image: '/certs/google/networking-google-cloud.png' },
      { name: 'Fundamentals of Digital Marketing',             year: '2020', verify: 'https://learndigital.withgoogle.com/link/1qsdpcedm9s', image: '/certs/google/digital-marketing.jpg' },
      { name: 'Cloud Certification Engineer Preparation' },
      { name: 'Cloud Network Engineer' },
    ],
    Cisco: [
      { name: 'Ethical Hacker',                  year: '2025', image: '/certs/cisco/ethical-hacker.jpg' },
      { name: 'Introduction to Cybersecurity',   year: '2025', image: '/certs/cisco/intro-to-cybersecurity.jpg' },
    ],
    Oracle: [
      { name: 'AI Vector Search Certified Professional' },
      { name: 'OCI 2025 Certified AI Foundations Associate' },
      { name: 'OCI 2025 Certified Foundations Associate' },
      { name: 'OCI Certified Generative AI Professional' },
      { name: 'Oracle Certified Foundations Associate' },
    ],
    'HP Life': [
      { name: 'Agile Project Management',                  year: '2025', image: '/certs/hp-life/agile-project-management.jpg' },
      { name: 'Introduction to Cybersecurity Awareness',   year: '2025', image: '/certs/hp-life/cybersecurity-awareness.jpg' },
      { name: 'Certified Ethical Hacking Awareness' },
    ],
    OPSWAT: [{ name: 'Critical Infrastructure Protection' }],
    Rutgers: [
      { name: 'Advanced Global Procurement & Sourcing Specialization', verify: 'https://coursera.org/verify/specialization/SMJX5XW18SG0', document: '/credential-documents/Coursera_SMJX5XW18SG0_1780260416817.pdf' },
      { name: 'Global Procurement & Sourcing Specialization', verify: 'https://coursera.org/verify/specialization/U072E2UARDF6', document: '/credential-documents/Coursera_U072E2UARDF6_1780260416818.pdf' },
      { name: 'Supply Chain Management Specialization', verify: 'https://coursera.org/verify/specialization/09NE6SHTIWRE', document: '/credential-documents/Coursera_09NE6SHTIWRE_1780260416816.pdf' },
    ],
    'EU Cyber Academy': [
      { name: 'CRPO – Certified Ransomware Protection Officer', year: '2026', image: '/certs/eu-cyber-academy/crpo.png' },
      { name: 'CSCSO – Certified SME Cyber Security Officer',    year: '2026', image: '/certs/eu-cyber-academy/cscso.png' },
    ],
    'ISC2': [{ name: 'Cybersecurity Specialist (CC)' }],
    'EC-Council': [{ name: 'Cybersecurity for Businesses' }],
    NEBOSH: [{ name: 'International General Certificate in Occupational Health and Safety' }],
    LEORON: [{ name: 'ACGRC – Advanced Certificate in Governance, Risk and Compliance' }],
    'ISO/IEC': [{ name: 'ISO/IEC 27001:2022 Lead Auditor', year: '2026' },{name:'ISO/IEC 27701:2025 Lead Auditor',year:'2026'}],
    'Govt. of Punjab': [{ name: 'Certified Ethical Hacker (CEH)', year: '2025', image: '/certs/govt-punjab/certified-ethical-hacker.png' }],
    Stanford: [{name:'Code in Place 2026 — participation / acceptance', year:'2026', image:'/ach-stanford.jpg'}],
    'Events & Community': [
      {name:'Cyber Secure Pakistan Conference 2026 — Participation',year:'2026',image:'/ach-cybersecure.jpg'},
      {name:'Agentic AI Meetup Islamabad — Participation',year:'2026',image:'/ach-datayard.jpg'},
      {name:'Promptopia V2.0 — Certificate of Appreciation',year:'2025',image:'/ach-gdgoc.jpg'},
      {name:'National AI Training Bootcamp — Participation',year:'2026',image:'/ach-indusai.jpg'},
    ],
    Other: [
      { name: 'ADP – Entry-Level Payroll Specialist', year: '2024', verify: 'https://coursera.org/verify/professional-cert/9AE6CICGP7NM', image: '/certs/other/adp-payroll-specialist.jpg' },
      { name: 'HRCI – Human Resource Associate',       year: '2024', image: '/certs/other/hrci-human-resource-associate.png' },
      { name: 'Alison – Diploma in Human Resources Management' },
      { name: 'Unilever – Supply Chain Data Analyst' },
      { name: 'Univ. of Maryland – Cybersecurity in the AI Era' },
      { name: 'Univ. of Minnesota – Human Resource Management' },
    ],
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
export const allCredentials=Object.entries(certifications).flatMap(([issuer,items])=>items.map((credential,index)=>({
  ...credential,issuer,id:issuer.toLowerCase().replace(/[^a-z0-9]/g,'-')+'-'+index,fields:fieldsForCredential(credential.name,issuer)
})));
