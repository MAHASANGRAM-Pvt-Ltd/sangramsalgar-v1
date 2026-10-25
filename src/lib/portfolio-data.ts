export const PROFILE = {
  name: "Sangram Santosh Salgar",
  shortName: "Sangram",
  roles: [
    "Founder & CEO",
    "Computer Engineer",
    "AI & Technology Innovator",
    "Social Impact Entrepreneur",
  ],
  company: "MAHASANGRAM PRIVATE LIMITED",
  founded: "2019",
  location: "Pune, Maharashtra, India",
  email: "sangramsalgar1409@gmail.com",
  phone: "+91 77568 44169",
  linkedin: "https://www.linkedin.com/in/sangramsalgar",
  headline: "Building Technology That Works for People.",
  sub: "Founder, Computer Engineer & AI Innovator building technology for agriculture, climate resilience, digital governance and social impact.",
} as const;

export const NAV = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "mahasangram", label: "MAHASANGRAM" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "achievements", label: "Achievements" },
  { id: "media", label: "Media" },
  { id: "collaborate", label: "Collaborate" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const METRICS = [
  { value: 2019, suffix: "", label: "Founded MAHASANGRAM", raw: "2019", plain: true },
  { value: 10, suffix: "+", label: "Technology initiatives" },
  { value: 30, suffix: "+", label: "Books co-authored" },
  { value: 500, suffix: "+", label: "Certifications" },
  { value: 15, suffix: "+", label: "National & international competitions" },
  { value: 9.6, suffix: "", label: "Fourth year SGPA", decimals: 1 },
] as const;

export const FOCUS_AREAS = [
  "Artificial Intelligence",
  "Agriculture",
  "Food Security",
  "Climate Resilience",
  "Civic Technology",
  "Digital Governance",
  "IoT",
  "Geospatial Technology",
  "Social Impact",
] as const;

export const TIMELINE = [
  {
    year: "2019",
    title: "Founded MAHASANGRAM PRIVATE LIMITED",
    detail:
      "Started a social-technology venture in Pune to build products at the intersection of engineering and public impact.",
  },
  {
    year: "2021",
    title: "Global Youth Leadership recognition",
    detail: "Global Youth Leadership Award (Global Youth Parliament, Nepal) — also recognised in 2023 and 2024.",
  },
  {
    year: "2024",
    title: "Internship — National Human Rights Commission of India",
    detail:
      "Research on the application of AI in human rights monitoring and documentation; policy analysis and case-study compilation.",
  },
  {
    year: "2024",
    title: "Pune Municipal Corporation",
    detail:
      "Computer Operator supporting civic data management, urban planning visualisation and digital record-keeping.",
  },
  {
    year: "2024",
    title: "UN Volunteers / UNDP",
    detail: "Contributed to UNDP-led community development work aligned with the Sustainable Development Goals.",
  },
  {
    year: "2024",
    title: "IndiaAI publication",
    detail: "Research on AI-powered content moderation for responsible digital ecosystems published by IndiaAI.",
  },
  {
    year: "2024–2025",
    title: "National & international innovation competitions",
    detail:
      "Participation and selections across ISRO, NASA, Supreme Court of India, IIT Madras, BIRAC, Flipkart GRiD, GDG and C4GT programmes.",
  },
  {
    year: "2025",
    title: "MHA National Cybercrime Training Centre — selected",
    detail: "Selected for the national cybercrime training cohort (Ministry of Home Affairs). Programme not attended.",
  },
  {
    year: "2025",
    title: "Sharad Pawar Inspire Fellowship",
    detail: "Agriculture Research Fellow — field research on sustainable agriculture and rural development.",
  },
  {
    year: "2026",
    title: "Completed B.E. Computer Engineering",
    detail: "Smt. Kashibai Navale College of Engineering, Savitribai Phule Pune University — First Class with Distinction.",
  },
  {
    year: "2026",
    title: "Fourth year SGPA — 9.60",
    detail: "Overall CGPA 8.46 / 10.",
  },
] as const;

export type Project = {
  name: string;
  tags: readonly ("AI/ML" | "AgriTech" | "Climate" | "IoT" | "CivicTech" | "Software")[];
  problem: string;
  solution: string;
  tech: readonly string[];
  status: string;
  innovation: string;
  note?: string;
};

export const PROJECTS: readonly Project[] = [
  {
    name: "AgriSmart",
    tags: ["AI/ML", "AgriTech", "IoT"],
    problem:
      "Smallholder farmers lack timely, localised and language-accessible guidance on crops, soil and weather risk.",
    solution:
      "An AI-powered crop advisory ecosystem combining soil health monitoring, weather intelligence, IoT sensing and multilingual farmer support.",
    tech: ["Python", "TensorFlow", "Scikit-Learn", "Google Cloud", "Firebase", "IoT"],
    status: "In development",
    innovation: "Advisory that fuses field sensing with remote sensing and delivers it in the farmer's own language.",
    note: "Selected for BIRAC's National Bio-Entrepreneurship Programme; onboarded to IBM Cloud Startup Programme and Google Cloud for Startups.",
  },
  {
    name: "VetoAI",
    tags: ["AI/ML", "Software"],
    problem: "Policy and governance documents are long, dense and hard to reason about at speed.",
    solution: "An AI assistant concept applying NLP to summarise, compare and surface risk in policy-style documents.",
    tech: ["Python", "NLP", "Transformers"],
    status: "Prototype",
    innovation: "Structured, citation-oriented reading of governance text rather than free-form generation.",
  },
  {
    name: "KSHETRAGYA",
    tags: ["AgriTech", "AI/ML"],
    problem: "Field-level agronomic knowledge is fragmented across formats, languages and regions.",
    solution: "A geospatial and knowledge-driven advisory layer for land, crop and field intelligence.",
    tech: ["Google Earth Engine", "Python", "Remote Sensing"],
    status: "Research prototype",
    innovation: "Earth-observation data translated into plot-level, decision-ready guidance.",
  },
  {
    name: "KLIMET",
    tags: ["Climate", "AI/ML"],
    problem: "Communities have little access to localised climate risk signals they can act on.",
    solution: "A climate intelligence concept turning weather and environmental datasets into local resilience insight.",
    tech: ["Python", "Time-series ML", "Geospatial data"],
    status: "Research prototype",
    innovation: "Climate data framed around community decisions, not dashboards.",
  },
  {
    name: "DRISHTI AI",
    tags: ["AI/ML", "CivicTech"],
    problem: "Visual monitoring in public systems is manual, slow and inconsistent.",
    solution: "A computer-vision system for automated detection and monitoring in civic and safety contexts.",
    tech: ["Computer Vision", "Python", "TensorFlow"],
    status: "Prototype",
    innovation: "Edge-oriented vision pipelines designed for low-bandwidth deployments.",
  },
  {
    name: "AI Content Moderation",
    tags: ["AI/ML", "Software"],
    problem: "Harmful content spreads faster than moderation can respond, especially across Indian languages.",
    solution: "An AI/ML and NLP platform for real-time harmful content detection across multilingual digital ecosystems.",
    tech: ["NLP", "Computer Vision", "ML classifiers", "Python"],
    status: "Research published",
    innovation: "Multilingual-first moderation designed for India's linguistic diversity.",
    note: "Research published by IndiaAI (Government of India), 2024.",
  },
  {
    name: "ASGT",
    tags: ["IoT", "AI/ML", "CivicTech"],
    problem: "Fixed-cycle traffic signals waste time and delay emergency vehicles.",
    solution:
      "Automatic Signal Generation Technology — an AI + IoT adaptive traffic management system with emergency-vehicle priority routing.",
    tech: ["IoT", "Arduino", "Computer Vision", "Python"],
    status: "Prototype",
    innovation: "Signal timing that adapts to live road conditions and priority vehicles.",
  },
  {
    name: "Sanskrit Programming Language",
    tags: ["Software"],
    problem: "Programming remains linguistically distant for many learners in India.",
    solution: "An experimental programming language exploring Sanskrit-derived syntax and grammar-driven parsing.",
    tech: ["Language design", "Parsers", "Python"],
    status: "Experimental",
    innovation: "Uses Sanskrit's formal grammatical structure as a basis for language syntax.",
  },
  {
    name: "FoodBank",
    tags: ["Software", "CivicTech"],
    problem: "Edible surplus food is discarded while nearby communities face shortage.",
    solution:
      "A hyperlocal food redistribution initiative connecting surplus donors with communities in need to reduce waste and improve access.",
    tech: ["Geolocation", "Python", "Firebase"],
    status: "Active initiative",
    innovation: "Matching surplus to need within a hyperlocal radius, in near real time.",
    note: "Recognised at World Food India 2024 (Ministry of Food Processing Industries).",
  },
  {
    name: "SmartVillages",
    tags: ["AgriTech", "Software"],
    problem: "Rural producers and artisans depend on intermediaries to reach markets.",
    solution: "A rural digital commerce platform connecting farmers and artisans directly with wider markets.",
    tech: ["Web platform", "Firebase", "Payments"],
    status: "In development",
    innovation: "Commerce designed around low-connectivity, low-literacy rural realities.",
  },
  {
    name: "BREATHE / AgriPrint",
    tags: ["Climate", "AgriTech"],
    problem: "Grassroots climate action lacks measurement and incentive structures.",
    solution:
      "A community-level natural carbon-dioxide reduction and carbon-credit tracking initiative for grassroots climate resilience.",
    tech: ["Data modelling", "IoT", "Web platform"],
    status: "In development",
    innovation: "Community-scale carbon accounting instead of enterprise-only frameworks.",
  },
];

export const PROJECT_FILTERS = ["All", "AI/ML", "AgriTech", "Climate", "IoT", "CivicTech", "Software"] as const;

export const AGRISMART_FLOW = [
  { label: "Farmer", detail: "Field question, crop, plot and language" },
  { label: "Data layer", detail: "Soil · Weather · Crop · IoT · Remote sensing" },
  { label: "AI/ML analysis", detail: "Models for yield, risk and disease signals" },
  { label: "Crop advisory", detail: "Contextual guidance for the specific plot" },
  { label: "Actionable recommendations", detail: "What to do, when, and why" },
] as const;

export const AGRISMART_FEATURES = [
  "AI crop advisory",
  "Soil analysis",
  "Weather intelligence",
  "IoT monitoring",
  "Crop disease detection",
  "Irrigation recommendations",
  "Multilingual support",
  "Expert consultation",
  "Agricultural marketplace",
] as const;

export const CIVIC_WORK = [
  {
    area: "Digital governance & municipal data",
    detail:
      "Supported civic data management, digital record-keeping and urban planning visualisation at Pune Municipal Corporation.",
  },
  {
    area: "Human rights & AI policy",
    detail:
      "Researched AI applications in human rights monitoring and documentation during an internship with the National Human Rights Commission of India.",
  },
  {
    area: "Community development (UN)",
    detail:
      "Contributed to UNDP-led community development initiatives aligned with the Sustainable Development Goals as a UN Volunteer.",
  },
  {
    area: "National civic campaigns",
    detail:
      "Registered Changemaker and Campus Ambassador with MyGov India, supporting national civic awareness campaigns on campus.",
  },
  {
    area: "Civic technology projects",
    detail:
      "Built civic-tech systems including DRISHTI AI (computer vision for public monitoring), ASGT (adaptive traffic signals with emergency-vehicle priority) and FoodBank (hyperlocal surplus food redistribution, recognised at World Food India 2024).",
  },
] as const;

export const TECH_STACK = [
  { group: "Programming", items: ["Python", "Java", "C++", "SQL", "Kotlin"] },
  { group: "AI / ML", items: ["TensorFlow", "Scikit-Learn", "NLP", "Computer Vision"] },
  { group: "Cloud", items: ["Google Cloud", "IBM Cloud", "AWS", "Firebase"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL"] },
  { group: "Developer Tools", items: ["GitHub", "VS Code", "Jupyter Notebook", "Android Studio"] },
  { group: "Geospatial", items: ["Google Earth Engine", "IIRS / ISRO Remote Sensing Platforms"] },
  { group: "IoT", items: ["Arduino", "Raspberry Pi", "IoT Architecture"] },
] as const;

export const EXPERIENCE = [
  {
    role: "Founder & CEO",
    org: "MAHASANGRAM PRIVATE LIMITED",
    period: "2019 – Present",
    place: "Pune, India",
    points: [
      "Lead strategy, R&D and institutional partnerships across 10+ technology initiatives.",
      "Built AgriSmart, FoodBank, BREATHE (AgriPrint), SmartVillages and an AI content moderation platform.",
      "AgriSmart selected for BIRAC's National Bio-Entrepreneurship Programme; onboarded to IBM Cloud Startup Programme and Google Cloud for Startups.",
    ],
  },
  {
    role: "Intern",
    org: "National Human Rights Commission of India",
    period: "August 2024",
    place: "New Delhi",
    points: [
      "Researched the application of AI in human rights monitoring and documentation.",
      "Contributed to policy analysis and case-study compilation.",
    ],
  },
  {
    role: "Computer Operator",
    org: "Pune Municipal Corporation",
    period: "June – July 2024",
    place: "Pune",
    points: [
      "Supported civic data management and digital record-keeping.",
      "Assisted urban planning visualisation for municipal administration.",
    ],
  },
  {
    role: "UN Volunteer",
    org: "United Nations Volunteers (UNV) / UNDP",
    period: "June 2024",
    place: "Remote",
    points: ["Contributed to UNDP-led community development initiatives aligned with the SDGs."],
  },
  {
    role: "Trainee — Selected",
    org: "National Cybercrime Training Centre, Ministry of Home Affairs",
    period: "February – March 2025",
    place: "Government of India",
    points: ["Selected for the national cybercrime training cohort; programme not attended."],
    flag: "Selected for the national cybercrime training cohort; programme not attended.",
  },
  {
    role: "Agriculture Research Fellow",
    org: "Sharad Pawar Inspire Fellowship",
    period: "December 2025",
    place: "Maharashtra",
    points: ["Field research on sustainable agriculture and rural development practices."],
  },
  {
    role: "International Intern",
    org: "India International Model United Nations (IMUN)",
    period: "January – March 2025",
    place: "Remote",
    points: ["Participated in international diplomacy simulations and multilateral policy dialogues."],
  },
] as const;

export const CIVIC_ORGS = [
  { name: "National Human Rights Commission of India", note: "AI & human rights research internship (2024)" },
  { name: "Ministry of Home Affairs", note: "National Cybercrime Training Centre — selected (2025)" },
  { name: "Pune Municipal Corporation", note: "Civic data management & urban planning (2024)" },
  { name: "UN Volunteers / UNDP", note: "SDG community development contribution (2024)" },
  { name: "MyGov India", note: "Registered Changemaker; national civic campaigns" },
  { name: "IndiaAI", note: "Research published on India's national AI platform (2024)" },
] as const;

export const AWARDS = [
  { title: "The Young Achiever of the Year", year: "2024", org: "Recognition" },
  { title: "Global Youth Leadership Award", year: "2021, 2023, 2024", org: "Global Youth Parliament, Nepal" },
  { title: "International Social Impact Award", year: "2024", org: "Recognition" },
  { title: "World Food India recognition", year: "2024", org: "Ministry of Food Processing Industries" },
  { title: "Scientific & geospatial certifications", year: "2024–2025", org: "IIRS / ISRO" },
] as const;

export const COMPETITIONS = [
  { name: "ISRO Bharatiya Antariksha Hackathon", status: "Participated", year: "2024" },
  { name: "NASA International Space Apps Challenge", status: "Participated", year: "2024" },
  { name: "Supreme Court of India Hackathon", status: "Participated", year: "2024" },
  { name: "Contract Risk Assessment Hackathon — IIT Madras", status: "Participated", year: "2024" },
  { name: "BIRAC National Bio-Entrepreneurship Competition", status: "Selected", year: "2024 & 2025" },
  { name: "Flipkart GRiD 6.0", status: "Participated", year: "2024" },
  { name: "GDG Solution Challenge", status: "Participated", year: "2024 & 2025" },
  { name: "Code for GovTech (C4GT)", status: "Participated", year: "2024" },
  { name: "OGD India Hackathon", status: "Participated", year: "2024" },
] as const;

export const CERTIFICATIONS = [
  { name: "Geodata Processing using Python", org: "IIRS — ISRO" },
  { name: "Remote Sensing of Soils", org: "IIRS — ISRO" },
  { name: "Exploring Earth's Moon through Chandrayaan", org: "IIRS — ISRO" },
  { name: "Integration of EO Data for Geological Applications", org: "IIRS — ISRO" },
  { name: "AI for India 2.0", org: "Guvi (IIT Madras & Google)" },
  { name: "Y Combinator Startup School — Founder Track", org: "Y Combinator, 2025" },
  { name: "Additional AI, Cloud, Cybersecurity & Geospatial certifications", org: "Multiple institutions" },
] as const;

export const COURSEWORK = [
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Data Structures & Algorithms",
  "Blockchain Technology",
  "Cyber Security",
  "High Performance Computing",
  "Business Intelligence",
] as const;

export const LEADERSHIP = [
  "Google Developer Program",
  "Google Cloud Innovator",
  "Google Maps Platform Innovator",
  "MyGov India Campus Ambassador",
  "Tryst IIT Delhi Campus Ambassador",
  "Code for GovTech",
  "Pregrad",
  "OpenAI Developer Forum contributor",
  "IMUN India",
] as const;

export const VISION = [
  { title: "AI for agriculture", detail: "Advisory systems that reach the smallest farms in the right language." },
  { title: "Climate intelligence", detail: "Localised climate risk signals communities can act on." },
  { title: "Rural technology", detail: "Digital infrastructure designed for low-connectivity realities." },
  { title: "Digital governance", detail: "Public systems that are faster, clearer and more accountable." },
  { title: "Responsible AI", detail: "Safety, multilingual fairness and evidence-driven deployment." },
  { title: "Inclusive digital ecosystems", detail: "Access as a design requirement, not an afterthought." },
] as const;

export const COLLABORATE_AREAS = [
  {
    title: "Research partnerships",
    detail: "Joint work on AI for agriculture, climate resilience, multilingual systems and responsible AI.",
  },
  {
    title: "Government & institutions",
    detail: "Advisory and pilots for digital governance, civic technology and public-interest AI deployments.",
  },
  {
    title: "Pilots & field programs",
    detail: "Structured pilots for AgriSmart and climate initiatives with farmer groups, FPOs and NGOs.",
  },
  {
    title: "Student & youth mentorship",
    detail: "Guidance for students entering AI, geospatial technology and social-impact entrepreneurship.",
  },
  {
    title: "Speaking & knowledge sharing",
    detail: "Talks and workshops on applied AI, AgriTech, rural technology and youth-led innovation.",
  },
  {
    title: "Media & press",
    detail: "Interviews and features on technology for development, and the story behind MAHASANGRAM.",
  },
] as const;

export const MEDIA_MENTIONS = [
  {
    outlet: "IndiaAI (Government of India)",
    year: "2024",
    detail: "Research on AI-powered content moderation for responsible digital ecosystems published on India's national AI platform.",
  },
  {
    outlet: "World Food India",
    year: "2024",
    detail: "FoodBank recognised at the national food-processing event hosted by the Ministry of Food Processing Industries.",
  },
  {
    outlet: "Global Youth Parliament, Nepal",
    year: "2021–2024",
    detail: "Global Youth Leadership Award across three editions for youth-led social impact work.",
  },
  {
    outlet: "OpenAI Developer Forum",
    year: "Ongoing",
    detail: "Active contributor to technical discussions in the global AI developer community.",
  },
] as const;

export const FAQ = [
  {
    q: "What is MAHASANGRAM PRIVATE LIMITED?",
    a: "A technology company I founded in 2019, building AI-driven initiatives across agriculture, climate resilience, food systems and digital governance — including AgriSmart, FoodBank and SmartVillages.",
  },
  {
    q: "What is the current status of AgriSmart?",
    a: "AgriSmart is in active development. It has been selected for BIRAC's National Bio-Entrepreneurship Programme and onboarded to the IBM Cloud Startup Programme and Google Cloud for Startups.",
  },
  {
    q: "Are you open to collaborations?",
    a: "Yes — research partnerships, institutional pilots, mentorship and speaking. The fastest way to start is an email with context and a clear ask.",
  },
  {
    q: "Do you work with government and public institutions?",
    a: "Yes. I have worked with the National Human Rights Commission, Pune Municipal Corporation, UN Volunteers/UNDP and national programmes under MyGov and IndiaAI.",
  },
  {
    q: "How should I contact you?",
    a: "Email is best: sangramsalgar1409@gmail.com. LinkedIn works as well for professional introductions.",
  },
] as const;

export const SPEAKING_TOPICS = [
  { title: "AI for agriculture", detail: "Advisory systems, soil and weather intelligence, and multilingual delivery to smallholder farms." },
  { title: "Climate resilience", detail: "Turning environmental datasets into local signals communities can act on." },
  { title: "Responsible AI", detail: "Multilingual fairness, content moderation and evidence-driven deployment." },
  { title: "Digital governance", detail: "Civic data, public-interest technology and faster, clearer public systems." },
  { title: "Youth-led innovation", detail: "Building a technology venture as a student, and the road from idea to pilot." },
] as const;

export const SPEAKING_ENGAGEMENTS = [
  {
    event: "Global Youth Parliament",
    org: "Nepal",
    year: "2021, 2023, 2024",
    format: "Youth leadership forum",
    detail: "Participated across three editions; recognised with the Global Youth Leadership Award for youth-led social impact work.",
  },
  {
    event: "India International Model United Nations (IMUN)",
    org: "International internship programme",
    year: "2025",
    format: "Diplomacy simulation",
    detail: "Took part in international diplomacy simulations and multilateral policy dialogues.",
  },
  {
    event: "World Food India",
    org: "Ministry of Food Processing Industries",
    year: "2024",
    format: "National event",
    detail: "Presented the FoodBank hyperlocal food redistribution initiative, which was recognised at the event.",
  },
  {
    event: "MyGov India — Campus Ambassador",
    org: "Government of India",
    year: "Ongoing",
    format: "Campus outreach",
    detail: "Registered Changemaker and Campus Ambassador supporting national civic campaigns on campus.",
  },
  {
    event: "Tryst, IIT Delhi — Campus Ambassador",
    org: "IIT Delhi",
    year: "Ongoing",
    format: "Campus outreach",
    detail: "Represented the technology festival on campus and supported student outreach.",
  },
] as const;

export const SPEAKING_WRITING = [
  {
    title: "AI-powered content moderation for responsible digital ecosystems",
    outlet: "IndiaAI (Government of India)",
    year: "2024",
    detail: "Research published on India's national AI platform, covering multilingual harmful-content detection.",
  },
  {
    title: "Co-authored books",
    outlet: "Multiple publishers",
    year: "Ongoing",
    detail: "Contributor to 30+ co-authored books.",
  },
  {
    title: "Technical discussions",
    outlet: "OpenAI Developer Forum",
    year: "Ongoing",
    detail: "Active contributor to discussions in the global AI developer community.",
  },
] as const;

// ---------- SEO long-form content (targeted search copy; all claims verified) ----------

export const AGRISMART_SEO = {
  heading: "AI-powered crop advisory for smallholder farmers in India",
  paragraphs: [
    "AgriSmart is an AI-powered crop advisory ecosystem built by MAHASANGRAM PRIVATE LIMITED, a technology venture founded in Pune, India by Sangram Santosh Salgar. It is designed around one problem: smallholder farmers need timely, localised and language-accessible guidance on crops, soil and weather risk — the decisions that decide a season.",
    "The system works in five connected layers. The farmer starts with a field question — their crop, plot and language. A unified data layer combines soil analysis, weather intelligence, crop data, IoT field sensing and remote sensing. AI/ML models then analyse yield potential, risk and crop disease signals, producing a contextual advisory for the specific plot, delivered as actionable recommendations: what to do, when, and why.",
    "AgriSmart brings smart farming and precision agriculture capabilities to plots that enterprise agritech usually skips: AI crop advisory, soil health analysis, weather intelligence, IoT field monitoring, crop disease detection, irrigation recommendations and expert consultation — with multilingual support designed for India's regional languages and an agricultural marketplace connecting farmers to inputs and buyers.",
    "The venture was selected for BIRAC's National Bio-Entrepreneurship Programme and onboarded to the IBM Cloud Startup Programme and Google Cloud for Startups — cloud infrastructure that lets the advisory scale across crops, seasons and regions of India.",
  ],
} as const;

export const CIVIC_SEO = {
  heading: "AI and civic technology for digital governance in India",
  lead: "Technology for the public good is a running thread through Sangram's work — civic technology and AI for digital governance, built and tested inside India's public systems rather than around them.",
  paragraphs: [
    "That conviction comes from hands-on public-sector experience: civic data management, digital record-keeping and urban planning visualisation at Pune Municipal Corporation; research on AI applications in human rights monitoring during an internship with the National Human Rights Commission of India; SDG-aligned community development as a UN Volunteer with UNDP; and national civic awareness campaigns on campus as a registered Changemaker and Campus Ambassador with MyGov India.",
    "This public-system grounding shapes the civic-technology products built at MAHASANGRAM: DRISHTI AI, a computer-vision system for automated detection and monitoring in civic and safety contexts; ASGT (Automatic Signal Generation Technology), an AI and IoT adaptive traffic management system with emergency-vehicle priority routing; and FoodBank, a hyperlocal surplus food redistribution initiative recognised at World Food India 2024 by the Ministry of Food Processing Industries.",
    "The goal is consistent across every civic project: public systems that are faster, clearer and more accountable — AI applied where it changes an actual decision, in the language of the person it serves.",
  ],
} as const;

export const SPEAKING_SEO = {
  heading: "Speaking on AI for agriculture, climate resilience and responsible AI",
  paragraphs: [
    "Sangram Santosh Salgar speaks and writes about AI for agriculture, climate resilience, responsible AI and digital governance in India — always from work actually built and deployed with MAHASANGRAM PRIVATE LIMITED, not slideware.",
    "Talks and workshops draw on deployed systems: AI crop advisory and smart farming for smallholder farms, turning climate and environmental data into local resilience signals communities can act on, multilingual fairness and responsible content moderation for India's linguistic diversity, public-interest technology and civic data, and the road from student idea to national-programme selection.",
    "His research on AI-powered content moderation for responsible digital ecosystems is published on IndiaAI, the Government of India's national AI platform. He contributes to technical discussions in the OpenAI Developer Forum and has contributed to 30+ co-authored books.",
  ],
} as const;

