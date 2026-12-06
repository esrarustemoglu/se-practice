import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: { title: "Rustemoglu Esra Zhibek — Information Systems Student", description: "Portfolio of Rustemoglu Esra Zhibek, Information Systems student at KBTU: full-stack web, Linux and DevOps." },
  nav: { hero: "Home", about: "About", skills: "Skills", projects: "Projects", career: "Career", contact: "Contact", menu: "Menu", language: "Language" },
  hero: {
    kicker: "Portfolio",
    name: "Rustemoglu Esra Zhibek",
    subtitle: "Information Systems Student at KBTU",
    intro: "I build full-stack web applications and command-line tools, and I enjoy automating Linux systems. I care about clean code, clear interfaces and reliable infrastructure.",
    ctaProjects: "View projects",
    ctaGithub: "GitHub",
  },
  about: {
    title: "About & Education",
    lead: "I study how software, data and people work together — and I like turning that into working products.",
    educationTitle: "Education",
    university: { name: "Kazakh-British Technical University (KBTU)", degree: "BSc in Information Systems", note: "Currently studying" },
    school: { name: "Abai Gymnasium", note: "Secondary education" },
    interestsTitle: "Interests",
    interests: [
      { title: "Full-stack web development", text: "Building interfaces and the APIs behind them, from component design to database schema." },
      { title: "Linux & DevOps automation", text: "Shell scripting, containers and pipelines that make deployments repeatable." },
      { title: "Software engineering", text: "Maintainable architecture, testing and version control as everyday practice." },
    ],
  },
  skills: {
    title: "Skills & Completed Subjects",
    lead: "Tools I work with and the coursework behind them.",
    groups: [
      { title: "Frontend & Web", items: ["React", "Angular", "TypeScript", "Tailwind CSS"] },
      { title: "Backend & CLI", items: ["Python", "Java", "Django REST Framework", "PostgreSQL"] },
      { title: "DevOps & Systems", items: ["Linux", "Docker", "Git", "CI/CD", "Networking"] },
    ],
    courseworkTitle: "Completed IT coursework",
    coursework: ["Object-Oriented Programming", "Web Development", "Databases", "Algorithms and Data Structures", "Operating Systems", "Computer Networks"],
  },
  projects: {
    title: "Featured Projects",
    lead: "Selected work from coursework and personal practice.",
    items: [
      { name: "FitSlot Gym", type: "Web application", description: "A full-stack gym booking web application with session scheduling and waiting list management, so members can reserve a slot or queue for a full class.", tags: ["Angular", "TypeScript", "REST API"] },
      { name: "RecipeHub", type: "Web platform", description: "A full-stack social recipe-sharing web platform with user authentication and recipe browsing, where people publish and discover recipes.", tags: ["Angular", "Django REST Framework"] },
      { name: "Student Portal CLI", type: "Terminal CLI tool", description: "A terminal-based command-line tool — not a website — for managing student academic records and course workflows directly from the shell.", tags: ["Python", "Java", "CLI"] },
    ],
  },
  career: {
    title: "Future Career Plans",
    lead: "Where I am heading after graduation.",
    goals: [
      { title: "Software engineering", text: "Grow as a software engineer building dependable, well-tested products used by real people." },
      { title: "DevOps & systems architecture", text: "Design infrastructure and delivery pipelines that keep systems fast, secure and easy to operate." },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Have a question or an idea? Find me on GitHub or send a message.",
    githubLabel: "github.com/esrarustemoglu",
    form: { name: "Name", email: "Email", message: "Message", submit: "Send message", success: "Thank you! Your message has been checked and accepted.", namePlaceholder: "Your name", emailPlaceholder: "you@example.com", messagePlaceholder: "Write your message…" },
    errors: { nameRequired: "Please enter your name.", nameLong: "Name must be under 100 characters.", emailRequired: "Please enter your email.", emailInvalid: "Please enter a valid email address.", messageShort: "Message must be at least 10 characters.", messageLong: "Message must be under 1000 characters." },
    privacyTitle: "Privacy Statement",
    privacy: ["This site uses zero cookies.", "This site uses zero trackers or analytics.", "Form data is checked only in your browser and is never stored on a server."],
  },
  footer: "Rustemoglu Esra Zhibek",
};
