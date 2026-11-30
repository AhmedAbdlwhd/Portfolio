import type { Line, Token } from "@/lib/json-lines";

const colour: Record<Token["kind"], string> = {
  key: "text-cobalt",
  string: "text-text",
  number: "text-cobalt",
  punct: "text-muted",
};

/** Glass terminal showing a JSON file. Fully rendered from the start: proof should never wait on an animation. */
export function TerminalCard({ lines, command }: { lines: Line[]; command: string }) {
  return (
    <div className="glass glass-glow w-full rounded-[28px]">
      <div className="flex items-center gap-2 border-b border-[var(--glass-border)] px-5 py-3.5">
        <span className="size-3 rounded-full bg-text/15" />
        <span className="size-3 rounded-full bg-text/15" />
        <span className="size-3 rounded-full bg-text/15" />
        <span className="ml-3 font-mono text-xs text-muted">~/ahmed — zsh</span>
      </div>
      <div className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-6 sm:text-sm">
        <p>
          <span className="text-muted">$ </span>
          {command}
        </p>
        <pre className="whitespace-pre">
          {lines.map((line, i) => (
            <div key={i}>
              {line.map((t, j) => (
                <span key={j} className={colour[t.kind]}>
                  {t.text}
                </span>
              ))}
            </div>
          ))}
        </pre>
        <p aria-hidden="true">
          <span className="text-muted">$ </span>
          <span className="caret ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-text/70" />
        </p>
      </div>
    </div>
  );
}
