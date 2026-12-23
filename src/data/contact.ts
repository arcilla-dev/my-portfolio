export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const contactTopics = [
  "Project inquiry",
  "Job / internship",
  "Collaboration",
  "General question",
] as const;

export const contactFaqs: FaqItem[] = [
  {
    id: "availability",
    question: "Are you currently open to work or freelance projects?",
    answer:
      "Yes—I'm open to full-stack roles, internships, and select web development projects. Include your timeline and a quick summary in the message above so I can confirm fit right away.",
  },
  {
    id: "response-time",
    question: "How quickly do you usually reply?",
    answer:
      "Usually within 24–48 hours (Manila time, UTC+8). If it's time-sensitive, feel free to message me on LinkedIn or email me directly from the contacts panel.",
  },
  {
    id: "stack",
    question: "What technologies do you typically work with?",
    answer:
      "On the frontend I build with Astro, React, Next.js, and Tailwind CSS. On the backend and data layer I work with Spring Boot, Supabase, PostgreSQL, and MySQL—deployed with GitHub, Docker, and Vercel.",
  },
  {
    id: "what-to-include",
    question: "What should I include in my message?",
    answer:
      "A brief overview of what you're building (or the role), your expected timeline, and any helpful links or references. Even a rough idea is totally fine to start the conversation.",
  },
  {
    id: "direct-email",
    question: "What if the form doesn't open an email app on my device?",
    answer:
      "You can copy the formatted snippet straight from the code card on the right, click the copy button next to my email address in the Direct info sidebar, or reach out via LinkedIn or Facebook.",
  },
];