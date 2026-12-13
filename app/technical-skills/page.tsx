"use client";

import React, { useMemo, useState } from "react";
import { portfolioData } from "@/portfolioData";
import {
  Cpu,
  Globe,
  Cloud,
  Shield,
  Binary,
  HardDrive,
  Network,
  Search,
  CheckCircle2,
  FolderGit2,
  TrendingUp,
  Target,
} from "lucide-react";
import { TacticalAudio } from "@/lib/utils";

interface SkillDetail {
  role: string;
  project?: string;
  level: string;
}

const SKILL_DETAILS: Record<string, SkillDetail> = {
  Python: { role: "Forensic scripting, automated PCAP parsing, security tooling", project: "ByteShark", level: "Advanced" },
  "C / C++": { role: "Low-level system programming, binary inspection, memory analysis", project: "ByteShark Npcap Addon", level: "Advanced" },
  JavaScript: { role: "Full-stack web and desktop application development", project: "Veriscope / Portfolio", level: "Advanced" },
  Bash: { role: "Linux automation, CTF tooling scripts, environment orchestration", project: "Cyber Pocket Lab", level: "Advanced" },
  "C#": { role: "Windows desktop recovery tools, Win32 P/Invoke storage integration", project: "CyberForensics Workstation", level: "Proficient" },
  Linux: { role: "Primary engineering OS, kernel inspection, container hosts", project: "All Projects", level: "Expert" },
  "Kali Linux": { role: "Security auditing environment, forensic & CTF workflows", project: "Security Labs", level: "Advanced" },
  Windows: { role: "Forensic host acquisition, WPF desktop apps, NTFS MFT inspection", project: "CyberForensics Workstation", level: "Proficient" },
  React: { role: "Component-driven interfaces across web and Electron workstations", project: "ByteShark / The Hidden Bytes / Veriscope", level: "Advanced" },
  "HTML5 / CSS3": { role: "Semantic structure, responsive grids, accessible layouts", project: "Web Platforms", level: "Expert" },
  "Tailwind CSS": { role: "Responsive design systems and high-contrast dark UI", project: "Portfolio / Veriscope / The Hidden Bytes", level: "Expert" },
  Vite: { role: "Fast client-side builds for SPA and Electron renderers", project: "ByteShark / The Hidden Bytes", level: "Advanced" },
  Electron: { role: "Cross-platform desktop engineering with context-isolated IPC", project: "ByteShark", level: "Proficient" },
  ".NET 8": { role: "Self-contained native Windows orchestration runtime", project: "CyberForensics Workstation", level: "Proficient" },
  WPF: { role: "Hardware-accelerated XAML desktop interfaces for forensic triage", project: "CyberForensics Workstation", level: "Proficient" },
  Docker: { role: "Containerized isolated lab services and reproducible builds", project: "Infra & Labs", level: "Advanced" },
  Vercel: { role: "Edge static and full-stack deployment pipelines", project: "The Hidden Bytes / Veriscope / Portfolio", level: "Expert" },
  Railway: { role: "Managed backend service hosting for web prototypes", project: "Backend Prototypes", level: "Proficient" },
  "Google Cloud": { role: "Custom Search API, generative AI endpoints, cloud labs", project: "Veriscope", level: "Proficient" },
  "GitHub / CodeRabbit": { role: "Version control, CI workflows, automated PR code review", project: "All Repositories", level: "Advanced" },
  "Model Context Protocol (MCP)": { role: "Anthropic Claude Academy certified (Intro & Advanced MCP) architecture for AI tool integration", project: "Certified (9u9a6y9zzfzy)", level: "Certified" },
  "NLP & Google AI Studio": { role: "Gemini API prompting and grounded claim/CLI workflows", project: "Veriscope / Cyber Pocket Lab", level: "Advanced" },
  "Red Teaming": { role: "Adversary emulation, initial access paths, pivoting, and C2 lab exercises", project: "TryHackMe / HTB / Red Team Labs", level: "Advanced" },
  "Penetration Testing": { role: "Full-scope network & web exploitation, privilege escalation, and reporting", project: "THM Jr. Penetration Tester", level: "Certified" },
  "Vulnerability Assessment": { role: "Automated and manual weakness discovery, triage, and remediation verification", project: "CTFs & AppSec Audits", level: "Advanced" },
  "Command & Control Frameworks": { role: "Understanding beacon mechanics, C2 traffic signatures, and adversary infrastructure", project: "ByteShark / Red Team Labs", level: "Operational" },
  "Sliver C2": { role: "Adversary emulation and defensive detection testing", project: "Red Team Lab", level: "Operational" },
  "Havoc C2": { role: "Modern command-and-control framework study in isolated labs", project: "Red Team Lab", level: "Operational" },
  "Metasploit Framework (msfconsole)": { role: "Exploit execution, post-exploitation modules, and CTF validation", project: "TryHackMe / CTFs", level: "Advanced" },
  "Burp Suite": { role: "Web request interception, parameter tampering, API auditing", project: "CTFs & Audits", level: "Advanced" },
  "Reverse Engineering": { role: "Binary disassembly, decompilation, and algorithm recovery in CTFs & forensics", project: "Redfox CTF / BearCTF / Ghidra", level: "Advanced" },
  "Malware Analysis": { role: "Static/behavioral inspection, carved payload triage, and IOC extraction", project: "ByteShark / Security Labs", level: "Advanced" },
  Ghidra: { role: "Reverse engineering, disassembly, control-flow inspection", project: "Binary Forensics", level: "Advanced" },
  "Binary Ninja": { role: "Static binary analysis and intermediate-language inspection", project: "Binary Forensics", level: "Proficient" },
  "Binary Inspection": { role: "Header verification, embedded string scanning, signature analysis", project: "The Hidden Bytes", level: "Advanced" },
  "Threat Intelligence": { role: "STIX 2.1 IOC correlation, behavioral alerts, and adversary pattern tracking", project: "ByteShark / Blue Team Junior Analyst", level: "Certified" },
  "APT Profiling": { role: "Studying nation-state TTPs, MITRE ATT&CK chains, and C2 beacons", project: "ByteShark / SBT Research", level: "Operational" },
  "Digital Forensics": { role: "Disk-image examination, deleted-file recovery, chain-of-custody validation", project: "CyberForensics Workstation / NFSU", level: "Specialist" },
  Autopsy: { role: "Disk image examination, timeline inspection, artifact triage", project: "NFSU Academic Labs", level: "Advanced" },
  "The Sleuth Kit (TSK)": { role: "Filesystem inode and partition traversal (mmls, fls, icat)", project: "CyberForensics Workstation", level: "Advanced" },
  PhotoRec: { role: "Deep sector carving for damaged and unallocated files", project: "CyberForensics Workstation", level: "Advanced" },
  "Cryptography & Steganography": { role: "ECDH/AES-256-GCM protocol design and WASM LSB/MSB hidden-payload triage", project: "The Hidden Bytes / Universal Share", level: "Specialist" },
  "Metadata Analysis": { role: "EXIF, XMP, GPS, PDF dictionary, and ID3 header inspection", project: "The Hidden Bytes", level: "Specialist" },
  "Network Analysis": { role: "Live & PCAP traffic investigation, stream reconstruction, anomaly correlation", project: "ByteShark / THM SOC Level 1", level: "Certified" },
  Wireshark: { role: "Deep packet inspection and multi-layer protocol dissection", project: "ByteShark / SBT Cert", level: "Expert" },
  TCPDump: { role: "Lightweight CLI packet capture and BPF expression filtering", project: "SBT Network Analysis", level: "Advanced" },
  "PCAP Analysis": { role: "Session reassembly, SYN flood triage, artifact carving", project: "ByteShark", level: "Specialist" },
  "TCP/IP": { role: "Socket framing, transport behavior, handshake & flow forensics", project: "Universal Share / ByteShark", level: "Advanced" },
  "ECDH & AES-256-GCM": { role: "Ephemeral key exchange and authenticated encryption design", project: "Universal Share", level: "Architect" },
  OSINT: { role: "Open-source intelligence collection and digital footprinting", project: "SBT OSINT Certified", level: "Certified" },
};

interface DomainComparisonAxis {
  id: string;
  label: string;
  shortLabel: string;
  ourScore: number;
  marketBenchmark: number;
  summary: string;
  ownedSkills: string[];
  marketBenchmarkSkills: string[];
}

const DOMAIN_COMPARISONS: DomainComparisonAxis[] = [
  {
    id: "systems",
    label: "Systems & Languages",
    shortLabel: "Systems",
    ourScore: 90,
    marketBenchmark: 84,
    summary:
      "Strong systems & scripting coverage across Python, C/C++, C#, JavaScript, Bash, and Linux/Windows hosts compared to standard security engineering requirements.",
    ownedSkills: ["Python", "C / C++", "JavaScript", "Bash", "C#", "Linux", "Kali Linux", "Windows"],
    marketBenchmarkSkills: ["Go (Systems / Tooling)", "Rust (Memory-Safe Systems)", "PowerShell Automation", "POSIX Kernel Tracing"],
  },
  {
    id: "network",
    label: "Network Analysis & Threat Intel",
    shortLabel: "Network",
    ourScore: 92,
    marketBenchmark: 80,
    summary:
      "Exceeds market baseline with ByteShark PCAP dissection, THM SOC Level 1, Blue Team Junior Analyst, Wireshark/TCPDump, Threat Intelligence, and APT Profiling.",
    ownedSkills: ["Network Analysis", "Wireshark", "TCPDump", "PCAP Analysis", "Threat Intelligence", "APT Profiling", "TCP/IP", "OSINT"],
    marketBenchmarkSkills: ["Zeek / Suricata IDS Rules", "eBPF / XDP Packet Filtering", "BGP & DNS Security Telemetry"],
  },
  {
    id: "forensics",
    label: "Digital Forensics, Crypto & Stego",
    shortLabel: "Forensics",
    ourScore: 91,
    marketBenchmark: 78,
    summary:
      "Deep domain specialization across CyberForensics Workstation (.NET 8 + TSK/PhotoRec), The Hidden Bytes WASM steganography, metadata analysis, and cryptography.",
    ownedSkills: ["Digital Forensics", "Autopsy", "The Sleuth Kit (TSK)", "PhotoRec", "Cryptography & Steganography", "Metadata Analysis", "ECDH & AES-256-GCM"],
    marketBenchmarkSkills: ["Volatility 3 (RAM Forensics)", "KAPE / Registry Triage", "SIEM Log Correlation (Splunk / Elastic)"],
  },
  {
    id: "security",
    label: "Red Teaming, Pentesting & RE",
    shortLabel: "Sec & RE",
    ourScore: 86,
    marketBenchmark: 85,
    summary:
      "THM Jr. Penetration Tester (Top 4%) & HTB Top 130 practitioner skilled in Red Teaming, Penetration Testing, Vulnerability Assessment, Reverse Engineering, Malware Analysis, and C2 concepts.",
    ownedSkills: ["Red Teaming", "Penetration Testing", "Vulnerability Assessment", "Reverse Engineering", "Malware Analysis", "Command & Control Frameworks", "Ghidra", "Burp Suite"],
    marketBenchmarkSkills: ["YARA Signature Engineering", "Frida Dynamic Instrumentation", "SAST / DAST CI Pipelines (Semgrep)", "Threat Modeling (STRIDE)"],
  },
  {
    id: "web",
    label: "Web & Desktop Engineering",
    shortLabel: "Web / UI",
    ourScore: 88,
    marketBenchmark: 82,
    summary:
      "Full production shipping experience across React, Next.js, TypeScript, Tailwind CSS, Electron, and .NET 8 WPF desktop workstations.",
    ownedSkills: ["React", "HTML5 / CSS3", "Tailwind CSS", "Vite", "Electron", ".NET 8", "WPF"],
    marketBenchmarkSkills: ["Next.js Server Actions / Auth", "Automated E2E Security Testing", "OWASP ASVS Hardening"],
  },
  {
    id: "cloud",
    label: "Cloud, DevOps & AI",
    shortLabel: "Cloud & AI",
    ourScore: 76,
    marketBenchmark: 86,
    summary:
      "Strong practical shipping on Docker, Vercel, Railway, MCP, and Gemini API; actively expanding into enterprise orchestrators and IaC pipelines.",
    ownedSkills: ["Docker", "Vercel", "Railway", "Google Cloud", "GitHub / CodeRabbit", "Model Context Protocol (MCP)", "NLP & Google AI Studio"],
    marketBenchmarkSkills: ["Kubernetes Cluster Hardening", "Terraform / Infrastructure as Code", "AWS GuardDuty / IAM Least Privilege", "CI/CD Supply Chain Signing"],
  },
];

interface SkillSection {
  id: string;
  title: string;
  group: "Systems" | "Web & Cloud" | "Security & Forensics";
  icon: React.ComponentType<{ className?: string }>;
  skills: string[];
}

export default function TechnicalSkillsPage() {
  const { worldTreeSkills } = portfolioData;
  const [selectedDomainId, setSelectedDomainId] = useState<string>("network");
  const [selectedSkill, setSelectedSkill] = useState<string>("Wireshark");
  const [filterGroup, setFilterGroup] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Strictly technical skill sections (hobbies removed)
  const skillSections: SkillSection[] = useMemo(() => {
    const sections: SkillSection[] = [
      {
        id: "core-systems",
        title: "Core Systems & Programming Languages",
        group: "Systems",
        icon: Cpu,
        skills: worldTreeSkills.trunk.nodes,
      },
      {
        id: "web-desktop",
        title: worldTreeSkills.branches[0]?.category ?? "Web & Desktop Application Engineering",
        group: "Web & Cloud",
        icon: Globe,
        skills: worldTreeSkills.branches[0]?.skills ?? [],
      },
      {
        id: "cloud-ai",
        title: worldTreeSkills.branches[1]?.category ?? "Cloud, DevOps & AI Architecture",
        group: "Web & Cloud",
        icon: Cloud,
        skills: worldTreeSkills.branches[1]?.skills ?? [],
      },
      {
        id: "forensics-recovery",
        title: worldTreeSkills.roots[2]?.category ?? "Digital Forensics & Recovery",
        group: "Security & Forensics",
        icon: HardDrive,
        skills: worldTreeSkills.roots[2]?.skills ?? [],
      },
      {
        id: "network-crypto",
        title: worldTreeSkills.roots[3]?.category ?? "Network Analysis & Cryptography",
        group: "Security & Forensics",
        icon: Network,
        skills: worldTreeSkills.roots[3]?.skills ?? [],
      },
      {
        id: "re-binary",
        title: worldTreeSkills.roots[1]?.category ?? "Reverse Engineering & Binary Analysis",
        group: "Security & Forensics",
        icon: Binary,
        skills: worldTreeSkills.roots[1]?.skills ?? [],
      },
      {
        id: "offensive-appsec",
        title: worldTreeSkills.roots[0]?.category ?? "Offensive Security & AppSec",
        group: "Security & Forensics",
        icon: Shield,
        skills: worldTreeSkills.roots[0]?.skills ?? [],
      },
    ];
    return sections.filter((s) => s.skills.length > 0);
  }, [worldTreeSkills]);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return skillSections
      .filter((sec) => filterGroup === "All" || sec.group === filterGroup)
      .map((sec) => ({
        ...sec,
        skills: q
          ? sec.skills.filter((s) => s.toLowerCase().includes(q))
          : sec.skills,
      }))
      .filter((sec) => sec.skills.length > 0);
  }, [skillSections, filterGroup, searchQuery]);

  const activeDomain =
    DOMAIN_COMPARISONS.find((d) => d.id === selectedDomainId) ?? DOMAIN_COMPARISONS[0];

  const activeSkillDetail: SkillDetail = SKILL_DETAILS[selectedSkill] ?? {
    role: "Applied engineering and technical implementation across portfolio systems and labs.",
    project: "Portfolio & Security Labs",
    level: "Proficient",
  };

  // Radar Geometry
  const radarSize = 440;
  const center = radarSize / 2;
  const maxRadius = 132;
  const rings = [20, 40, 60, 80, 100];

  const getPoint = (index: number, pct: number, total = DOMAIN_COMPARISONS.length) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    const r = (pct / 100) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
      angle,
    };
  };

  const ourPolygonPoints = DOMAIN_COMPARISONS.map((axis, idx) => {
    const pt = getPoint(idx, axis.ourScore);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(" ");

  const marketPolygonPoints = DOMAIN_COMPARISONS.map((axis, idx) => {
    const pt = getPoint(idx, axis.marketBenchmark);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(" ");

  const delta = activeDomain.ourScore - activeDomain.marketBenchmark;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-20 sm:pt-12 pb-20 space-y-10">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/10 pb-6 gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-orange-500/15 text-orange-400 border border-orange-500/35 uppercase tracking-wider">
              DIRECTORY // technical-skills/
            </span>
            <span className="text-text-secondary text-xs sm:text-sm font-mono">
              OWNED CAPABILITIES VS. MARKET BENCHMARK
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            TECHNICAL SKILLS & MARKET GAP RADAR
          </h1>
          <p className="text-sm sm:text-base font-sans text-[#D4D4D8] max-w-2xl leading-relaxed">
            Direct comparison between verified skills applied in my projects and certifications against standard 2026 Security & Systems Engineering market expectations.
          </p>
        </div>
      </header>

      {/* SECTION 1: SEAMLESS COMPARATIVE WEB CHART + DOMAIN BREAKDOWN */}
      <section aria-label="Skills vs Market Radar Chart" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-b border-white/10 pb-10">
        {/* Left Column (6 cols): Seamless Radar Web Chart */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3 border-b border-white/10 pb-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-sans font-bold text-white">
                Skills vs. Market Benchmark Map
              </h2>
              <span className="font-mono text-xs text-orange-400 font-bold uppercase tracking-wider">
                6 DOMAINS
              </span>
            </div>

            {/* Dual Legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono">
              <div className="flex items-center space-x-2 text-white">
                <span className="w-3.5 h-3.5 rounded-sm bg-orange-500/40 border-2 border-orange-500 inline-block" />
                <span>Our Skills (Nemesis)</span>
              </div>
              <div className="flex items-center space-x-2 text-[#A1A1AA]">
                <span className="w-3.5 h-3.5 rounded-sm bg-white/10 border border-dashed border-[#A1A1AA] inline-block" />
                <span>Market Standard (2026)</span>
              </div>
            </div>
          </div>

          <div className="w-full flex items-center justify-center py-2">
            <svg
              viewBox={`0 0 ${radarSize} ${radarSize}`}
              className="w-full max-w-[420px] h-auto select-none overflow-visible"
              role="img"
              aria-label="Radar web chart comparing Nemesis skills with 2026 industry market expectations"
            >
              {/* Concentric Web Rings */}
              {rings.map((ring) => {
                const pts = DOMAIN_COMPARISONS.map((_, idx) => {
                  const pt = getPoint(idx, ring);
                  return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                }).join(" ");
                return (
                  <polygon
                    key={ring}
                    points={pts}
                    fill="none"
                    stroke={ring === 100 ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.08)"}
                    strokeWidth={ring === 100 ? 1.2 : 1}
                    strokeDasharray={ring === 100 ? undefined : "3 3"}
                  />
                );
              })}

              {/* Ring Percentage Labels */}
              {[40, 60, 80, 100].map((val) => {
                const pt = getPoint(0, val);
                return (
                  <text
                    key={val}
                    x={pt.x + 6}
                    y={pt.y + 4}
                    fill="#8E8E98"
                    fontSize="10.5"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {val}%
                  </text>
                );
              })}

              {/* Axis Spokes */}
              {DOMAIN_COMPARISONS.map((axis, idx) => {
                const outer = getPoint(idx, 100);
                const isSelected = axis.id === selectedDomainId;
                return (
                  <line
                    key={axis.id}
                    x1={center}
                    y1={center}
                    x2={outer.x}
                    y2={outer.y}
                    stroke={isSelected ? "rgba(255, 85, 0, 0.75)" : "rgba(255, 255, 255, 0.12)"}
                    strokeWidth={isSelected ? 1.8 : 1}
                  />
                );
              })}

              {/* Polygon 1: Market Benchmark (Dashed Light Grey/Silver) */}
              <polygon
                points={marketPolygonPoints}
                fill="rgba(237, 237, 239, 0.08)"
                stroke="#A1A1AA"
                strokeWidth="1.8"
                strokeDasharray="5 4"
                strokeLinejoin="round"
              />

              {/* Polygon 2: Our Skills (Solid Orange Overlay) */}
              <polygon
                points={ourPolygonPoints}
                fill="rgba(255, 85, 0, 0.24)"
                stroke="#FF5500"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Vertices & Interactive Axis Labels */}
              {DOMAIN_COMPARISONS.map((axis, idx) => {
                const ourPt = getPoint(idx, axis.ourScore);
                const marketPt = getPoint(idx, axis.marketBenchmark);
                const labelPt = getPoint(idx, 125);
                const isSelected = axis.id === selectedDomainId;

                let textAnchor: "start" | "middle" | "end" = "middle";
                if (Math.cos(labelPt.angle) > 0.25) textAnchor = "start";
                else if (Math.cos(labelPt.angle) < -0.25) textAnchor = "end";

                return (
                  <g
                    key={axis.id}
                    className="cursor-pointer group"
                    onClick={() => {
                      setSelectedDomainId(axis.id);
                      if (axis.ownedSkills[0]) setSelectedSkill(axis.ownedSkills[0]);
                      TacticalAudio.playKeyClick("down");
                    }}
                  >
                    {/* Market Vertex */}
                    <circle
                      cx={marketPt.x}
                      cy={marketPt.y}
                      r={isSelected ? 5 : 3.5}
                      fill="#18181D"
                      stroke="#A1A1AA"
                      strokeWidth={1.8}
                    />

                    {/* Our Skill Vertex */}
                    <circle
                      cx={ourPt.x}
                      cy={ourPt.y}
                      r={isSelected ? 6.5 : 4.5}
                      fill={isSelected ? "#FFFFFF" : "#FF5500"}
                      stroke="#FF5500"
                      strokeWidth={isSelected ? 3 : 2}
                    />

                    {/* Axis Title + Comparison Readout */}
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      fill={isSelected ? "#FF8800" : "#EDEDEF"}
                      fontSize="13"
                      fontWeight={isSelected ? "700" : "600"}
                      fontFamily="var(--font-sans), sans-serif"
                      textAnchor={textAnchor}
                      dominantBaseline="middle"
                    >
                      {axis.shortLabel}
                    </text>
                    <text
                      x={labelPt.x}
                      y={labelPt.y + 16}
                      fill={isSelected ? "#EDEDEF" : "#9E9EA8"}
                      fontSize="11.5"
                      fontFamily="var(--font-mono), monospace"
                      textAnchor={textAnchor}
                      dominantBaseline="middle"
                    >
                      {axis.ourScore}% vs {axis.marketBenchmark}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Column (6 cols): Seamless Domain Comparison & Skill Spotlight */}
        <div className="lg:col-span-6 flex flex-col gap-8 lg:border-l lg:border-white/10 lg:pl-8">
          {/* Active Domain Market vs Owned Panel */}
          <div className="border-l-2 border-l-orange-500 pl-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-orange-400 font-bold">
                DOMAIN COMPARISON // {activeDomain.shortLabel.toUpperCase()}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded font-mono text-xs font-bold border ${
                  delta >= 0
                    ? "bg-orange-500/15 border-orange-500/35 text-orange-400"
                    : "bg-white/5 border-white/15 text-[#D4D4D8]"
                }`}
              >
                {delta >= 0 ? `+${delta}% ABOVE MARKET` : `${delta}% GROWTH VECTOR`}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-xl sm:text-2xl font-sans font-bold text-white">
                {activeDomain.label}
              </h3>
              <div className="font-mono text-xs sm:text-sm text-text-secondary">
                <span className="text-orange-400 font-bold">OURS: {activeDomain.ourScore}%</span>
                <span className="mx-2 text-white/25">|</span>
                <span>MARKET: {activeDomain.marketBenchmark}%</span>
              </div>
            </div>

            <p className="text-sm sm:text-base font-sans text-[#D4D4D8] leading-relaxed">
              {activeDomain.summary}
            </p>

            {/* Skills We Have */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center space-x-2 font-mono text-xs text-orange-400 font-bold uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>SKILLS WE HAVE (VERIFIED IN PROJECTS / LABS)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeDomain.ownedSkills.map((skill) => {
                  const isSkillSelected = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => {
                        setSelectedSkill(skill);
                        TacticalAudio.playKeyClick("up");
                      }}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs sm:text-sm transition-colors border ${
                        isSkillSelected
                          ? "bg-orange-600 border-orange-500 text-white font-bold"
                          : "bg-white/[0.03] border-white/10 text-white/90 hover:border-orange-500/50 hover:text-orange-400"
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Market Benchmark Skills */}
            <div className="space-y-2 pt-3 border-t border-white/10">
              <div className="flex items-center space-x-2 font-mono text-xs text-text-secondary font-bold uppercase tracking-wider">
                <Target className="w-3.5 h-3.5 text-white/60" />
                <span>IN-DEMAND MARKET BENCHMARK SKILLS (EXPANSION TARGETS)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeDomain.marketBenchmarkSkills.map((ms) => (
                  <span
                    key={ms}
                    className="px-3 py-1 rounded-lg border border-dashed border-white/15 font-mono text-xs sm:text-[13px] text-[#A1A1AA]"
                  >
                    {ms}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Active Skill Detail Block (Seamless) */}
          <div className="border-t border-white/10 pt-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-white/60">
                SELECTED SKILL DETAILS
              </span>
              <span className="px-2.5 py-0.5 rounded bg-white/5 border border-white/15 font-mono text-xs font-semibold text-orange-400">
                {activeSkillDetail.level}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-sans font-bold text-white">
              {selectedSkill}
            </h3>

            <p className="text-sm sm:text-base font-sans text-[#D4D4D8] leading-relaxed">
              {activeSkillDetail.role}
            </p>

            {activeSkillDetail.project && (
              <div className="pt-2 flex items-center space-x-2 text-xs sm:text-sm font-mono text-orange-400">
                <FolderGit2 className="w-4 h-4 flex-shrink-0" />
                <span>Applied in: {activeSkillDetail.project}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: FILTER BAR & SEAMLESS PORTFOLIO SKILL DIRECTORY */}
      <section aria-label="All Categorized Skills" className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          {/* Category Filter Tabs (No Hobbies) */}
          <div className="flex flex-wrap gap-2">
            {["All", "Systems", "Security & Forensics", "Web & Cloud"].map((group) => {
              const isActive = filterGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => {
                    setFilterGroup(group);
                    TacticalAudio.playTerminalBeep(720, 0.03);
                  }}
                  className={`px-3.5 py-2 rounded-lg font-mono text-xs sm:text-sm transition-colors border ${
                    isActive
                      ? "bg-orange-600 border-orange-500 text-white font-bold"
                      : "bg-white/[0.02] border-white/10 text-text-secondary hover:text-white hover:border-white/25"
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills (e.g. Python, Ghidra)..."
              aria-label="Filter skills by keyword"
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-white/[0.03] border border-white/10 focus:border-orange-500 text-sm font-sans text-white placeholder:text-text-secondary/60 focus:outline-none"
            />
          </div>
        </div>

        {/* Seamless Categorized Skill Columns */}
        {filteredSections.length === 0 ? (
          <div className="py-8 text-center text-sm sm:text-base font-sans text-text-secondary">
            No skills matched &ldquo;{searchQuery}&rdquo;. Try clearing the search filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
            {filteredSections.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.id}
                  className="space-y-4 border-t border-white/10 pt-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2.5">
                      <Icon className="w-4 h-4 text-orange-400" />
                      <h3 className="text-base sm:text-lg font-sans font-bold text-white">
                        {section.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-text-secondary">
                      {section.skills.length} skills
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {section.skills.map((skill) => {
                      const info = SKILL_DETAILS[skill];
                      const isActive = selectedSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => {
                            setSelectedSkill(skill);
                            TacticalAudio.playKeyClick("down");
                          }}
                          className={`text-left px-3 py-2.5 rounded-lg border-l-2 transition-colors flex items-start justify-between gap-2 ${
                            isActive
                              ? "bg-orange-500/10 border-l-orange-500"
                              : "bg-white/[0.02] border-l-white/15 hover:bg-white/[0.05] hover:border-l-orange-500/70"
                          }`}
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-sm sm:text-[15px] font-sans font-semibold text-white truncate">
                              {skill}
                            </div>
                            {info && (
                              <div className="text-xs font-mono text-text-secondary truncate">
                                {info.level}
                                {info.project ? ` • ${info.project}` : ""}
                              </div>
                            )}
                          </div>
                          <CheckCircle2
                            className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                              isActive ? "text-orange-500" : "text-white/20"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
