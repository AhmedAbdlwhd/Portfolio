import { Reveal } from "@/components/motion";
import { Section } from "@/components/section";
import { site } from "@/lib/site";

/** Private, unreleased work: pitch, role and stack only. No links or screenshots. */
export function Building() {
  return (
    <Section id="building" eyebrow="02 / In progress" title="Currently building">
      <p className="-mt-4 mb-8 max-w-2xl text-pretty text-muted">
        Products I&apos;m working on that aren&apos;t public yet. Code and details stay private until launch. Happy to talk about them in an interview.
      </p>
      <ul className="grid gap-4 md:grid-cols-2">
        {site.building.map((p, i) => (
          <li key={p.name}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <article className="card flex h-full flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted">{p.kind}</p>
                  <span className="tag gap-2">
                    <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-accent" />
                    In development
                  </span>
                </div>
                <h3 className="mt-4 flex items-center gap-2 text-xl font-semibold tracking-tight">
                  {p.name}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="text-muted"
                    role="img"
                    aria-label="Private"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                </h3>
                <p className="mt-1 text-sm font-medium">{p.role}</p>
                <p className="mt-4 text-pretty text-muted">{p.pitch}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Tech stack">
                  {p.stack.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
