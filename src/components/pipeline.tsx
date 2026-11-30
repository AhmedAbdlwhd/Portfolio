import type { Project } from "@/lib/projects";

/** A project's processing steps, drawn left to right (top to bottom on phones). */
export function Pipeline({ steps }: { steps: NonNullable<Project["pipeline"]> }) {
  return (
    <figure className="card p-6 sm:p-8">
      <figcaption className="text-sm text-muted">How it works</figcaption>
      <ol className="mt-5 grid gap-2 sm:flex sm:items-stretch sm:gap-0">
        {steps.map((step, i) => (
          <li key={step.label} className="flex items-stretch sm:flex-1 sm:flex-col">
            <div className="flex flex-1 items-center gap-3 sm:flex-row sm:items-stretch">
              <div className="flex-1 rounded-2xl border border-border bg-bg px-4 py-3">
                <p className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-1 font-semibold leading-snug">{step.label}</p>
                {step.detail && <p className="mt-0.5 text-sm text-muted">{step.detail}</p>}
              </div>
              {i < steps.length - 1 && (
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="hidden shrink-0 self-center text-muted sm:mx-1 sm:block"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              )}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
