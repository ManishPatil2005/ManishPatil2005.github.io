/* =========================================================
   PORTFOLIO DATA — MANISH PATIL
   Verified from Manish_Patil_Resume & GitHub (@ManishPatil2005)
   ========================================================= */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Manish Patil",
    github: "ManishPatil2005",
    linkedin: "https://www.linkedin.com/in/manish-patil-b73b74283/",
    email: "manishpatiljnec05@gmail.com",
    location: "Chh. Sambhajinagar, MH, India",
    roles: [
      "Data Scientist & ML Engineer",
      "GenAI Engineer (LangGraph · LangChain · MCP · Agents)",
      "AI in Cloud Security & Cybersecurity",
      "Data Analyst (Python · Power BI · Excel · ETL)",
      "Vibe Coding with AI Agents (Build · Deploy · Secure)",
      "Software Engineer & Technical Leader"
    ]
  },

  aboutTimeline: [
    {
      year: "2023 – 2027",
      title: "B.Tech in Computer Science & Engineering (Honors with Research)",
      org: "MGM University, JNEC College",
      desc: "Specializing in Systems Security, Cloud Architecture, and Applied AI. Honors Research in Cloud OSS Configuration Auditing."
    },
    {
      year: "2024 – 2026",
      title: "Technical & Documentation Leadership",
      org: "Blackbox AI Mavericks · TEDxMGMU · Swayambhu",
      desc: "Head/Coordinator for Swayambhu Tech Event (2025, 2026); Documentation & Management at TEDxMGMU and Blackbox AI Mavericks Club."
    },
    {
      year: "Apr – Oct 2025",
      title: "Data Analyst / Data Science Intern (6 Months)",
      org: "Unified Mentor",
      desc: "Built ETL pipelines, Power BI & Excel analytics dashboards, and ML forecasting models (Linear Regression, Random Forest, LSTM) on live TCS.NS financial data."
    },
    {
      year: "Feb – Oct 2026",
      title: "Cybersecurity & AWS Cloud Internships",
      org: "SecurWires & EWB Edutech Pvt. Ltd.",
      desc: "Executed VAPT, SIEM log analysis, incident response workflows, and hardened AWS VPC/IAM cloud topologies."
    }
  ],

  skills: [
    {
      category: "Programming & Systems",
      items: [
        { name: "Python", level: 95 },
        { name: "TypeScript / JavaScript", level: 90 },
        { name: "Rust (Tokio / Safe Systems)", level: 82 },
        { name: "C++ / Java", level: 80 },
        { name: "SQL", level: 85 }
      ]
    },
    {
      category: "Cybersecurity & Forensics",
      items: [
        { name: "Network Security & VAPT", level: 92 },
        { name: "SOC / SIEM & Log Analysis", level: 90 },
        { name: "Threat Hunting & Incident Response", level: 89 },
        { name: "Linux eBPF LSM & Kernel Defense", level: 86 },
        { name: "Digital Forensics & Blockchain Intel", level: 88 }
      ]
    },
    {
      category: "Cloud & DevOps",
      items: [
        { name: "AWS (VPC, IAM, CloudFormation)", level: 90 },
        { name: "Docker & Kubernetes", level: 86 },
        { name: "Terraform (IaC)", level: 85 },
        { name: "GitHub Actions & Jenkins CI/CD", level: 88 },
        { name: "Azure & GCP Fundamentals", level: 80 }
      ]
    },
    {
      category: "Data Science, ML & Analytics",
      items: [
        { name: "Python (Pandas, NumPy, Matplotlib, Seaborn)", level: 95 },
        { name: "Machine Learning (Scikit-learn, Random Forest, LSTM)", level: 92 },
        { name: "Microsoft Excel (Pivot Tables, Formulas, Dashboards)", level: 94 },
        { name: "Power BI & Interactive Data Visualization", level: 92 },
        { name: "ETL Pipelines, EDA & Statistical Modeling", level: 91 }
      ]
    },
    {
      category: "GenAI, Agents & Web Engineering",
      items: [
        { name: "LangGraph, LangChain, MCP & Multi-Agent Systems", level: 93 },
        { name: "AI in Cloud Security & Cybersecurity", level: 93 },
        { name: "Vibe Coding w/ AI Agents (Build, Deploy, Secure)", level: 94 },
        { name: "Prompt/Context Engg, LLM Guardrails & Evals", level: 91 },
        { name: "RAG / Graph-RAG (Ollama, Chroma)", level: 91 },
        { name: "PyTorch Geometric, Isolation Forest & Z3 SMT", level: 88 },
        { name: "Next.js 15 / React / FastAPI / Node.js", level: 90 }
      ]
    },
    {
      category: "Management, Office & Industry",
      items: [
        { name: "Project Management & Delivery", level: 92 },
        { name: "MS Office Suite (Excel, Word, PowerPoint)", level: 95 },
        { name: "Technical Documentation & Reporting", level: 95 },
        { name: "Team Leadership & Communication", level: 93 },
        { name: "Cross-Tech Industry Adaptability", level: 92 }
      ]
    }
  ],

  radar: {
    labels: ["Data Science & ML", "GenAI & Agents", "Cybersecurity", "Cloud & DevOps", "Excel & Power BI"],
    values: [93, 94, 93, 89, 94]
  },

  projects: [
    {
      id: "aegiskernel",
      title: "AegisKernel — Threat-Hunting & Kernel Deception",
      image: "assets/projects/aegiskernel.png",
      categories: ["Security", "Data Science & ML", "GenAI", "Research"],
      status: "Flagship · Active",
      github: "https://github.com/ManishPatil2005/AegisKernel",
      liveDemo: "https://aegis-kernel-iota.vercel.app",
      stack: ["Rust", "eBPF LSM", "Z3 SMT", "PyTorch Geometric", "Redpanda", "Firecracker", "Next.js 15"],
      metrics: "Sub-millisecond syscall hook · RFC 6962 HMAC-SHA256 tamper-evident audit",
      problem: "User-space EDR agents are blind to kernel-level rootkits and suffer high false-positive alert fatigue during lateral movement.",
      architecture: `[Linux Kernel eBPF LSM CO-RE Hooks]
          │  (execve / connect / ptrace)
          ▼
[Safe Rust (Tokio) Ingest] ──▶ [Redpanda Event Bus]
          │                           │
          ▼                           ▼
[Z3 SMT Policy Verifier]    [PyTorch Geometric GNN]
          │                           │
          └───────────┬───────────────┘
                      ▼
       [Firecracker MicroVM Deception Shunt]
                      │
                      ▼
    [RFC 6962 HMAC-SHA256 Merkle Log + Next.js 15 UI]`,
      security: "Zero-trust syscall containment via Firecracker MicroVMs; cryptographic non-repudiation using RFC 6962 HMAC-SHA256 Merkle trees; memory-safe Rust ingestion.",
      achievements: [
        "Architected kernel-level defense using Linux eBPF LSM CO-RE hooks.",
        "Integrated Z3 SMT formal verification to eliminate contradictory firewall/syscall rules.",
        "Built real-time deception shunting into isolated Firecracker MicroVMs."
      ],
      lessons: "CO-RE (Compile Once – Run Everywhere) BTF metadata is essential for portable kernel instrumentation across Linux distributions."
    },
    {
      id: "cloudsec-rag",
      title: "CloudSec-RAG — Multi-Cloud AI Security Engine",
      image: "assets/projects/cloudsec-rag.png",
      categories: ["Security", "Cloud", "GenAI"],
      status: "B.Tech CSE · 28/28 Tests",
      github: "https://github.com/ManishPatil2005/cloudsec-rag",
      liveDemo: "https://cloudsec-rag.vercel.app",
      stack: ["Python", "Hybrid BM25", "Graph-RAG", "Terraform", "Kubernetes", "AWS/Azure/GCP"],
      metrics: "28/28 passing tests · 84% token reduction · Zero-hallucination triage",
      problem: "LLM security assistants frequently hallucinate IAM policies or Terraform fixes, risking production outages and privilege escalation.",
      architecture: `[AWS / Azure / GCP / K8s IaC & State]
          │
          ▼
[Hybrid BM25 + Graph-RAG Retriever] ──(84% token reduction)
          │
          ▼
[OWASP LLM01 Prompt-Injection Guard]
          │
          ▼
[Reachability Simulator] ──▶ [Deterministic Patch + Paired Rollback]`,
      security: "Built-in OWASP LLM01 prompt-injection sanitization, deterministic reachability verification before patch generation, and automatic paired rollback scripts.",
      achievements: [
        "Engineered grounded multi-cloud triage across AWS, Azure, GCP, and Kubernetes.",
        "Achieved 84% token reduction via Hybrid BM25 + Graph-RAG pruning.",
        "Maintained 28/28 automated test coverage with deterministic rollback validation."
      ],
      lessons: "Combining lexical BM25 with graph traversal dramatically outperforms naive vector-only RAG on structured IAM/VPC policies."
    },
    {
      id: "sahyog-vasp",
      title: "SAHYOG-VASP AI — Blockchain Forensics (SIH26182)",
      image: "assets/projects/sahyog-vasp.png",
      categories: ["Security", "AI", "Web"],
      status: "SIH 2026 · 82/82 Pytest",
      github: "https://github.com/ManishPatil2005/sih26182-vasp-attribution",
      liveDemo: "https://sih26182-vasp-attribution.vercel.app",
      stack: ["Python", "Vite", "React", "TRON", "Ethereum", "Bitcoin", "Pytest", "Bandit"],
      metrics: "<50ms trace latency · 82/82 Pytest passing · 0 Bandit SAST issues",
      problem: "Law enforcement investigators struggle to trace unhosted suspect crypto wallets across multi-hop peel chains to regulated VASPs in real time.",
      architecture: `[Unhosted Suspect Wallet (TRON / ETH / BTC)]
          │
          ▼  (<50ms k-hop peel-chain tracer)
[Graph Heuristic & Clustering Engine]
          │
          ▼
[FIU-IND Registered VASP Attribution]
          │
          ▼
[MHA/I4C Legal Output: Sec 94 BNSS / Sec 63 BSA Requisition]`,
      security: "0 Bandit SAST vulnerabilities; strict input validation; forensically reproducible chain-of-custody exports aligned with Indian legal statutes (BNSS/BSA).",
      achievements: [
        "Built sub-50ms multi-chain attribution pipeline for MHA / I4C cybercrime workflows.",
        "Automated generation of Section 94 BNSS & Section 63 BSA freezing requisitions.",
        "Passed 82/82 Pytest suites with zero Bandit security findings."
      ],
      lessons: "Peel-chain heuristics require chain-specific gas/UTXO modeling to avoid false attribution at mixer and bridge boundaries."
    },
    {
      id: "active-cloud-guard",
      title: "Active Cloud Guard — OSS Auditing Framework",
      image: "assets/projects/active-cloud-guard.jpg",
      categories: ["Cloud", "Security", "Data Science & ML", "Research"],
      status: "Honors Research · 3,480+ Tests",
      github: "https://github.com/ManishPatil2005/active-cloud-guard-honors",
      liveDemo: "https://github.com/ManishPatil2005/active-cloud-guard-honors#readme",
      stack: ["Python", "Ollama", "Chroma", "Docker", "Falco", "Isolation Forest"],
      metrics: "2,110 Linux + 1,372+ Windows tests passing · Evidence-linked audits",
      problem: "Static cloud misconfiguration scanners miss runtime drift and lack verifiable evidence linking rules to live container/host behavior.",
      architecture: `[Rule Baselines] + [Local Ollama + Chroma RAG]
          │
          ▼
[Controlled Staging Probes (Docker)]
          │
          ▼
[Falco Runtime Replay] ──▶ [Isolation Forest / Autoencoder]
          │
          ▼
[Cross-Platform Evidence Report (Linux + Windows)]`,
      security: "100% local LLM inference via Ollama + Chroma (zero external data leakage); sandboxed staging probes prevent production disruption.",
      achievements: [
        "Combined static rules, local RAG, staging probes, and Falco runtime replay.",
        "Benchmarked anomaly detection with Isolation Forest & autoencoder comparators.",
        "Validated across 2,110 Linux and 1,372+ Windows automated test cases."
      ],
      lessons: "Cross-platform OS testing (Linux + Windows) early in CI catches path, permission, and syscall assumptions before release."
    },
    {
      id: "aws-vpc-peering",
      title: "AWS Dual-VPC Zero-Trust Peering Architecture",
      image: "assets/projects/aws-vpc-peering.png",
      categories: ["Cloud", "Security"],
      status: "Production IaC · NIST 800-207",
      github: "https://github.com/ManishPatil2005/aws-vpc-peering-architecture",
      liveDemo: "https://aws-vpc-peering-architecture.vercel.app",
      stack: ["AWS", "Terraform", "CloudFormation", "GitHub Actions", "VPC Flow Logs"],
      metrics: "10.10.0.0/16 ↔ 10.20.0.0/16 · /32 host-level isolation · NIST SP 800-207",
      problem: "Over-permissive CIDR peering rules expose entire private subnets to lateral movement if a single workload is compromised.",
      architecture: `[VPC-A: 10.10.0.0/16] ══(Peering + /32 SG Rules)══ [VPC-B: 10.20.0.0/16]
          │                                                    │
[Longest Prefix Match Routing]                       [Automated VPC Flow Logs]
          │                                                    │
          └──────────────▶ [NIST SP 800-207 Audit Trail] ◀─────┘`,
      security: "Enforces /32 host-level security group rules, Longest Prefix Match routing tables, and automated VPC Flow Logs for full packet visibility.",
      achievements: [
        "Codified reproducible dual-VPC zero-trust topology in Terraform & CloudFormation.",
        "Automated CI validation checks via GitHub Actions.",
        "Aligned network segmentation controls with NIST SP 800-207."
      ],
      lessons: "Explicit /32 micro-segmentation paired with automated Flow Logs makes lateral-movement detection trivial."
    },
    {
      id: "phishintel",
      title: "PhishIntel.ai — Zero-Network Phishing Intelligence",
      image: "assets/projects/phishintel.png",
      categories: ["Security", "Web"],
      status: "Live · 30/30 CI Checks",
      github: "https://github.com/ManishPatil2005/phishing-url-awareness",
      liveDemo: "https://phishing-url-awareness-olive.vercel.app",
      stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Zod", "RFC 3986"],
      metrics: "Zero-egress static analysis · 9 parallel heuristics · 30/30 CI checks",
      problem: "Traditional URL scanners detonate links over the network, leaking user-submitted URLs and risking SSRF or tracking.",
      architecture: `[Untrusted URL Input] ──▶ [Zod Schema + RFC 3986 Parser]
                                    │
         ┌──────────────────────────┼──────────────────────────┐
         ▼                          ▼                          ▼
[Punycode Homoglyph]       [Typosquatting Engine]     [IPv4 / Port Checks]
         └──────────────────────────┼──────────────────────────┘
                                    ▼
                    [Deterministic Risk Score (0-100)]`,
      security: "Zero-egress architecture guarantees no external DNS/HTTP lookups; immune to SSRF and tracking pixels.",
      achievements: [
        "Implemented RFC 3986 decomposition with 9 parallel static heuristics.",
        "Detected Punycode IDN homoglyph attacks and brand typosquatting client-side.",
        "Achieved 30/30 passing CI verification checks."
      ],
      lessons: "Deterministic static heuristics can catch 85%+ of phishing patterns instantaneously without privacy trade-offs."
    },
    {
      id: "city-wallet-mvp",
      title: "City Wallet MVP — Generative Demand-Steering",
      image: "assets/projects/city-wallet-mvp.png",
      categories: ["Web", "GenAI"],
      status: "HackNation 2026 · GDPR Zero-PII",
      github: "https://github.com/ManishPatil2005/city-wallet-mvp",
      liveDemo: "https://city-wallet-mvp.vercel.app",
      stack: ["React 18", "Vite", "Node.js", "JWT", "GenUI"],
      metrics: "90+ parameterized GenUI cards · Zero-PII GDPR compliant",
      problem: "Hyper-local commerce platforms rely on invasive PII tracking to personalize offers, violating user privacy.",
      architecture: `[Contextual City Signals (No PII)]
          │
          ▼
[GenUI Card Synthesizer (90+ Templates)]
          │
          ▼
[Cryptographically Signed JWT Redemption] ──▶ [Merchant Campaign Console]`,
      security: "Strict zero-PII architecture; cryptographically signed JWT tokens prevent offer replay and tampering.",
      achievements: [
        "Synthesized 90+ parameterized GenUI cards for real-time local demand steering.",
        "Built live merchant campaign controls with JWT-backed redemption.",
        "Delivered at HackNation 2026 with full GDPR zero-PII compliance."
      ],
      lessons: "Ephemeral context + cryptographic tokens can replace invasive user profiling."
    },
    {
      id: "aurum",
      title: "AURUM — Adaptive Unified Routing for Urgent Medicine",
      image: "assets/projects/aurum.png",
      categories: ["Data Science & ML", "Web", "Research"],
      status: "Final Year Major Project · Live",
      github: "https://github.com/ManishPatil2005/AURUM",
      liveDemo: "https://aurum-omega-rose.vercel.app",
      stack: ["React", "Zustand", "MapLibre GL", "Node.js", "Socket.io", "FastAPI", "PostgreSQL"],
      metrics: "Real-time WebSocket sync · Dynamic ML hospital rerouting · Live vitals",
      problem: "Emergency ambulance dispatch lacks real-time synchronization between ambulance drivers, hospital ERCs, and patient vitals, causing fatal handoff delays.",
      architecture: `[Ambulance Driver & Live Vitals] ══(WebSockets / Socket.io)══▶ [Node.js + FastAPI Core]
                                                                       │
          ┌────────────────────────────────────────────────────────────┤
          ▼                                                            ▼
[ML Hospital Rerouting Engine]                               [PostgreSQL + MapLibre GL]
          │                                                            │
          └──────────────────▶ [Hospital ERC + Patient Monitor Views] ◀┘`,
      security: "Role-scoped WebSocket channels, strict schema validation, and decoupled service boundaries between routing and patient telemetry.",
      achievements: [
        "Synchronized Hospital ERC, Ambulance Driver, and Patient Monitor views in real time.",
        "Built dynamic ML-driven hospital rerouting based on live capacity and vitals.",
        "Delivered as Final Year Major Project (B.Tech CSE Honors with Research)."
      ],
      lessons: "Decoupling real-time Socket.io telemetry from ML scoring ensures sub-second UI responsiveness during network jitter."
    },
    {
      id: "accessguard",
      title: "AccessGuard — Secure Authentication & Login Monitoring",
      image: "assets/projects/accessguard.png",
      categories: ["Security", "Web"],
      status: "Live · Hardened Auth",
      github: "https://github.com/ManishPatil2005/accessguard",
      liveDemo: "https://accessguard-blush.vercel.app",
      stack: ["Python 3.13+", "FastAPI", "SQLite 3", "Starlette Sessions", "Jinja2"],
      metrics: "3-strike brute-force lockout · 100% parameterized SQL · SHA-256",
      problem: "Web applications frequently suffer from credential stuffing, SQL injection in login flows, and lack real-time admin visibility into failed auth attempts.",
      architecture: `[Login Request] ──▶ [FastAPI + 3-Strike Brute-Force Lockout]
                              │
                              ▼
[100% Parameterized SQLite 3 + SHA-256 Hashing] ──▶ [Starlette Signed Session]
                              │
                              ▼
               [Real-Time Admin Audit Dashboard]`,
      security: "100% parameterized SQL queries prevent SQLi; 3-strike lockout mitigates brute-force attacks; SHA-256 hashing & Starlette signed sessions.",
      achievements: [
        "Engineered RBAC authentication with 3-strike brute-force lockout.",
        "Enforced 100% parameterized SQL queries and SHA-256 credential hashing.",
        "Built a real-time admin audit dashboard for live login monitoring."
      ],
      lessons: "Baking rate-limiting and audit logging directly into the auth middleware eliminates blind spots."
    },
    {
      id: "alphapulse",
      title: "AlphaPulse — Quantitative Market Structure & Options Terminal",
      image: "assets/projects/alphapulse.png",
      categories: ["Data Science & ML", "Web", "Research"],
      status: "Live on Vercel · IEEE Research",
      github: "https://github.com/ManishPatil2005/alphapulse-stock-scanner",
      liveDemo: "https://alphapulse-stock-scanner.vercel.app",
      stack: ["Python", "FastAPI", "Pandas", "NumPy", "PyArrow/Parquet", "TradingView Charts", "Docker/K8s"],
      metrics: "<15ms ticker search (5,000+ equities) · ~80% GZip reduction · Black-Scholes Greeks",
      problem: "Retail traders lack explainable, institutional-grade market microstructure diagnostics grounded in Auction Market Theory without black-box buy/sell hype.",
      architecture: `[yfinance / Angel One SmartAPI Live Feeds]
          │
          ▼  (Single-Flight Deduplication + Parquet Cache)
[FastAPI Quantitative Engine (Pandas / NumPy)]
          ├──▶ [AMT Profile: VAH, VAL, VPOC, DDAI, TPAM]
          ├──▶ [Black-Scholes Greeks, Max Pain, PCR, OI Buildup]
          └──▶ [AST Scanner + NLP Parser + Monte Carlo / Walk-Forward]
          │
          ▼
[TradingView Lightweight Charts Terminal + Prometheus]`,
      security: "Single-flight request deduplication, RBAC/multi-tenant auth modules, and deterministic non-advisory guardrails.",
      achievements: [
        "Engineered Auction Market Theory (VAH, VAL, VPOC, DDAI, TPAM) & Black-Scholes Greeks analytics.",
        "Built AST visual scanner, NLP query parser, Monte Carlo simulator, and Walk-Forward backtester.",
        "Achieved <15ms in-memory search across 5,000+ NSE/BSE/US equities with Docker, K8s & Prometheus support."
      ],
      lessons: "Pairing deterministic quantitative metrics with explainable IEEE-style documentation builds far more trust than opaque black-box signals."
    },
    {
      id: "tcs-stock-data",
      title: "TCS Stock Data — Live EDA & ML Forecasting Pipeline",
      image: "assets/projects/tcs-stock-ml.svg",
      categories: ["Data Science & ML", "Research"],
      status: "Unified Mentor Internship · Colab Live",
      github: "https://github.com/ManishPatil2005/tcs-stock-data-live-latest",
      liveDemo: "https://colab.research.google.com/github/ManishPatil2005/tcs-stock-data-live-latest/blob/main/notebooks/03_tcs_stock_one_click_colab.ipynb",
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow LSTM", "Matplotlib/Seaborn", "yfinance"],
      metrics: "3 ML Models (Linear Regression · Random Forest · 2-Layer LSTM) · 80/20 Chronological Split",
      problem: "Financial time-series forecasting often suffers from look-ahead leakage and lacks end-to-end live data ingestion paired with interpretable EDA.",
      architecture: `[Live TCS.NS Feed (yfinance) + Historical CSV]
          │
          ▼
[Pandas / NumPy Feature Engineering]
(Calendar, Lag 1/3/7, MA_7, MA_30, Volatility STD_7/30, Daily Return)
          │
          ├──▶ [Linear Regression (Baseline)]
          ├──▶ [Random Forest Regressor (100 Trees + Feature Importance)]
          └──▶ [2-Layer LSTM (60-Day Rolling Window)]
          │
          ▼
[MAE · RMSE · R² Evaluation + Seaborn EDA & MA Crossover Signals]`,
      security: "Strict 80/20 chronological train/test split prevents look-ahead data leakage; reproducible MIT-licensed pipeline.",
      achievements: [
        "Benchmarked Linear Regression, Random Forest (100 trees), and 2-Layer LSTM on live TCS.NS stock data.",
        "Engineered lag, moving average, rolling volatility, and price-range features with MAE/RMSE/R² metrics.",
        "Packaged modular src/ pipeline with Matplotlib/Seaborn EDA and one-click Google Colab execution."
      ],
      lessons: "Chronological splitting and feature importance inspection are critical to avoid overestimating accuracy on financial time series."
    }
  ],

  experience: [
    {
      period: "Sept 2026 – Oct 2026 · Completed",
      role: "Cyber Security & AWS Cloud Intern",
      org: "EWB Edutech Private Limited",
      desc: "Completed hands-on internship designing and auditing AWS cloud architectures (VPC, IAM least-privilege policies, CloudFormation), hardening Linux instances, and implementing cloud security monitoring."
    },
    {
      period: "Feb 2026 – May 2026 · Completed",
      role: "Cybersecurity Intern",
      org: "SecurWires",
      desc: "Completed internship performing Vulnerability Assessment & Penetration Testing (VAPT), SIEM log correlation, threat hunting, and incident response documentation."
    },
    {
      period: "Apr 2025 – Oct 2025 · Completed (6 Months)",
      role: "Data Analyst / Data Science Intern",
      org: "Unified Mentor",
      desc: "Completed 6-month Data Science & Analytics internship: built Python/Pandas ETL pipelines, Microsoft Excel & Power BI executive dashboards, and Machine Learning forecasting models (Linear Regression, Random Forest, LSTM) on live TCS.NS financial data."
    },
    {
      period: "2025 – 2026",
      role: "Head / Coordinator — Swayambhu Tech Event",
      org: "MGM University, JNEC",
      desc: "Led cross-functional student teams, event operations, speaker coordination, and technical tracks for flagship college tech symposium."
    },
    {
      period: "2024 – 2026",
      role: "Documentation & Management Lead",
      org: "TEDxMGMU & Blackbox AI Mavericks Club",
      desc: "Directed technical documentation, editorial workflows, and operational management for TEDxMGMU (2025–2026) and Blackbox AI Mavericks (2024–2026)."
    },
    {
      period: "2014 – Present",
      role: "Shotokan Karate Black Belt Dan-1 Instructor",
      org: "World Karate Federation (WKF)",
      desc: "Certified Black Belt Dan-1 Instructor; National Championship Gold Medalist (2016) & International Akshay Kumar Championship Bronze Medalist (2014)."
    }
  ],

  achievements: [
    {
      type: "Certification",
      title: "Cisco Introduction to Cybersecurity",
      desc: "Verified foundation in network defense, threat landscapes, cryptography, and cyber operations."
    },
    {
      type: "Workshop & Hands-On Lab",
      title: "IEEE 2-Day Cybersecurity, Forensics & VAPT",
      desc: "Intensive hands-on training in Digital Forensics, Vulnerability Assessment, and Penetration Testing."
    },
    {
      type: "Hackathons (2026)",
      title: "Smart India Hackathon 2026 (SIH26182) & HackNation 2026",
      desc: "National hackathon finalist/contributor tracks focused on cybercrime intelligence (MHA/I4C) and privacy-preserving fintech."
    },
    {
      type: "Conferences (2025)",
      title: "KubeCon India · AWS Summit India · API Conf Pune",
      desc: "Active participant in cloud-native Kubernetes, AWS security, API architecture, and NLPC-2025 (IETE Pune & COEP)."
    },
    {
      type: "National & International Sports",
      title: "Shotokan Karate Gold & Bronze Medalist",
      desc: "Black Belt Dan-1 Instructor; National Gold (2016) & International Akshay Kumar Champ Bronze (2014)."
    }
  ],

  conductedEvents: [
    {
      id: "swayambhu-techfeud",
      badge: "CONDUCTED & LED",
      date: "Feb 27, 2026",
      title: "Tech Feud: Showdown at Swayambhu",
      org: "Blackbox AI Mavericks Club (BAMC) · MGMU JNEC",
      image: "assets/events/swayambhu-techfeud.jpg",
      summary: "Conceptualized and led Swayambhu's flagship technical quiz showdown inside a packed CSE Seminar Hall — coordinating promotions, stage anchoring, rules, live scoring, and ₹5,000 prize distribution.",
      highlights: ["Head / Event Coordinator", "Packed CSE Seminar Hall", "₹5,000 Prize Pool", "Cross-Team Ops"]
    },
    {
      id: "tedx-mgmu",
      badge: "CONDUCTED & MANAGED",
      date: "Jan 3, 2026",
      title: "TEDxMGMU X EMBER 2026",
      org: "TEDxMGMU · Documentation & Management Coordinator",
      image: "assets/events/tedx-mgmu-1.jpg",
      secondaryImage: "assets/events/tedx-mgmu-2.jpg",
      summary: "Directed institutional documentation architecture, faculty/venue clearances, speaker & dignitary desk operations, and real-time event-day coordination across the TEDxMGMU organizing team.",
      highlights: ["Documentation Lead", "Speaker Desk Ops", "Clearances & Assets", "Event-Day Execution"]
    },
    {
      id: "kubecon-india",
      badge: "CONFERENCE ATTENDED",
      date: "Aug 2025 · Hyderabad",
      title: "KubeCon + CloudNativeCon India 2025",
      org: "Cloud Native Computing Foundation (CNCF) · HICC",
      image: "assets/events/kubecon-manish.jpg",
      secondaryImage: "assets/events/kubecon-day1.jpg",
      summary: "Attended technical deep-dives on Linux LSM-BPF kernel security, NVIDIA Cluster API, Zepto IDP, and production Kubernetes — publishing a 16-photo engineering wrap-up on LinkedIn.",
      highlights: ["LSM-BPF Security", "Cloud-Native Infra", "16-Photo Wrap-Up", "Industry Networking"]
    },
    {
      id: "apiconf-pune",
      badge: "CONFERENCE ATTENDED",
      date: "Sep 21, 2025 · Infosys Pune",
      title: "The API Conf Pune 2025",
      org: "Infosys Campus, Hinjewadi · 500+ Engineers",
      image: "assets/events/apiconf-pune.jpg",
      summary: "Explored LLM Jailbreaking defense, API gateway security, and AI agent tooling across sessions led by speakers from Postman, Apify, Civo, Cohesity, and Google.",
      highlights: ["AI Jailbreaking", "500+ Attendees", "API Security", "Postman & Civo Talks"]
    },
    {
      id: "cncf-pune",
      badge: "MEETUP ATTENDED",
      date: "Sep 20, 2025 · Calsoft Pune",
      title: "CNCF Community Meetup Pune",
      org: "Calsoft, Bavdhan · Kubernetes & AI Infra",
      image: "assets/events/cncf-pune.jpg",
      summary: "Engaged with cloud-native architects on Kubernetes Karpenter autoscaling and containerizing Hugging Face AI models with Docker & Kubernetes.",
      highlights: ["Karpenter Autoscaling", "Containerized AI", "Docker & K8s", "Peer Networking"]
    },
    {
      id: "industrial-visit",
      badge: "INDUSTRIAL VISIT",
      date: "Sep 11, 2025 · Chh. Sambhajinagar",
      title: "Endress+Hauser Process Automation Tour",
      org: "Endress+Hauser Group · Data Center & Plant Ops",
      image: "assets/events/industrial-visit.jpg",
      summary: "Inspected on-prem enterprise server racks, structured cabling, and industrial sensor telemetry rigs, and participated on mic during the engineering Q&A.",
      highlights: ["On-Prem Server Racks", "Live Q&A on Mic", "Industrial Telemetry", "Enterprise Infra"]
    }
  ],

  certificates: [
    {
      title: "SecurWires Technologies — Cadet Cybersecurity Intern",
      date: "Feb – May 2026 · Certificate #STSL2026INT250",
      image: "assets/events/securwires-cert.jpg",
      summary: "Completed 3-month Cybersecurity, VAPT, API Security, GRC & AI/ML cohort, building AccessGuard."
    },
    {
      title: "Unified Mentor — 6-Month Data Analyst Intern",
      date: "Apr – Oct 2025 · ISO 9001:2015 Certified",
      image: "assets/events/unified-mentor-real-cert.jpg",
      summary: "Completed 6-month ML forecasting & financial ETL pipeline internship on live TCS.NS stock data."
    },
    {
      title: "COEP Tech & IETE Pune — NLPC-25 National Competition",
      date: "Apr 2025 · COEP Technological University",
      image: "assets/events/nlpc-coep-cert.jpg",
      summary: "Presented Automatic Paper Shredding Machine hardware prototype at National Level Project Competition."
    }
  ]
};
