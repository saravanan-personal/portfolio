// Every achievement is one object. Edit, add or delete them individually.
// Fields: emoji, title, summary (shown collapsed), details (shown expanded), tag (optional badge)

export const experience = [
  {
    company: "Kaleris",
    role: "Senior Software Engineer",
    period: "Dec 2024 - Present",
    achievements: [
      {
        emoji: "🚀",
        title: "Faster CI builds",
        tag: "40+ → <10 min",
        summary: "Cut CircleCI end-to-end checks and builds.",
        details:
          "Identified and addressed CircleCI build-time bottlenecks. Reduced end-to-end checks and builds from 40+ minutes to under 10 minutes by optimizing the pipeline, significantly lowering CI credit consumption and minimizing developer wait time.",
      },
      {
        emoji: "👁️",
        title: "Computer-vision gate automation",
        tag: "Time-bound",
        summary: "AI-captured data prefills asset check-in details.",
        details:
          "Led development of a computer vision–based gate automation feature that uses AI-captured data to prefill asset check-in details, significantly reducing gate transaction time. Also led a separate integration project to transfer asset data from rail terminals into the Yard Management application.",
      },
      {
        emoji: "🔍",
        title: "Code reviews and improvements",
        summary: "Reviews across monoliths and microservices.",
        details:
          "Conducted code reviews across multiple monolith and microservice applications, identifying and driving improvements in performance and security.",
      },
      {
        emoji: "🤖",
        title: "AI-driven development",
        summary: "Better code indexing and faster delivery with Claude and Cursor.",
        details:
          "Implemented project-level configurations to improve code indexing and enhance code completion accuracy. Leveraged Claude and Cursor to accelerate development, identify bugs and underperforming areas, and deliver features more efficiently.",
      },
    ],
  },
  {
    company: "Rently",
    role: "Senior Software Engineer",
    period: "Mar 2022 - Nov 2024",
    achievements: [
      {
        emoji: "🧩",
        title: "Microservice replacing Google Autocomplete",
        tag: "-85% cost",
        summary: "Built and shipped it solo, end to end.",
        details:
          "Designed and implemented a cost-effective microservice to replace Google Autocomplete. Solely managed the end-to-end process, including development, CI/CD pipeline setup, and deployment. This reduced address autocomplete costs by 85%.",
      },
      {
        emoji: "💬",
        title: "In-house chatbot",
        tag: "+60% satisfaction",
        summary: "Vector database plus ChatGPT.",
        details:
          "Led the creation of an advanced chatbot using a vector database and ChatGPT. The project improved user satisfaction by 60% and reduced customer support response time by approximately 30%.",
      },
      {
        emoji: "📦",
        title: "Kafka infrastructure migration",
        tag: "$80K/month saved",
        summary: "Confluent to self-hosted Kafka on Kubernetes.",
        details:
          "Solely managed the migration of Kafka from Confluent to an in-house solution hosted on Kubernetes. This cut monthly costs by $80,000 and optimized resource utilization.",
      },
      {
        emoji: "🧪",
        title: "RSpec optimization",
        tag: "2h → 30-45 min",
        summary: "Much faster test suite and deployments.",
        details:
          "Enhanced RSpec performance, reducing execution time from over 2 hours to 30-45 minutes by optimizing database cleaning strategies and limiting external network calls, accelerating deployments and developer turnaround.",
      },
    ],
  },
  {
    company: "Rently",
    role: "Software Development Engineer",
    period: "Jun 2021 - Mar 2022",
    achievements: [
      {
        emoji: "📊",
        title: "Report query optimization",
        tag: "-75% time",
        summary: "Pre-calculation for a heavy report query.",
        details:
          "Implemented a pre-calculation technique for a large report generation query, reducing processing time by 75% and lowering CPU usage by 25%.",
      },
      {
        emoji: "🐛",
        title: "Bug fixing and monitoring",
        tag: "100+ bugs",
        summary: "Firefighting team: fixes plus steady monitoring.",
        details:
          "Addressed over 100 critical bugs within a quarter as part of the firefighting team. Conducted continuous system monitoring and performance enhancements, which increased application reliability and stability.",
      },
    ],
  },
  {
    company: "Rently",
    role: "Intern Software Developer",
    period: "Jun 2020 - Jun 2021",
    achievements: [
      {
        emoji: "🔗",
        title: "System integration management",
        summary: "Reliable data transfer between multiple systems.",
        details:
          "Managed complex integrations between multiple systems to ensure flawless data transfer. Enabled efficient business data retrieval from various property management systems, enhancing data accuracy and operational efficiency.",
      },
      {
        emoji: "📈",
        title: "System monitoring and improvements",
        summary: "Datadog and Airbrake driven fixes.",
        details:
          "Regularly monitored systems with tools like Datadog and Airbrake, pinpointing areas for enhancement and implementing strategies to boost performance.",
      },
    ],
  },
];

export const awards = [
  {
    emoji: "🏆",
    title: "Game Changer at Kaleris",
    summary: "Recognized for application improvements.",
    details: "Recognized with the Game Changer award for application improvements at Kaleris.",
  },
  {
    emoji: "🔐",
    title: "Security Hackathon at Rently",
    tag: "3rd place",
    summary: "Found and fixed critical vulnerabilities.",
    details:
      "Achieved 3rd place by identifying and addressing critical security vulnerabilities in applications, demonstrating strong problem-solving and security skills.",
  },
  {
    emoji: "⭐",
    title: "Business Champ at Rently",
    summary: "Quarterly performance award.",
    details:
      "Recognized with the Business Champ award for exceptional performance and contributions during the quarter.",
  },
];
