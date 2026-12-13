export type ProjectCategory =
  | "Forensics"
  | "Security Engineering"
  | "AI & Web"
  | "Cyber Education";

export interface ProjectFeature {
  title: string;
  description: string;
  moduleTag?: string;
  screenshotId?: string;
}

export interface ProjectArchitectureLayer {
  name: string;
  role: string;
  components: string[];
  responsibilities: string[];
}

export interface ProjectTechnicalDecision {
  decision: string;
  rationale: string;
}

export interface ProjectArchitecture {
  summary: string;
  layers: ProjectArchitectureLayer[];
  dataFlow: string[];
  securityMechanisms: string[];
  technicalDecisions: ProjectTechnicalDecision[];
}

export interface ProjectEngineeringHighlight {
  title: string;
  challenge: string;
  solution: string;
  impact: string;
}

export interface ProjectTechStackGroups {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  security?: string[];
  tools?: string[];
}

export interface ProjectGalleryItem {
  id: string;
  title: string;
  caption: string;
  category: "Hero" | "Interface" | "Feature" | "Architecture" | "Evidence";
  src?: string;
  isPlaceholder?: boolean;
  placeholderSpec?: string;
}

export interface ProjectDossier {
  id: string;
  slug: string;
  code: string;
  name: string;
  title: string; // Preserved compatibility alias
  category: ProjectCategory;
  tagline: string;
  subtitle: string; // Preserved compatibility alias
  status: string;
  description: string;
  problem: string;
  solution: string;
  targetAudience: string[];
  highlights: string[]; // Preserved original concise highlights
  features: ProjectFeature[];
  technologies: string[]; // Compact summary list for card hub
  techStack: ProjectTechStackGroups;
  architecture: ProjectArchitecture;
  engineeringHighlights: ProjectEngineeringHighlight[];
  gallery: ProjectGalleryItem[];
  githubUrl: string;
  githubLabel?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projectsDossiers: ProjectDossier[] = [
  {
    id: "proj-01",
    slug: "universal-share",
    code: "0xPROTO-01",
    name: "Universal Share",
    title: "Universal Share",
    category: "Security Engineering",
    tagline: "Zero-trust local-network cross-device file transfer engineered around ECDH pairing & AES-256-GCM.",
    subtitle: "Secure Cross-Device File Transfer",
    status: "Architecture & Protocol Design",
    description:
      "Universal Share is a cross-device file-transfer engineering effort focused on eliminating cloud intermediaries while upholding strict cryptographic guarantees over untrusted local networks. Rather than relying on unauthenticated HTTP transfer utilities or proprietary ecosystem lock-in, the system designs an explicit trust boundary using ephemeral Elliptic-Curve Diffie-Hellman (ECDH) key exchange, persistent installation identity deduplication, and authenticated chunked binary streaming over raw TCP sockets.",
    problem:
      "Existing cross-device sharing tools either force users through cloud relay servers (exposing sensitive files to third-party bandwidth limits and privacy risks) or transmit unencrypted payloads across shared LAN/Wi-Fi networks where passive sniffing and peer spoofing are trivial.",
    solution:
      "A direct peer-to-peer local-network transfer architecture that combines zero-config mDNS/DNS-SD discovery with an installation-scoped identity model, ephemeral ECDH session negotiation, and AES-256-GCM authenticated encryption over resumable TCP chunk frames.",
    targetAudience: [
      "Security-conscious engineers transferring sensitive builds, keys, or forensic artifacts across local workstations and Android devices.",
      "Privacy-focused users needing offline LAN file delivery without cloud intermediaries or account sign-ins.",
      "Recruiters and protocol reviewers evaluating applied cryptography and systems-level Android/TCP design.",
    ],
    highlights: [
      "Designed a cross-device sharing workflow with local-network device discovery and installation-identity-based peer deduplication.",
      "Developed the protocol and security design around device pairing, cryptographic identity, shared-secret establishment, and authenticated encryption.",
      "Planned transfer-engine capabilities including chunking, resumable transfers, session management, and transfer persistence.",
    ],
    features: [
      {
        title: "mDNS / DNS-SD Discovery & Deduplication",
        moduleTag: "DISCOVERY_LAYER",
        description:
          "Broadcasts and resolves local-network service records while binding each peer to a stable installation identifier so dual-stack or multi-interface hosts do not appear as duplicate targets.",
      },
      {
        title: "Cryptographic Pairing & ECDH Handshake",
        moduleTag: "CRYPTO_AUTH",
        description:
          "Establishes shared session secrets between peers via Elliptic-Curve Diffie-Hellman key agreement paired with human-verifiable trust confirmation during initial device binding.",
      },
      {
        title: "AES-256-GCM Authenticated Framing",
        moduleTag: "AEAD_TRANSPORT",
        description:
          "Encrypts and authenticates individual payload frames with unique nonces and authentication tags, preventing silent tampering, replay, or LAN packet injection.",
      },
      {
        title: "Chunked & Resumable Transfer Engine",
        moduleTag: "RESILIENCE_CORE",
        description:
          "Splits large payloads into verifiable fixed-size chunks with persisted session checkpoints so interrupted wireless transfers can resume deterministically without restarting from byte zero.",
      },
    ],
    technologies: ["Android", "Java/Kotlin", "TCP Sockets", "mDNS/DNS-SD", "ECDH", "AES-256-GCM"],
    techStack: {
      frontend: ["Android UI (Material / Native Views)", "Java / Kotlin"],
      backend: ["TCP Binary Socket Engine", "mDNS / DNS-SD Service Responder", "Chunked Session State Machine"],
      database: ["Local Transfer Checkpoint Persistence"],
      security: ["ECDH Key Agreement", "AES-256-GCM AEAD", "Installation Cryptographic Identity", "Peer Deduplication"],
      tools: ["Android SDK", "Gradle"],
    },
    architecture: {
      summary:
        "Universal Share separates service advertisement, identity verification, key agreement, and bulk binary transport into four decoupled layers so cryptographic validation gates every byte written to disk.",
      layers: [
        {
          name: "Local Discovery & Identity Plane",
          role: "Zero-Config Peer Resolution",
          components: ["mDNS / DNS-SD Advertiser", "Installation UUID Registry", "Network Interface Filter"],
          responsibilities: [
            "Advertise presence across Wi-Fi / LAN segments without internet access.",
            "Deduplicate peers reachable simultaneously across multiple local interfaces.",
          ],
        },
        {
          name: "Handshake & Trust Establishment",
          role: "Cryptographic Session Setup",
          components: ["Peer Identity Keypair", "ECDH Key Exchange", "Pairing Verification Flow"],
          responsibilities: [
            "Authenticate peer identity before accepting transfer metadata.",
            "Derive fresh per-session symmetric encryption material via ECDH.",
          ],
        },
        {
          name: "Authenticated Transfer Engine",
          role: "Reliable Encrypted Streaming",
          components: ["AES-256-GCM Frame Cipher", "Chunk Sequencer", "TCP Socket Multiplexer"],
          responsibilities: [
            "Encrypt and tag file chunks with deterministic sequence numbers.",
            "Persist acknowledged chunk offsets for crash-safe transfer resumption.",
          ],
        },
      ],
      dataFlow: [
        "Device A & Device B announce service metadata and installation identity over local mDNS/DNS-SD.",
        "Peer deduplication merges multi-interface advertisements into a single verified peer record.",
        "Initiator opens a direct TCP socket and negotiates an ephemeral ECDH shared secret tied to peer identity.",
        "File stream is partitioned into bounded chunks, encrypted with AES-256-GCM, and acknowledged per frame.",
        "Checkpoint state persists completed offsets locally to support interruption recovery and session integrity.",
      ],
      securityMechanisms: [
        "End-to-end local-link confidentiality and integrity via AES-256-GCM (AEAD) rather than plaintext TCP streams.",
        "Explicit device pairing workflow designed to mitigate unauthenticated push spam or rogue LAN impersonators.",
        "Per-installation cryptographic identity prevents silent peer spoofing during network interface roaming.",
      ],
      technicalDecisions: [
        {
          decision: "Raw TCP sockets + custom chunk framing over HTTP multipart uploads",
          rationale:
            "Gives full control over binary frame boundaries, backpressure, per-chunk AEAD authentication tags, and offset-level resume without HTTP server overhead on mobile.",
        },
        {
          decision: "Installation-identity deduplication above mDNS discovery",
          rationale:
            "Android and desktop devices often expose multiple IPs (IPv4/IPv6/hotspot); keying peers by cryptographic installation ID prevents UI cloning and split sessions.",
        },
      ],
    },
    engineeringHighlights: [
      {
        title: "Eliminating Duplicate Peers on Multi-Interface LANs",
        challenge:
          "Local mDNS broadcasts frequently surface the same physical device multiple times across IPv4, IPv6, and bridged interfaces.",
        solution:
          "Designed peer deduplication anchored on a canonical installation identity rather than ephemeral socket IP addresses.",
        impact: "Predictable device selection and clean session routing across volatile mobile Wi-Fi topologies.",
      },
      {
        title: "Integrity-Preserving Resumable Encrypted Streams",
        challenge:
          "Standard stream ciphers lose synchronization or permit truncation attacks when mobile TCP sockets drop mid-transfer.",
        solution:
          "Architected chunk-indexed AES-256-GCM frames paired with persisted offset checkpoints so every resumed block independently verifies authenticity.",
        impact: "Enables fault-tolerant large-file delivery without downgrading cryptographic authentication.",
      },
    ],
    gallery: [
      {
        id: "ushare-ph-01",
        title: "Peer Discovery & Pairing Flow UI",
        caption: "Placeholder slot for the Android local-network peer radar and cryptographic pairing confirmation screen.",
        category: "Hero",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/universal-share/hero-pairing.png (16:9)",
      },
      {
        id: "ushare-ph-02",
        title: "Encrypted Chunk Transfer Telemetry",
        caption: "Placeholder slot for active transfer queue, chunk progress bar, and AES-256-GCM session verification indicator.",
        category: "Interface",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/universal-share/transfer-queue.png (16:9)",
      },
      {
        id: "ushare-ph-03",
        title: "Session Resume & Checkpoint Logs",
        caption: "Placeholder slot for interrupted transfer recovery and verified hash digest readout.",
        category: "Feature",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/universal-share/resume-checkpoints.png (16:9)",
      },
    ],
    githubUrl: "https://github.com/devil-net",
    githubLabel: "GITHUB PROFILE (PRIVATE / DESIGN ARCHIVE)",
    featured: true,
  },
  {
    id: "proj-02",
    slug: "byteshark",
    code: "0xSHARK-02",
    name: "ByteShark",
    title: "ByteShark",
    category: "Forensics",
    tagline: "Enterprise network intelligence & packet forensics workstation with C++ Npcap capture, L2–L7 dissection, and automated threat triage.",
    subtitle: "Network Forensics Workstation",
    status: "v1.0.0 Released (Desktop & Source)",
    description:
      "ByteShark is a next-generation network forensics and packet intelligence workstation engineered for Security Operations Centers (SOC), Digital Forensics and Incident Response (DFIR) specialists, and security researchers. Combining multi-layer L2–L7 deep packet dissection with behavioral threat detection, bidirectional TCP/UDP stream reassembly, HTTP/SMB file carving, TLS SSLKEYLOGFILE decryption, and STIX 2.1 / PDF reporting, ByteShark turns raw .pcap and .pcapng captures into actionable forensic evidence completely offline.",
    problem:
      "Traditional packet analyzers excel at low-level hex dumps but force DFIR analysts to manually pivot across disconnected CLI tools to extract files, detect scanning/MiM anomalies, decrypt TLS streams, correlate IP intelligence, and compile chain-of-custody reports.",
    solution:
      "An offline-first Electron + React + TypeScript desktop workstation backed by a native C++ Npcap/WinPcap capture addon that unifies deep packet parsing, threat alerting, stream following, SHA-256 artifact carving, TLS/WPA decryption, and STIX 2.1 / PDF report exports in a single investigative workflow.",
    targetAudience: [
      "DFIR investigators and SOC analysts triaging incident packet captures (.pcap / .pcapng) for lateral movement, C2 beaconing, or credential exposure.",
      "Cybersecurity students and researchers learning Layer 2–7 protocol internals, TLS premaster secret decryption, and Wireshark-style filtering.",
      "Red/Blue team operators validating network telemetry without leaking sensitive packet payloads to cloud analyzers.",
    ],
    highlights: [
      "Designed a desktop workflow for investigating packet captures and network conversations.",
      "Planned analysis views for IP endpoints, protocols, ports, and extracted media, with forensic export capabilities.",
      "Focused on making network evidence easier to inspect through a dedicated desktop interface.",
    ],
    features: [
      {
        title: "Deep Packet Inspection (L2–L7) & Hex Viewer",
        moduleTag: "PACKET_EXPLORER",
        description:
          "Complete protocol dissection across Ethernet II, ARP, IPv4/IPv6, TCP, UDP, ICMP, DNS, HTTP/1.1, HTTP/2, and TLS 1.2/1.3, paired with an 8-byte grouped Wireshark-grade Hex & ASCII inspector and real-time BPF display filters.",
        screenshotId: "bs-packet-http",
      },
      {
        title: "Behavioral Threat Engine & Intelligence HUD",
        moduleTag: "THREAT_ENGINE",
        description:
          "Automated anomaly detection for TCP SYN port sweeps, connection floods, ARP spoofing/MitM, directory traversal, and cleartext SQL injection payloads ranked by CRITICAL/HIGH/MEDIUM/LOW severity with one-click packet jump.",
        screenshotId: "bs-dashboard",
      },
      {
        title: "TCP / UDP Stream Reconstruction",
        moduleTag: "SESSION_VIEWER",
        description:
          "Reassembles full bidirectional client-server conversations (HTTP, FTP, raw shells, NetBIOS/UDP) with byte accounting, duration metrics, and inter-arrival delta timing.",
        screenshotId: "bs-session-http",
      },
      {
        title: "Automated File Carving & SHA-256 Verification",
        moduleTag: "PAYLOAD_CARVER",
        description:
          "Extracts executables, scripts, HTML documents, and text credentials directly from HTTP/SMB streams while flagging suspicious binaries (e.g., PE executables) and computing chain-of-custody SHA-256 digests.",
        screenshotId: "bs-files-detail",
      },
      {
        title: "IP Intelligence & Reputation Scoring",
        moduleTag: "IP_TELEMETRY",
        description:
          "Aggregates tracked endpoints with LAN/external region tagging, ASN/organization metadata, connection counts, byte volume, and clean/malicious threat reputation indicators.",
        screenshotId: "bs-ip-intel",
      },
      {
        title: "Forensic PDF & STIX 2.1 Reporting",
        moduleTag: "REPORT_EXPORTER",
        description:
          "Generates STIX 2.1 threat intelligence bundles, full investigation PDFs, JSON session summaries, and ZIP evidence archives complete with export history and SHA-256 integrity seals.",
        screenshotId: "bs-reports",
      },
    ],
    technologies: ["Electron 33", "React 18", "TypeScript 5.6", "Node.js", "C++ Npcap Addon", "Zustand", "Recharts"],
    techStack: {
      frontend: ["React 18.3", "TypeScript 5.6", "Vite 5", "Zustand 5", "Recharts", "Lucide Icons", "Canvas Hex Renderer"],
      backend: ["Electron 33.2 Main Process", "Node.js IPC", "C++ Native PCAP Addon (addon.cpp / pcap_loader.cpp)", "Layer 2–7 Packet Parser"],
      database: ["In-Memory Ring Buffer & Zustand Stores (Offline Local State)"],
      security: ["Non-Destructive Microsecond PCAP Parsing", "SSLKEYLOGFILE TLS 1.2/1.3 Decryption", "WPA/WPA2 EAPOL 4-Way Analysis", "SHA-256 File Carving Integrity", "STIX 2.1 IOC Export"],
      tools: ["CMake", "node-addon-api / binding.gyp", "WinPcap / Npcap / libpcap", "electron-builder (NSIS)", "JSZip"],
    },
    architecture: {
      summary:
        "ByteShark uses a hardened three-tier Electron desktop architecture: a native C++ capture bridge ingests packets via Npcap/libpcap, the Electron Main process dissects frames into structured L2–L7 telemetry, and a context-isolated Vite + React 18 renderer visualizes packets, streams, alerts, and carved files via Zustand stores.",
      layers: [
        {
          name: "Native Capture & Dissection Engine (Main Process)",
          role: "Hardware Sniffing & Protocol Parsing",
          components: ["C++ PCAP Addon (addon.cpp)", "interfaceDiscovery.ts", "pcapReader.ts", "packetParser.ts"],
          responsibilities: [
            "Open live interfaces via Npcap/libpcap or parse .pcap/.pcapng binary files non-destructively.",
            "Decode L2–L7 headers, track TCP stream state, carve payloads, and compute SHA-256 digests.",
          ],
        },
        {
          name: "Preload Context Bridge",
          role: "Zero-Trust IPC Isolation",
          components: ["src/preload/index.ts", "Typed IPC Channels (index.d.ts)"],
          responsibilities: [
            "Expose strictly typed capture, file-open, and export commands to the UI without leaking raw Node.js primitives.",
          ],
        },
        {
          name: "Forensic Workstation UI (Renderer)",
          role: "SOC / DFIR Investigation Surface",
          components: ["PacketTable & HexViewer", "Session & IP Intel Views", "10 Modular Zustand Stores", "Recharts Telemetry"],
          responsibilities: [
            "Support 60 FPS filtering over thousands of packets via CIDR search (`Ctrl+K`) and display expressions.",
            "Render traffic timelines, carved artifact cards, threat alerts, and export history logs.",
          ],
        },
      ],
      dataFlow: [
        "Analyst ingests a .pcap/.pcapng file (`Ctrl+O`) or initiates a live interface capture (`Ctrl+R`) through Electron IPC.",
        "The C++ bridge (`pcap_loader.cpp`) streams raw frame bytes with microsecond timestamps into `packetParser.ts`.",
        "L2–L7 headers are dissected and correlated across behavioral threat signatures, GeoIP/ASN telemetry, and session trackers.",
        "Parsed packets, reconstructed streams, and carved HTTP/SMB files populate Zustand stores in the isolated React renderer.",
        "Optional `SSLKEYLOGFILE` premaster secrets decrypt TLS 1.2/1.3 records; findings export directly to PDF, PCAP+Manifest, ZIP, or STIX 2.1.",
      ],
      securityMechanisms: [
        "100% Offline-First Execution: Zero packet payloads, credentials, or decrypted buffers ever leave the analyst workstation.",
        "Read-only PCAP ingestion preserves original microsecond frame timestamps for forensic chain-of-custody.",
        "Context-isolated Electron Preload boundary protects the desktop host while rendering untrusted attacker strings in packets.",
      ],
      technicalDecisions: [
        {
          decision: "Native C++ Node-API addon paired with Electron Main Process",
          rationale:
            "Bypasses pure-JS buffer bottlenecks during live interface sniffing and multi-megabyte PCAP loading while keeping cross-platform Windows/Linux/macOS portability via Npcap/libpcap.",
        },
        {
          decision: "Modular domain-partitioned Zustand stores (`packetStore`, `sessionStore`, `alertStore`, `fileStore`)",
          rationale:
            "Prevents full-table re-renders when updating live packet counters or inspecting individual 8-byte hex offsets in the HexViewer.",
        },
      ],
    },
    engineeringHighlights: [
      {
        title: "Real-Time L2–L7 Dissection & Behavioral Alert Correlation",
        challenge:
          "Inspecting thousands of mixed Ethernet, ARP, TCP, DNS, and HTTP frames while simultaneously spotting SYN port floods and cleartext credential leaks without freezing the desktop UI.",
        solution:
          "Implemented structured binary offset parsing in the Main process paired with rule-based severity triage and indexed Zustand slices in the renderer.",
        impact:
          "Delivers instant Wireshark-style expression filtering (`tcp.flags.syn == 1`, `http.request.method == POST`) alongside one-click alert-to-packet pivot workflows.",
      },
      {
        title: "Automated Payload Carving & Chain-of-Custody Hashing",
        challenge:
          "Manually reconstructing suspicious executables and text credentials across fragmented TCP segments slows incident response.",
        solution:
          "Built stream-level payload extraction with automatic MIME classification, malicious executable flagging, and immediate SHA-256 verification inside the Extracted Files tab.",
        impact:
          "Surfaces artifacts like cleartext `password.txt` and `suspicious_payload_4272.exe` with copyable cryptographic hashes ready for STIX 2.1 export.",
      },
    ],
    gallery: [
      {
        id: "bs-dashboard",
        title: "Network Intelligence & Threat Overview",
        caption: "Live capture intelligence hub showing 4,295 analyzed packets, 4,029 active sessions, L7 protocol breakdown, Top IPs, Threat Alerts (TCP SYN Flood / Port Scan), and carved artifacts.",
        category: "Hero",
        src: "/projects/byteshark/Screenshot 2026-09-07 005304.png",
      },
      {
        id: "bs-packet-http",
        title: "Packet Explorer & Hex/ASCII Byte Stream",
        caption: "Filtered HTTP traffic (`36 / 4368` packets) dissecting Ethernet II, IPv4, TCP layers alongside raw Hex & ASCII capture of an unencrypted `GET /password.txt` request.",
        category: "Interface",
        src: "/projects/byteshark/Screenshot 2026-09-07 152716.png",
      },
      {
        id: "bs-session-http",
        title: "HTTP Session Stream Reassembly",
        caption: "Follow Stream view reconstructing bidirectional TCP flow `sess_2fdf5591` (`192.168.56.1 -> 192.168.56.111:80`), exposing a cleartext WebAdmin credential inside `password.txt`.",
        category: "Evidence",
        src: "/projects/byteshark/Screenshot 2026-09-07 152924.png",
      },
      {
        id: "bs-files-detail",
        title: "Extracted Files & Malicious Binary Inspection",
        caption: "Carved payload analyzer highlighting `suspicious_payload_4272.exe` (1.4 KB `application/octet-stream`), full SHA-256 digest, source TCP stream, and export controls.",
        category: "Feature",
        src: "/projects/byteshark/Screenshot 2026-09-07 005510.png",
      },
      {
        id: "bs-session-shell",
        title: "Interactive C2 / Command Shell Stream Trace",
        caption: "Session Viewer reconstruction of `sess_54b23bcd` (`port 8081`), revealing interactive Windows shell commands (`cd Desktop`, `dir`) captured across 99 TCP packets.",
        category: "Evidence",
        src: "/projects/byteshark/Screenshot 2026-09-07 152934.png",
      },
      {
        id: "bs-ip-intel",
        title: "IP Intelligence & Endpoint Reputation Table",
        caption: "Endpoint behavioral matrix tracking connection counts, traffic volume, subnet classification, and Malicious vs Clean reputation badges.",
        category: "Feature",
        src: "/projects/byteshark/Screenshot 2026-09-07 005352.png",
      },
      {
        id: "bs-reports",
        title: "Forensic Report & STIX 2.1 Bundle Exporter",
        caption: "Reporting center producing Full Forensic PDFs, MITRE ATT&CK Threat Analysis dossiers, OASIS STIX 2.1 JSON bundles, PCAP+Manifest packages, and SHA-256 export audit history.",
        category: "Feature",
        src: "/projects/byteshark/Screenshot 2026-09-07 005314.png",
      },
      {
        id: "bs-packet-arp",
        title: "ARP Reconnaissance & SYN Port Sweep Explorer",
        caption: "Unfiltered Packet Explorer highlighting early ARP host discovery and rapid TCP SYN port probing (`46018 -> 111, 8888, 3306`) from `192.168.56.1`.",
        category: "Evidence",
        src: "/projects/byteshark/Screenshot 2026-09-07 005258.png",
      },
      {
        id: "bs-session-ftp",
        title: "FTP Anonymous Session & Credential Stream",
        caption: "Stream follow on `sess_9706943f` (`port 21`) exposing `pyftpdlib 1.5.5` negotiation and plaintext `USER anonymous` / `PASS IEUser@IEWIN7` authentication.",
        category: "Evidence",
        src: "/projects/byteshark/Screenshot 2026-09-07 005341.png",
      },
      {
        id: "bs-packet-dns",
        title: "DNS Protocol Filter & Frame Inspector",
        caption: "Isolated DNS-over-TCP query and response pairs (`4 / 4368` packets) with Ethernet/IPv4/TCP decode trees and raw hex offsets.",
        category: "Interface",
        src: "/projects/byteshark/Screenshot 2026-09-07 152831.png",
      },
      {
        id: "bs-packet-tcp",
        title: "TCP Payload Filter & Banner Dissection",
        caption: "Filtered TCP view (`4289 / 4368` packets) inspecting `war-ftpd` banner transfer payloads inside the lower byte-stream pane.",
        category: "Interface",
        src: "/projects/byteshark/Screenshot 2026-09-07 152811.png",
      },
      {
        id: "bs-sessions-list",
        title: "Multi-Session Flow Matrix (2,089 Sessions)",
        caption: "High-density session overview tracking TCP/UDP/HTTP flows with packet counts, payload byte sizes, durations, and active/reset/closed states.",
        category: "Interface",
        src: "/projects/byteshark/Screenshot 2026-09-07 005332.png",
      },
      {
        id: "bs-session-udp",
        title: "UDP NetBIOS / Browser Broadcast Stream",
        caption: "Followed UDP conversation (`sess_29433569`, port 137) decoding `WORKGROUP` and `__MSBROWSE__` local Windows network broadcast frames.",
        category: "Evidence",
        src: "/projects/byteshark/Screenshot 2026-09-07 153039.png",
      },
    ],
    githubUrl: "https://github.com/devil-net/Byteshark",
    featured: true,
  },
  {
    id: "proj-03",
    slug: "cyberforensics-workstation",
    code: "0xFORENSIC-03",
    name: "CyberForensics Workstation",
    title: "CyberForensics Workstation",
    category: "Forensics",
    tagline: "Unified air-gapped Windows forensics & sanitization platform combining TSK/PhotoRec recovery, 6-factor scoring, and NIST SP 800-88 erasure.",
    subtitle: "Windows Desktop Forensic Recovery Suite",
    status: "v1.0 Released (Self-Contained Win64)",
    description:
      "CyberForensics Workstation is a unified Windows-based digital forensics platform combining advanced deleted-file recovery, deterministic validation, secure file and physical drive sanitization, and tamper-evident reporting in a single air-gapped environment. Compliant with ISO/IEC 27037 (Digital Evidence Handling) and NIST SP 800-88 Rev. 1 (Media Sanitization), it eliminates tool fragmentation between evidence imaging, deleted file carving, and certified cryptographic wiping.",
    problem:
      "Investigators and IT security teams traditionally juggle disconnected tools — FTK Imager or Autopsy for recovery and separate utilities like DBAN or Eraser for disk wiping — creating operational friction, runtime dependency headaches, and dangerous risks of accidental evidence contamination.",
    solution:
      "A self-contained native C# (.NET 8) + WPF desktop workstation bundled with The Sleuth Kit (`v4.12.1`) and PhotoRec (`v7.2`) plus a re-engineered native `ShredMaster Core`, enforcing read-only evidence stream locks, explainable mathematical recovery scoring, and a SHA-256 chained audit log.",
    targetAudience: [
      "Digital forensics examiners recovering deleted artifacts from `.E01`, `.DD`, `.RAW`, `.VMDK`, or `.VHD` suspect images.",
      "Incident response and compliance teams executing certified NIST SP 800-88 Rev. 1 or DoD 5220.22-M media sanitization.",
      "Technical evaluators inspecting deterministic courtroom-explainable scoring and Win32 P/Invoke storage safety controls.",
    ],
    highlights: [
      "Designed a Windows desktop forensic workstation with a WPF interface and a manifest-based approach to external forensic tools.",
      "Organized the application around forensic recovery workflows and integration with established open-source utilities.",
    ],
    features: [
      {
        title: "Dual-Engine Recovery (TSK + PhotoRec)",
        moduleTag: "RECOVERY_CORE",
        description:
          "Combines The Sleuth Kit (`mmls`, `fls`, `icat`, `fsstat`, LibEWF for compressed `.E01`) inode traversal with PhotoRec deep unallocated sector carving across GPT/MBR partitions and raw images.",
      },
      {
        title: "Explainable 6-Factor Confidence Scorecard",
        moduleTag: "CONFIDENCE_MATH",
        description:
          "Scores every recovered file deterministically across Magic Header (25), Container Trailer (20), Safe Structural Parser (20), Metadata/Inode Corroboration (15), Fragment Continuity (10), and Content Entropy (10) with an anti-inflation floor W_min = 65.",
      },
      {
        title: "ShredMaster Multi-Pass & Anti-Forensics Eraser",
        moduleTag: "SHREDMASTER",
        description:
          "Native C# sanitization supporting DoD 5220.22-M (3-pass + verification), NIST SP 800-88 Clear, and Gutmann 35-pass wiping, augmented with MFT filename randomization, 1980 UTC timestamp zeroing, and slack cleansing.",
      },
      {
        title: "NIST SP 800-88 Physical Drive Vault",
        moduleTag: "DRIVE_VAULT",
        description:
          "Enumerates NVMe/SATA/USB drives via WMI/CIM (`Win32_DiskDrive`), hard-locks OS system drives (`PhysicalDrive0`), enforces explicit `ERASE-PERMANENTLY-<DEVICE>` guardrails, and emits Destruction Certificates.",
      },
      {
        title: "3-Pane Evidence & Live Hex/Strings Inspector",
        moduleTag: "ARTIFACT_INSPECTOR",
        description:
          "Features hierarchical directory trees, Active/Deleted/All filtering, on-demand `icat` byte extraction, non-executing Hex/ASCII dumps, extracted Unicode/ASCII strings, and LBA/inode metadata.",
      },
      {
        title: "SHA-256 Chained Immutable Audit Log",
        moduleTag: "CHAIN_OF_CUSTODY",
        description:
          "Links every acquisition, export, and sanitization action into a blockchain-style sequential hash chain (`BlockHash_n = SHA-256(Seq || PrevHash || Timestamp || Action || Operator)`) alongside ISO/IEC 27037 PDF/JSON/CSV reports.",
      },
    ],
    technologies: ["C#", ".NET 8", "XAML / WPF", "PowerShell", "Win32 API", "The Sleuth Kit", "PhotoRec"],
    techStack: {
      frontend: ["XAML / WPF Hardware-Accelerated Desktop Shell", "3-Pane Directory & Hex/Strings Explorer"],
      backend: ["C# (.NET 8 / CLR)", "PowerShell STA Subsystem Orchestrator", "Win32 P/Invoke (kernel32.dll, shell32.dll, user32.dll)", "WMI / CIM Storage Queries"],
      database: ["SHA-256 Chained Audit Log", "ISO/IEC 27037 PDF / JSON / CSV Export Vault"],
      security: ["Read-Only Source Stream Locking (FileAccess.Read)", "Non-Executing Structural Parsers", "DoD 5220.22-M / Gutmann 35-Pass / NIST SP 800-88", "MFT Obfuscation & Timestamp Zeroing", "OS Drive Lockout Guardrails"],
      tools: ["The Sleuth Kit v4.12.1 (LibEWF)", "PhotoRec v7.2", "Microsoft C# Compiler (csc.exe)", "Standalone SetupInstaller.cs"],
    },
    architecture: {
      summary:
        "CyberForensics Workstation separates presentation (WPF), subsystem orchestration (C# .NET 8 + PowerShell STA + Win32 P/Invoke), bundled external forensic binaries (manifest-verified TSK & PhotoRec), and strict read-only evidence storage boundaries.",
      layers: [
        {
          name: "WPF Presentation Shell",
          role: "Air-Gapped Analyst Interface",
          components: ["Directory Tree Explorer", "Artifact Candidate Table", "Hex & ASCII Stream Inspector", "ShredMaster & Drive Vault Tabs"],
          responsibilities: [
            "Operate with zero local web servers, open ports, or external network dependencies.",
            "Present 6-factor scoring matrices, recovery filters, and safety confirmation guardrails.",
          ],
        },
        {
          name: "Orchestration & Security Engine (.NET 8 / Win32)",
          role: "Read-Only Acquisition & Sanitization",
          components: ["Read-Only Stream Locker", "6-Factor Deterministic Evaluator", "ShredMaster Core (C#)", "Sequential SHA-256 Audit Logger"],
          responsibilities: [
            "Forbid write locks on suspect evidence sources (`FileAccess.Read`) while directing carved outputs to isolated storage.",
            "Coordinate multi-pass wiping, MFT name obfuscation, and hardware enumeration via `Win32_DiskDrive`.",
          ],
        },
        {
          name: "Bundled Native Forensic Engines",
          role: "Low-Level Filesystem & Sector Analysis",
          components: ["The Sleuth Kit 4.12.1 (`mmls`, `fls`, `icat`, `fsstat`)", "LibEWF (`.E01` Support)", "PhotoRec 7.2 Raw Carver"],
          responsibilities: [
            "Discover GPT/MBR partition offsets and traverse active/deleted inodes or raw unallocated sectors.",
          ],
        },
      ],
      dataFlow: [
        "Examiner mounts `.E01`, `.DD`, `.RAW`, `.VMDK`, `.VHD`, or storage volume under strict `FileAccess.Read` locking.",
        "Engine computes baseline SHA-256 and MD5/SHA-1 hashes for courtroom chain-of-custody verification.",
        "`mmls` identifies partition sector offsets, triggering `fls` inode traversal and concurrent PhotoRec raw sector carving.",
        "Candidate artifacts receive on-demand byte extraction (`icat`) and pass through the 6-factor non-executing validator.",
        "Every recovery export or NIST/DoD sanitization run appends a tamper-evident linked block to the SHA-256 Audit Vault.",
      ],
      securityMechanisms: [
        "Global Isolation Rule blocks any write operations against source evidence media (`fixtures/recovered_output` isolation).",
        "Non-executing structural parsers validate PDF/JPEG/ZIP headers strictly at the byte-stream level without executing macros or scripts.",
        "Mandatory `ERASE-PERMANENTLY-<DEVICE>` confirmation guardrail and automatic OS disk lockout prevent catastrophic drive wipes.",
      ],
      technicalDecisions: [
        {
          decision: "On-demand `icat` cluster extraction instead of eager bulk extraction",
          rationale:
            "Extracting thousands of deleted files upfront freezes the UI and saturates disk I/O; streaming bytes only when inspected or exported keeps navigation instant.",
        },
        {
          decision: "Re-engineering ShredMaster algorithms directly in native C#",
          rationale:
            "Eliminates Python runtime dependencies so the workstation compiles into a self-contained single Windows executable (`CyberForensics.exe`) suitable for USB live triage.",
        },
      ],
    },
    engineeringHighlights: [
      {
        title: "Anti-Inflation 6-Factor Recovery Confidence Formula",
        challenge:
          "Naive carving confidence scores inflate artificially when metadata or container trailers are unavailable on damaged media.",
        solution:
          "Formulated a weighted denominator bounded by an anti-inflation floor (`W_min = 65`) across Header, Trailer, Structural Parser, Inode Metadata, Contiguity, and Entropy checks.",
        impact:
          "Provides transparent, deterministic courtroom explainability instead of opaque heuristic percentages.",
      },
      {
        title: "Self-Contained Portable Distribution & Anti-Forensic MFT Scrubbing",
        challenge:
          "Forensic environments often ban external installers, while naive file deletion leaves filenames exposed in NTFS Master File Table (MFT) journals.",
        solution:
          "Packaged TSK and PhotoRec behind manifest tooling alongside `csc.exe`-compiled binaries and implemented pre-unlink filename randomization plus `1980-01-01` timestamp zeroing.",
        impact:
          "Runs air-gapped straight from USB media while enforcing military/NIST sanitization completeness.",
      },
    ],
    gallery: [
      {
        id: "cfw-ph-01",
        title: "3-Pane Forensic Recovery Workstation",
        caption: "Placeholder slot for the WPF Directory Tree, Candidate Artifact Table (Active/Deleted), and Live Hex/ASCII Inspector.",
        category: "Hero",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/cyber forensic workstation/recovery-workbench.png (16:9)",
      },
      {
        id: "cfw-ph-02",
        title: "6-Factor Deterministic Confidence Scorecard",
        caption: "Placeholder slot for artifact structural breakdown, signature/entropy validation, and SHA-256 integrity metrics.",
        category: "Feature",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/cyber forensic workstation/confidence-scorecard.png (16:9)",
      },
      {
        id: "cfw-ph-03",
        title: "ShredMaster & NIST SP 800-88 Drive Vault",
        caption: "Placeholder slot for multi-pass file erasure queue, live physical drive detection, and destruction certificate output.",
        category: "Interface",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/cyber forensic workstation/shredmaster-vault.png (16:9)",
      },
    ],
    githubUrl: "https://github.com/devil-net/Secure-Data-Erasure-and-Advanced-File-Recovery-Tool",
    featured: true,
  },
  {
    id: "proj-04",
    slug: "veriscope",
    code: "0xVERI-04",
    name: "Veriscope",
    title: "Veriscope",
    category: "AI & Web",
    tagline: "Zero-login AI news authenticity & claim verification platform pairing live search grounding with Gemini reasoning.",
    subtitle: "AI-Based News Authenticity Analysis",
    status: "Live Deployment (GDG Hackathon)",
    description:
      "Veriscope is an AI-powered fake-news detection and claim verification web application built during a Google Developer Group (GDG) Hackathon. Instead of black-box true/false guesses, Veriscope combines curated live article retrieval via Google Custom Search API with Google Gemini generative AI reasoning to inspect viral headlines and claims—returning a structured True / False / Misleading verdict backed by transparent external source citations and no login wall.",
    problem:
      "Viral misinformation spreads faster than readers can manually cross-check sources, while most fact-checking sites lag behind breaking claims or hide tools behind mandatory account registration and opaque scoring.",
    solution:
      "A lightweight, frictionless web application that takes any headline or news claim, retrieves corroborating articles from curated trusted global and local outlets in real time, and synthesizes an evidence-backed credibility verdict with clickable reference cards.",
    targetAudience: [
      "Everyday readers and students verifying breaking headlines or viral social claims without creating accounts.",
      "Journalists and researchers seeking rapid cross-source triangulation with explicit citation links.",
      "Hackathon reviewers evaluating grounded LLM pipelines, transparent AI disclaimers, and responsive React UX.",
    ],
    highlights: [
      "Built an AI-powered web platform intended to identify potentially misleading news content.",
      "Integrated an NLP-based text-classification model and developed the frontend in React and Tailwind CSS.",
      "Deployed the web application using Vercel.",
    ],
    features: [
      {
        title: "Grounded Claim & Headline Analyzer",
        moduleTag: "CLAIM_ENGINE",
        description:
          "Accepts freeform headlines or custom claims (plus curated preset demo claims) and orchestrates search-augmented LLM verification instead of relying on stale model training weights.",
      },
      {
        title: "True / False / Misleading Verdict Classification",
        moduleTag: "VERDICT_MATRIX",
        description:
          "Produces clear executive summaries, per-claim breakdown cards (`ClaimCard`), and transparent verdict classifications accompanied by supporting source links.",
      },
      {
        title: "SafeSearch & Curated Source Grounding",
        moduleTag: "SOURCE_GROUNDING",
        description:
          "Queries Google Custom Search API with SafeSearch filtering and trusted source targeting to anchor AI synthesis to verifiable web journalism.",
      },
      {
        title: "Zero-Authentication Minimal UI & AI Transparency",
        moduleTag: "ETHICS_UX",
        description:
          "Includes dedicated AI Transparency, Do's/Don'ts, and disclaimer views clarifying human critical verification alongside Framer Motion UI transitions and dark/light theming.",
      },
    ],
    technologies: ["React 19", "Tailwind CSS", "Framer Motion", "Node.js", "Gemini API", "Custom Search API", "Vercel"],
    techStack: {
      frontend: ["React 19", "Vite 7", "Tailwind CSS", "Framer Motion", "React Router DOM 7", "Lucide Icons"],
      backend: ["Node.js / Express Service Layer", "Google Custom Search API", "Google Gemini Generative AI (`@google/generative-ai`)"],
      security: ["SafeSearch Content Filtering", "Curated Trusted-Source Whitelisting", "Zero-Login Privacy Architecture"],
      tools: ["Vercel", "ESLint", "PostCSS"],
    },
    architecture: {
      summary:
        "Veriscope implements a grounded retrieval-augmented pipeline: the React 19 SPA submits claims to the API orchestration layer, which fetches live corroborating coverage via Google Custom Search before prompting Google Gemini to emit structured verdicts, reasoning, and citations.",
      layers: [
        {
          name: "React 19 Presentation & Verdict UI",
          role: "Interactive Claim Submission & Transparency",
          components: ["Analyzer (`TextInputBox`, `AnalyzeButton`)", "Results (`ExecutiveSummary`, `ClaimCard`, `ClaimList`)", "About & AI Transparency Views"],
          responsibilities: [
            "Render responsive claim entry, preset demo scenarios, loading states, and error toasts.",
            "Present source links, disclaimers, and structured verdicts cleanly without account friction.",
          ],
        },
        {
          name: "Retrieval & Grounding Layer",
          role: "Live Evidence Gathering",
          components: ["Google Custom Search API Client", "SafeSearch Filter", "Curated Domain Targets"],
          responsibilities: [
            "Fetch up-to-date news articles matching the submitted claim in real time.",
          ],
        },
        {
          name: "Gemini Credibility Synthesizer",
          role: "Claim Evaluation & Structuring",
          components: ["`@google/generative-ai` Model Inference", "Verdict Formatter"],
          responsibilities: [
            "Cross-compare retrieved article evidence against the user's claim to classify True / False / Misleading with citations.",
          ],
        },
      ],
      dataFlow: [
        "User enters a viral headline, paragraph, or selects a preset example without logging in.",
        "Frontend dispatches the claim query to the backend API service (`src/services/api.js`).",
        "Google Custom Search API retrieves matching coverage from curated trusted outlets with SafeSearch enforced.",
        "Retrieved snippets and metadata are passed to Google Gemini for structured credibility reasoning.",
        "Frontend renders the Executive Summary, individual Claim Cards, verdict badge, and original source links.",
      ],
      securityMechanisms: [
        "Zero user account database or PII tracking — queries remain ephemeral and anonymous.",
        "SafeSearch enforcement and manually curated source constraints reduce low-quality domain poisoning in RAG context.",
      ],
      technicalDecisions: [
        {
          decision: "Live Search Retrieval Grounding prior to Gemini Classification",
          rationale:
            "Pre-trained LLMs cannot verify breaking current events on their own; grounding prompts with live trusted search hits mitigates temporal hallucinations.",
        },
        {
          decision: "Frictionless No-Login Single-Page Architecture",
          rationale:
            "Removes barriers during rapid misinformation triage while avoiding unnecessary storage of user reading queries.",
        },
      ],
    },
    engineeringHighlights: [
      {
        title: "Mitigating LLM Hallucinations on Breaking News",
        challenge:
          "Standalone language models lack awareness of same-day breaking stories and frequently fabricate confidence for recent viral claims.",
        solution:
          "Coupled Google Custom Search API retrieval with curated source lists and structured Gemini prompts that force explicit reference citation per claim.",
        impact:
          "Transforms generic AI classification into transparent, user-auditable evidence verification.",
      },
      {
        title: "Managing Free-Tier Search API Quotas & Latency",
        challenge:
          "Google Custom Search enforces strict daily request limits under hackathon and public deployment traffic.",
        solution:
          "Added curated preset demos (`PresetExampleSelector`), clear loading overlays, and concise error-toast handling when external quota limits trigger.",
        impact:
          "Keeps interactive demonstrations reliable on Vercel without silent failures.",
      },
    ],
    gallery: [
      {
        id: "vs-ph-01",
        title: "Veriscope Claim Analyzer Hero Interface",
        caption: "Placeholder slot for the main claim input workbench, preset example selector, and SafeSearch status view.",
        category: "Hero",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/veriscope/analyzer-hero.png (16:9)",
      },
      {
        id: "vs-ph-02",
        title: "Credibility Verdict & Citation Breakdown",
        caption: "Placeholder slot for the Executive Summary, True/False/Misleading verdict badge, and ClaimCard citation list.",
        category: "Feature",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/veriscope/verdict-results.png (16:9)",
      },
      {
        id: "vs-ph-03",
        title: "AI Transparency & Ethics Documentation",
        caption: "Placeholder slot for VeriScope's methodology, API limitations, and AI Transparency disclosure page.",
        category: "Interface",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/veriscope/ai-transparency.png (16:9)",
      },
    ],
    githubUrl: "https://github.com/devil-net/VeriScope",
    liveUrl: "https://veri-scope.vercel.app",
    featured: true,
  },
  {
    id: "proj-05",
    slug: "the-hidden-bytes",
    code: "0xSTEGO-05",
    name: "The Hidden Bytes",
    title: "The Hidden Bytes",
    category: "Forensics",
    tagline: "100% client-side browser forensic & steganography suite powered by WebAssembly, Web Workers, and an in-RAM Virtual File System.",
    subtitle: "Steganography Analysis & File Triage Platform",
    status: "v2.0.0 Live (Zero-Backend SPA)",
    description:
      "The Hidden Bytes (V2) is a browser-local digital forensics, firmware carving, and steganography analysis workbench built for CTF competitors, security researchers, and malware/artifact triage. Executing 100% client-side inside browser RAM via WebAssembly (WASM), dedicated Web Workers (`analyzer.worker.ts`), and native Web Crypto APIs, it delivers Steghide extraction, Binwalk carving, Zsteg 15-channel LSB/MSB testing, RGB bit-plane decomposition, EXIF/XMP/GPS metadata inspection, and Shannon entropy mapping without a single byte ever leaving the user's machine.",
    problem:
      "Uploading suspicious CTF images, firmware blobs, or confidential forensic files to third-party web steganography tools leaks sensitive evidence across external servers, while local Linux CLI setups require juggling `steghide`, `binwalk`, `zsteg`, `exiftool`, and `strings` separately.",
    solution:
      "A unified, zero-backend browser workbench that ports forensic extraction, signature carving, zlib/gzip/zip decompression (`fflate`), EXIF/XMP parsing (`exifreader`), bit-plane visualization, and automated findings correlation into isolated Web Workers backed by an in-memory Virtual File System (`MEMFS`).",
    targetAudience: [
      "CTF players solving steganography, misc, and firmware-carving challenges directly in any browser.",
      "Forensic investigators and security analysts triaging sensitive files offline with strict zero-upload guarantees.",
      "Engineers evaluating WebAssembly, Web Worker concurrency, and client-side binary parsing architectures.",
    ],
    highlights: [
      "Developed a web-based steganography-analysis platform for CTF and digital-forensics workflows.",
      "Integrated functionality for metadata extraction and binary inspection to support initial file triage.",
    ],
    features: [
      {
        title: "Steghide WASM Carrier Extractor",
        moduleTag: "STEGHIDE_WASM",
        description:
          "Performs in-memory inspection and passphrase-authenticated payload extraction for JPEG, BMP, and WAV files directly inside the browser without server uploads.",
        screenshotId: "hb-steghide",
      },
      {
        title: "RGB Viewer & 8-Bit Plane Explorer",
        moduleTag: "BITPLANE_LAB",
        description:
          "Isolates Red, Green, Blue, Inverted, and LSB Half channels alongside Bits 0–7 decomposition, statistical LSB Bit 0 distribution percentages, and raw RGBA pixel inspection.",
        screenshotId: "hb-rgb-bits",
      },
      {
        title: "Automated Stego Passphrase Discovery",
        moduleTag: "FINDINGS_CORRELATOR",
        description:
          "Automatically detects embedded JPEG comments, decodes Base64/obfuscated passphrase chains (e.g., revealing `steghide:pAzzword`), and links a one-click `Send to Steghide` handoff.",
        screenshotId: "hb-comment-pass",
      },
      {
        title: "Metadata Explorer & Web Crypto SHA-256",
        moduleTag: "HEADER_FORENSICS",
        description:
          "Parses EXIF, GPS coordinates, XMP, IPTC, PNG text chunks, PDF dictionaries, ID3 audio tags, and ImageMagick diagnostics paired with instant client-side SHA-256 hashing.",
        screenshotId: "hb-metadata-file",
      },
      {
        title: "Binwalk Carver, Zsteg, Strings & Entropy",
        moduleTag: "DEEP_CARVING",
        description:
          "Scans firmware/container signatures with in-browser ZIP/GZIP/ZLIB inflation (`fflate`), tests 15 Zsteg RGBA LSB/MSB permutations, scans ASCII/UTF-8/UTF-16 strings for `flag{...}`, and maps Shannon entropy H(X) in [0.0, 8.0].",
        screenshotId: "hb-home",
      },
      {
        title: "V2 Technical Manual & Engine Docs",
        moduleTag: "SYSTEM_DOCS",
        description:
          "Built-in architectural documentation detailing the isolated MEMFS runtime, Web Worker off-thread scheduling, 50 MB VFS carving ceilings, and roadmap modules.",
        screenshotId: "hb-docs",
      },
    ],
    technologies: ["TypeScript", "React 18", "Vite 5", "Tailwind CSS", "WebAssembly (WASM)", "Web Workers", "Web Crypto API", "fflate", "ExifReader"],
    techStack: {
      frontend: ["React 18.2", "TypeScript 5.2", "Vite 5", "Tailwind CSS", "Headless UI", "Heroicons", "react-dropzone"],
      backend: ["100% Zero-Backend Client Execution (Web Workers + WASM + Custom In-RAM VFS)"],
      database: ["Transient In-Memory Virtual File System (MEMFS — wiped immediately on tab close)"],
      security: ["Zero File Uploads / Offline Isolation", "Web Crypto SHA-256 Digesting", "50MB Carving Quotas & Recursion Ceilings", "Off-Main-Thread Worker Sandboxing"],
      tools: ["ExifReader", "fflate (ZIP/ZLIB/GZIP)", "Vitest Engine & Parity Suites", "Vercel Static Hosting"],
    },
    architecture: {
      summary:
        "The Hidden Bytes V2 uses a modular plugin-like forensic engine (`src/engine/`) orchestrated through an asynchronous Web Worker bridge (`analyzer.worker.ts`) and backed by an in-memory Virtual File System (`vfs.ts`) with strict quota limits.",
      layers: [
        {
          name: "React Workbench & File Dropzone UI",
          role: "Interactive Evidence Triage",
          components: ["App.tsx Workbench", "Metadata / Channels / Analysis Panels", "DocumentationView.tsx", "In-Memory Download Helper"],
          responsibilities: [
            "Render multi-tool launch cards, 8-bit plane selectors, and one-click tool chaining (`Send to Steghide`).",
            "Trigger zero-network multi-file ZIP evidence exports generated locally via `fflate`.",
          ],
        },
        {
          name: "Web Worker Scheduler & Engine Registry",
          role: "60 FPS Non-Blocking Concurrency",
          components: ["analyzer.worker.ts", "worker-client.ts", "manager.ts", "scheduler.ts", "correlator.ts"],
          responsibilities: [
            "Run heavy byte-scanning, Zsteg permutations, and entropy math off the main UI thread.",
            "Correlate findings across tools (e.g., matching discovered XMP/comment passphrases to Steghide).",
          ],
        },
        {
          name: "7 Forensic Analyzers + MEMFS Virtual File System",
          role: "Client-Side Carving & Steganography",
          components: ["steghide (WASM)", "binwalk", "zsteg", "rgb", "metadata (ExifReader)", "strings", "entropy", "vfs.ts"],
          responsibilities: [
            "Maintain isolated in-RAM buffers with 50 MB carving limits and recursion guards against zip bombs.",
          ],
        },
      ],
      dataFlow: [
        "User drops an image, archive, PDF, audio, or firmware binary into the local workbench (zero network transmission).",
        "Browser computes SHA-256 via `crypto.subtle` and loads the byte buffer into the transient MEMFS Virtual File System.",
        "User invokes `Analyze All Tools (Local)` or a targeted module; `worker-client.ts` dispatches jobs to `analyzer.worker.ts`.",
        "Individual analyzers (`steghide`, `binwalk`, `zsteg`, `rgb`, `metadata`, `strings`, `entropy`) scan raw arrays and emit typed results.",
        "`correlator.ts` links cross-tool hints (e.g., Base64 comments -> Steghide candidates) and exports carved payloads locally as ZIP archives.",
      ],
      securityMechanisms: [
        "Strict Zero-Upload Privacy: Network tab remains silent; evidence is held only in transient RAM and garbage-collected on tab close.",
        "Quota-guarded `vfs.ts` enforces 50 MB carving boundaries and recursion ceilings to resist malformed archive DoS / zip bombs.",
        "Pure browser isolation prevents accidental host-side execution of carved payloads.",
      ],
      technicalDecisions: [
        {
          decision: "Dedicated Web Worker execution (`analyzer.worker.ts`) + custom engine registry",
          rationale:
            "Per-pixel Zsteg 15-channel LSB sweeps and byte-level Shannon entropy sliding windows would block the React UI thread if executed synchronously.",
        },
        {
          decision: "Cross-tool Findings Correlator (`correlator.ts`)",
          rationale:
            "In real CTF/forensic workflows, hints live across tools (e.g., an EXIF comment holds a Base64-encoded Steghide key); automating that link saves analysts tedious copy-paste cycles.",
        },
      ],
    },
    engineeringHighlights: [
      {
        title: "Running Linux Forensic Toolchains Inside Zero-Backend Browser RAM",
        challenge:
          "Traditional utilities (`steghide`, `binwalk`, `zsteg`) assume POSIX filesystems, native binaries, and local disk I/O.",
        solution:
          "Built a TypeScript Virtual File System (`vfs.ts`), `fflate`-based ZIP/ZLIB inflation, custom binary signature scanners, and WASM execution inside an isolated Web Worker.",
        impact:
          "Instant zero-install forensic workstation deployed globally as a static SPA on Vercel (`thehiddenbytes.vercel.app`).",
      },
      {
        title: "Cross-Analyzer Hint Correlation & Parity Testing",
        challenge:
          "Hidden flags and passphrases often require chaining metadata extraction with steganography decryption without false-positive crashes.",
        solution:
          "Engineered `correlator.ts` plus unit/parity test suites (`vitest`) verifying Zlib inflation, entropy curves H(X) in [0, 8], and JPEG/EXIF comment decoding chains.",
        impact:
          "Automatically surfaces hidden passphrases (e.g., Base64 `steghide:pAzzword`) with direct one-click extraction handoff.",
      },
    ],
    gallery: [
      {
        id: "hb-home",
        title: "The Hidden Bytes V2.0.0 Main Workbench",
        caption: "Clean forensic workbench landing screen with drag-and-drop binary ingestion and launcher cards for all 7 client-side analyzers (Steghide, Binwalk, Strings, Zsteg, Metadata, RGB Viewer, Entropy).",
        category: "Hero",
        src: "/projects/hidden bytes/Screenshot 2026-09-04 211127.png",
      },
      {
        id: "hb-steghide",
        title: "Steghide WASM In-Memory Extraction",
        caption: "100% Client-Side RAM execution badge (`V2 Zero-Backend`), unified `Analyze All Tools (Local)` runner, and WASM/Native tool badges with optional Steghide passphrase prompt.",
        category: "Feature",
        src: "/projects/hidden bytes/Screenshot 2026-09-04 170724.png",
      },
      {
        id: "hb-rgb-bits",
        title: "Color Channels & Bit-Plane Explorer",
        caption: "RGB Channel separation (`Full Red/Green/Blue`, `Inverse`, `LSB Half`), 8-bit plane selector (Bits 0–7), and real-time LSB Bit 0 statistical ratios (`44.5% / 49.4% / 50.3%`) across channels.",
        category: "Feature",
        src: "/projects/hidden bytes/Screenshot 2026-09-04 185047.png",
      },
      {
        id: "hb-comment-pass",
        title: "Extracted Comments & Stego Passphrase Correlator",
        caption: "Metadata Explorer automatically detecting an obfuscated JPEG Comment at offset `0x14`, decoding the Base64 chain into `steghide:pAzzword`, and offering a one-click `Send to Steghide ->` action.",
        category: "Evidence",
        src: "/projects/hidden bytes/Screenshot 2026-09-04 211145.png",
      },
      {
        id: "hb-metadata-file",
        title: "File Inspector, Metadata & Web Crypto SHA-256",
        caption: "Full tri-column forensic workspace showing active file preview (`1308x1010 RGBA PNG`), live Web Crypto SHA-256 digest, recent files cache, and left-rail module switcher.",
        category: "Interface",
        src: "/projects/hidden bytes/Screenshot 2026-09-04 190350.png",
      },
      {
        id: "hb-exif-xmp",
        title: "EXIF & XMP Embedded Header Explorer",
        caption: "Structured extraction of hidden `XPTitle`, `XPComment`, `Artist`, and XMP `subject` tags uncovering hidden payload keys cleanly in browser memory.",
        category: "Evidence",
        src: "/projects/hidden bytes/Screenshot 2026-09-04 185030.png",
      },
      {
        id: "hb-docs",
        title: "V2 System Core Architecture & Manual",
        caption: "Integrated engineering documentation explaining MEMFS transient memory, Web Worker 60 FPS off-thread execution, VFS 50 MB carving quotas, and CTF triage workflows.",
        category: "Architecture",
        src: "/projects/hidden bytes/Screenshot 2026-09-04 211150.png",
      },
    ],
    githubUrl: "https://github.com/devil-net/The-hidden-bytes",
    liveUrl: "https://thehiddenbytes.vercel.app",
    featured: true,
  },
  {
    id: "proj-06",
    slug: "cyber-pocket-lab",
    code: "0xPOCKET-06",
    name: "Cyber Pocket Lab",
    title: "Cyber Pocket Lab",
    category: "Cyber Education",
    tagline: "Interactive AI-guided CLI & security tooling trainer built in Google AI Studio for learning Steghide, Binwalk, Burp Suite, and Nmap safely.",
    subtitle: "Interactive CLI & Security Tooling Trainer (Google AI Studio)",
    status: "Prototype (Google AI Studio)",
    description:
      "Cyber Pocket Lab is an interactive AI-powered pocket laboratory created in Google AI Studio to help cybersecurity learners master intimidating command-line utilities and offensive/defensive workflows. Instead of memorizing cryptic flags from static cheat sheets, students explore guided command breakdowns, parameter explanations, and safe simulation scenarios for essential security tools including Steghide, Binwalk, Burp Suite, and Nmap.",
    problem:
      "Beginners entering cybersecurity and CTFs struggle to bridge the gap between high-level theory and dense CLI flags, often feeling overwhelmed by raw man-pages or risking misconfigured scans in live environments.",
    solution:
      "An interactive Gemini-powered pocket lab pairing TypeScript/React educational UI with structured command dissection and safe simulation scenarios, breaking down each flag's security purpose step-by-step.",
    targetAudience: [
      "Cybersecurity students and CTF newcomers learning practical CLI syntax for forensics, recon, and web auditing.",
      "Self-taught practitioners looking for fast interactive flag breakdowns without searching scattered blogs.",
      "AI-education reviewers evaluating applied Gemini API prompt architecture and structured TypeScript learning interfaces.",
    ],
    highlights: [
      "Built an interactive AI-powered pocket laboratory in Google AI Studio designed to help learners understand complex cybersecurity tools and CLI commands.",
      "Provides guided explanations, command breakdowns, and safe simulation scenarios for offensive and defensive security utilities (e.g., Steghide, Binwalk, Burp Suite, Nmap).",
    ],
    features: [
      {
        title: "Interactive Tool & Flag Breakdown",
        moduleTag: "CLI_ANATOMY",
        description:
          "Decomposes complex Nmap, Steghide, Binwalk, and Burp Suite command chains flag-by-flag so learners grasp exact packet, stream, or byte-level effects.",
      },
      {
        title: "Safe Scenario Simulations",
        moduleTag: "SAFE_SANDBOX",
        description:
          "Walks learners through simulated offensive and defensive scenarios without executing destructive active scans against unauthorized hosts.",
      },
      {
        title: "Gemini-Guided Learning Workflows",
        moduleTag: "GEMINI_TUTOR",
        description:
          "Leverages Google AI Studio and the Gemini API to adapt explanations to beginner questions while maintaining structured, predictable cybersecurity terminology.",
      },
    ],
    technologies: ["Google AI Studio", "Gemini API", "React", "TypeScript", "Security Tooling"],
    techStack: {
      frontend: ["React", "TypeScript", "Interactive CLI Trainer UI"],
      backend: ["Google AI Studio Runtime", "Gemini API Structured Prompting"],
      security: ["Safe Simulation Scenario Constraints", "Guided Training Modules (Steghide, Binwalk, Burp Suite, Nmap)"],
      tools: ["Google AI Studio"],
    },
    architecture: {
      summary:
        "Cyber Pocket Lab pairs a React + TypeScript interactive lab frontend with structured Gemini API instruction pipelines curated around real-world offensive and defensive security tools.",
      layers: [
        {
          name: "Interactive Tool Trainer UI",
          role: "Guided Student Interface",
          components: ["Tool Selector (Nmap / Binwalk / Steghide / Burp Suite)", "Flag Anatomy Panel", "Scenario Simulator"],
          responsibilities: [
            "Present interactive command snippets and modular flag explanations cleanly on desktop and mobile.",
          ],
        },
        {
          name: "Gemini AI Instruction Engine",
          role: "Contextual Tutoring & Simulation",
          components: ["Google AI Studio Prompt Scaffolding", "Gemini API Response Parser"],
          responsibilities: [
            "Generate accurate step-by-step command breakdowns and safe educational scenario walkthroughs.",
          ],
        },
      ],
      dataFlow: [
        "Learner picks a target security utility (e.g., Nmap, Binwalk, Steghide, Burp Suite) or pastes a CLI command.",
        "Interface dispatches the tool context and scenario prompt to the Gemini API layer.",
        "Structured tutoring pipeline dissects flags, expected outputs, and forensic/security use cases.",
        "UI renders guided step cards and safe simulation walkthroughs for hands-on study.",
      ],
      securityMechanisms: [
        "Simulation-first pedagogy ensures learners practice syntax and output interpretation without running live unauthorized scans.",
        "Scoped prompt boundaries prioritize accurate flag semantics and defensive awareness.",
      ],
      technicalDecisions: [
        {
          decision: "Rapid prototyping & system instruction iteration inside Google AI Studio + TypeScript",
          rationale:
            "Enabled rapid validation of structured CLI tutoring responses across diverse security utilities before frontend component integration.",
        },
      ],
    },
    engineeringHighlights: [
      {
        title: "Translating Cryptic Security Flags into Structured Visual Mental Models",
        challenge:
          "General LLM chat interfaces often mix up niche forensic flags (e.g., Binwalk extraction offsets or Steghide embedding options) or drift into generic summaries.",
        solution:
          "Designed structured tool-scoped instructions in Google AI Studio focused explicitly on parameter-level anatomy and realistic output interpretation.",
        impact:
          "Accelerates beginner onboarding onto real-world DFIR and recon utilities safely.",
      },
    ],
    gallery: [
      {
        id: "cpl-ph-01",
        title: "Cyber Pocket Lab Tool Workspace",
        caption: "Placeholder slot for the interactive CLI trainer workbench and security tool switcher (Steghide, Binwalk, Burp Suite, Nmap).",
        category: "Hero",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/cyber-pocket-lab/workbench.png (16:9)",
      },
      {
        id: "cpl-ph-02",
        title: "Flag Breakdown & Safe Scenario Simulation",
        caption: "Placeholder slot for Gemini-guided command flag dissection and simulated output trace.",
        category: "Feature",
        isPlaceholder: true,
        placeholderSpec: "Place capture at public/projects/cyber-pocket-lab/simulation-view.png (16:9)",
      },
    ],
    githubUrl: "https://github.com/devil-net",
    githubLabel: "GITHUB PROFILE / AI STUDIO PROTOTYPE",
    featured: true,
  },
];

export function getProjectBySlug(slug: string): ProjectDossier | undefined {
  return projectsDossiers.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  index: number;
  total: number;
  prev: ProjectDossier | null;
  next: ProjectDossier | null;
} {
  const index = projectsDossiers.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { index: -1, total: projectsDossiers.length, prev: null, next: null };
  }
  const prev = index > 0 ? projectsDossiers[index - 1] : null;
  const next = index < projectsDossiers.length - 1 ? projectsDossiers[index + 1] : null;
  return { index, total: projectsDossiers.length, prev, next };
}
