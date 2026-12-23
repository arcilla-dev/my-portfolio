/**
 * Content for the About page.
 * - Add a file: add an object to a folder's `files` (each entry of `lines` is one line of Markdown).
 * - Add a folder: add an object to `folders`.
 */
export interface AboutFile {
  /** Unique id (also used by the tab and URL hash, e.g. /about#journey). */
  id: string;
  /** IDE filename shown as secondary accent, e.g. "intro.md". */
  name: string;
  /** Plain-English label shown in the sidebar, tabs, and Prev/Next buttons. */
  label: string;
  /** Short hint shown in the section header bar. */
  summary?: string;
  lines: string[];
}

export interface AboutFolder {
  id: string;
  /** Folder slug shown as secondary IDE accent. */
  label: string;
  /** Plain-English heading shown in the sidebar. */
  title: string;
  /** Start expanded in the sidebar. */
  open?: boolean;
  files: AboutFile[];
}

export interface AboutSnapshot {
  label: string;
  value: string;
  active?: boolean;
}

export const snapshot: AboutSnapshot[] = [
  { label: "Degree", value: "BS Computer Engineering" },
  { label: "Campus", value: "BulSU – Meneses (2023–2027)" },
  { label: "Focus", value: "Full-stack web & embedded" },
  { label: "Status", value: "Open to work", active: true },
];

export const folders: AboutFolder[] = [
  {
    id: "bio",
    label: "bio",
    title: "Bio",
    open: true,
    files: [
      {
        id: "intro",
        name: "intro.md",
        label: "About me",
        summary: "Who I am and what I build",
        lines: [
          "# About me",
          "",
          "Hi! I'm **Josh Nathaniel Arcilla**, a **Computer Engineering student** with an **interest** in",
          "software development and building practical solutions through technology.",
          "",
          "I work **primarily** on **full-stack web development**, creating applications with a focus on",
          "usability, maintainability, and functionality. I'm also exploring **embedded systems** and",
          "**low-level programming** as I continue expanding my engineering skills.",
          "",
          "## What I do",
          "- Build interfaces that are clear and easy to understand.",
          "- Develop backend systems that are functional and maintainable.",
          "- Integrate applications with databases.",
          "- Experiment with physical hardware prototypes.",
          "",
          "---",
          "> Understand. Build. Test. Iterate.",
        ],
      },
      {
        id: "journey",
        name: "journey.md",
        label: "My journey",
        summary: "From choosing CpE to what's next",
        lines: [
          "# My journey",
          "",
          "## Where it started",
          "I started like other students wondering what to major in college. My interest in mathematics",
          "and computers eventually led me to Computer Engineering.",
          "",
          "Although lost at first, I eventually became interested in understanding how things work,",
          "making small web applications, experimenting with hardware, and seeing things happen",
          "through code and terminals.",
          "",
          "## Where I am now",
          "I'm currently in the final years of my Computer Engineering degree, working towards completing my",
          "undergraduate capstone. Having spent years learning the fundamentals and underlying theories,",
          "I'm now focused on applying that knowledge through practical projects.",
          "",
          "Currently, I'm working on expanding my portfolio and strengthening my resume by building applications and hardware prototypes that address practical problems.",
          "",
          "## What's next",
          "1. Secure my first freelance client and gain experience working with real clients.",
          "2. Complete my undergraduate studies and graduate with a Computer Engineering degree.",
          "3. Pursue a full-time position where I can apply and further develop my technical skills.",
        ],
      },
    ],
  },
  {
    id: "experience",
    label: "experience",
    title: "Experience",
    open: false,
    files: [
      {
        id: "work-experience",
        name: "work-exp.md",
        label: "Work experience",
        summary: "Internship and team collaboration",
        lines: [
          "# Work Experience",
          "",
          "## Software Development Intern",
          "- **Company:** Paradigma International Inc.",
          "- **Date:** May 15, 2026 – July 15, 2026",
          "",
          "- Implemented and enhanced HR management features within the company's existing information",
          "  system.",
          "- Modified and improved components of an existing corporate website.",
          "- Worked with Java, Spring Boot, React, MySQL, and Maven within an established codebase.",
          "- Collaborated with developers using Git for version control, branching, and code management.",
          "- Communicated directly with clients to clarify requirements and support development tasks.",
        ],
      },
    ],
  },
  {
    id: "education",
    label: "education",
    title: "Education",
    open: false,
    files: [
      {
        id: "university",
        name: "university.md",
        label: "University",
        summary: "Degree and campus highlights",
        lines: [
          "# University",
          "",
          "## Bulacan State University - Meneses Campus",
          "- **Degree:** Bachelor of Science in Computer Engineering",
          "- **Academic Year:** 2023 - 2027",
          "",
          "## Highlights",
          "1. **ICPEP R3 Programming Competition – C Language (March 8, 2025)**",
          "      - Represented my school during my second year in a competitive programming event focused on",
          "        algorithmic problem-solving, code efficiency, and time-constrained execution using C.",
          "2. **Computer Engineering Week - Chess Tournament 2nd Placer (May 16, 2025)**",
          "      - Secured second place in a campus chess tournament competing against fellow Computer",
          "        Engineering students.",
          "3. **ICPEP R3 Programming Competition – Java Language (March 24, 2026)**",
          "      - Represented my school in a competitive programming event focused on algorithmic",
          "        problem-solving and Java-based programming under time constraints.",
        ],
      },
    ],
  },
  {
    id: "interests",
    label: "interests",
    title: "Interests",
    open: false,
    files: [
      {
        id: "coding",
        name: "coding.md",
        label: "Interests in code",
        summary: "Technical areas I enjoy exploring",
        lines: [
          "# Interests in code",
          "",
          "1. **Full-stack web applications**",
          "      - Building functional applications from frontend interfaces to backend services and databases.",
          "2. **UI/UX and design systems**",
          "      - Exploring ways to make interfaces intuitive, consistent, and visually clear.",
          "3. **APIs and backend architecture**",
          "      - Understanding how applications communicate, process data, and manage information.",
          "4. **Developer tooling and automation**",
          "      - Exploring tools and workflows that improve development efficiency.",
          "5. **Embedded systems**",
          "      - Experimenting with microcontrollers, firmware, and hardware-software integration.",
        ],
      },
      {
        id: "outside-code",
        name: "outside-code.md",
        label: "Outside of code",
        summary: "Hobbies away from the editor",
        lines: [
          "# Outside of code",
          "",
          "When I'm away from my code editor, I enjoy exploring other fields, learning new things, and",
          "spending time on small activities that give unique challenges different from what I do.",
          "",
          "## My Hobbies",
          "- **Chess** – Playing strategy games and testing different approaches.",
          "- **Logic puzzles** – Sudoku, Minesweeper, and other variants of these games.",
          "- **Self-learning** – Exploring topics outside my degree such as marketing, psychology,",
          "  and more.",
          "- **Technology exploration** – Exploring new frameworks, electronics, and sometimes",
          "  revisiting the fundamentals.",
        ],
      },
    ],
  },
];

/** Shown under "contacts" in the sidebar. */
export const contacts = {
  email: "arcilla.jn@gmail.com",
  phone: "+(63) 970-671-7674",
  resumeHref: "/Josh-Nathaniel-Arcilla-Resume.pdf",
};

/** The file opened when the page loads. */
export const defaultFileId: string = "intro";