import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  FolderGit2,
  Github,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  School,
  Send,
  Server,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";

import { languages, useLanguage } from "../i18n/LanguageContext";
import {
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "../lib/contact-validation";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
});

function MonogramMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#123c3a" />
      <path
        d="M14 50V14h22M14 32h16M14 50h22"
        fill="none"
        stroke="#f3ede2"
        strokeWidth="6"
        strokeLinecap="square"
      />
      <path
        d="M38 14l12 18-12 18"
        fill="none"
        stroke="#e08a4a"
        strokeWidth="6"
      />
    </svg>
  );
}

function PortfolioPage() {
  const { lang, t, setLang } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [values, setValues] = useState<ContactValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const navItems = [
    { href: "#hero", label: t.nav.hero },
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#projects", label: t.nav.projects },
    { href: "#career", label: t.nav.career },
    { href: "#contact", label: t.nav.contact },
  ];

  const skillIcons = [Code2, Server, Layers];

  function handleFieldChange(field: keyof ContactValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitted) setSubmitted(false);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateContact(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
    setValues({ name: "", email: "", message: "" });
  }

  return (
    <div className="min-h-screen bg-[#fcfbf8] text-[#162423]">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#e2e7e4] bg-[#fcfbf8]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#hero"
            className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c3a]"
          >
            <MonogramMark className="h-9 w-9 shrink-0" />
            <span className="text-sm font-semibold tracking-tight text-[#123c3a] sm:text-base">
              Esra Zhibek
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#3b4e4c] transition-colors hover:text-[#123c3a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123c3a]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Language Switcher + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={t.nav.language}
              className="inline-flex rounded-lg border border-[#d6dedb] bg-[#f4f1ea] p-0.5"
            >
              {languages.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLang(item.code)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#123c3a] ${
                      active
                        ? "bg-[#123c3a] text-[#f3ede2] shadow-xs"
                        : "text-[#3b4e4c] hover:text-[#123c3a]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={t.nav.menu}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d6dedb] bg-white text-[#123c3a] hover:bg-[#f4f1ea] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c3a] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile"
            className="border-t border-[#e2e7e4] bg-[#fcfbf8] px-4 py-3 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-md px-2 py-1.5 text-sm font-medium text-[#2c3d3b] hover:bg-[#f4f1ea] hover:text-[#123c3a]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main>
        {/* 1. Hero Section */}
        <section
          id="hero"
          className="scroll-mt-20 border-b border-[#e2e7e4] bg-gradient-to-b from-[#f4f1ea]/70 to-[#fcfbf8]"
        >
          <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-[1fr_auto] md:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#d6dedb] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#123c3a]">
                <span className="h-2 w-2 rounded-full bg-[#e08a4a]" />
                {t.hero.kicker}
              </p>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#123c3a] sm:text-5xl">
                {t.hero.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-[#8c4b1f] sm:text-xl">
                {t.hero.subtitle}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3b4e4c]">
                {t.hero.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#123c3a] px-5 py-2.5 text-sm font-semibold text-[#f3ede2] transition-colors hover:bg-[#0e302e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c3a]"
                >
                  {t.hero.ctaProjects}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/esrarustemoglu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#c7d3cf] bg-white px-5 py-2.5 text-sm font-semibold text-[#123c3a] transition-colors hover:bg-[#f4f1ea] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c3a]"
                >
                  <Github className="h-4 w-4" />
                  {t.hero.ctaGithub}
                </a>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <div className="rounded-3xl border border-[#dce3e0] bg-white p-6 shadow-sm">
                <MonogramMark className="h-32 w-32 sm:h-40 sm:w-40" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. About & Education */}
        <section id="about" className="scroll-mt-20 border-b border-[#e2e7e4]">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#123c3a] sm:text-3xl">
              {t.about.title}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#465957]">{t.about.lead}</p>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {/* Education Column */}
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-[#123c3a]">
                  <GraduationCap className="h-5 w-5 text-[#e08a4a]" />
                  {t.about.educationTitle}
                </h3>
                <div className="mt-4 space-y-4">
                  <article className="rounded-xl border border-[#dce3e0] bg-white p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-[#162423]">
                        {t.about.university.name}
                      </h4>
                      <span className="shrink-0 rounded-full bg-[#e8f0ee] px-2.5 py-0.5 text-xs font-medium text-[#123c3a]">
                        {t.about.university.note}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#465957]">
                      {t.about.university.degree}
                    </p>
                  </article>

                  <article className="rounded-xl border border-[#dce3e0] bg-white p-5">
                    <div className="flex items-start gap-3">
                      <School className="mt-0.5 h-5 w-5 shrink-0 text-[#123c3a]" />
                      <div>
                        <h4 className="font-semibold text-[#162423]">
                          {t.about.school.name}
                        </h4>
                        <p className="mt-1 text-sm text-[#465957]">
                          {t.about.school.note}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              {/* Interests Column */}
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-[#123c3a]">
                  <Compass className="h-5 w-5 text-[#e08a4a]" />
                  {t.about.interestsTitle}
                </h3>
                <div className="mt-4 space-y-4">
                  {t.about.interests.map((interest) => (
                    <article
                      key={interest.title}
                      className="rounded-xl border border-[#dce3e0] bg-white p-5"
                    >
                      <h4 className="font-semibold text-[#162423]">{interest.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#465957]">
                        {interest.text}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Skills & Completed Subjects */}
        <section
          id="skills"
          className="scroll-mt-20 border-b border-[#e2e7e4] bg-[#f7f5ef]/70"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#123c3a] sm:text-3xl">
              {t.skills.title}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#465957]">{t.skills.lead}</p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {t.skills.groups.map((group, idx) => {
                const Icon = skillIcons[idx % skillIcons.length];
                return (
                  <article
                    key={group.title}
                    className="rounded-xl border border-[#dce3e0] bg-white p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8f0ee] text-[#123c3a]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-semibold text-[#162423]">{group.title}</h3>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-[#d6dedb] bg-[#fcfbf8] px-2.5 py-1 text-xs font-medium text-[#1f3331]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            {/* Completed IT Coursework */}
            <div className="mt-8 rounded-xl border border-[#dce3e0] bg-white p-6">
              <h3 className="flex items-center gap-2 text-base font-semibold text-[#123c3a]">
                <BookOpen className="h-5 w-5 text-[#e08a4a]" />
                {t.skills.courseworkTitle}
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {t.skills.coursework.map((subject) => (
                  <li
                    key={subject}
                    className="flex items-center gap-2 rounded-lg bg-[#f4f1ea]/80 px-3 py-2 text-sm text-[#1f3331]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#123c3a]" />
                    <span>{subject}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Featured Projects */}
        <section id="projects" className="scroll-mt-20 border-b border-[#e2e7e4]">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#123c3a] sm:text-3xl">
              {t.projects.title}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#465957]">
              {t.projects.lead}
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {t.projects.items.map((project) => {
                const isCli = project.tags.includes("CLI");
                return (
                  <article
                    key={project.name}
                    className="flex flex-col justify-between rounded-xl border border-[#dce3e0] bg-white p-6 shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f0ee] px-2.5 py-0.5 text-xs font-semibold text-[#123c3a]">
                          {isCli ? (
                            <Terminal className="h-3.5 w-3.5" />
                          ) : (
                            <FolderGit2 className="h-3.5 w-3.5" />
                          )}
                          {project.type}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-[#162423]">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#465957]">
                        {project.description}
                      </p>
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[#eef2f0] pt-4">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md bg-[#f4f1ea] px-2.5 py-1 text-xs font-medium text-[#123c3a]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Future Career Plans */}
        <section
          id="career"
          className="scroll-mt-20 border-b border-[#e2e7e4] bg-[#f7f5ef]/70"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#123c3a] sm:text-3xl">
              {t.career.title}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#465957]">{t.career.lead}</p>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {t.career.goals.map((goal) => (
                <article
                  key={goal.title}
                  className="rounded-xl border border-[#dce3e0] bg-white p-6"
                >
                  <h3 className="text-lg font-semibold text-[#123c3a]">{goal.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#465957]">
                    {goal.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Contact & Privacy Statement */}
        <section id="contact" className="scroll-mt-20">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#123c3a] sm:text-3xl">
              {t.contact.title}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#465957]">{t.contact.lead}</p>

            <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
              {/* Client-Side Validated Contact Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[#dce3e0] bg-white p-6"
              >
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#162423]"
                    >
                      {t.contact.form.name}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      placeholder={t.contact.form.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className="mt-1.5 w-full rounded-lg border border-[#c7d3cf] bg-[#fcfbf8] px-3.5 py-2 text-sm text-[#162423] placeholder:text-[#6f8280] focus:border-[#123c3a] focus:outline-2 focus:outline-offset-0 focus:outline-[#123c3a]"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#b42318]"
                      >
                        {t.contact.errors[errors.name]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#162423]"
                    >
                      {t.contact.form.email}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      placeholder={t.contact.form.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#c7d3cf] bg-[#fcfbf8] px-3.5 py-2 text-sm text-[#162423] placeholder:text-[#6f8280] focus:border-[#123c3a] focus:outline-2 focus:outline-offset-0 focus:outline-[#123c3a]"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#b42318]"
                      >
                        {t.contact.errors[errors.email]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#162423]"
                    >
                      {t.contact.form.message}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleFieldChange("message", e.target.value)}
                      placeholder={t.contact.form.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#c7d3cf] bg-[#fcfbf8] px-3.5 py-2 text-sm text-[#162423] placeholder:text-[#6f8280] focus:border-[#123c3a] focus:outline-2 focus:outline-offset-0 focus:outline-[#123c3a]"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#b42318]"
                      >
                        {t.contact.errors[errors.message]}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#123c3a] px-5 py-2.5 text-sm font-semibold text-[#f3ede2] transition-colors hover:bg-[#0e302e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123c3a]"
                  >
                    <Send className="h-4 w-4" />
                    {t.contact.form.submit}
                  </button>

                  {submitted && (
                    <div
                      role="status"
                      className="flex items-start gap-2 rounded-lg border border-[#b7dccb] bg-[#eef8f3] p-3 text-sm text-[#123c3a]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#123c3a]" />
                      <span>{t.contact.form.success}</span>
                    </div>
                  )}
                </div>
              </form>

              {/* Direct GitHub + Privacy Statement */}
              <div className="space-y-5">
                <div className="rounded-xl border border-[#dce3e0] bg-white p-6">
                  <h3 className="flex items-center gap-2 text-base font-semibold text-[#123c3a]">
                    <Mail className="h-4 w-4 text-[#e08a4a]" />
                    GitHub
                  </h3>
                  <a
                    href="https://github.com/esrarustemoglu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#d6dedb] bg-[#fcfbf8] px-4 py-2 text-sm font-medium text-[#123c3a] transition-colors hover:bg-[#f4f1ea]"
                  >
                    <Github className="h-4 w-4" />
                    <span>{t.contact.githubLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <aside
                  aria-labelledby="privacy-heading"
                  className="rounded-xl border border-[#dce3e0] bg-[#f4f1ea]/80 p-6"
                >
                  <h3
                    id="privacy-heading"
                    className="flex items-center gap-2 text-base font-semibold text-[#123c3a]"
                  >
                    <ShieldCheck className="h-5 w-5 text-[#123c3a]" />
                    {t.contact.privacyTitle}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#3b4e4c]">
                    {t.contact.privacy.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#123c3a]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e2e7e4] bg-[#fcfbf8] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 text-xs text-[#465957] sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {t.footer}
          </p>
          <a
            href="https://github.com/esrarustemoglu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#123c3a] hover:underline"
          >
            <Github className="h-3.5 w-3.5" />
            github.com/esrarustemoglu
          </a>
        </div>
      </footer>
    </div>
  );
}