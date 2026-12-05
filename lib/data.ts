/**
 * Single source of truth for all portfolio content.
 *
 * Rule: every claim here must be backed by evidence — the résumé PDF in
 * /public/resume, a certificate image in /public/certificates, a public
 * GitHub repository, or information confirmed directly by Karthikeyan.
 * Where evidence is missing, the entry says so instead of guessing.
 */

export const CGPA = "8.94";

export const profile = {
  name: "Karthikeyan S.",
  shortName: "Karthikeyan",
  initials: "KS",
  title: "Software Developer",
  degree: "B.E. Computer Science and Engineering",
  college: "M.P. Nachimuthu M. Jaganathan Engineering College",
  graduation: "2027",
  cgpa: CGPA,
  location: "Salem, Tamil Nadu, India",
  email: "karthikeyankarthikeyan1710@gmail.com",
  github: "https://github.com/KARTHI212006",
  githubHandle: "KARTHI212006",
  linkedin: "https://www.linkedin.com/in/karthikeyan-s-467313382",
  resumeUrl: "/resume/KARTHIKEYAN_S_RESUME.pdf",
  status: "Open to internships & entry-level roles",
} as const;

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  lead: "I'm a final-year Computer Science student from Salem who likes turning ideas into software that actually runs.",
  body: [
    "Most of what I know, I learned by building: Java console applications backed by MySQL, a React storefront, and IoT prototypes that read sensors and make decisions on their own. Each project taught me something the previous one didn't.",
    "I'm currently deepening my Java, and I use AI tools every day to learn faster, review my code and explore ideas — while making sure I understand what ends up in the code.",
    "I'm looking for an internship or entry-level role where I can contribute to a real team, keep learning, and grow into a dependable software engineer.",
  ],
  facts: [
    { label: "Degree", value: "B.E. CSE" },
    { label: "Graduating", value: "2027" },
    { label: "CGPA", value: `${CGPA} / 10` },
    { label: "Based in", value: "Salem, TN" },
  ],
};

/** Honest levels. No percentages. */
export type SkillLevel = "Working knowledge" | "Learning" | "Foundations" | "Daily use";

export interface Skill {
  name: string;
  level: SkillLevel;
  note: string;
  group: "Languages" | "Web" | "AI";
}

export const skills: Skill[] = [
  { name: "Python", group: "Languages", level: "Working knowledge", note: "Scripting and problem solving" },
  { name: "Java", group: "Languages", level: "Learning", note: "OOP, collections, JDBC — used in two console apps" },
  { name: "C", group: "Languages", level: "Foundations", note: "Programming fundamentals" },
  { name: "C++", group: "Languages", level: "Foundations", note: "Fundamentals and OOP basics" },
  { name: "HTML", group: "Web", level: "Working knowledge", note: "Semantic, accessible markup" },
  { name: "CSS", group: "Web", level: "Working knowledge", note: "Responsive layouts with flexbox & grid" },
  { name: "JavaScript", group: "Web", level: "Working knowledge", note: "DOM, events, interactive UI" },
  { name: "AI Tools", group: "AI", level: "Daily use", note: "ChatGPT, Claude, Gemini for learning and code review" },
  { name: "Prompt Engineering", group: "AI", level: "Daily use", note: "Structured prompts for reliable output" },
];

export interface Project {
  id: string;
  index: string;
  title: string;
  kind: string;
  summary: string;
  features: string[];
  tech: string[];
  image: string | null;
  imageAlt: string;
  /** Illustrative diagram used instead of a photo when no genuine photo exists. */
  diagram?: "irrigation";
  githubUrl: string | null;
  liveUrl: string | null;
  /** Shown when details are intentionally limited. */
  note?: string;
}

export const projects: Project[] = [
  {
    id: "gamevault",
    index: "01",
    title: "GameVault",
    kind: "Web application",
    summary:
      "A single-page PC game storefront with a dark glass-style interface: browse games, open detail pages, keep a wishlist and library, and compare titles side by side.",
    features: [
      "Game cards, detail pages, screenshots, ratings and pricing",
      "Wishlist, library and side-by-side comparison pages",
      "Cart and checkout flow (payment is simulated)",
      "Animated page transitions and client-side routing",
    ],
    tech: ["React 19", "Vite", "React Router", "Framer Motion"],
    image: "/images/gamevault.webp",
    imageAlt: "GameVault storefront home screen showing featured game covers",
    githubUrl: "https://github.com/KARTHI212006/next-program-",
    liveUrl: null,
    note: "Frontend demo — sign-in and checkout are simulated, not production systems.",
  },
  {
    id: "accident-detection",
    index: "02",
    title: "AI-IoT Accident Detection & Alert System",
    kind: "Academic mini-project",
    summary:
      "An academic mini-project combining AI and IoT to detect road accidents and raise alerts.",
    features: [],
    tech: ["AI", "IoT"],
    image: null,
    imageAlt: "",
    githubUrl: null,
    liveUrl: null,
    note: "Full write-up, hardware details and screenshots are being prepared.",
  },
  {
    id: "smart-irrigation",
    index: "03",
    title: "Smart Irrigation System",
    kind: "IoT · Embedded",
    summary:
      "An IoT system that reads soil moisture sensors and automates watering — saving water and removing the daily manual effort.",
    features: [
      "Soil moisture sensing",
      "Automated irrigation control logic",
      "End-to-end workflow designed by me",
    ],
    tech: ["IoT sensors", "Embedded systems"],
    // No genuine prototype photo exists (earlier images were AI-generated renders), so a labelled concept diagram is shown.
    image: null,
    imageAlt: "",
    diagram: "irrigation",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "bus-booking",
    index: "04",
    title: "Bus Booking Management System",
    kind: "Java console application",
    summary:
      "An object-oriented Java application for managing buses, passengers, bookings and payments, with data stored in MySQL through JDBC.",
    features: [
      "Login checked against a users table",
      "Add, search, update and delete buses and passengers",
      "Booking reduces available seats; cancelling restores them",
      "Payment records and revenue totals",
    ],
    tech: ["Java", "JDBC", "MySQL", "OOP"],
    image: "/images/bus_booking_console.webp",
    imageAlt: "Bus booking system console menu",
    githubUrl: "https://github.com/KARTHI212006/BusbookingSystemManagement",
    liveUrl: null,
  },
  {
    id: "employee-attendance",
    index: "05",
    title: "Employee Attendance Tracking System",
    kind: "Java console application",
    summary:
      "A menu-driven Java application with role-based login that keeps employee, attendance and leave records in MySQL and builds reports from SQL queries.",
    features: [
      "Separate admin and employee logins",
      "Daily attendance with check-in and check-out times",
      "Leave requests: apply, review and update status",
      "Attendance and leave reports",
    ],
    tech: ["Java", "JDBC", "MySQL"],
    image: "/images/employee_attendance_console.webp",
    imageAlt: "Employee attendance system console menu",
    githubUrl: "https://github.com/KARTHI212006/Employee-Attendance-Tracking-System",
    liveUrl: null,
  },
];

export const experience = [
  {
    id: "zen1",
    role: "IoT Intern",
    company: "ZEN 1 TECHPARK",
    location: "Coimbatore, Tamil Nadu",
    period: "22 Jun 2026 — 25 Jul 2026",
    duration: "34 days",
    points: [
      "Worked with IoT devices and embedded systems, integrating sensors for monitoring",
      "Assisted with testing and debugging",
      "Gained hands-on experience building practical IoT applications",
    ],
    certificate: "/certificates/zen1_internship_certificate.webp",
  },
];

export interface Credential {
  id: string;
  title: string;
  issuer: string | null;
  date: string | null;
  image: string | null;
  /** Visible ID only when printed on the certificate itself. */
  credentialId?: string;
  note?: string;
}

export const credentials: Credential[] = [
  {
    id: "zen1",
    title: "Internship — Internet of Things",
    issuer: "ZEN 1 TECHPARK, Coimbatore",
    date: "Jun — Jul 2026",
    image: "/certificates/zen1_internship_certificate.webp",
  },
  {
    id: "kec-iot",
    title: "Hands-on IoT Bootcamp: Idea to Prototype",
    issuer: "Kongu Engineering College, Perundurai",
    date: "10 Apr 2026",
    image: "/certificates/kongu_iot_bootcamp_certificate.webp",
  },
  {
    id: "novitech",
    title: "30 Days MasterClass in Full Stack Development",
    issuer: "NoviTech R&D Private Limited",
    date: "Jun — Jul 2025",
    image: "/certificates/novitech_fullstack_certificate.webp",
    credentialId: "NT_B41FSD290",
  },
  {
    id: "kit-ai",
    title: "AI Boot Camp",
    issuer: "Kongu Institute of Technology",
    date: null,
    image: null,
  },
  {
    id: "ai-for-everyone",
    title: "AI For Everyone",
    issuer: "DeepLearning.AI",
    date: null,
    image: null,
  },
  {
    id: "coreldraw",
    title: "CorelDraw Course",
    issuer: null,
    date: null,
    image: null,
  },
];

export const repos = [
  { name: "next-program-", label: "GameVault (React)", lang: "JavaScript", url: "https://github.com/KARTHI212006/next-program-" },
  { name: "BusbookingSystemManagement", label: "Bus Booking System", lang: "Java", url: "https://github.com/KARTHI212006/BusbookingSystemManagement" },
  { name: "Employee-Attendance-Tracking-System", label: "Attendance Tracker", lang: "Java", url: "https://github.com/KARTHI212006/Employee-Attendance-Tracking-System" },
  { name: "game-vault", label: "GameVault (PHP prototype)", lang: "PHP", url: "https://github.com/KARTHI212006/game-vault" },
  { name: "Portfolio-", label: "This portfolio", lang: "TypeScript", url: "https://github.com/KARTHI212006/Portfolio-" },
];
