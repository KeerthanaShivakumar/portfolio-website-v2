import type { PortfolioData } from "../types/portfolio";

export const portfolioData: PortfolioData = {
  name: "Keerthana Shivakumar",
  initials: "KS",
  avatarPath: "/avatar.jpg",
  avatarAlt: "Portrait of Keerthana Shivakumar",
  location: "Bengaluru, India",
  intro:
    "Software engineer bridging distributed systems, applied AI, and reliable platform tooling.",
  firstPersonNote:
    "I build backend services and AI-assisted developer tools at JPMorgan Chase—focused on taking systems from prototype to dependable production.",
  domainTags: ["Distributed Systems", "Applied AI & RAG", "Platform Tooling"],
  credentialsLine:
    "Georgia Tech — M.S. CS (Aug. 2026–Dec. 2029, expected) · PES Univ. — B.Tech. CSE, 8.85/10 (Dec. 2020–May 2024) · AWS Cloud Practitioner",
  email: {
    user: "shivakumarkeerthana",
    domain: "gmail.com",
  },
  resume: {
    pdfPath: "/resume.pdf",
    downloadFilename: "Keerthana_Shivakumar_Resume.pdf",
    viewLabel: "Resume",
    downloadLabel: "Download resume PDF",
  },
  profiles: {
    github: "https://github.com/KeerthanaShivakumar",
    githubLabel: "GitHub",
    linkedin: "https://www.linkedin.com/in/keerthana-shivakumar/",
    linkedinLabel: "LinkedIn",
    medium: "https://medium.com/@shivakumarkeerthana",
    mediumLabel: "Medium",
  },
  nav: [
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "projects", label: "Projects", href: "#projects" },
  ],
  labels: {
    skipToContent: "Skip to main content",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
    copyFailed: "Copy failed",
    revealEmail: "Reveal email",
    hideEmail: "Hide email",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
    experienceHeading: "Experience",
    projectsHeading: "Projects",
    currentlyTitle: "Currently",
    openToTitle: "Open to",
    footerMeta: "Keerthana Shivakumar · Bengaluru, India",
  },
  experience: [
    {
      id: "jpmc-swe-1",
      role: "Software Engineer I",
      company: "JPMorgan Chase",
      period: "Jul. 2024 – Present",
      location: "Bengaluru",
      outcomePills: [
        "4–5 hrs → 15 min (10–12 K8s envs)",
        "2–3 parallel Kafka teams",
        "100+ test suites parallelized",
      ],
      visibleBullets: [
        "Built an AI-assisted Kubernetes config comparator across 10–12 environments (5–6 test, 2–3 dev, 2–3 prod), cutting evaluation from 4–5 hours to 15 minutes (+15-minute validation).",
        "Provisioned an isolated Kafka test environment with shared topics and independent consumer groups so 2–3 initiative teams run parallel clearing test cycles without interference.",
        "Accelerated 100+ integration-test suites via Gradle parallelization and dependency isolation; supported monthly releases with Playwright, simulator validation, and Grafana observability.",
      ],
      extraBullets: [
        "Modernized legacy Flowable BPMN orchestration by implementing in-house state-transition workflows, reducing reliance on the legacy workflow engine.",
      ],
      extraToggleLabel: "1 more note (workflow modernization)",
      stack: [
        "Java",
        "Spring Boot",
        "Kafka",
        "Kubernetes",
        "Microservices",
        "Gradle",
        "Playwright",
        "Grafana",
      ],
    },
    {
      id: "jpmc-intern",
      role: "Software Engineer Intern",
      company: "JPMorgan Chase",
      period: "Jun.–Jul. 2023; Jan.–Jun. 2024",
      location: "Bengaluru",
      outcomePills: ["85% OMS test coverage", "Automated Jira release APIs"],
      visibleBullets: [
        "Built Spring Boot REST APIs automating Jira release workflows and raised Sales & Trading OMS test coverage to 85%.",
        "Used Scala log analysis to investigate performance bottlenecks and support issue diagnosis.",
      ],
      stack: [
        "Java",
        "Spring Boot",
        "REST APIs",
        "Scala",
        "Testing",
        "Debugging",
      ],
    },
  ],
  projects: [
    {
      id: "pm-ai",
      title: "PM.ai",
      subtitle: "Agentic PM pipeline",
      summary:
        "Turns feedback and interviews into prioritized features, specs, acceptance criteria, wireframes, and Codex kickoffs.",
      details:
        "Uses structured artifacts to ground each pipeline stage and preserve traceability; packaged as a Docker container and deployed on Hugging Face Spaces.",
      detailsLabel: "More context",
      outcomePills: ["Multi-stage pipeline", "Hugging Face Spaces"],
      stack: ["Node.js", "JavaScript", "OpenAI API", "Codex CLI", "Docker"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/KeerthanaShivakumar/pm-ai",
        },
        {
          label: "Demo",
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
      title: "API Contract Debugger",
      subtitle: "RL benchmark · OpenEnv × Meta",
      summary:
        "RL environment where agents debug broken OpenAPI specs via field-level actions and severity-weighted rewards.",
      details:
        "Includes typed action/observation models, deterministic violation detection, three difficulty tiers, and a Next.js inspection dashboard for specs, violations, actions, and episode scores.",
      detailsLabel: "More context",
      outcomePills: ["56 unit tests", "3 difficulty tiers"],
      stack: ["Python", "FastAPI", "OpenEnv", "Pydantic", "Next.js"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/KeerthanaShivakumar/api-contract-debugger-env",
        },
        {
          label: "Demo",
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
      subtitle: "Internal RAG assistant",
      summary:
        "Answers payment documentation and incident queries over docs, Jira tickets, runbooks, and support emails.",
      details:
        "Python preprocessing workflows combine FAISS embedding retrieval with TF-IDF keyword search, passing grounded context into LLM prompts for source-referenced troubleshooting.",
      detailsLabel: "More context",
      outcomePills: ["5th / 200+ teams · JPMC hackathon", "FAISS + TF-IDF"],
      stack: ["Python", "RAG", "FAISS", "TF-IDF", "LLMs"],
      scopeBadge: "Internal · JPMorgan Chase",
      links: [],
    },
    {
      id: "ai-doc-discrepancy",
      title: "AI Document Discrepancy Detection",
      subtitle: "Corporate banking validation",
      summary:
        "Multi-stage workflow combining entity extraction, semantic comparison, and rule-based verification.",
      details:
        "Built on GCP and Vertex AI to catch cross-document discrepancies across corporate banking documents with deterministic rule checks layered over LLM extraction.",
      detailsLabel: "More context",
      outcomePills: ["Entity + semantic + rule checks"],
      stack: ["GCP", "Vertex AI", "LLMs", "RAG"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/KeerthanaShivakumar/CVM-03-Agent",
        },
      ],
    },
  ],
  footer: {
    currentlyBody:
      "Software Engineer I at JPMorgan Chase in Bengaluru — working on distributed backend services, multi-environment Kubernetes/Kafka tooling, and applied AI.",
    openToBody:
      "SDE 2, AI Engineering, and Platform Engineering roles, plus thoughtful conversations on distributed systems and reliable AI.",
  },
};
