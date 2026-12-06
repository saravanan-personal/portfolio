export const profile = {
  name: "Saravanan P",
  title: "Senior Software Engineer",
  about:
    "Software Engineer with a strong background in designing and developing scalable web applications, backend systems, and distributed architectures. Experienced in Ruby on Rails, API development, database design, and cloud infrastructure, with a focus on building robust systems that address complex business and technical requirements.",
  avatar: "", // photo file name in /public (e.g. "avatar.jpg"); leave empty to show initials
  github: "", // your GitHub username; leave empty to hide the GitHub link and Projects section
  linkedin: "https://www.linkedin.com/in/saravanan-p-809752213",
  resume: "saravanan-resume.pdf", // file lives in /public
  // Impact list. Each item is expandable: `summary` shows collapsed,
  // `details` (paragraphs) and `points` (bullets) show when expanded. Add as many as you like.
  impact: [
    {
      metric: "AI tools",
      title: "AI-assisted development",
      summary: "Better code indexing and faster delivery.",
      details: ["Configured project-level code indexing to improve completion accuracy, and used AI tools to speed up delivery and surface bugs and weak spots."],
    },
    {
      metric: "Security",
      title: "Code review and hardening",
      summary: "Performance and security improvements across monoliths and microservices.",
      details: ["Reviewed code across multiple monolith and microservice applications, identifying and driving improvements in performance and security."],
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
    {
      metric: "Integrations",
      title: "System integrations",
      summary: "Reliable data movement between multiple systems.",
      details: ["Built integrations across multiple systems to move data reliably, improving data accuracy and operational efficiency."],
    },
  ],
  focus: [
    {
      title: "Full-stack Development", icon: "code",
      tools: ["Ruby on Rails", "Python", "C", "JavaScript", "React", "REST APIs", "Microservices", "RSpec"],
    },
    {
      title: "Cloud & Infrastructure", icon: "cloud",
      tools: ["AWS", "Kubernetes", "Docker", "Terraform", "ArgoCD", "CircleCI", "Jenkins", "Datadog"],
    },
    {
      title: "Data & Streaming", icon: "database",
      tools: ["Kafka", "PostgreSQL", "Redis", "DynamoDB", "SQS", "SQL", "NoSQL"],
    },
    {
      title: "AI & Automation", icon: "spark",
      tools: ["GenAI", "Vector Database", "Computer Vision", "AI coding tools", "Code indexing"],
    },
  ],
  education: {
    school: "Karpagam College of Engineering",
    degree: "B.E. Electronics and Instrumentation Engineering, 2021",
    score: "CGPA 9.11/10",
  },
};
