export const stats = [
  { value: "8+", labelKey: "yearsExp" },
  { value: "50+", labelKey: "systems" },
  { value: "5+", labelKey: "aiSystems" },
  { value: "4", labelKey: "products" },
  { value: "20%", labelKey: "awsReduction" },
  { value: "6", labelKey: "mlModels" },
];

export const services = [
  {
    key: "ai",
    tags: ["LangGraph", "LangChain", "OpenAI", "RAG", "CopilotKit", "AI Agents"],
    icon: "neurology",
    featured: true,
  },
  {
    key: "architecture",
    tags: ["DDD", "Microservices", "AWS", "Event-Driven"],
    icon: "account_tree",
  },
  {
    key: "product",
    tags: ["Discovery", "Growth", "NestJS", "React", "Next.js"],
    icon: "deployed_code",
  },
  {
    key: "integration",
    tags: ["MQTT", "IoT", "SFTP", "Data Pipelines"],
    icon: "hub",
  },
  {
    key: "cto",
    tags: ["Leadership", "Mentoring", "Process", "Roadmap"],
    icon: "shield_person",
  },
];

export const caseStudies = [
  {
    key: "pocketbooks",
    company: "PocketBooks",
    year: "2025 →",
    metrics: [
      { value: "2.5x", labelKey: "habitReaders" },
      { value: "18% → 30%", labelKey: "firstDay" },
      { value: "2.1x", labelKey: "weeklyReaders" },
    ],
    tags: ["Product Discovery", "Retention", "PostHog", "NestJS", "React Native", "LangGraph"],
    image: "/pocketbooks.jpg",
  },
  {
    key: "cxmapper",
    company: "CxMapper",
    year: "2024–2025",
    metrics: [
      { value: "30+", labelKey: "workflowNodes" },
      { value: "2", labelKey: "enterpriseClients" },
      { value: "40M+", labelKey: "msgsMonth" },
    ],
    tags: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "AWS SES", "WhatsApp", "OpenTelemetry"],
    image: "/cxmapper.jpeg",
  },
  {
    key: "resilion",
    company: "Resilion",
    year: "2025 →",
    metrics: [
      { value: "5", labelKey: "systemsBuilt" },
      { value: "15+", labelKey: "aiTools" },
      { value: "6", labelKey: "mlModels" },
    ],
    tags: ["Hono", "Next.js 15", "LangGraph", "CopilotKit", "TimescaleDB", "MQTT"],
    image: "/resilion.png",
  },
  {
    key: "zurichRetroactive",
    company: "Zurich Santander",
    year: "2024",
    metrics: [
      { value: "6x", labelKey: "faster" },
      { value: "80%", labelKey: "automation" },
      { value: "~€2M", labelKey: "annualSavings" },
    ],
    tags: ["Pipeline Parallelization", "Infrastructure Tuning", "Business Analysis"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAWY_x0qXruoRuGTNDVvqvZx_RpGbwPXefGv9J6UC3VVXJCoefinns8ZodV4iC10DpL7th9NLVzHdyfatXr6ZXB2M7zHOelyBCyPCpAG8KiL6HzList-ysmyUnzDbt5IyKRQtOJoxzrw9T69b8UgKEEs8SNOdMg-WdiWR9jRMsVjr7--iIPXF32UrLAalXw_grgTRnu-7gdrJbZpD8uccayBomwP3L0DCp1J0iP1YdXUjgOFlg9zs763suvIm2vjxmUf-LPxAuIQ",
  },
  {
    key: "zurichAppView",
    company: "Zurich Santander",
    year: "2024–2025",
    metrics: [
      { value: "8", labelKey: "adrs" },
      { value: "82", labelKey: "businessRules" },
      { value: "8", labelKey: "boundedContexts" },
    ],
    tags: ["DDD", "Strangler Fig", "Spring", "Alfresco ECM", "Pega BPM", "Resilience4j", "Azure"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRp7ppFPve3advuRwZm1CnaPXWOWW2nOtq-qsO4evRR5t3SWwcHgNi0PC-N1hpz8vDIwcDlHDr3O_ZIp9SZB6nR47y25yYbS2raGb6ibFtWYhyMTDSxMpzT8dizMMHFpccZsikoGAbmiri7u0-W0VF3hG76qbjliULuZPbySZ24lu4evDKv31Z9vxsrFfEtn0Om1aBYrLYCQmcn65tAATDyjnrSQGn-fyFKMKPkpDB2ADrqj3K4W5YRLsUsaJG9vWm-kt2ABxUSw",
  },
  {
    key: "solcopernico",
    company: "SOL Copérnico",
    year: "2021–2024",
    metrics: [
      { value: "60%", labelKey: "manualReduction" },
      { value: "20%", labelKey: "awsCostReduction" },
      { value: "5+", labelKey: "systemsDelivered" },
    ],
    tags: ["NestJS", "Next.js", "React Native", "AWS Fargate", "SAP", "Salesforce"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAWY_x0qXruoRuGTNDVvqvZx_RpGbwPXefGv9J6UC3VVXJCoefinns8ZodV4iC10DpL7th9NLVzHdyfatXr6ZXB2M7zHOelyBCyPCpAG8KiL6HzList-ysmyUnzDbt5IyKRQtOJoxzrw9T69b8UgKEEs8SNOdMg-WdiWR9jRMsVjr7--iIPXF32UrLAalXw_grgTRnu-7gdrJbZpD8uccayBomwP3L0DCp1J0iP1YdXUjgOFlg9zs763suvIm2vjxmUf-LPxAuIQ",
  },
  {
    key: "quadroo",
    company: "Quadroo",
    year: "2020–2021",
    metrics: [
      { value: "E2E", labelKey: "fullProduct" },
      { value: "3+", labelKey: "integrations" },
      { value: "AWS", labelKey: "infrastructure" },
    ],
    tags: ["Node.js", "React", "PostgreSQL", "AWS", "Payment Gateway", "Correios API"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRp7ppFPve3advuRwZm1CnaPXWOWW2nOtq-qsO4evRR5t3SWwcHgNi0PC-N1hpz8vDIwcDlHDr3O_ZIp9SZB6nR47y25yYbS2raGb6ibFtWYhyMTDSxMpzT8dizMMHFpccZsikoGAbmiri7u0-W0VF3hG76qbjliULuZPbySZ24lu4evDKv31Z9vxsrFfEtn0Om1aBYrLYCQmcn65tAATDyjnrSQGn-fyFKMKPkpDB2ADrqj3K4W5YRLsUsaJG9vWm-kt2ABxUSw",
  },
];

export const products = [
  {
    key: "gamelings",
    name: "Gamelings",
    url: "https://gamelings.app/",
  },
  {
    key: "jorge",
    name: "Jorge",
    url: "https://www.jorge.rocks/",
  },
  {
    key: "pocketbooks",
    name: "PocketBooks",
    url: "https://pocketbooks.io/",
  },
  {
    key: "cronock",
    name: "Cronock",
    url: "https://cronock.com/",
  },
  {
    key: "claudia",
    name: "ClaudIA",
    url: "https://github.com/jonatasfernandespimenta/ClaudIA",
  },
  {
    key: "cmdmmo",
    name: "CmdMMO",
    url: "https://github.com/jonatasfernandespimenta/CmdMMO",
  },
  {
    key: "glyphengine",
    name: "GlyphEngine",
    url: "https://github.com/jonatasfernandespimenta/GlyphEngine",
  },
];

export const socialLinks = {
  github: "https://github.com/jonatasfernandespimenta",
  linkedin: "https://www.linkedin.com/in/j%C3%B4natas-fernandes-pimenta-67069b199/",
  medium: "https://medium.com/@jonatasfernandespimenta",
};
