/** Curated catalogue: 42 distinct readable credentials. Original source files are retained. */
export type Credential = {name:string;year?:string;verify?:string;image?:string;document?:string;source?:string};
export const certifications: Record<string, Credential[]> = {
  "Red Team Leaders": [
    {
      "name": "Certified GRC Professional (CGRCP)",
      "year": "2026",
      "document": "/credentials-clear/certified-grc-professional-cgrcp.pdf",
      "source": "User-supplied credential",
      "verify": "https://courses.redteamleaders.com/exam-completion/0e0c60504914ac81"
    }
  ],
  "Microsoft": [
    {
      "name": "Microsoft Certified: Security Operations Analyst Associate (SC-200)",
      "year": "2026",
      "document": "/credentials-clear/microsoft-certified-security-operations-analyst-associate-sc-200.pdf",
      "source": "User-supplied credential",
      "verify": "https://learn.microsoft.com/en-us/users/abdullahmuhammadmushtaq-5885/credentials/898d6a2e877754"
    },
    {
      "name": "Microsoft Cybersecurity Analyst",
      "year": "2025",
      "image": "/credentials-clear/microsoft-cybersecurity-analyst.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/G43MERTFZ5SR"
    },
    {
      "name": "Microsoft Program Management",
      "year": "2025",
      "image": "/credentials-clear/microsoft-program-management.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/BK1C6JLURC36"
    },
    {
      "name": "Microsoft IT Support Specialist",
      "year": "2024",
      "image": "/credentials-clear/microsoft-it-support-specialist.jpg",
      "source": "User-supplied enhanced image (not issuer original)",
      "verify": "https://coursera.org/verify/professional-cert/61F19BPE959B"
    }
  ],
  "ISC2": [
    {
      "name": "IBM and ISC2 Cybersecurity Specialist",
      "year": "2025",
      "image": "/credentials-clear/ibm-and-isc2-cybersecurity-specialist.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/107GYEHK04EW"
    }
  ],
  "DeepLearning.AI": [
    {
      "name": "Deep Learning Specialization",
      "year": "2026",
      "image": "/credentials-clear/deep-learning-specialization.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/specialization/C8Z28QRH3RHL"
    }
  ],
  "Stanford Online": [
    {
      "name": "Machine Learning Specialization",
      "year": "2026",
      "image": "/credentials-clear/machine-learning-specialization.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/specialization/6E8YSVJTLV83"
    }
  ],
  "Stanford": [
    {
      "name": "Stanford Code in Place 2026",
      "year": "2026",
      "document": "/credentials-clear/stanford-code-in-place-2026.pdf",
      "source": "User-supplied credential",
      "verify": "https://codeinplace.stanford.edu/cip6/certificate/uqsro7"
    }
  ],
  "Mastermind Assurance": [
    {
      "name": "ISO/IEC 27001:2022 Lead Auditor",
      "year": "2026",
      "document": "/credentials-clear/iso-iec-27001-2022-lead-auditor.pdf",
      "source": "User-supplied credential"
    },
    {
      "name": "ISO/IEC 27701:2025 Lead Auditor",
      "year": "2026",
      "document": "/credentials-clear/iso-iec-27701-2025-lead-auditor.pdf",
      "source": "User-supplied credential"
    }
  ],
  "Google": [
    {
      "name": "Google AI Professional Certificate",
      "year": "2026",
      "image": "/credentials-clear/google-ai-professional-certificate.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/4TZM43F4PX83"
    },
    {
      "name": "Google Cybersecurity",
      "year": "2025",
      "image": "/credentials-clear/google-cybersecurity.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/NSL1871EICC8"
    },
    {
      "name": "Networking in Google Cloud",
      "year": "2025",
      "image": "/credentials-clear/networking-in-google-cloud.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/specialization/J22CM5GAL07U"
    },
    {
      "name": "Google Project Management Professional Certificate",
      "year": "2024",
      "image": "/credentials-clear/google-project-management-professional-certificate.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/HLAXBFUWNWFQ"
    },
    {
      "name": "Google IT Support Professional Certificate",
      "year": "2024",
      "image": "/credentials-clear/google-it-support-professional-certificate.jpg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/DX8HA8WBDE41"
    }
  ],
  "IBM": [
    {
      "name": "Cybersecurity IT Fundamentals Specialization",
      "year": "2025",
      "image": "/credentials-clear/cybersecurity-it-fundamentals-specialization.jpg",
      "source": "User-supplied credential",
      "verify": "https://www.credly.com/badges/0c572a23-5a62-4c0f-880c-c62b8904cf61",
      "document": "/credential-documents/Coursera_UFQIGO8Q3ZFL_1780410618192.pdf"
    },
    {
      "name": "IBM Project Manager",
      "year": "2025",
      "image": "/credentials-clear/ibm-project-manager.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/C6BAGBISN5XV",
      "document": "/credential-documents/Coursera_C6BAGBISN5XV_1780410618188.pdf"
    },
    {
      "name": "IBM IT Project Manager",
      "year": "2025",
      "image": "/credentials-clear/ibm-it-project-manager.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/LGI1T1AEDYX0",
      "document": "/credential-documents/Coursera_LGI1T1AEDYX0_1780410618191.pdf"
    },
    {
      "name": "IBM AI Product Manager",
      "year": "2025",
      "image": "/credentials-clear/ibm-ai-product-manager.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/FNJGYEJG4LZ5",
      "document": "/credential-documents/Coursera_FNJGYEJG4LZ5_1780410618190.pdf"
    },
    {
      "name": "IBM Systems Analyst",
      "year": "2025",
      "image": "/credentials-clear/ibm-systems-analyst.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/D6NPZG1BGWFX",
      "document": "/credential-documents/Coursera_D6NPZG1BGWFX_1780410618189.pdf"
    },
    {
      "name": "IBM Cybersecurity Analyst",
      "year": "2025",
      "image": "/credentials-clear/ibm-cybersecurity-analyst.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/HO1CYE5BQASP",
      "document": "/credential-documents/Coursera_HO1CYE5BQASP_1780410618190.pdf"
    },
    {
      "name": "IBM Business Intelligence Analyst",
      "year": "2024",
      "image": "/credentials-clear/ibm-business-intelligence-analyst.jpg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/PVQEKBFXPK9E"
    },
    {
      "name": "IBM Data Analyst",
      "year": "2024",
      "image": "/credentials-clear/ibm-data-analyst.jpg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/7ZGAD8X8CI28"
    }
  ],
  "University of Maryland": [
    {
      "name": "Cybersecurity in the AI Era",
      "year": "2025",
      "image": "/credentials-clear/cybersecurity-in-the-ai-era.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/specialization/1JRRDSMOEXO3"
    }
  ],
  "Oracle": [
    {
      "name": "Oracle AI Vector Search Certified Professional",
      "year": "2025",
      "document": "/credentials-clear/oracle-ai-vector-search-certified-professional.pdf",
      "source": "User-supplied credential"
    },
    {
      "name": "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      "year": "2025",
      "document": "/credentials-clear/oracle-cloud-infrastructure-2025-certified-generative-ai-professional.pdf",
      "source": "User-supplied credential"
    },
    {
      "name": "Oracle Data Platform 2025 Certified Foundations Associate",
      "year": "2025",
      "document": "/credentials-clear/oracle-data-platform-2025-certified-foundations-associate.pdf",
      "source": "User-supplied credential"
    },
    {
      "name": "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      "year": "2025",
      "document": "/credentials-clear/oracle-cloud-infrastructure-2025-certified-ai-foundations-associate.pdf",
      "source": "User-supplied credential"
    },
    {
      "name": "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
      "year": "2025",
      "document": "/credentials-clear/oracle-cloud-infrastructure-2025-certified-foundations-associate.pdf",
      "source": "User-supplied credential"
    }
  ],
  "Cisco": [
    {
      "name": "Cisco Networking Academy — Ethical Hacker",
      "year": "2025",
      "image": "/credentials-clear/cisco-networking-academy-ethical-hacker.jpg",
      "source": "User-supplied credential"
    },
    {
      "name": "Introduction to Cybersecurity",
      "year": "2025",
      "image": "/certs/cisco/intro-to-cybersecurity.jpg",
      "source": "User-supplied credential"
    }
  ],
  "OPSWAT": [
    {
      "name": "Introduction to Critical Infrastructure Protection (expired 2026)",
      "year": "2025",
      "document": "/credentials-clear/introduction-to-critical-infrastructure-protection-expired-2026.pdf",
      "source": "User-supplied credential"
    }
  ],
  "HP LIFE": [
    {
      "name": "Agile Project Management",
      "year": "2025",
      "image": "/credentials-clear/agile-project-management.jpg",
      "source": "User-supplied credential"
    },
    {
      "name": "Introduction to Cybersecurity Awareness",
      "year": "2025",
      "image": "/credentials-clear/introduction-to-cybersecurity-awareness.jpg",
      "source": "User-supplied credential"
    }
  ],
  "University of Minnesota": [
    {
      "name": "Human Resource Management: HR for People Managers",
      "year": "2024",
      "image": "/credentials-clear/human-resource-management-hr-for-people-managers.jpeg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/specialization/R77GKG6H5P17"
    }
  ],
  "Unilever": [
    {
      "name": "Unilever Supply Chain Data Analyst",
      "year": "2024",
      "image": "/credentials-clear/unilever-supply-chain-data-analyst.jpg",
      "source": "User-supplied credential"
    }
  ],
  "ADP": [
    {
      "name": "ADP Entry-Level Payroll Specialist",
      "year": "2024",
      "image": "/credentials-clear/adp-entry-level-payroll-specialist.jpg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/professional-cert/9AE6CICGP7NM"
    }
  ],
  "Rutgers": [
    {
      "name": "Global Procurement and Sourcing",
      "year": "2024",
      "image": "/credentials-clear/global-procurement-and-sourcing.jpg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/specialization/U072E2UARDF6",
      "document": "/credential-documents/Coursera_U072E2UARDF6_1780260416818.pdf"
    },
    {
      "name": "Advanced Global Procurement and Sourcing",
      "year": "2024",
      "image": "/credentials-clear/advanced-global-procurement-and-sourcing.jpg",
      "source": "User-supplied credential",
      "verify": "https://coursera.org/verify/specialization/SMJX5XW18SG0",
      "document": "/credential-documents/Coursera_SMJX5XW18SG0_1780260416817.pdf"
    }
  ],
  "HRCI": [
    {
      "name": "HRCI Human Resource Associate",
      "year": "2024",
      "image": "/credentials-clear/hrci-human-resource-associate.jpg",
      "source": "User-supplied credential"
    }
  ],
  "NEBOSH": [
    {
      "name": "International General Certificate in Occupational Health and Safety",
      "year": "2022",
      "image": "/credentials-clear/international-general-certificate-in-occupational-health-and-safety.jpg",
      "source": "User-supplied enhanced image (not issuer original)"
    }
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
