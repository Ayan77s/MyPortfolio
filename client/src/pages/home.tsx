import { useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Sparkles,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

const profile = {
  name: "Avery Nova",
  role: "Creative Frontend Engineer",
  location: "Remote / NYC",
  headline:
    "I build immersive interfaces that feel like music—tight systems, neon motion, and pixel-perfect craft.",
  availability: "Open for freelance + full-time",
  email: "hello@yourdomain.com",
  socials: {
    github: "https://github.com/",
    website: "https://example.com",
  },
};

const experiences = [
  {
    company: "Nightwave Studio",
    title: "Senior Frontend Engineer",
    period: "2023 — Now",
    points: [
      "Shipped a motion-first design system used across 6 product surfaces.",
      "Reduced page transition jank with route-level animation + split bundles.",
      "Partnered with design to codify tokens (color/space/type) into Tailwind v4 variables.",
    ],
    tags: ["React", "TypeScript", "Motion"],
  },
  {
    company: "HoloCommerce",
    title: "Frontend Engineer",
    period: "2021 — 2023",
    points: [
      "Built a modular storefront UI kit with accessible primitives.",
      "Improved conversion by 12% via checkout UX refinements.",
      "Led performance pass: image strategy + skeletons + cache-aware fetching.",
    ],
    tags: ["UI Systems", "Performance", "Accessibility"],
  },
];

const projects = [
  {
    id: "prism",
    title: "PRISM — Generative Landing Kit",
    desc: "A component playground for neon gradients, glass surfaces, and motion presets.",
    highlights: ["Theme tokens", "Composable blocks", "Animated transitions"],
    stack: ["React", "Tailwind", "Framer Motion"],
    href: "#",
    github: "#",
  },
  {
    id: "afterglow",
    title: "Afterglow Analytics",
    desc: "A dashboard prototype with realtime-feel microinteractions (client-only mock).",
    highlights: ["Charts", "Command palette", "Dark UI"],
    stack: ["React", "Recharts", "Radix"],
    href: "#",
    github: "#",
  },
  {
    id: "flux",
    title: "Flux Portfolio",
    desc: "A portfolio template with page sections, sticky nav, and scroll-based reveals.",
    highlights: ["Case study layout", "Responsive", "Polished typography"],
    stack: ["React", "TypeScript", "Design tokens"],
    href: "#",
    github: "#",
  },
];

const skills = {
  primary: [
    "React",
    "TypeScript",
    "Design Systems",
    "Animation",
    "Accessibility",
    "Performance",
  ],
  tools: ["Framer Motion", "Radix UI", "Tailwind v4", "Vite", "Figma"],
  bonus: ["Three.js", "WebGL", "Shader basics", "Storytelling"],
};

const education = [
  {
    school: "Digital Arts Institute",
    degree: "B.S. Computer Science",
    period: "2017 — 2021",
    details: "Focus: HCI, creative coding, and interactive systems.",
  },
];

function SectionHeader(props: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-6" id={props.id}>
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-hidden className="inline-flex text-primary">
            {props.icon}
          </span>
          <span data-testid={`text-eyebrow-${props.eyebrow.toLowerCase().replace(/\s+/g, "-")}`}>
            {props.eyebrow}
          </span>
        </div>
        <h2
          className="mt-2 font-[var(--font-serif)] text-2xl tracking-tight text-glow sm:text-3xl"
          data-testid={`text-section-title-${props.title
            .toLowerCase()
            .replace(/\s+/g, "-")}`}
        >
          {props.title}
        </h2>
        {props.subtitle ? (
          <p
            className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base"
            data-testid={`text-section-subtitle-${props.title
              .toLowerCase()
              .replace(/\s+/g, "-")}`}
          >
            {props.subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function PillList(props: { items: string[]; testIdPrefix: string }) {
  return (
    <div className="flex flex-wrap gap-2" data-testid={`list-${props.testIdPrefix}`}>
      {props.items.map((s) => (
        <Badge
          key={s}
          variant="secondary"
          className="border border-border/60 bg-background/30 backdrop-blur"
          data-testid={`badge-${props.testIdPrefix}-${s.toLowerCase().replace(/\s+/g, "-")}`}
        >
          {s}
        </Badge>
      ))}
    </div>
  );
}

export default function Home() {
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const nav = useMemo(
    () => [
      { href: "#about", label: "About" },
      { href: "#experience", label: "Experience" },
      { href: "#skills", label: "Skills" },
      { href: "#projects", label: "Projects" },
      { href: "#education", label: "Education" },
      { href: "#contact", label: "Contact" },
    ],
    [],
  );

  return (
    <div className="min-h-screen">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:ring-2 focus:ring-ring"
        data-testid="link-skip"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl surface ring-glow">
              <Sparkles className="h-5 w-5 text-primary" strokeWidth={2.2} />
            </div>
            <div className="leading-tight">
              <div
                className="font-[var(--font-serif)] tracking-tight"
                data-testid="text-brand"
              >
                {profile.name}
              </div>
              <div
                className="text-xs text-muted-foreground"
                data-testid="text-role"
              >
                {profile.role}
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground hover:surface"
                data-testid={`link-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              className="hidden sm:inline-flex"
              data-testid="button-download"
            >
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </Button>
            <Button asChild data-testid="button-contact">
              <a href="#contact">
                Contact
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main id="content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <section className="relative overflow-hidden rounded-3xl surface noise">
          <div className="absolute inset-0 opacity-60">
            <div className="sparkline absolute inset-x-0 top-10 h-px" />
            <div className="sparkline absolute inset-x-0 top-1/2 h-px" />
            <div className="sparkline absolute inset-x-0 bottom-10 h-px" />
          </div>

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="font-[var(--font-serif)] text-4xl leading-[1.03] tracking-tight text-glow sm:text-5xl"
                data-testid="text-hero-title"
              >
                Interfaces with
                <span className="text-primary"> neon intention</span>.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.05, ease: "easeOut" }}
                className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                data-testid="text-hero-subtitle"
              >
                {profile.headline}
              </motion.p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Badge
                  className="border border-border/70 bg-background/30 backdrop-blur"
                  data-testid="status-availability"
                >
                  <span className="mr-2 inline-flex h-2 w-2 rounded-full bg-accent" />
                  {profile.availability}
                </Badge>
                <div
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                  data-testid="text-location"
                >
                  <MapPin className="h-4 w-4" />
                  {profile.location}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild data-testid="button-view-projects">
                  <a href="#projects">
                    View projects
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>

                <Button
                  variant="secondary"
                  className="ring-glow"
                  asChild
                  data-testid="button-email"
                >
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    Email
                  </a>
                </Button>

                <Button variant="outline" asChild data-testid="button-github">
                  <a href={profile.socials.github} target="_blank" rel="noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <Card className="surface p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground" data-testid="text-stat-label-1">
                      Case studies
                    </div>
                    <Star className="h-4 w-4 text-primary" />
                  </div>
                  <div className="mt-2 font-[var(--font-serif)] text-3xl" data-testid="text-stat-value-1">
                    12
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground" data-testid="text-stat-sub-1">
                    Shipped, documented, and narrated.
                  </p>
                </Card>

                <Card className="surface p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground" data-testid="text-stat-label-2">
                      Perf score
                    </div>
                    <Layers className="h-4 w-4 text-secondary" />
                  </div>
                  <div className="mt-2 font-[var(--font-serif)] text-3xl" data-testid="text-stat-value-2">
                    98
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground" data-testid="text-stat-sub-2">
                    Fast by design, not by luck.
                  </p>
                </Card>

                <Card className="surface p-5 sm:col-span-2 lg:col-span-1">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground" data-testid="text-stat-label-3">
                      Design systems
                    </div>
                    <Briefcase className="h-4 w-4 text-accent" />
                  </div>
                  <div className="mt-2 font-[var(--font-serif)] text-3xl" data-testid="text-stat-value-3">
                    6
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground" data-testid="text-stat-sub-3">
                    Tokens → components → product.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-10 grid gap-10">
          <section id="about" className="scroll-mt-24">
            <SectionHeader
              icon={<Sparkles className="h-4 w-4" />}
              eyebrow="About"
              title="Signal through the noise"
              subtitle="A short story, the way you’d tell it to a collaborator."
            />
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <Card className="surface noise p-6 lg:col-span-7">
                <p className="text-sm leading-relaxed text-muted-foreground" data-testid="text-about-body">
                  I’m a frontend engineer who loves the overlap between design and engineering. My sweet spot is
                  building interfaces that are calm to use, exciting to look at, and efficient under the hood.
                  I enjoy translating brand + motion into reusable systems.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Badge className="bg-primary/20 text-primary" data-testid="badge-about-1">
                    Motion-first UI
                  </Badge>
                  <Badge className="bg-secondary/20 text-secondary" data-testid="badge-about-2">
                    Token systems
                  </Badge>
                  <Badge className="bg-accent/20 text-accent" data-testid="badge-about-3">
                    Performance
                  </Badge>
                </div>
              </Card>

              <Card className="surface p-6 lg:col-span-5">
                <div className="text-sm text-muted-foreground" data-testid="text-now-label">
                  Now playing
                </div>
                <div className="mt-3 space-y-3">
                  <div className="flex items-center justify-between gap-4" data-testid="row-now-1">
                    <div>
                      <div className="text-sm" data-testid="text-now-title-1">
                        Building a portfolio kit
                      </div>
                      <div className="text-xs text-muted-foreground" data-testid="text-now-sub-1">
                        sections, nav, and scroll reveal
                      </div>
                    </div>
                    <Badge variant="secondary" data-testid="badge-now-1">
                      WIP
                    </Badge>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-4" data-testid="row-now-2">
                    <div>
                      <div className="text-sm" data-testid="text-now-title-2">
                        Refining motion tokens
                      </div>
                      <div className="text-xs text-muted-foreground" data-testid="text-now-sub-2">
                        easing, duration, stagger
                      </div>
                    </div>
                    <Badge variant="secondary" data-testid="badge-now-2">
                      2.0
                    </Badge>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          <section id="experience" className="scroll-mt-24">
            <SectionHeader
              icon={<Briefcase className="h-4 w-4" />}
              eyebrow="Experience"
              title="Proof in the timeline"
              subtitle="Roles, outcomes, and the kind of impact you can feel."
            />

            <div className="mt-6 grid gap-4">
              {experiences.map((e, idx) => (
                <Card key={e.company} className="surface noise p-6" data-testid={`card-experience-${idx}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-[var(--font-serif)] text-xl" data-testid={`text-exp-title-${idx}`}>
                        {e.title}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-exp-company-${idx}`}>
                        {e.company}
                      </div>
                    </div>
                    <Badge className="border border-border/60 bg-background/30" data-testid={`text-exp-period-${idx}`}>
                      {e.period}
                    </Badge>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {e.points.map((p, pIdx) => (
                      <li key={pIdx} className="flex gap-2" data-testid={`text-exp-point-${idx}-${pIdx}`}>
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/80" aria-hidden />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <PillList items={e.tags} testIdPrefix={`exp-tags-${idx}`} />
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section id="skills" className="scroll-mt-24">
            <SectionHeader
              icon={<Star className="h-4 w-4" />}
              eyebrow="Skills"
              title="The toolkit"
              subtitle="Strong fundamentals, expressive motion, and a taste for polish."
            />

            <div className="mt-6 grid gap-4 lg:grid-cols-12">
              <Card className="surface p-6 lg:col-span-6">
                <div className="text-sm text-muted-foreground" data-testid="text-skills-primary-label">
                  Core
                </div>
                <div className="mt-4">
                  <PillList items={skills.primary} testIdPrefix="skills-core" />
                </div>
              </Card>
              <Card className="surface p-6 lg:col-span-6">
                <div className="text-sm text-muted-foreground" data-testid="text-skills-tools-label">
                  Tools
                </div>
                <div className="mt-4">
                  <PillList items={skills.tools} testIdPrefix="skills-tools" />
                </div>
              </Card>
              <Card className="surface noise p-6 lg:col-span-12">
                <div className="text-sm text-muted-foreground" data-testid="text-skills-bonus-label">
                  Bonus
                </div>
                <div className="mt-4">
                  <PillList items={skills.bonus} testIdPrefix="skills-bonus" />
                </div>
              </Card>
            </div>
          </section>

          <section id="projects" className="scroll-mt-24">
            <SectionHeader
              icon={<Layers className="h-4 w-4" />}
              eyebrow="Projects"
              title="Selected work"
              subtitle="A mix of product work, prototypes, and experiments."
            />

            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {projects.map((p) => (
                <Card key={p.id} className="surface noise p-6" data-testid={`card-project-${p.id}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-[var(--font-serif)] text-xl" data-testid={`text-project-title-${p.id}`}>
                        {p.title}
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground" data-testid={`text-project-desc-${p.id}`}>
                        {p.desc}
                      </p>
                    </div>
                    <Star className="h-4 w-4 text-primary" />
                  </div>

                  <div className="mt-4 space-y-2">
                    {p.highlights.map((h, idx) => (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground" key={h} data-testid={`text-project-highlight-${p.id}-${idx}`}>
                        <span className="h-1.5 w-1.5 rounded-full bg-secondary/80" aria-hidden />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <PillList items={p.stack} testIdPrefix={`project-stack-${p.id}`} />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <Button variant="secondary" className="flex-1" asChild data-testid={`button-project-live-${p.id}`}>
                      <a href={p.href}>
                        Live
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="outline" className="flex-1" asChild data-testid={`button-project-code-${p.id}`}>
                      <a href={p.github}>
                        Code
                        <Github className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section id="education" className="scroll-mt-24">
            <SectionHeader
              icon={<GraduationCap className="h-4 w-4" />}
              eyebrow="Education"
              title="Background"
              subtitle="Where the craft was sharpened." 
            />

            <div className="mt-6 grid gap-4">
              {education.map((ed, idx) => (
                <Card key={ed.school} className="surface p-6" data-testid={`card-education-${idx}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-[var(--font-serif)] text-xl" data-testid={`text-edu-degree-${idx}`}>
                        {ed.degree}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-edu-school-${idx}`}>
                        {ed.school}
                      </div>
                    </div>
                    <Badge variant="secondary" data-testid={`text-edu-period-${idx}`}>
                      {ed.period}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground" data-testid={`text-edu-details-${idx}`}>
                    {ed.details}
                  </p>
                </Card>
              ))}
            </div>
          </section>

          <section id="contact" className="scroll-mt-24">
            <SectionHeader
              icon={<Mail className="h-4 w-4" />}
              eyebrow="Contact"
              title="Drop a message"
              subtitle="Client-side mock form (no backend). I can wire it up later if you upgrade." 
            />

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <Card className="surface noise p-6 lg:col-span-7">
                <form
                  className="grid gap-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  data-testid="form-contact"
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <div className="mb-2 text-xs text-muted-foreground" data-testid="text-label-name">
                        Name
                      </div>
                      <Input
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <div className="mb-2 text-xs text-muted-foreground" data-testid="text-label-email">
                        Email
                      </div>
                      <Input
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@domain.com"
                        type="email"
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs text-muted-foreground" data-testid="text-label-message">
                      Message
                    </div>
                    <Textarea
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Tell me what you're building..."
                      className="min-h-28"
                      data-testid="input-message"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button type="submit" data-testid="button-submit">
                      Send
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    {submitted ? (
                      <div className="text-sm text-accent" data-testid="status-contact-sent">
                        Message queued (mock). I’ll reply soon.
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground" data-testid="status-contact-idle">
                        Typically respond within 24–48 hours.
                      </div>
                    )}
                  </div>
                </form>
              </Card>

              <Card className="surface p-6 lg:col-span-5">
                <div className="text-sm text-muted-foreground" data-testid="text-contact-direct-label">
                  Direct
                </div>
                <div className="mt-4 space-y-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/20 px-4 py-3 transition hover:surface"
                    data-testid="link-email-direct"
                  >
                    <span className="text-sm">{profile.email}</span>
                    <Mail className="h-4 w-4 text-primary" />
                  </a>

                  <a
                    href={profile.socials.github}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/20 px-4 py-3 transition hover:surface"
                    target="_blank"
                    rel="noreferrer"
                    data-testid="link-github"
                  >
                    <span className="text-sm">GitHub</span>
                    <Github className="h-4 w-4 text-secondary" />
                  </a>

                  <a
                    href={profile.socials.website}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/20 px-4 py-3 transition hover:surface"
                    target="_blank"
                    rel="noreferrer"
                    data-testid="link-website"
                  >
                    <span className="text-sm">Website</span>
                    <ExternalLink className="h-4 w-4 text-accent" />
                  </a>
                </div>

                <Separator className="my-5" />

                <div className="text-sm text-muted-foreground" data-testid="text-contact-note-label">
                  Note
                </div>
                <p className="mt-2 text-sm text-muted-foreground" data-testid="text-contact-note">
                  Want real email delivery, a CMS, or a database-backed contact form? We can upgrade this
                  prototype into a full app when you’re ready.
                </p>
              </Card>
            </div>
          </section>
        </div>

        <footer className="mt-14 border-t border-border/70 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted-foreground" data-testid="text-footer-left">
              © {new Date().getFullYear()} {profile.name}. Built with neon restraint.
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="ghost" asChild data-testid="link-footer-top">
                <a href="#content">Back to top</a>
              </Button>
              <Button variant="ghost" asChild data-testid="link-footer-projects">
                <a href="#projects">Projects</a>
              </Button>
              <Button variant="ghost" asChild data-testid="link-footer-contact">
                <a href="#contact">Contact</a>
              </Button>
            </div>
          </div>
        </footer>
      </main>

      <div className="py-10" />
    </div>
  );
}
