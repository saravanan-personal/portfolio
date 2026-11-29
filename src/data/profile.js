export const profile = {
  name: "Saravanan P",
  title: "Senior Software Engineer",
  tagline: "Backend and platform engineer building reliable, cost-efficient systems and practical AI features.",
  about:
    "I'm a software engineer focused on backend systems and platform work. I enjoy turning slow, costly or fragile systems into fast, reliable ones, and I use AI tooling where it genuinely speeds up delivery.",
  github: "your-github-username", // <-- change this
  linkedin: "https://www.linkedin.com/in/saravanan-p-809752213",
  resume: "resume.pdf",
  avatar: "avatar.png", // placeholder in /public, replace with your own photo (same name or update this path)
  // Impact list. Each item is expandable: `summary` shows collapsed,
  // `details` (paragraphs) and `points` (bullets) show when expanded. Add as many as you like.
  impact: [
    {
      value: 85, suffix: "%",
      title: "Lower API spend after replacing a vendor service",
      summary: "An in-house address autocomplete microservice replaced a paid third-party API.",
      details: [
        "Address autocomplete was billed per request by an external provider, and the cost grew directly with traffic. I designed a lightweight in-house microservice that serves the same suggestions from our own data and infrastructure.",
        "I owned it end to end: service design, implementation, CI/CD pipeline and production deployment, then moved callers over without changing the user experience.",
      ],
      points: [
        "Address autocomplete cost reduced by 85%",
        "Removed a per-request external dependency from a core user flow",
        "Service built, shipped and operated solo",
      ],
    },
    {
      value: 80, prefix: "$", suffix: "K",
      title: "Monthly infrastructure savings",
      summary: "Migrated Kafka from a managed vendor to a self-hosted cluster on Kubernetes.",
      details: [
        "Event streaming ran on a managed Kafka offering whose pricing had become one of the largest infrastructure line items. I planned and carried out the move to a self-hosted Kafka deployment running on our Kubernetes platform.",
        "The migration covered cluster setup, capacity sizing, cutover of producers and consumers, and tuning resource usage once traffic was live.",
      ],
      points: [
        "About $80,000 saved every month",
        "Better resource utilization on existing Kubernetes capacity",
        "Migration owned end to end",
      ],
    },
    {
      value: 10, prefix: "<", suffix: " min",
      title: "CI builds, down from 40+ minutes",
      summary: "Profiled and restructured the CI pipeline to remove bottlenecks.",
      details: [
        "End-to-end checks and builds were taking more than 40 minutes, slowing every pull request and burning CI credits. I profiled the pipeline to find where time was actually spent and reworked the slowest stages.",
        "Alongside this, I sped up the test suite itself from over 2 hours to 30-45 minutes by improving the database cleaning strategy and cutting external network calls in tests.",
      ],
      points: [
        "CI pipeline: 40+ min → under 10 min",
        "Test suite: 2h+ → 30-45 min",
        "Lower CI credit consumption and much shorter developer wait time",
      ],
    },
    {
      value: 75, suffix: "%",
      title: "Faster heavy report queries",
      summary: "Pre-calculation for a large report generation query.",
      details: [
        "A large report was computed from scratch on every request, making it slow for users and expensive for the database. I introduced a pre-calculation approach so the heavy aggregation work happens ahead of time and the report reads prepared results.",
      ],
      points: [
        "Processing time reduced by 75%",
        "CPU usage reduced by 25%",
      ],
    },
    {
      value: 60, suffix: "%",
      title: "Higher user satisfaction with a support chatbot",
      summary: "An in-house chatbot built on a vector database and an LLM.",
      details: [
        "I led the build of a support chatbot that indexes help content in a vector database and uses an LLM to answer user questions with relevant, grounded responses, taking routine questions off the support team.",
      ],
      points: [
        "User satisfaction improved by 60%",
        "Support response time reduced by about 30%",
      ],
    },
    {
      value: 100, suffix: "+",
      title: "Critical bugs fixed in a quarter",
      summary: "Production reliability work backed by continuous monitoring.",
      details: [
        "As part of a dedicated reliability effort, I worked through a backlog of critical production issues while using Datadog and Airbrake to spot regressions, slow endpoints and recurring errors before they escalated.",
      ],
      points: [
        "100+ critical bugs resolved in one quarter",
        "Ongoing monitoring-driven performance and stability fixes",
      ],
    },
  ],
  focus: [
    {
      emoji: "⚙️",
      title: "Backend & Web",
      text: "Designing services and APIs that stay fast and maintainable as products grow.",
      tools: ["Ruby on Rails", "Python", "C", "JavaScript", "React", "REST APIs", "Microservices", "RSpec"],
    },
    {
      emoji: "☁️",
      title: "Cloud & Infrastructure",
      text: "Automating delivery and running workloads on Kubernetes and AWS.",
      tools: ["AWS", "Kubernetes", "Docker", "Terraform", "ArgoCD", "CircleCI", "Jenkins", "Datadog"],
    },
    {
      emoji: "🔀",
      title: "Data & Streaming",
      text: "Event-driven pipelines and datastores tuned for throughput and cost.",
      tools: ["Kafka", "PostgreSQL", "Redis", "DynamoDB", "SQS", "SQL", "NoSQL"],
    },
    {
      emoji: "🤖",
      title: "AI & Automation",
      text: "Applying GenAI, vector search and computer vision to real workflows.",
      tools: ["GenAI", "Vector Database", "Computer Vision", "Claude", "Cursor"],
    },
  ],
  // Key/value table shown under "What I do". Keep it free of personal contact details.
  facts: [
    ["Role", "Senior Software Engineer"],
    ["Focus", "Backend & platform"],
    ["Core stack", "Rails · Kafka · Kubernetes · AWS"],
    ["Education", "B.E. EIE, 2021 · CGPA 9.11"],
  ],
  education: {
    school: "Karpagam College of Engineering",
    degree: "B.E. Electronics and Instrumentation Engineering, 2021",
    score: "CGPA 9.11/10",
  },
};
