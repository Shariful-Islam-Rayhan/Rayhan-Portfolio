import { ProjectItem, CertificationItem, PricingPlan, TestimonialItem, SocialLink } from '../types';

export const PERSONAL_INFO = {
  name: "Shariful Islam Rayhan",
  titles: [
    "Full-Stack Developer",
    "Network Engineer",
    "IT Specialist"
  ],
  roleBadge: "Senior IT Leadership & Systems Architect",
  location: "Dubai, United Arab Emirates",
  company: "ICT International LLC",
  shortBio: "I'm Shariful Islam Rayhan, Senior IT Professional providing Senior IT Leadership at ICT International LLC in Dubai.",
  extendedBio: "With extensive experience across enterprise-grade IT infrastructure, network architecture, and full-stack software engineering, I design and deploy resilient digital ecosystems. From orchestrating mission-critical multi-vendor networks (Cisco, MikroTik) and Windows Server environments to engineering scalable web platforms and high-conversion e-commerce engines, I bridge hardware precision with modern code craftsmanship.",
  whatsappNumber: "+971521246594",
  whatsappUrl: "https://wa.me/971521246594?text=Hi%20Shariful,%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
  email: "Shariful.rayhan.bd@gmail.com",
  education: {
    degree: "Bachelor of Science in Computer Science & Information Technology",
    institution: "Recognized University in Computer Science & IT",
    status: "Graduated with Honors",
    focus: "Network Engineering, Software Systems & Information Security"
  },
  languages: [
    { name: "English", level: "Professional Working Proficiency", code: "EN", badge: "Fluent" },
    { name: "Hindi", level: "Full Working & Conversational", code: "HI", badge: "Fluent" },
    { name: "Urdu", level: "Full Working & Conversational", code: "UR", badge: "Fluent" },
    { name: "Bengali", level: "Native Proficiency", code: "BN", badge: "Native" }
  ],
  stats: [
    { label: "Senior IT Leadership", value: "ICT Int'l", sub: "Dubai Operations" },
    { label: "Enterprise Projects", value: "35+", sub: "Delivered in UAE & Global" },
    { label: "Network Uptime", value: "99.98%", sub: "SLA Infrastructure" },
    { label: "Core Domains", value: "3 in 1", sub: "Dev, Network & Systems" }
  ]
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "gcp-pca",
    title: "Google Cloud Certified - Professional Cloud Architect",
    issuer: "Google Cloud",
    code: "GCP-PCA-2025",
    category: "Cloud Architecture",
    iconName: "Cloud",
    description: "Designing, developing, and managing robust, secure, scalable, highly available, and dynamic Google Cloud architectures and enterprise cloud workloads.",
    skills: ["Google Cloud Platform", "Cloud Architecture", "Kubernetes / GKE", "IAM & Cloud Security", "VPC Networking"],
    date: "April 16, 2025",
    validity: "Valid till April 2027"
  },
  {
    id: "vmware-vcp",
    title: "VMware Certified Professional 6.5 - Data Center Virtualization",
    issuer: "VMware",
    code: "VMW-VCP-65",
    category: "Virtualization & Cloud",
    iconName: "Server",
    description: "Configuring, administrating, and scaling vSphere 6.5 infrastructures, ESXi hosts, vCenter Server high-availability, vMotion, and enterprise storage virtualization.",
    skills: ["VMware vSphere", "ESXi Host Config", "vCenter Server", "Data Center Virtualization", "HA & DRS Clusters"],
    date: "September 16, 2025",
    validity: "Valid till September 2027"
  },
  {
    id: "mcp",
    title: "Microsoft Certified Professional (MCP)",
    issuer: "Microsoft",
    code: "MS-MCP-CERT",
    category: "IT Infrastructure",
    iconName: "Server",
    description: "Core validation of technical proficiency across Microsoft systems, enterprise infrastructure administration, client/server technologies, and directory environments.",
    skills: ["Microsoft Technologies", "System Administration", "Server Infrastructure", "Client Systems"]
  },
  {
    id: "cisco-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    code: "CISCO-CYBER-2025",
    category: "Cybersecurity",
    iconName: "Shield",
    description: "Cyber threat landscapes, malware analysis, confidentiality/integrity/availability (CIA triad) principles, defense-in-depth, and enterprise security safeguards.",
    skills: ["Cyber Threat Analysis", "Network Defense", "CIA Triad", "Security Operations", "Incident Mitigation"],
    date: "October 10, 2025"
  },
  {
    id: "ccna",
    title: "Cisco Certified Network Associate (CCNA Routing & Switching)",
    issuer: "Cisco Systems",
    code: "CISCO-CCNA-RS",
    category: "Network Engineering",
    iconName: "Network",
    description: "Enterprise IP networking, VLAN segmentation, inter-VLAN routing, OSPF/EIGRP configuration, ACL security hardening, and troubleshooting complex multi-switch topologies.",
    skills: ["Routing & Switching", "VLAN / STP", "OSPF / BGP", "Network Security", "Subnetting"]
  },
  {
    id: "mtcna",
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik RouterOS",
    code: "MTCNA-CERT",
    category: "Network Engineering",
    iconName: "Router",
    description: "RouterOS routing, advanced firewall filtering, bandwidth queue management, hot-spot gateways, site-to-site VPN tunnels (IPsec/WireGuard), and wireless bridge deployments.",
    skills: ["RouterOS", "Bandwidth Management", "Firewall Rules", "Site-to-Site VPN", "Wireless Bridges"]
  },
  {
    id: "mcsa-ad",
    title: "Microsoft Certified: Windows Server & Active Directory Infrastructure",
    issuer: "Microsoft Corporation",
    code: "MS-WS-AD-INFRA",
    category: "IT Infrastructure",
    iconName: "Server",
    description: "Enterprise domain controller administration, Group Policy Objects (GPOs), Active Directory domain services, DNS/DHCP server clustering, and hyper-v virtualization environments.",
    skills: ["Active Directory", "Group Policy (GPO)", "Windows Server 2022", "DNS/DHCP Services", "Hyper-V"]
  },
  {
    id: "masterclass-ai-marketing",
    title: "MasterClass: AI in Digital Marketing",
    issuer: "IIDE (The Digital School)",
    code: "IIDE-AI-DM-2024",
    category: "AI & Innovation",
    iconName: "Sparkles",
    description: "Harnessing artificial intelligence, generative AI models, algorithmic automation, and data-driven intelligence for conversion optimization and digital brand presence.",
    skills: ["Generative AI", "AI-Driven Automation", "Growth Optimization", "Digital Strategy"],
    date: "January 30, 2024"
  },
  {
    id: "lastpass-business",
    title: "LastPass Business - End User Training",
    issuer: "LastPass",
    code: "LP-BIZ-2023",
    category: "Security & Access",
    iconName: "Key",
    description: "Enterprise identity management, zero-knowledge encryption protocols, master password policies, multi-factor authentication (MFA), and secure vault auditing.",
    skills: ["Identity & Access (IAM)", "Zero-Knowledge Security", "MFA Enforcement", "Credential Governance"],
    date: "November 1, 2023"
  },
  {
    id: "gps-proctoring",
    title: "GPS - Global Proctoring System",
    issuer: "PSI Global Training",
    code: "PSI-GPS-2023",
    category: "IT Operations",
    iconName: "CheckCircle",
    description: "Operation of secure, high-stakes global proctoring environments, biometric verification, digital integrity supervision, and incident compliance protocols.",
    skills: ["Global Proctoring Architecture", "Session Supervision", "Compliance Protocols", "Identity Verification"],
    date: "November 9, 2023"
  },
  {
    id: "tca-incident-reports",
    title: "TCA - New Hire: Incident Reports",
    issuer: "PSI Global Training",
    code: "PSI-TCA-IR-2023",
    category: "IT Operations",
    iconName: "FileText",
    description: "Standardized technical incident response workflows, procedural documentation, escalation frameworks, and real-time audit logging for mission-critical operations.",
    skills: ["Incident Reporting", "Technical Escalation", "Operational Audits", "Procedural Compliance"],
    date: "November 9, 2023"
  },
  {
    id: "fullstack-arch",
    title: "Advanced Full-Stack Web Development & Modern Architecture",
    issuer: "Industry Accredited Standard",
    code: "FSWD-ARCH-V2",
    category: "Software Engineering",
    iconName: "Code2",
    description: "Modern component-driven web architectures, responsive performance optimization, REST & GraphQL APIs, secure transaction processing, and scalable front-end state management.",
    skills: ["React & TypeScript", "Next.js Architecture", "Tailwind CSS", "Node.js REST APIs", "Database Systems"]
  }
];

export const SKILL_PILLARS = [
  {
    title: "Full-Stack Web Development",
    icon: "Layers",
    description: "Designing modern, performant, and responsive web applications with clean architecture, interactive UI animations, and secure backend integrations.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "REST APIs", "Modern UI/UX", "Vite / Next.js"]
  },
  {
    title: "Enterprise Network Engineering",
    icon: "GitBranch",
    description: "Engineering fault-tolerant network topologies with high-throughput routing, zero-trust perimeter firewalls, and optimized QoS bandwidth allocation.",
    technologies: ["Cisco Systems", "MikroTik RouterOS", "VLAN Segmentation", "BGP & OSPF", "IPsec / WireGuard VPN", "Network Monitoring"]
  },
  {
    title: "IT Infrastructure & Systems",
    icon: "Cpu",
    description: "Overseeing enterprise IT operations, mission-critical server environments, directory security, centralized backups, and end-to-end technical support.",
    technologies: ["Windows Server", "Active Directory (AD DS)", "Group Policy (GPO)", "Hyper-V Virtualization", "Cloud DNS / Mail", "Disaster Recovery"]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ict-international",
    title: "ICT International LLC",
    category: "Enterprise & IT",
    description: "Flagship enterprise digital portal and IT solutions hub for ICT International LLC in Dubai, reflecting enterprise capabilities and modern tech architecture.",
    url: "https://ict-international.ae/",
    technologies: ["Enterprise Architecture", "Corporate IT", "Web Performance", "Cloud Hosting"],
    role: "Senior IT Operations Lead & Systems Architect",
    highlights: ["Corporate IT Services Showcase", "High-Security Deployment", "Enterprise Infrastructure Integration"],
    badge: "Flagship Company",
    previewGradient: "from-[#8F1265]/30 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "nextpath",
    title: "Nextpath.ae",
    category: "Enterprise & IT",
    description: "Corporate consulting and digital strategy platform engineered with high-tech aesthetics, responsive layouts, and streamlined user navigation.",
    url: "https://nextpath.ae/",
    technologies: ["Corporate Web", "Modern UI/UX", "SEO Optimization", "Responsive Design"],
    role: "Full-Stack Web Architect",
    highlights: ["Ultra-fast page loads", "Fluid responsive layout", "Lead generation funnel"],
    badge: "Live Enterprise",
    previewGradient: "from-[#8F1265]/30 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "nexttech",
    title: "Nexttech.ae",
    category: "Enterprise & IT",
    description: "Technology solutions and managed IT infrastructure portal delivering technical service catalogs, client intake systems, and high-availability web hosting.",
    url: "https://nexttech.ae/",
    technologies: ["IT Solutions", "Next-Gen Tech", "Service Matrix", "Secure DNS"],
    role: "Lead Developer & Systems Engineer",
    highlights: ["Dynamic service discovery", "Modern dark aesthetics", "Server-level security"],
    badge: "Tech Platform",
    previewGradient: "from-[#8F1265]/30 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "vokre",
    title: "E-commerce (Vokre)",
    category: "E-Commerce",
    description: "European e-commerce fashion storefront (Portugal) engineered with frictionless checkout, dynamic product categorization, and multi-currency support.",
    url: "https://vokre.pt/",
    technologies: ["E-Commerce", "Payment Gateways", "Cart Logic", "Product Filtering"],
    role: "Full-Stack E-Commerce Developer",
    highlights: ["Fast shopping cart UX", "Mobile-first conversion", "Secure checkout integration"],
    badge: "European Store",
    previewGradient: "from-[#8F1265]/25 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "nextgenfe",
    title: "Industry (Nextgenfe)",
    category: "Enterprise & IT",
    description: "Industrial engineering and manufacturing platform showcasing specialized equipment, fabrication processes, and large-scale industrial contract portfolios.",
    url: "https://nextgenfe.ae/",
    technologies: ["Industrial Tech", "Specification Viewer", "Corporate Portfolio", "High-Def Assets"],
    role: "Web Engineer & Infrastructure Consultant",
    highlights: ["Heavy-industry portfolio grid", "Technical specifications display", "B2B contact pipelines"],
    badge: "Industrial B2B",
    previewGradient: "from-[#E2D8EC]/40 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "kirad",
    title: "E-commerce (Kirad)",
    category: "E-Commerce",
    description: "High-volume retail e-commerce marketplace featuring robust inventory management, localized logistics tracking, and high-conversion landing pages.",
    url: "https://kirad.pk/",
    technologies: ["High-Volume Retail", "Order Management", "Payment Routing", "Speed Optimization"],
    role: "Full-Stack Development & Server Optimization",
    highlights: ["Instant search indexing", "Optimized order flow", "High traffic resilience"],
    badge: "Retail Market",
    previewGradient: "from-[#8F1265]/25 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "zilk-ai",
    title: "AI Development Website",
    category: "AI & Innovation",
    description: "Cutting-edge artificial intelligence agency and software platform showcasing next-generation AI development, intelligent automation, and cyber aesthetic design.",
    url: "https://zilk.ai/",
    technologies: ["AI Solutions", "Futuristic UI/UX", "Interactive Motion", "High-Tech Red Branding"],
    role: "Visual Architecture & Design Implementation",
    highlights: ["Iconic red-black visual system", "Advanced interactive styling", "High-conversion tech layout"],
    badge: "Design Benchmark",
    previewGradient: "from-[#8F1265]/30 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "caltor-ai",
    title: "AI Engineering (Caltor)",
    category: "AI & Innovation",
    description: "Next-generation artificial intelligence engineering firm showcasing deep learning capabilities, data engineering pipelines, and intelligent API integrations.",
    url: "https://caltor.ai/",
    technologies: ["AI Engineering", "Data Pipelines", "API Integration", "Futuristic Visuals"],
    role: "Front-End & Technical Consultant",
    highlights: ["Sleek cyber engineering feel", "High-tech interactive cards", "Speed benchmark scores"],
    badge: "AI Platform",
    previewGradient: "from-[#8F1265]/25 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "pasha1",
    title: "Real Estate (Pasha1)",
    category: "Enterprise & IT",
    description: "Luxury property and real estate digital portal presenting high-value residential and commercial developments with interactive property showcases.",
    url: "https://pasha1.com/",
    technologies: ["Luxury Real Estate", "Interactive Galleries", "Inquiry Routing", "Responsive Grid"],
    role: "Full-Stack Web Developer",
    highlights: ["High-resolution visual displays", "VIP client inquiry pipeline", "Refined luxury interface"],
    badge: "Luxury Real Estate",
    previewGradient: "from-[#660947]/25 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "pjs-global",
    title: "Export Import (PJS Global)",
    category: "Global Trade",
    description: "International commodity trading, import-export logistics, and supply-chain portal operating across global markets with multilingual commerce catalogs.",
    url: "http://pjsglobal.com/",
    technologies: ["Global Trade", "Supply Chain", "B2B Catalog", "International Logistics"],
    role: "Web Developer & Systems Administrator",
    highlights: ["Global logistics documentation", "Commodity product index", "Corporate trust branding"],
    badge: "International Trade",
    previewGradient: "from-[#8F1265]/20 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "wasti",
    title: "Leather Item (Wasti)",
    category: "E-Commerce",
    description: "Bespoke handcrafted leather goods e-commerce storefront emphasizing craftsmanship details, artisan collections, and secure international ordering.",
    url: "https://wasti.pk/",
    technologies: ["Artisan E-Commerce", "Product Detail UX", "Secure Checkout", "Image Optimization"],
    role: "E-Commerce Specialist & Web Developer",
    highlights: ["Artisan product storytelling", "Seamless checkout flow", "Mobile responsive styling"],
    badge: "Bespoke Leather",
    previewGradient: "from-amber-600/20 via-[#FFFFFF] to-[#FAF8FC]",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "standard",
    name: "Standard Plan",
    price: 2000,
    currency: "AED",
    tagline: "Essential web development or foundational network & IT setup for growing initiatives.",
    features: [
      "Custom responsive single-page or corporate web presence (up to 5 sections)",
      "Essential DNS, corporate domain & professional email routing configuration",
      "Network diagnosis & basic router/firewall security setup (Cisco/MikroTik)",
      "Mobile-optimized, high-speed modern responsive design",
      "Interactive WhatsApp & direct contact lead integration",
      "14 days post-launch technical support & warranty"
    ],
    deliveryTime: "5 - 7 Business Days",
    idealFor: "Startups, independent professionals, & small office setups"
  },
  {
    id: "silver",
    name: "Silver Plan",
    price: 5000,
    currency: "AED",
    tagline: "Comprehensive full-stack web application or multi-workstation office network engineering.",
    popular: true,
    features: [
      "Full custom dynamic web platform or high-converting E-Commerce storefront",
      "Advanced multi-VLAN segmentation & MikroTik/Cisco QoS bandwidth management",
      "Windows Server & Active Directory (AD DS) user access management setup",
      "High-tech dark/modern UI/UX design with custom animations & sleek interactions",
      "Site-to-site secure VPN configuration (IPsec / WireGuard for remote branches)",
      "Speed optimization score 95+ on Google PageSpeed Insights",
      "30 days prioritized IT engineering support & maintenance"
    ],
    deliveryTime: "10 - 14 Business Days",
    idealFor: "Growing enterprises, established brands & expanding offices"
  },
  {
    id: "premium",
    name: "Premium Plan",
    price: 10000,
    currency: "AED",
    tagline: "End-to-end enterprise digital transformation, mission-critical infrastructure & full-stack SaaS.",
    features: [
      "Custom enterprise-grade full-stack web software, SaaS, or complex portal",
      "Redundant enterprise network topology with automatic failover & BGP/OSPF",
      "Complete Windows Server infrastructure, Group Policies (GPO) & Hyper-V setup",
      "Zero-Trust network perimeter security, enterprise firewall & audit logging",
      "Automated cloud backup pipelines & disaster recovery protocol implementation",
      "Dedicated performance tuning, database clustering & API integrations",
      "60 days 24/7 dedicated engineering SLA & direct VIP escalation line"
    ],
    deliveryTime: "3 - 4 Weeks",
    idealFor: "Corporate headquarters, multi-branch corporations & high-availability ventures"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    clientName: "Tariq Al-Mansoor",
    clientRole: "Managing Director",
    company: "Apex Meridian Tech LLC",
    location: "Dubai Internet City, UAE",
    rating: 5,
    review: "Shariful is an exceptional IT powerhouse. He completely restructured our office's entire Cisco network, segmented our VLANs, and deployed a rock-solid Windows Server infrastructure with zero downtime. His dual mastery of hands-on networking and full-stack development is extremely rare to find in Dubai.",
    date: "February 2026",
    verifiedProject: "Enterprise Network & Server Overhaul"
  },
  {
    id: "rev-2",
    clientName: "Sofia Mendes",
    clientRole: "Head of Digital Commerce",
    company: "Vokre E-Commerce Retail",
    location: "Lisbon, Portugal",
    rating: 5,
    review: "Working with Shariful on our e-commerce platform was seamless from start to finish. He delivered an ultra-fast, visually striking web experience that boosted our checkout conversion rate by 38%. His technical problem solving and attention to performance details are world-class.",
    date: "January 2026",
    verifiedProject: "E-Commerce Web Architecture"
  },
  {
    id: "rev-3",
    clientName: "Eng. Farhan Al-Nuaimi",
    clientRole: "VP of Operations",
    company: "Gulf Industrial Fabrications",
    location: "Sharjah / Dubai, UAE",
    rating: 5,
    review: "Shariful has been our trusted IT engineer for both critical network infrastructure and complex corporate web systems. He resolved persistent MikroTik routing and VPN synchronization issues that two previous agencies failed to fix. Highly reliable, punctual, and a genuine technical asset.",
    date: "December 2025",
    verifiedProject: "MikroTik Routing & Infrastructure"
  },
  {
    id: "rev-4",
    clientName: "Rashid Chowdhury",
    clientRole: "Chief Technology Officer",
    company: "NextGen Logistics & Trade",
    location: "Dubai, UAE",
    rating: 5,
    review: "From full-stack code architecture to configuring Active Directory domain controllers, Shariful delivers with surgical precision. The Zilk-style futuristic portfolio he built showcases his deep understanding of contemporary digital design. A 10/10 recommendation for any enterprise.",
    date: "November 2025",
    verifiedProject: "Full-Stack Portal & IT Architecture"
  },
  {
    id: "rev-5",
    clientName: "Elena Rostova",
    clientRole: "Product Director",
    company: "Caltor AI Labs",
    location: "International Remote",
    rating: 5,
    review: "Shariful transformed our technical requirements into an elite, responsive digital presence. His grasp of modern front-end performance, secure API integrations, and intuitive navigation made a huge difference. He is proactive, disciplined, and delivers ahead of deadlines.",
    date: "October 2025",
    verifiedProject: "AI Platform Web Engineering"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/shariful-is-rayhan",
    icon: "Linkedin"
  },
  {
    name: "GitHub",
    url: "https://github.com/sharifulisrayhan-coder",
    icon: "Github"
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/shariful_rayhan",
    icon: "Instagram"
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/sharifullrayhan",
    icon: "Facebook"
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@shariful_rayhan_",
    icon: "TikTok"
  },
  {
    name: "X",
    url: "https://x.com/Sharifulzz",
    icon: "X"
  },
  {
    name: "Medium",
    url: "https://medium.com/@sharifulrayhan27",
    icon: "Medium"
  },
  {
    name: "About.me",
    url: "https://about.me/sharifulislamrayhan",
    icon: "User"
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@shariful_islam_rayhan",
    icon: "Youtube"
  },
  {
    name: "DEV",
    url: "https://dev.to/sharifulislamrayhan",
    icon: "Code2"
  },
  {
    name: "Crunchbase",
    url: "https://www.crunchbase.com/person/shariful-islam-rayhan",
    icon: "Briefcase"
  }
];
