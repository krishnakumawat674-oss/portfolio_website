import { useState } from "react";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const projects = [
  {
    title: "Zenspace",
    kind: "Full-stack",
    description:
      "A task board with accounts. Sign in, create boards, and move tasks between Todo, Doing, and Done. Each person's boards and tasks stay private.",
    stack: ["React", "Tailwind CSS", "Express", "MongoDB", "JWT"],
    live: "https://zenspace-blond-rho.vercel.app",
    code: "https://github.com/krishnakumawat674-oss/task-tracker-app",
    featured: true,
  },
  {
    title: "Notes",
    kind: "Full-stack",
    description:
      "A notes app where you register, then create, edit, search, and delete only your own notes. The React UI talks to an Express API.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://notes-app-seven-beige.vercel.app",
    code: "https://github.com/krishnakumawat674-oss/notes-app",
  },
  {
    title: "Job Tracker",
    kind: "Full-stack",
    description:
      "A web app for tracking job applications, updating their status, and keeping a job search in one place.",
    stack: ["React", "Node.js", "MongoDB"],
    live: "https://job-tracker-frontend-alpha-ivory.vercel.app",
    code: "https://github.com/krishnakumawat674-oss/job_tracker",
  },
  {
    title: "Amazon Clone",
    kind: "Frontend",
    description:
      "A responsive storefront inspired by Amazon, built to practice layout, product UI, and JavaScript interactions.",
    stack: ["React", "Tailwind CSS", "Vite"],
    live: "https://amazon-clone-react-sepia.vercel.app/",
    code: "https://github.com/krishnakumawat674-oss/amazon-clone-react",
  },
];

const skillGroups = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "MongoDB"],
  },
  {
    title: "Tools",
    items: ["Vite", "Git", "GitHub", "Vercel"],
  },
];

const contactLinks = [
  {
    label: "Email",
    value: "krishnakumawat674@gmail.com",
    href: "mailto:krishnakumawat674@gmail.com",
  },
  {
    label: "Phone",
    value: "+91 73578 11654",
    href: "tel:+917357811654",
  },
  {
    label: "GitHub",
    value: "github.com/krishnakumawat674-oss",
    href: "https://github.com/krishnakumawat674-oss",
  },
  {
    label: "LinkedIn",
    value: "Krishna Kumawat",
    href: "https://www.linkedin.com/in/krishna-kumawat-105659364",
  },
];

function ExternalLink({ href, children, variant = "ghost" }) {
  const styles =
    variant === "solid"
      ? "bg-violet-600 text-white hover:bg-violet-500"
      : "border border-white/15 bg-white/5 text-slate-100 hover:border-violet-300/50 hover:bg-white/10";

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${styles}`}
    >
      {children}
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070b14] font-sans text-slate-100">
      <div className="bg-grid pointer-events-none fixed inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.22),transparent_62%)]"
        aria-hidden="true"
      />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b14]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="text-lg font-semibold tracking-tight">
            <span className="text-violet-300">krishna</span>
            <span className="text-slate-200">.dev</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
            >
              Let's talk
            </a>
          </nav>

          <button
            type="button"
            className="rounded-lg border border-white/15 px-3 py-2 text-sm font-medium text-slate-200 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            className="border-t border-white/10 px-5 py-4 md:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-2 py-2 text-base text-slate-200 hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        <section id="home" className="relative scroll-mt-24 px-5 pt-16 pb-20 sm:px-8 sm:pt-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.35fr_0.8fr]">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-violet-200 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                Open to internships
              </p>
              <h1 className="font-display text-5xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Krishna Kumawat
              </h1>
              <p className="mt-4 text-xl font-medium text-violet-200 sm:text-2xl">
                Full-stack developer
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                I build practical web apps with React on the screen and Node,
                Express, and MongoDB behind it. I care about accounts, clear
                interfaces, and shipping something people can actually open.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  See my work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-violet-300/50 hover:bg-white/5"
                >
                  Get in touch
                </a>
                <a
                  href="/Krishna_Kumawat_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-violet-300/50 hover:bg-white/5"
                >
                  Resume
                </a>
              </div>
            </div>

            <aside className="rounded-3xl border border-white/10 bg-[#10182a]/90 p-6 shadow-2xl shadow-black/30">
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-violet-500/20 font-display text-2xl text-violet-100">
                  KK
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">Krishna Kumawat</p>
                  <p className="text-sm text-slate-400">Jaipur, India</p>
                </div>
              </div>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-4">
                  <dt className="text-slate-400">Looking for</dt>
                  <dd className="text-right text-slate-100">Full-stack internship</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-4">
                  <dt className="text-slate-400">Building with</dt>
                  <dd className="text-right text-slate-100">React, Express, MongoDB</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-4">
                  <dt className="text-slate-400">Recent work</dt>
                  <dd className="text-right text-slate-100">Task boards, notes, job tracking</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="work" className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-violet-300 uppercase">
              01 — Work
            </p>
            <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Selected projects
              </h2>
              <p className="max-w-md text-slate-400">
                Apps I have shipped while learning full-stack development. The ones
                below are live.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className={`flex h-full flex-col rounded-3xl border border-white/10 bg-[#10182a] p-6 transition-colors hover:border-violet-300/40 ${
                    project.featured ? "md:col-span-2 md:p-8" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold tracking-[0.16em] text-violet-300 uppercase">
                      {project.kind}
                    </p>
                    {project.featured && (
                      <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-3xl flex-1 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/10 bg-[#070b14] px-3 py-1 text-xs font-medium text-violet-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ExternalLink href={project.live} variant="solid">
                      Live demo
                    </ExternalLink>
                    {project.code && (
                      <ExternalLink href={project.code}>GitHub</ExternalLink>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-violet-300 uppercase">
                02 — About
              </p>
              <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                I learn by shipping
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
                <p>
                  I'm a full-stack developer in Jaipur. I like taking a small idea
                  and making it usable: a React interface, an API, and a database
                  that only shows you your own data.
                </p>
                <p>
                  Zenspace and Notes taught me sign-up, JWT auth, and CRUD that
                  stays in sync with the screen. Job Tracker is where I practiced
                  organizing a real workflow. I'm looking for an internship where
                  I can keep building with a team.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              {[
                {
                  title: "Interfaces people can use",
                  text: "Responsive layouts in React and Tailwind, with clear actions instead of clutter.",
                },
                {
                  title: "APIs and private data",
                  text: "Express routes, MongoDB, and accounts so one user cannot see another's notes or tasks.",
                },
                {
                  title: "What I want next",
                  text: "A full-stack internship. I want code review, real users, and harder problems than solo projects.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-violet-300 uppercase">
              03 — Skills
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              What I use
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-3xl border border-white/10 bg-[#10182a] p-6"
                >
                  <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-violet-300/20 bg-violet-400/10 px-3 py-1.5 text-sm font-medium text-violet-100"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-[#10182a] px-6 py-10 sm:px-10 sm:py-14">
            <p className="text-sm font-semibold tracking-[0.2em] text-violet-300 uppercase">
              04 — Contact
            </p>
            <h2 className="font-display mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Tell me what you're building.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              I'm open to internships, feedback on my projects, and conversations
              about full-stack work. Email or a call both work.
            </p>
            <a
              href="/Krishna_Kumawat_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
            >
              Download resume
            </a>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="rounded-2xl border border-white/10 bg-[#070b14] p-5 transition-colors hover:border-violet-300/40"
                >
                  <p className="text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm font-medium break-all text-violet-200">
                    {item.value}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Krishna Kumawat. Jaipur.</p>
          <a href="#home" className="font-medium text-slate-200 hover:text-white">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
