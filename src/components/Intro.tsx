import { GithubIcon, LinkedinIcon, MailIcon, GlobeIcon, ArrowIcon } from "./icons";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/yusyuan9224", Icon: GithubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yusyuan-liu-32b89a343/", Icon: LinkedinIcon },
  { label: "Email", href: "mailto:bswen0424@gmail.com", Icon: MailIcon },
  { label: "Portfolio", href: "https://yuxuan-dev-portfolio.vercel.app/", Icon: GlobeIcon },
];

const WORK = [
  {
    group: "Local-first AI — a 7B model, 100% offline",
    items: [
      { name: "ClauseLens", note: "Traditional-Chinese contract risk reviewer", href: "https://github.com/yusyuan9224/clauselens" },
      { name: "RAGGauge", note: "self-hosted RAG evaluation dashboard", href: "https://github.com/yusyuan9224/raggauge" },
      { name: "DocWarden", note: "agentic knowledge bot that refuses to hallucinate", href: "https://github.com/yusyuan9224/docwarden" },
    ],
  },
  {
    group: "Frontend & creative — extracted from the AI work",
    items: [
      { name: "Kindling UI", note: "the shadcn for local AI · npm", href: "https://github.com/yusyuan9224/kindling-ui" },
      { name: "Latentscape", note: "see your RAG think — WebGL", href: "https://github.com/yusyuan9224/latentscape" },
      { name: "Murmuration", note: "this particle field, as art", href: "https://github.com/yusyuan9224/murmuration" },
    ],
  },
];

export function Intro() {
  return (
    <div className="pointer-events-none flex min-h-dvh w-full flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mm-fade-up w-full max-w-2xl" style={{ textShadow: "0 2px 48px rgba(0,0,0,0.75)" }}>
        {/* Availability */}
        <span className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mm-mono text-[11px] text-mm-muted backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-mm-trust" style={{ background: "#34d399" }} />
          Available · Taipei
        </span>

        {/* Name */}
        <p className="mt-6 font-mm-mono text-[12px] uppercase tracking-[0.3em] text-mm-faint">
          Hi, I&apos;m
        </p>
        <h1 className="mt-2 text-5xl font-semibold tracking-tight text-mm-fg sm:text-7xl">
          Justin Liu
          <span className="ml-3 align-middle text-2xl font-normal text-mm-muted sm:text-3xl">劉宇軒</span>
        </h1>

        {/* Tagline + bio */}
        <p className="mt-4 text-base text-mm-fg sm:text-lg">
          Full-Stack Developer building for <b className="font-semibold">web</b>,{" "}
          <b className="font-semibold">iOS</b> &amp; <b className="font-semibold">automation</b>.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-mm-muted sm:text-base">
          With a growing focus on <span className="text-mm-accent">local-first AI</span> — building
          offline RAG tools that make small models trustworthy.
        </p>

        {/* Socials */}
        <nav className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/12 bg-white/5 px-3 py-2 text-xs text-mm-muted backdrop-blur transition-colors hover:border-mm-accent/50 hover:text-mm-fg"
            >
              <Icon className="text-sm" />
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* Selected work */}
      <div className="mm-fade-up pointer-events-auto mt-12 grid w-full max-w-3xl gap-6 sm:grid-cols-2" style={{ animationDelay: "0.15s" }}>
        {WORK.map((col) => (
          <div key={col.group} className="text-left">
            <p className="mb-2 font-mm-mono text-[10px] uppercase tracking-widest text-mm-faint">
              {col.group}
            </p>
            <ul className="space-y-1.5">
              {col.items.map((it) => (
                <li key={it.name}>
                  <a
                    href={it.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-white/5"
                  >
                    <span className="font-medium text-mm-fg">{it.name}</span>
                    <ArrowIcon className="shrink-0 text-[11px] text-mm-faint transition-colors group-hover:text-mm-accent" />
                    <span className="truncate text-xs text-mm-muted">{it.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mm-fade-up pointer-events-none mt-10 font-mm-mono text-[10px] text-mm-faint" style={{ animationDelay: "0.3s" }}>
        ~80k GPU particles, seeded by the embedding clusters of this work · move your cursor
      </p>
    </div>
  );
}
