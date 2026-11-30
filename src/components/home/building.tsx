import { Section } from "@/components/section";
import { site } from "@/lib/site";

/** Private, unreleased work: pitch, role and a few key tools only. No links or screenshots. */
export function Building() {
  return (
    <Section id="building" eyebrow="03 / In progress" title="Currently building">
      <p className="-mt-4 mb-8 max-w-2xl text-pretty text-muted">
        Products I&apos;m working on that aren&apos;t public yet. Code and details stay private until launch.
      </p>
      <ul className="card divide-y divide-border">
        {site.building.map((p) => (
          <li key={p.name} className="grid gap-x-8 gap-y-2 p-6 sm:grid-cols-[minmax(0,14rem)_1fr_auto] sm:items-baseline sm:p-8">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                {p.name}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-muted" role="img" aria-label="Private">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </h3>
              <p className="mt-0.5 text-sm text-muted">{p.kind}</p>
            </div>
            <div>
              <p className="text-pretty">{p.pitch}</p>
              <p className="mt-1 text-sm text-muted">
                {p.role} · {p.stack.slice(0, 3).join(", ")}
              </p>
            </div>
            <span className="tag w-fit">In development</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
