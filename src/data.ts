import { Service, CaseStudy, InternalProduct, CareerOpportunity, BlogPost } from "./types";

export const AGENCY_STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "15+", label: "Countries Served" },
  { value: "99%", label: "Client Satisfaction" },
  { value: "24/7", label: "Active Support" },
  { value: "5+", label: "Years Experience" }
];

export const SERVICES_DATA: Service[] = [
  {
    id: "web-dev",
    title: "Custom Web Development",
    description: "Lightning-fast, search-engine optimized, interactive web solutions customized for enterprise scale.",
    iconName: "Globe",
    slug: "web-development",
    features: ["Tailwind CSS & React/Next.js architecture", "Headless CMS integration", "Durable edge scaling & SSR support", "SEO schema & web accessibility compliance"],
    pricing: "Starting from $5,000",
    process: ["Requirements Extraction", "Responsive UI Mockups", "Next.js API Integration", "Global Vercel Edge Deployment"],
    techUsed: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"]
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    description: "Stunning iOS and Android native applications engineered with React Native and swift execution.",
    iconName: "Smartphone",
    slug: "mobile-apps",
    features: ["Native feature integrations (Camera, Biometrics)", "Offline-first databases with SQLite Sync", "Push notification engines", "Flawless animations & performance tuning"],
    pricing: "Starting from $8,000",
    process: ["Mobile UX Prototyping", "Cross-Platform React Native development", "App Store & Google Play deployments"],
    techUsed: ["React Native", "Swift", "Kotlin", "SQLite", "Firebase Auth"]
  },
  {
    id: "saas-dev",
    title: "SaaS Development",
    description: "Multitenant microservices-driven products engineered for subscription monetization and scale.",
    iconName: "Layers",
    slug: "saas-development",
    features: ["Stripe or Razorpay subscription integrations", "Granular role-based authorization", "Custom analytical reports dashboards", "Automated customer email templates"],
    pricing: "Starting from $10,000",
    process: ["Product Discovery", "Database & Multitenancy Architecture", "Payment Integrations", "Multi-stage Release Sandbox"],
    techUsed: ["Next.js", "Express", "Stripe", "Prisma ORM", "PostgreSQL", "Docker"]
  },
  {
    id: "ai-auto",
    title: "AI Automation",
    description: "Integration of state-of-the-art LLMs, automated agents, and smart workflows to scale operations.",
    iconName: "Bot",
    slug: "ai-automation",
    features: ["Gemini 3.5 & Claude agent engineering", "RAG (Retrieval Augmented Generation) setups", "Intelligent workflow automation", "OCR & automatic transcript analysis"],
    pricing: "Starting from $6,000",
    process: ["Cognitive Task Auditing", "Agent Workflow Modeling", "LLM Prompt Tuning & Fine-tuning", "Production Model Guardrails"],
    techUsed: ["@google/genai", "Python", "LangChain", "Pinecone", "Node.js"]
  },
  {
    id: "web3-dev",
    title: "Web3 Development",
    description: "Robust smart contracts, secure dApps, and customized tokenomics blueprints for Decentralized Tech.",
    iconName: "Cpu",
    slug: "web3-development",
    features: ["EVM-compatible Solidity smart contracts", "Secure multisig vault architectures", "React dApp integrations (Wagmi, Viem)", "Automated audits & gas optimization checks"],
    pricing: "Starting from $12,000",
    process: ["Tokenomics Design", "Smart Contract Engineering", "Gas Optimization & Testnet Deploy", "Mainnet Launch & Auditing"],
    techUsed: ["Solidity", "Hardhat", "Ethers.js", "React", "IPFS", "Chainlink"]
  },
  {
    id: "trading-bots",
    title: "Trading Bots",
    description: "Algorithmic high-frequency custom order routers integrated with major crypto and stock exchanges.",
    iconName: "TrendingUp",
    slug: "trading-bots",
    features: ["Millisecond execution & websocket triggers", "Custom indicators integration (RSI, EMA, MACD)", "Pre-deployment risk management & backtesting", "Telegram alerting systems"],
    pricing: "Starting from $7,000",
    process: ["Strategy Formulation", "Historical Backtesting Engine", "Live Paper-Trading Sandbox", "Production Deployment with safety valves"],
    techUsed: ["Node.js", "Python", "WebSockets", "Binance API", "InfluxDB", "Docker"]
  },
  {
    id: "tele-mini",
    title: "Telegram Mini Apps",
    description: "Highly viral, lightweight applications running directly inside Telegram utilizing TMAs standard.",
    iconName: "Send",
    slug: "telegram-mini-apps",
    features: ["Telegram WebApp SDK integrations", "Tonkeeper/TON blockchain payment support", "Viral referral and sharing loops", "Immersive animations & lightweight UI"],
    pricing: "Starting from $4,000",
    process: ["Telegram BOT & TMA design", "Interactive interface development", "User authentication via Telegram hash", "Launch & viral marketing review"],
    techUsed: ["React", "Telegram WebApp SDK", "TON Space", "Express", "MongoDB"]
  },
  {
    id: "shopify-dev",
    title: "Shopify Development",
    description: "High-converting head-turning customized headless checkout storefronts engineered for fast loading.",
    iconName: "ShoppingBag",
    slug: "shopify-development",
    features: ["Custom Shopify app & theme creation", "Shopify Hydrogen/NextJS custom storefronts", "Optimized cart & checkouts workflows", "Seamless third-party ERP syncing"],
    pricing: "Starting from $4,500",
    process: ["Design Strategy", "Storefront Architecture", "Custom Checkout Integration", "Performance audits"],
    techUsed: ["Shopify Liquid", "Next.js", "GraphQL", "Tailwind CSS"]
  },
  {
    id: "uiux-design",
    title: "UI/UX Design",
    description: "Futuristic digital identities and clean user interfaces centered around ease of use.",
    iconName: "Palette",
    slug: "uiux-design",
    features: ["Interactive high-fidelity Figma files", "Bespoke design systems & style manuals", "User testing & motion graphic prototypes", "Wireframes and persona mockups"],
    pricing: "Starting from $3,000",
    process: ["User Research", "Wireframing", "Visual System Design", "Interactive Prototypes"],
    techUsed: ["Figma", "Adobe Illustrator", "Spline", "Principle"]
  },
  {
    id: "api-dev",
    title: "API Development",
    description: "Secure, high-throughput backend pipelines engineered for enterprise integration.",
    iconName: "Network",
    slug: "api-development",
    features: ["REST, GraphQL, and gRPC implementations", "Automated OpenAPI / Swagger documentations", "JWT and API key token authorization", "Redis caching & rate limiting setups"],
    pricing: "Starting from $4,000",
    process: ["API Design & Routing Plans", "Microservices architecture", "Security & Pen-testing", "Scalability Optimization"],
    techUsed: ["Node.js", "Express", "PostgreSQL", "Redis", "Docker", "Swagger"]
  },
  {
    id: "crm-sys",
    title: "CRM Systems",
    description: "Bespoke sales accelerators, client databases, and lead converters customized to your sales pipeline.",
    iconName: "Users",
    slug: "crm-systems",
    features: ["Sales funnel trackers & Kanban view boards", "AI-powered email templates generator", "Calendly & Meeting schedulers syncing", "Secure user role hierarchies"],
    pricing: "Starting from $6,500",
    process: ["Sales Pipeline Audit", "Custom Database Mapping", "Integrations", "Staff Onboarding Support"],
    techUsed: ["React", "Express", "Node.js", "PostgreSQL", "Resend Email"]
  },
  {
    id: "erp-sys",
    title: "ERP Systems",
    description: "Unified enterprise management consoles tracking logistics, inventories, payrolls, and operations.",
    iconName: "ShieldAlert",
    slug: "erp-systems",
    features: ["Inventory tracking & barcoding software", "Dynamic billing & tax computations", "Automated employee attendance tracking", "Unified executive statistics dashboard"],
    pricing: "Starting from $15,000",
    process: ["Operations mapping", "Architecture layout", "Custom reports setup", "Data migration from old system"],
    techUsed: ["React", "Go", "PostgreSQL", "AWS S3", "Docker", "Kubernetes"]
  },
  {
    id: "dash-dev",
    title: "Dashboard Development",
    description: "Premium data-dense charts and visual indicators aggregating business vitals in real time.",
    iconName: "LayoutDashboard",
    slug: "dashboard-development",
    features: ["Real-time charts powered by Recharts / D3", "Custom grid layout customization", "Heavy dataset virtualization", "Instant multi-format report exports (PDF, CSV)"],
    pricing: "Starting from $3,500",
    process: ["Metric Strategy", "Visual Grid Design", "Websocket Integration", "Load performance audits"],
    techUsed: ["React", "Recharts", "D3.js", "Tailwind CSS", "WebSockets"]
  }
];

export const INDUSTRIES_DATA = [
  { label: "Real Estate", icon: "Home" },
  { label: "Healthcare", icon: "Activity" },
  { label: "Finance & Fintech", icon: "DollarSign" },
  { label: "Education & EdTech", icon: "BookOpen" },
  { label: "E-commerce", icon: "ShoppingBag" },
  { label: "Logistics & Delivery", icon: "Truck" },
  { label: "Web3 & Crypto", icon: "Bitcoin" },
  { label: "Manufacturing", icon: "Factory" }
];

export const WHY_CHOOSE_US = [
  { icon: "Shield", title: "Senior Engineers Only", desc: "No junior developers on our roster. Your code is designed and built by engineering veterans." },
  { icon: "Zap", title: "Fast 4-6 Wk Delivery", desc: "Our modular blueprints allow us to deliver production-ready MVPs with unmatched velocity." },
  { icon: "Lock", title: "Strict NDA Protection", desc: "Your intellectual property is completely safe with us, backed by mutual NDA protection." },
  { icon: "FileText", title: "Weekly Development Reports", desc: "Stay fully aligned with direct task updates, video walkthroughs, and live staging URLs." },
  { icon: "Layout", title: "Scalable Architecture", desc: "Every system is designed from day one to handle high loads, using serverless and modern databases." },
  { icon: "Repeat", title: "Agile Sprints", desc: "We build in tight loops, allowing you to refine requirements and adapt quickly to feedback." },
  { icon: "Users", title: "Dedicated Specialists", desc: "Receive direct Slack communication with a dedicated project architect and designer." },
  { icon: "DollarSign", title: "Transparent Pricing", desc: "No hidden charges, no surprises. Detailed milestones and straightforward pricing terms." }
];

export const DEV_PROCESS = [
  { step: "01", title: "Discovery", desc: "Extracting core features and mapping the system architecture in a detailed scope document." },
  { step: "02", title: "Planning", desc: "Defining milestones, drafting sprint timelines, and setting up staging server nodes." },
  { step: "03", title: "UI UX Design", desc: "Crafting beautiful high-fidelity interactive wireframes in Figma, themed exactly to your branding." },
  { step: "04", title: "Development", desc: "Writing test-driven scalable code in NextJS/TypeScript, maintaining premium performance." },
  { step: "05", title: "Testing", desc: "Rigorous QA testing: unit testing, integration tests, performance audits, and security vulnerability runs." },
  { step: "06", title: "Deployment", desc: "Launching your app to global edge servers (Vercel, AWS, GCP, Cloud Run) and App stores." },
  { step: "07", title: "Maintenance", desc: "Ongoing 24/7 telemetry monitoring, routine package updates, security patches, and incremental changes." }
];

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: "cs-1",
    client: "ApexTrade Solutions",
    industry: "Finance / Trading Bots",
    problem: "ApexTrade needed to route orders in milliseconds to capture arbitrage opportunities between five regional exchanges.",
    solution: "We engineered a multi-threaded high-frequency order router utilizing custom WebSockets interfaces and InfluxDB for time-series logging.",
    techStack: ["Node.js", "Python", "WebSockets", "InfluxDB", "Docker"],
    timeline: "8 Weeks",
    kpi: "18ms Execution",
    slug: "apextrade-solutions",
    results: ["Reduced latency by 72%", "Over $14M monthly volume routed", "Zero trade execution failures in first year"],
    challenges: "Handling real-time trade updates during extreme market volatility without exhausting socket connections or dropping packages."
  },
  {
    id: "cs-2",
    client: "MedLink Diagnostics",
    industry: "Healthcare / SaaS",
    problem: "MedLink clinics spent too long manually inputting medical diagnostics results and coordinating patient appointments across legacy software.",
    solution: "We engineered a secure, cloud-hosted multitenant diagnostic platform with dynamic drag-and-drop calendars and automatic PDF document generation.",
    techStack: ["React", "Express", "PostgreSQL", "Clerk Auth", "AWS S3"],
    timeline: "10 Weeks",
    kpi: "40% Time Saved",
    slug: "medlink-diagnostics",
    results: ["Connected over 120 regional clinics", "Reduced report generation time to seconds", "Fully HIPAA-compliant encrypted database setup"],
    challenges: "Integrating legacy healthcare files structures while adhering strictly to high-standard diagnostic compliance mandates."
  },
  {
    id: "cs-3",
    client: "DeFiPulse Launchpad",
    industry: "Web3 / Cryptography",
    problem: "DeFiPulse required an incredibly secure, auditable launchpad contract system to host community liquidity raises.",
    solution: "We engineered Solidity smart contracts with state-of-the-art token locks, multi-sig vaults, and a gorgeous glassmorphic React dApp interface.",
    techStack: ["Solidity", "Hardhat", "React", "Ethers.js", "IPFS"],
    timeline: "6 Weeks",
    kpi: "$8.4M Raised Safely",
    slug: "defipulse-launchpad",
    results: ["Zero smart contract exploits", "Over 23,000 active token claims processed", "Audited and passed by CertiK with 98% score"],
    challenges: "Optimizing smart contracts code to lower gas fees by 30% for end-users claiming tokens during high congestion events."
  }
];

export const INTERNAL_PRODUCTS_DATA: InternalProduct[] = [
  {
    id: "p-1",
    name: "AI Content Planner",
    description: "Create caption suggestions, calendar drafts, and auto-schedule multi-channel social media posts instantly.",
    iconName: "Calendar",
    features: ["Gemini-powered caption generator", "Interactive drag-and-drop calendar", "Multi-platform scheduling"],
    link: "explore"
  },
  {
    id: "p-2",
    name: "Invoice Manager",
    description: "Generate compliant, professional PDF invoices with multi-currency options, PDF exports, and taxation calculations.",
    iconName: "FileText",
    features: ["Dynamic PDF invoice downloads", "Taxes & discount calculators", "Multi-currency support"],
    link: "explore"
  },
  {
    id: "p-3",
    name: "Proposal Builder",
    description: "Construct interactive commercial proposals with dynamic legal agreements, e-signature blocks, and custom formatting.",
    iconName: "Briefcase",
    features: ["Interactive templates", "E-signature capture", "Contract exports"],
    link: "explore"
  },
  {
    id: "p-4",
    name: "Receipt Manager",
    description: "Scan expense files, structure transaction items, and generate downloadable receipts instantly.",
    iconName: "Receipt",
    features: ["Optical character reading", "Category tagging", "Tax audits summaries"],
    link: "explore"
  },
  {
    id: "p-5",
    name: "CRM Client Console",
    description: "Manage incoming corporate leads, archive communications records, schedule milestones, and write meeting notes.",
    iconName: "Users",
    features: ["Sales funnel columns view", "Client profile notes", "Task alarms & alerts"],
    link: "explore"
  },
  {
    id: "p-6",
    name: "Employee Portal",
    description: "Log attendance clock-ins, submit official leave requests, access historical payslips, and browse training documents.",
    iconName: "UserCheck",
    features: ["Digital attendance clock", "Automated payslips export", "Leave status tracker"],
    link: "explore"
  },
  {
    id: "p-7",
    name: "Project Kanban Board",
    description: "Track project pipelines using customizable drag boards, task assignees, comments streams, and burndown statistics.",
    iconName: "Layout",
    features: ["Interactive drag and drop cards", "Sprints planning", "Assigned member tags"],
    link: "explore"
  },
  {
    id: "p-8",
    name: "Sprint Time Tracker",
    description: "Record active billing hours, tag individual tasks, generate weekly reports, and monitor project budgets.",
    iconName: "Clock",
    features: ["Interactive stopwatch", "Weekly timesheet PDF exports", "Sprint budget monitors"],
    link: "explore"
  },
  {
    id: "p-9",
    name: "Credential Password Vault",
    description: "Secure, encrypted credential storage for engineering teams, utilizing industry-standard crypto blocks.",
    iconName: "Lock",
    features: ["Zero-knowledge encryption", "API secrets manager", "Shared team vaults"],
    link: "explore"
  },
  {
    id: "p-10",
    name: "Engineering SOPs Portal",
    description: "Centralized hub for standard operating procedures, architectural blueprints, and engineering conventions.",
    iconName: "BookOpen",
    features: ["Fast markdown documentation", "Advanced taxonomy search", "Version auditing logs"],
    link: "explore"
  }
];

export const TESTIMONIALS_DATA = [
  {
    id: "t-1",
    name: "Sarah Jenkins",
    title: "Chief Product Officer",
    company: "ApexTrade Solutions",
    quote: "Ezsites completely transformed our infrastructure. Their senior engineering team understood our latency requirements instantly and delivered a bot routing system that has handled over $14M in transaction volume without a single lag.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "t-2",
    name: "Marcus Thorne",
    title: "Director of Operations",
    company: "MedLink Diagnostics",
    quote: "Building our custom diagnostic SaaS with Ezsites was a masterclass in professional delivery. Their glassmorphic dashboard was not only breathtaking but cut report generation time across our 120 clinics by 40%.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "t-3",
    name: "Elena Rostova",
    title: "Founder",
    company: "DeFiPulse",
    quote: "We were highly concerned about smart contract safety. Ezsites' engineers audited our ideas, wrote optimized gas-saving Solidity contracts, and built a premium platform that helped us raise $8.4M securely. Simply outstanding.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export const BLOG_POSTS_DATA: BlogPost[] = [
  {
    id: "b-1",
    title: "How We Optimized Solana Smart Contracts to Lower Gas Fees by 30%",
    category: "Engineering",
    date: "June 15, 2026",
    readTime: "6 Min Read",
    author: "Alex Rivers, Web3 Tech Lead",
    summary: "A deep dive into assembly-level optimizations, gas audits, and efficient memory layouts for Solana and Ethereum contracts.",
    slug: "optimize-solana-smart-contracts",
    contentMarkdown: "### Introduction\nIn high-frequency decentralized applications, gas fees or compute unit limits are key performance barriers. This article breaks down our engineering guidelines to reclaim efficient processing memory layouts...\n\n### 1. Struct Packing and Bit Alignment\nBy packing variables into contiguous blocks, we can save significant bytes during EVM storage cycles. \n\n### 2. Eliminating Redundant Mappings\nAvoid storing state items that can be computed off-chain..."
  },
  {
    id: "b-2",
    title: "Building Scalable AI Automation Workflows with Gemini 3.5 and Vector Embeddings",
    category: "AI",
    date: "May 28, 2026",
    readTime: "8 Min Read",
    author: "Dr. Liana Chen, Principal AI Architect",
    summary: "How to engineer robust multi-agent systems using Google GenAI SDK, avoiding standard halluncination pitfalls.",
    slug: "scalable-ai-workflows-gemini",
    contentMarkdown: "### Introduction\nIntegrating LLMs into business pipelines requires moving beyond simple playground prompts. At Ezsites, we design robust Retrieval Augmented Generation (RAG) loops...\n\n### 1. Agent Memory & State Preservation\nMulti-step interactions must maintain a strict, sanitised state buffer. Leveraging Gemini 3.5's structured reasoning enables predictable state shifts."
  },
  {
    id: "b-3",
    title: "Why Glassmorphism is the Premium Aesthetic of High-End Enterprise SAAS",
    category: "Design",
    date: "April 10, 2026",
    readTime: "5 Min Read",
    author: "Elena Petrova, Head of UI/UX",
    summary: "An analytical study on color contrast, backdrop blur formulas, and layout rhythm that make modern applications feel luxurious.",
    slug: "why-glassmorphism-is-premium-saas",
    contentMarkdown: "### The Aesthetics of Transparency\nModern design is about layering, depth, and spatial hierarchy. Glassmorphic card states communicate lightweight fluidity, drawing user attention to high-contrast accent buttons."
  }
];

export const CAREERS_DATA: CareerOpportunity[] = [
  {
    id: "c-1",
    title: "Senior Full-Stack Next.js Developer",
    department: "Engineering",
    type: "Full-Time",
    location: "Remote / Dubai",
    experience: "5+ Years",
    description: "We are seeking a senior engineer with deep expertise in Next.js App Router, advanced React hook tuning, and robust Tailwind implementation.",
    requirements: [
      "Extensive experience building multitenant SaaS products.",
      "Expert knowledge of PostgreSQL, Prisma, and database optimization.",
      "Passion for glassmorphic design systems and micro-interactions.",
      "Strong communication skills for direct client architectural consultations."
    ]
  },
  {
    id: "c-2",
    title: "AI & LLM Integration Architect",
    department: "AI & Automation",
    type: "Full-Time",
    location: "Remote / Singapore",
    experience: "4+ Years",
    description: "Help our clients automate complex business tasks by design. You will build intelligent agent swarms, vector-based search RAG networks, and custom pipelines.",
    requirements: [
      "Proven track record with `@google/genai` or other advanced SDKs.",
      "Experience with Python, LangChain, and vector engines (Pinecone, pgvector).",
      "Ability to write rigorous safety, privacy, and hallucination guardrails.",
      "Background in natural language processing and tokenomics of APIs."
    ]
  }
];
