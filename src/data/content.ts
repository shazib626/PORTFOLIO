// ─────────────────────────────────────────────────────────
// EDIT ME: All portfolio content lives here. Change text,
// links, and lists in this one file — the rest of the site
// updates automatically.
// ─────────────────────────────────────────────────────────

export const profile = {
  name: "Shazib Payawala",
  displayName: "Shazib Dev",
  nickname: "Shaz",
  role: "Freelance Full Stack Developer",
  location: "Ahmedabad, Gujarat, India",
  timezone: "IST (GMT+5:30)",
  languages: ["English", "Hindi", "Gujarati"],
  email: "codebyshaz@gmail.com",
  whatsapp: "919924311752", // international format, no + or spaces
  github: "https://github.com/shazib626",
  avatar: "/avatar.png",
  shortBio:
    "I build fast, clean, and easy-to-use web experiences — and I genuinely enjoy every part of it.",
  longBio:
    "I enjoy building websites and web applications that are fast, clean, and easy to use. I'm always learning, experimenting with new technologies, and turning ideas into real projects. For me, coding isn't just a skill — it's something I genuinely enjoy doing every day.",
};

export const skills = {
  Frontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Bootstrap", "Redux"],
  Backend: ["Node.js", "Express.js", "REST API", "GraphQL", "JWT"],
  Database: ["MongoDB", "MySQL", "PostgreSQL", "Prisma", "Firebase"],
  "Tools & Cloud": ["Git", "GitHub", "Docker", "AWS", "Vercel", "Netlify", "Cloudflare", "Postman", "Figma", "VS Code"],
  Integrations: ["Stripe", "OpenAI API"],
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  link: string;
  accent: "cyan" | "violet";
};

export const projects: Project[] = [
  {
    slug: "z21-store",
    name: "Z21 Store",
    description: "Self-built e-commerce platform, from architecture to checkout.",
    longDescription:
      "A modern e-commerce platform I designed and built end-to-end — product catalog, cart, and order flow, hosted on Firebase for fast, reliable delivery.",
    tech: ["Firebase", "JavaScript", "HTML5", "CSS3"],
    link: "https://z21-store-68be8.web.app/",
    accent: "cyan",
  },
  {
    slug: "sambhav-dental-care",
    name: "Sambhav Dental Care",
    description: "Client website built for online presence and new patient leads.",
    longDescription:
      "A clean, trust-building website for a dental clinic, built to strengthen their online presence and generate new patient inquiries.",
    tech: ["Web Design", "Netlify"],
    link: "https://sambhavdentalcare.netlify.app/",
    accent: "violet",
  },
];

export const services = [
  {
    title: "Frontend Development",
    description: "Responsive, accessible interfaces built with React and Next.js that feel fast and look sharp.",
  },
  {
    title: "Backend & APIs",
    description: "Reliable server-side logic, REST/GraphQL APIs, and authentication built on Node.js and Express.",
  },
  {
    title: "Database Design",
    description: "Schema design and data modeling across SQL and NoSQL — MongoDB, PostgreSQL, MySQL, Prisma.",
  },
  {
    title: "Full-Stack Web Apps",
    description: "End-to-end products — from idea to deployed application — built and shipped solo.",
  },
  {
    title: "Deployment & DevOps",
    description: "CI/CD-ready deployments on Vercel, Netlify, and Cloudflare, with Docker where it counts.",
  },
];

export const testimonials = [
  {
    quote:
      "Add your first client testimonial here — keep it short, specific, and in their own words.",
    name: "Client Name",
    role: "Project / Company",
  },
  {
    quote:
      "Add your second client testimonial here — mention the result they got, not just how it felt.",
    name: "Client Name",
    role: "Project / Company",
  },
];

export const socials = [
  { label: "GitHub", href: profile.github },
  { label: "Email", href: `mailto:${profile.email}` },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];
