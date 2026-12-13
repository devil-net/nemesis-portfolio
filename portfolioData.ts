import { projectsDossiers, type ProjectDossier } from "@/data/projects";

export type Project = ProjectDossier;

export interface CertificationMilestone {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verifyUrl?: string;
  details: string;
  coordinate: { x: number; y: number }; // SVG Treasure Map Coordinates
  badgeType: "Certification" | "Job Simulation" | "Achievement";
}

export interface CompetitiveAchievement {
  id: string;
  title: string;
  category: "Hackathon" | "CTF" | "Platform";
  rankOrStatus: string;
  period: string;
  details: string;
}

export const portfolioData = {
  // 1. OPERATIVE PROFILE & RAW AGENT DOSSIER (/profile)
  operative: {
    legalName: "Dhanush Gurudu",
    codename: "Nemesis",
    clearanceLevel: "LEVEL 5 // TOP SECRET — RAW TACTICAL DIVISION",
    role: "Cybersecurity | Digital Forensics | Security Engineering",
    location: "Delhi, India",
    status: "ACTIVE OPERATIVE",
    primaryEmail: "dhanushgurudu@gmail.com",
    encryptedEmail: "nemesisT_T@protonmail.com",
    github: "https://github.com/devil-net",
    linkedin: "https://www.linkedin.com/in/dhanush-gurudu",
    summary:
      "I approach cybersecurity with a curiosity-driven, hands-on mindset: understand how systems work, question how they can fail, and learn by investigating those weaknesses. I actively take part in CTFs, hackathons, and practical security challenges across penetration testing, reverse engineering, malware analysis, network investigation, and command-and-control concepts. I value experimentation, persistence, and learning through real technical problems over simply following tools or checklists.",
    researchInterests: [
      "Reverse Engineering & Malware Analysis",
      "Red Teaming & Penetration Testing",
      "Vulnerability Assessment & Threat Intelligence",
      "Network Analysis & Digital Forensics",
      "Command & Control Frameworks & APT Profiling",
      "Cryptography & Steganography"
    ],
    characterInspirations: [
      { title: "Straw Hat Crew", franchise: "One Piece", tag: "Freedom & Crew Loyalty", aesthetic: "Wanted Poster / Gear 5" },
      { title: "Ichigo Kurosaki & Gotei 13", franchise: "Bleach", tag: "Dual Nature / High-Contrast Black & Orange", aesthetic: "Bankai Ink Sketch" },
      { title: "Christopher Nolan Cinema", franchise: "Interstellar / Inception / Oppenheimer", tag: "Time, Scale & Precision Engineering", aesthetic: "IMAX 70mm Grain" },
      { title: "Custom Sketches & Anime Art", franchise: "Personal Artworks", tag: "Hand-Drawn Concept Art", aesthetic: "Charcoal & Orange Accent" }
    ]
  },

  // 2. EDUCATION & EXPERIENCE LOGS (/experience-and-education)
  educationAndExperience: [
    {
      commitHash: "a9f84d2",
      title: "B.Tech in Computer Science and Cyber Security",
      institution: "National Forensic Sciences University (NFSU), Delhi",
      period: "2024 – 2029",
      status: "Active Undergraduate",
      metric: "CGPA: 8.07",
      highlights: [
        "Focus areas: Reverse Engineering, Malware Analysis, Red Teaming, Penetration Testing, Digital Forensics, Network Analysis, and Cryptography.",
        "Active competitor in CTFs and hackathons (SIH Internal Shortlisted 2025 & 2026, Redfox CTF Top 20, HTB Benchmark Top 130, BearCTF #92)."
      ]
    },
    {
      commitHash: "e4c19b0",
      title: "AWS Solutions Architecture Job Simulation",
      institution: "Amazon Web Services (via Forage)",
      period: "January 2026",
      status: "Completed (2026-01-24)",
      metric: "Enrolment Code: G6hjRpkbED09R2TF9 | User Code: ZG2atpKj2fBjEjH7T",
      highlights: [
        "Completed practical engineering tasks in designing a simple, scalable hosting architecture."
      ]
    },
    {
      commitHash: "b72d01f",
      title: "Deloitte Cyber Job Simulation",
      institution: "Deloitte (via Forage)",
      period: "August 2025",
      status: "Completed (2025-08-11)",
      metric: "Enrolment Code: J77F8eGntFE2gW5xY | User Code: ZG2atpKj2fBjEjH7T",
      highlights: [
        "Executed practical operational tasks in enterprise cybersecurity analysis and incident triage."
      ]
    }
  ],

  // 3. PROJECTS SHOWCASE (/projects & /projects/[slug])
  projects: projectsDossiers,

  // 4. TECHNICAL SKILLS STRUCTURE (/technical-skills)
  worldTreeSkills: {
    trunk: {
      label: "Core Systems & Languages",
      nodes: ["Python", "C / C++", "JavaScript", "Bash", "C#", "Linux", "Kali Linux", "Windows"]
    },
    branches: [
      {
        category: "Web & Desktop Application Engineering",
        color: "#FF8800",
        skills: ["React", "HTML5 / CSS3", "Tailwind CSS", "Vite", "Electron", ".NET 8", "WPF"]
      },
      {
        category: "Cloud, DevOps & AI Architecture",
        color: "#FFAA33",
        skills: ["Docker", "Vercel", "Railway", "Google Cloud", "GitHub / CodeRabbit", "Model Context Protocol (MCP)", "NLP & Google AI Studio"]
      }
    ],
    roots: [
      {
        category: "Red Teaming, Pentesting & C2 Frameworks",
        color: "#FF2200",
        skills: ["Red Teaming", "Penetration Testing", "Vulnerability Assessment", "Command & Control Frameworks", "Sliver C2", "Havoc C2", "Metasploit Framework (msfconsole)", "Burp Suite"]
      },
      {
        category: "Reverse Engineering & Malware Analysis",
        color: "#E61900",
        skills: ["Reverse Engineering", "Malware Analysis", "Ghidra", "Binary Ninja", "Binary Inspection", "Threat Intelligence", "APT Profiling"]
      },
      {
        category: "Digital Forensics, Recovery & Steganography",
        color: "#CC1100",
        skills: ["Digital Forensics", "Autopsy", "The Sleuth Kit (TSK)", "PhotoRec", "Cryptography & Steganography", "Metadata Analysis"]
      },
      {
        category: "Network Analysis & Defensive Ops",
        color: "#FF4400",
        skills: ["Network Analysis", "Wireshark", "TCPDump", "PCAP Analysis", "TCP/IP", "ECDH & AES-256-GCM", "OSINT"]
      }
    ]
  },

  // 5. TREASURE MAP MILESTONES (/certifications-and-achievements)
  // Top 7 primary waypoints positioned along the Grand Line SVG Trail + extended dossier entries
  treasureMapMilestones: [
    {
      id: "mile-01",
      title: "Deloitte Cyber Job Simulation",
      issuer: "Deloitte (Forage)",
      issueDate: "August 11, 2025",
      credentialId: "Enrolment: J77F8eGntFE2gW5xY | User: ZG2atpKj2fBjEjH7T",
      details: "Completed practical tasks in enterprise cybersecurity operations. Signed by Tina McCreery (CHRO, Deloitte).",
      coordinate: { x: 180, y: 150 },
      badgeType: "Job Simulation"
    },
    {
      id: "mile-02",
      title: "Introduction & Advanced Concepts of MCP",
      issuer: "Claude Academy (Anthropic)",
      issueDate: "2025 – 2026",
      credentialId: "9u9a6y9zzfzy",
      verifyUrl: "https://verify.skilljar.com/c/9u9a6y9zzfzy",
      details: "Completed both Introduction to MCP and Advanced Concepts of MCP from Claude Academy, validating server architecture, tool protocols, and AI agent integrations.",
      coordinate: { x: 620, y: 320 },
      badgeType: "Certification"
    },
    {
      id: "mile-03",
      title: "Blue Team Junior Analyst (Network Analysis & OSINT)",
      issuer: "Security Blue Team",
      issueDate: "2025 – 2026",
      credentialId: "853363659 | 758735264",
      details: "Earned the Blue Team Junior Analyst certification alongside Security Blue Team Network Analysis (Wireshark/TCPDump PCAP triage) and OSINT modules.",
      coordinate: { x: 220, y: 510 },
      badgeType: "Certification"
    },
    {
      id: "mile-04",
      title: "AWS Solutions Architecture Job Simulation",
      issuer: "Amazon Web Services (Forage)",
      issueDate: "January 24, 2026",
      credentialId: "Enrolment: G6hjRpkbED09R2TF9 | User: ZG2atpKj2fBjEjH7T",
      details: "Completed practical engineering tasks in designing a simple, scalable cloud hosting architecture.",
      coordinate: { x: 660, y: 690 },
      badgeType: "Job Simulation"
    },
    {
      id: "mile-05",
      title: "Pre Security & SOC Level 1",
      issuer: "TryHackMe",
      issueDate: "2026",
      credentialId: "THM-ZDAALZ6R3U",
      details: "Completed TryHackMe Pre Security and SOC Level 1 learning paths covering networking, Linux, SIEM triage, alert investigation, and defensive operations.",
      coordinate: { x: 240, y: 880 },
      badgeType: "Certification"
    },
    {
      id: "mile-06",
      title: "Jr. Penetration Tester (Top 4% TryHackMe)",
      issuer: "TryHackMe",
      issueDate: "2026",
      credentialId: "THM-JR-PENTESTER",
      details: "Completed Jr. Penetration Tester certification path covering web exploitation, privilege escalation, network pivoting, and Active Directory fundamentals while ranking Top 4% on TryHackMe.",
      coordinate: { x: 600, y: 1060 },
      badgeType: "Certification"
    },
    {
      id: "mile-07",
      title: "Mastering GenAI + Competitive CTF & SIH Honors",
      issuer: "SIH / HTB / Redfox CTF / BearCTF",
      issueDate: "2025 – 2026",
      credentialId: "NEMESIS-HONORS",
      details: "SIH Internal Shortlisted (2025 & 2026); Redfox CTF Top 20; HTB Global Cyber Skills Benchmark 2025 Top 130; HTB Operation Blackout #135/769; BearCTF 2025 #92; Mastering Generative AI & ChatGPT (5-Week Course).",
      coordinate: { x: 400, y: 1250 },
      badgeType: "Achievement"
    }
  ] as CertificationMilestone[],

  // 6. FULL RESUME CERTIFICATIONS & COMPETITIVE ACHIEVEMENTS DIRECTORY
  resumeCertifications: [
    { name: "Jr. Penetration Tester", issuer: "TryHackMe" },
    { name: "SOC Level 1", issuer: "TryHackMe" },
    { name: "Blue Team Junior Analyst", issuer: "Security Blue Team" },
    { name: "Pre Security", issuer: "TryHackMe", pdf: "/certificates/pre security.pdf" },
    { name: "Introduction to MCP", issuer: "Claude Academy", pdf: "/certificates/mcp.pdf", verifyUrl: "https://verify.skilljar.com/c/9u9a6y9zzfzy" },
    { name: "Advanced Concepts of MCP", issuer: "Claude Academy" },
    { name: "Mastering Generative AI and ChatGPT (5-Week Course)", issuer: "Certification", pdf: "/certificates/chatgpt.pdf" },
    { name: "Introduction to Network Analysis", issuer: "Security Blue Team", pdf: "/certificates/Introduction to Network Analysis-course.pdf" },
    { name: "Introduction to OSINT", issuer: "Security Blue Team", pdf: "/certificates/Introduction to OSINT-course.pdf" },
    { name: "Deloitte Cyber Job Simulation", issuer: "Deloitte (Forage)", pdf: "/certificates/delloit simulation.pdf" },
    { name: "AWS Solutions Architecture Job Simulation", issuer: "AWS (Forage)", pdf: "/certificates/solution architect.pdf" },
  ],

  competitiveAchievements: [
    {
      id: "ach-01",
      title: "Smart India Hackathon (SIH)",
      category: "Hackathon",
      rankOrStatus: "Internal Shortlisted",
      period: "2025 & 2026",
      details: "Selected across consecutive internal NFSU qualifying rounds for applied security and forensic system prototypes.",
    },
    {
      id: "ach-02",
      title: "Redfox CTF",
      category: "CTF",
      rankOrStatus: "Top 20",
      period: "Competitive CTF",
      details: "Placed Top 20 solving reverse engineering, forensics, web exploitation, and binary challenges.",
    },
    {
      id: "ach-03",
      title: "HTB Global Cyber Skills Benchmark 2025",
      category: "CTF",
      rankOrStatus: "Top 130",
      period: "2025",
      details: "Ranked Top 130 globally across multi-domain Hack The Box benchmark challenges.",
    },
    {
      id: "ach-04",
      title: "HTB Operation Blackout",
      category: "CTF",
      rankOrStatus: "#135 / 769",
      period: "2025",
      details: "Placed #135 out of 769 competing teams/players in Hack The Box Operation Blackout.",
    },
    {
      id: "ach-05",
      title: "BearCTF 2025",
      category: "CTF",
      rankOrStatus: "#92",
      period: "2025",
      details: "Secured #92 overall placement across practical jeopardy CTF categories.",
    },
    {
      id: "ach-06",
      title: "TryHackMe Platform Ranking",
      category: "Platform",
      rankOrStatus: "Top 4%",
      period: "Active",
      details: "Maintained Top 4% global ranking on TryHackMe alongside Jr. Penetration Tester, SOC Level 1, and Pre Security completions.",
    },
  ] as CompetitiveAchievement[],
};
