import type { PortfolioData } from "../types/portfolio";

export const portfolioData: PortfolioData = {
  name: "Keerthana Shivakumar",
  initials: "KS",
  location: "Bengaluru, India",
  currentContext:
    "Software Engineer I at JPMorgan Chase · M.S. CS @ Georgia Tech (Incoming Aug. 2026)",
  positioningLine:
    "Software Engineering (SDE 2) · AI Engineering · Platform Engineering",
  summary:
    "Software Engineer building distributed Java/Spring Boot and Kafka services, applied AI workflows (hybrid RAG, RL evaluation benchmarks, Vertex AI / OpenAI pipelines), and multi-environment Kubernetes and CI/test platform tooling.",
  links: {
    email: "shivakumarkeerthana@gmail.com",
    github: "https://github.com/KeerthanaShivakumar",
    githubHandle: "KeerthanaShivakumar",
    linkedin: "https://www.linkedin.com/in/keerthana-shivakumar/",
    linkedinHandle: "keerthana-shivakumar",
    medium: "https://medium.com/@shivakumarkeerthana",
    resumePdfPath: "/resume.pdf",
    resumeWebPath: "/resume",
  },
  nav: [
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "writing", label: "Writing", href: "#writing" },
    { id: "education", label: "Education", href: "#education" },
  ],
  labels: {
    allRoles: "All Roles",
    filterLabel: "Focus view by role track",
    filterHint:
      "Prioritizes relevant bullets, projects, and skills without hiding core history.",
    resumeCta: "Resume",
    resumePrintView: "Print View",
    copyEmail: "Copy email",
    copiedEmail: "Copied",
    backToPortfolio: "Back to Portfolio",
    printResume: "Print / Save PDF",
    resumeBannerNote:
      "Web & print-ready view generated directly from src/data/portfolio.ts. Upload public/resume.pdf anytime to serve a static PDF at /resume.pdf.",
    moreOnMedium: "More articles on Medium",
    showAllProjects: "Show all 4 projects",
    clearFilter: "Reset to All Roles",
    certificationsTitle: "Certification",
    footerNote: "Keerthana Shivakumar · Bengaluru, India",
  },
  sections: {
    pillars: {
      eyebrow: "Role Tracks",
      title: "Three complementary engineering lenses",
      description:
        "Select a track to focus experience bullets, project specs, writing, and skills for a specific hiring loop.",
    },
    experience: {
      eyebrow: "Experience",
      title: "JPMorgan Chase",
      description:
        "Production engineering across clearing & payments services, multi-environment release platforms, and developer productivity.",
    },
    projects: {
      eyebrow: "Selected Projects",
      title: "Applied AI pipelines & evaluation systems",
      description:
        "End-to-end systems spanning agentic workflows, RL benchmarks, hybrid RAG retrieval, and multi-stage document validation.",
    },
    skills: {
      eyebrow: "Technical Skills",
      title: "Languages, systems, AI & platform stack",
    },
    writing: {
      eyebrow: "Writing & Publications",
      title: "Technical essays & peer-reviewed papers",
    },
    education: {
      eyebrow: "Education & Certification",
      title: "Academic foundation",
    },
  },
  tracks: [
    {
      id: "swe",
      label: "Software Engineering (SDE 2)",
      shortLabel: "SWE",
      headline: "Distributed Microservices & Backend Delivery",
      summary:
        "Java/Spring Boot REST APIs, Kafka-backed services, state-transition workflow modernization, testing, and root-cause debugging.",
      focusAreas: [
        "Distributed microservices & REST APIs",
        "Flowable BPMN to in-house workflows",
        "Testing, debugging & high-coverage delivery",
      ],
      proofMetric: "85% Sales & Trading OMS test coverage",
    },
    {
      id: "ai",
      label: "AI Engineering",
      shortLabel: "AI",
      headline: "Agentic Workflows, Hybrid RAG & RL Benchmarks",
      summary:
        "Hybrid retrieval (FAISS + TF-IDF), RL environments with structured outputs, and production-style Vertex AI / OpenAI pipelines.",
      focusAreas: [
        "Hybrid RAG (FAISS + TF-IDF)",
        "OpenEnv RL environments & rewards",
        "Vertex AI & OpenAI API pipelines",
      ],
      proofMetric: "5th / 200+ teams · 56 unit tests in RL env",
    },
    {
      id: "platform",
      label: "Platform Engineering",
      shortLabel: "Platform",
      headline: "Multi-Env Reliability, CI/CD & Observability",
      summary:
        "Kubernetes config diffing across 10–12 environments, isolated Kafka test topologies, Gradle parallelization, Grafana & Playwright.",
      focusAreas: [
        "Kubernetes config comparison (10–12 envs)",
        "Isolated Kafka test topologies",
        "Gradle parallelization, Grafana & Playwright",
      ],
      proofMetric: "4–5 hrs → 15 min (+15-min validation)",
    },
  ],
  experience: [
    {
      id: "jpmc-swe-1",
      role: "Software Engineer I",
      company: "JPMorgan Chase",
      period: "Jul. 2024 – Present",
      location: "Bengaluru, India",
      bullets: [
        {
          id: "k8s-comparator",
          text: "Built AI-assisted Kubernetes configuration comparator across 10–12 environments (5–6 test, 2–3 dev, 2–3 prod), cutting comparison and evaluation from 4–5 hours to 15 minutes (+15-minute validation).",
          highlight: "4–5 hrs → 15 min across 10–12 envs",
          tracks: ["platform", "ai"],
        },
        {
          id: "kafka-isolation",
          text: "Provisioned isolated Kafka test environment with shared topics and independent consumer groups so 2–3 initiative teams run parallel test cycles (including clearing scenarios) without interference.",
          highlight: "2–3 teams running parallel test cycles",
          tracks: ["platform", "swe"],
        },
        {
          id: "bpmn-modernization",
          text: "Modernized legacy Flowable BPMN orchestration with in-house state-transition workflows.",
          highlight: "Flowable BPMN modernization",
          tracks: ["swe"],
        },
        {
          id: "gradle-observability",
          text: "Improved 100+ integration-test suites via Gradle parallelization and dependency isolation; supported monthly releases with Playwright, simulator validation, and Grafana observability.",
          highlight: "100+ integration-test suites",
          tracks: ["platform", "swe"],
        },
      ],
    },
    {
      id: "jpmc-intern",
      role: "Software Engineer Intern",
      company: "JPMorgan Chase",
      period: "Jun.–Jul. 2023; Jan.–Jun. 2024",
      location: "Bengaluru, India",
      bullets: [
        {
          id: "jira-oms",
          text: "Built Spring Boot REST APIs automating Jira release workflows; raised Sales & Trading OMS test coverage to 85%.",
          highlight: "85% test coverage",
          tracks: ["swe", "platform"],
        },
        {
          id: "scala-logs",
          text: "Used Scala log analysis to investigate bottlenecks and diagnose issues.",
          tracks: ["swe"],
        },
      ],
    },
  ],
  projects: [
    {
      id: "pm-ai",
      title: "PM.ai",
      subtitle: "Multi-stage agentic product management pipeline",
      summary:
        "Turns raw feedback and interviews into prioritized features, specs, acceptance criteria, wireframes, and Codex kickoffs; Dockerized on Hugging Face Spaces.",
      stack: ["Node.js", "JavaScript", "OpenAI API", "Codex CLI", "Docker"],
      highlights: [
        "Ingests feedback and interviews through multi-stage structured outputs",
        "Dockerized deployment hosted on Hugging Face Spaces",
      ],
      tracks: ["ai", "swe", "platform"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/KeerthanaShivakumar/pm-ai",
        },
        {
          label: "Live Demo",
          href: "https://huggingface.co/spaces/keerthanas1011/pm-ai",
        },
        {
          label: "Write-up",
          href: "https://ai.plainenglish.io/we-built-a-cursor-for-product-managers-in-a-hackathon-and-it-actually-works-beb4cd6fd6b5",
        },
      ],
    },
    {
      id: "api-contract-debugger",
      title: "API Contract Debugger RL Benchmark",
      subtitle: "OpenEnv × Meta Hackathon",
      summary:
        "RL environment for debugging broken OpenAPI specs via field-level actions, severity-weighted rewards, 3 difficulty tiers, 56 unit tests, and an inspection dashboard.",
      stack: ["Python", "FastAPI", "OpenEnv", "Pydantic", "Next.js"],
      highlights: [
        "3 difficulty tiers with severity-weighted field-level rewards",
        "Backed by 56 unit tests and a Next.js inspection dashboard",
      ],
      tracks: ["ai", "swe"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/KeerthanaShivakumar/api-contract-debugger-env",
        },
        {
          label: "Live Demo",
          href: "https://huggingface.co/spaces/keerthanas1011/api-contract-debugger",
        },
        {
          label: "Write-up",
          href: "https://pub.towardsai.net/i-built-an-rl-benchmark-for-api-contract-debugging-in-one-friday-evening-7770401d3a7b",
        },
      ],
    },
    {
      id: "payments-support-assistant",
      title: "Payments Support Assistant",
      subtitle: "Ranked 5th / 200+ teams · JPMorgan Chase firm-wide hackathon",
      summary:
        "Internal RAG assistant over docs, incidents, Jira tickets, runbooks, and support emails; ranked 5th / 200+ teams in a JPMorgan Chase firm-wide hackathon.",
      stack: ["Python", "RAG", "FAISS", "TF-IDF", "LLMs"],
      highlights: [
        "Hybrid retrieval combining FAISS vector search and TF-IDF",
        "Grounded over docs, incidents, Jira tickets, runbooks, and support emails",
      ],
      tracks: ["ai", "platform"],
      scopeBadge: "Internal · JPMorgan Chase",
      links: [],
    },
    {
      id: "ai-doc-discrepancy",
      title: "AI Document Discrepancy Detection",
      subtitle: "Corporate banking document validation",
      summary:
        "Multi-stage validation combining entity extraction, semantic comparison, and rule-based verification for corporate banking documents.",
      stack: ["GCP", "Vertex AI", "LLMs", "RAG"],
      highlights: [
        "Entity extraction paired with semantic comparison",
        "Rule-based verification stage for corporate banking checks",
      ],
      tracks: ["ai", "swe"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/KeerthanaShivakumar/CVM-03-Agent",
        },
      ],
    },
  ],
  skills: [
    {
      id: "languages",
      label: "Languages",
      items: [
        { name: "Python", tracks: ["ai", "swe", "platform"] },
        { name: "Java", tracks: ["swe"] },
        { name: "JavaScript", tracks: ["swe", "ai"] },
        { name: "SQL", tracks: ["swe", "platform"] },
      ],
    },
    {
      id: "backend-distributed",
      label: "Backend & Distributed Systems",
      items: [
        { name: "Spring Boot", tracks: ["swe"] },
        { name: "REST APIs", tracks: ["swe"] },
        { name: "Microservices", tracks: ["swe", "platform"] },
        { name: "Distributed Systems", tracks: ["swe", "platform"] },
        { name: "Kafka", tracks: ["swe", "platform"] },
        { name: "MySQL", tracks: ["swe"] },
        { name: "Testing", tracks: ["swe", "platform"] },
        { name: "Debugging", tracks: ["swe", "platform"] },
      ],
    },
    {
      id: "ai-retrieval",
      label: "AI & Retrieval Systems",
      items: [
        { name: "LLMs", tracks: ["ai"] },
        { name: "RAG", tracks: ["ai"] },
        { name: "Embeddings", tracks: ["ai"] },
        { name: "FAISS", tracks: ["ai"] },
        { name: "TF-IDF", tracks: ["ai"] },
        { name: "Prompt Engineering", tracks: ["ai"] },
        { name: "Structured Outputs", tracks: ["ai", "swe"] },
      ],
    },
    {
      id: "cloud-platform",
      label: "Cloud, Platform & Observability",
      items: [
        { name: "Kubernetes", tracks: ["platform"] },
        { name: "Docker", tracks: ["platform", "ai"] },
        { name: "GCP", tracks: ["platform", "ai"] },
        { name: "AWS", tracks: ["platform"] },
        { name: "Gradle", tracks: ["platform", "swe"] },
        { name: "Grafana", tracks: ["platform"] },
        { name: "Playwright", tracks: ["platform", "swe"] },
        { name: "Git", tracks: ["swe", "platform"] },
      ],
    },
  ],
  writing: [
    {
      id: "towards-ai-rl-benchmark",
      title:
        "I Built an RL Benchmark for API Contract Debugging in One Friday Evening",
      venue: "Towards AI",
      kind: "Technical Article",
      href: "https://pub.towardsai.net/i-built-an-rl-benchmark-for-api-contract-debugging-in-one-friday-evening-7770401d3a7b",
      tracks: ["ai", "swe"],
    },
    {
      id: "plain-english-pm-ai",
      title:
        "We Built a Cursor for Product Managers in a Hackathon and It Actually Works",
      venue: "Plain English AI",
      kind: "Technical Article",
      href: "https://ai.plainenglish.io/we-built-a-cursor-for-product-managers-in-a-hackathon-and-it-actually-works-beb4cd6fd6b5",
      tracks: ["ai"],
    },
    {
      id: "acm-ismsi-dehazing",
      title:
        "Enhancing Multispectral Vision: A GAN-Based Dehazing Framework for Improved Image Clarity",
      venue: "ACM · ISMSI 2024",
      kind: "Conference Paper",
      href: "https://dl.acm.org/doi/10.1145/3665065.3665087",
      tracks: ["ai"],
    },
    {
      id: "ieee-cyberbullying-nlp",
      title: "Detection of Cyberbullying on Social Media Code Mixed Data",
      venue: "IEEE",
      kind: "Conference Paper",
      href: "https://ieeexplore.ieee.org/document/10555758",
      tracks: ["ai"],
    },
  ],
  education: [
    {
      id: "georgia-tech",
      institution: "Georgia Institute of Technology",
      degree: "M.S. in Computer Science",
      period: "Aug. 2026 – Dec. 2029 expected",
      location: "Online",
    },
    {
      id: "pes-university",
      institution: "PES University",
      degree:
        "B.Tech. in Computer Science and Engineering, Systems & Core Computing",
      period: "Dec. 2020 – May 2024",
      location: "Bengaluru, India",
      detail: "GPA: 8.85/10.00",
    },
  ],
  certifications: [
    {
      id: "aws-cp",
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
    },
  ],
};
