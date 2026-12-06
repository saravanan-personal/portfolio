// Projects shown in the Projects section.
// `images` are files under /public/projects (optional): { file, caption }.
export const projects = [
  {
    name: "Legal Practice Portal",
    tag: "Rails 8",
    summary: "Case management and a public website for an advocate's chambers, in one app.",
    about:
      "Runs the day-to-day of a legal practice: a bilingual public page, a chambers portal where the advocate and juniors manage cases, hearings, appointments and finance, and a client portal where clients file cases and follow their progress. One deployment and one database per firm.",
    features: [
      "Public page in English and Tamil with one-tap Call and WhatsApp buttons",
      "Case management with status workflow, junior assignment, documents and an append-only timeline",
      "Hearings calendar, weekly availability, and appointment booking that blocks overlapping slots",
      "Advocate-only finance ledger with income and expense charts",
      "Role-based access: advocate sees everything, juniors only their assigned cases, clients only their own",
      "Feature switches to turn any module on or off from admin settings",
    ],
    stack: ["Ruby on Rails 8", "PostgreSQL", "Hotwire", "Tailwind CSS"],
    images: [
      { file: "dashboard.png", caption: "Advocate dashboard: workload, finance and trends" },
      { file: "case-detail.png", caption: "Case page: status, junior, hearings and ledger" },
      { file: "client-portal.png", caption: "Client portal: cases, hearings and appointments" },
      { file: "finance.png", caption: "Finance: income and expense over time" },
      { file: "cases.png", caption: "Case list with search and filters" },
      { file: "public-site.png", caption: "Public page with Call and WhatsApp buttons" },
    ],
  },
];
