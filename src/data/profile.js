// Edit this file to change the hero, stats and skills.
export const profile = {
  name: "Saravanan P",
  title: "Senior Software Engineer",
  tagline:
    "I build backend systems, microservices and AI-powered features, and I make slow pipelines fast.",
  github: "your-github-username", // <-- change this (used for links and the repo grid)
  linkedin: "https://www.linkedin.com/in/saravanan-p-809752213",
  resume: "resume.pdf", // put the file in /public
  // Contact details like phone/email are intentionally not published.
  stats: [
    { value: 85, suffix: "%", label: "lower address-autocomplete cost" },
    { value: 80, prefix: "$", suffix: "K", label: "saved per month on Kafka" },
    { value: 10, prefix: "<", suffix: " min", label: "CI builds, down from 40+" },
    { value: 100, suffix: "+", label: "critical bugs fixed in a quarter" },
  ],
  skills: {
    Backend: ["Ruby on Rails", "REST APIs", "Python", "C", "JavaScript", "Microservices", "MVC", "RSpec"],
    Frontend: ["React"],
    "Cloud & DevOps": ["AWS", "EC2", "S3", "Lambda", "SQS", "CloudWatch", "Kubernetes", "Docker", "Terraform", "ArgoCD", "Jenkins", "CircleCI", "Datadog"],
    "Data & AI": ["PostgreSQL", "Redis", "DynamoDB", "Kafka", "SQL", "NoSQL", "Vector Database", "GenAI"],
    Practices: ["Agile", "Data Structures & Algorithms", "Code Review", "Git"],
  },
  education: {
    school: "Karpagam College of Engineering, Coimbatore",
    degree: "B.E. Electronics and Instrumentation Engineering (2017-2021)",
    score: "CGPA 9.11/10",
  },
};
