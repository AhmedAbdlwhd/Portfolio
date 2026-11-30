import { Section } from "@/components/section";
import { site } from "@/lib/site";

const label = "mb-4 font-mono text-xs uppercase tracking-widest text-muted";

export function About() {
  return (
    <Section id="about" eyebrow="04 / About" title="About me">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5 text-lg text-muted">
          {site.about.map((p) => (
            <p key={p} className="text-pretty">
              {p}
            </p>
          ))}
        </div>

        <div className="space-y-10">
          <div>
            <h3 className={label}>Education</h3>
            <ul className="space-y-3">
              {site.education.map((e) => (
                <li key={e.degree} className="card !rounded-[24px] p-5">
                  <p className="font-semibold leading-snug">{e.degree}</p>
                  <p className="mt-1 text-sm text-muted">
                    {e.school} · <span className="font-mono text-xs">{e.dates}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h3 className={label}>Skills</h3>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.skills
            .filter((s) => s.group !== "Languages")
            .map((s) => (
              <div key={s.group} className="card !rounded-[24px] p-5">
                <dt className="text-sm font-semibold">{s.group}</dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {s.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
        </dl>
        <p className="mt-4 text-sm text-muted">
          <span className="font-semibold text-text">Languages:</span>{" "}
          {site.skills.find((s) => s.group === "Languages")?.items.join(", ")}
        </p>
      </div>
    </Section>
  );
}
