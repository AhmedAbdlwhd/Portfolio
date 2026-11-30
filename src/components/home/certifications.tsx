import Image from "next/image";
import { Section } from "@/components/section";
import { groupByCategory, type Certification } from "@/lib/certifications";
import { site } from "@/lib/site";

const formatDate = (d: string) =>
  new Date(d + "T00:00:00").toLocaleString("en-US", { month: "short", year: "numeric" });

/** Issuer logos in public/logos, drawn in the text colour so they suit both themes. */
const LOGOS: Record<string, string> = {
  google: "/logos/google.svg",
  ibm: "/logos/ibm.svg",
  udacity: "/logos/udacity.svg",
  scrimba: "/logos/scrimba.svg",
  packt: "/logos/packt.svg",
  coursera: "/logos/coursera.svg",
  "deeplearning.ai": "/logos/deeplearningai.png",
};

/** "IBM" stays "IBM"; "DeepLearning.AI" → "DL"; "Google" → "G". */
const monogram = (issuer: string) =>
  issuer.length <= 4 && issuer === issuer.toUpperCase()
    ? issuer
    : (issuer.match(/[A-Z]/g) ?? [issuer[0]]).slice(0, 2).join("");

export function Certifications({ certs }: { certs: Certification[] }) {
  const basic = certs.filter((c) => c.basic);
  return (
    <Section
      id="certifications"
      eyebrow="04 / Credentials"
      title="Certifications"
      action={
        <a href={site.links.credly} target="_blank" rel="noopener noreferrer" className="btn btn-glass glass">
          Credly profile <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      }
    >
      <div className="space-y-10">
        {groupByCategory(certs.filter((c) => !c.basic)).map(({ category, certs }) => (
          <div key={category}>
            <h3 className="mb-4 flex items-baseline gap-2 font-mono text-xs uppercase tracking-widest text-muted">
              {category}
              <span className="text-muted/70">{certs.length}</span>
            </h3>
            <CertGrid certs={certs} />
          </div>
        ))}

        {basic.length > 0 && (
          <details className="group/more">
            <summary className="btn btn-glass glass w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="group-open/more:hidden">Show all certificates (+{basic.length} introductory)</span>
              <span className="hidden group-open/more:inline">Hide introductory certificates</span>
            </summary>
            <div className="mt-6">
              <CertGrid certs={basic} />
            </div>
          </details>
        )}
      </div>
    </Section>
  );
}

function CertGrid({ certs }: { certs: Certification[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {certs.map((c) => (
        <li key={c.id}>
          <a
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group card card-hover flex h-full items-center gap-4 !rounded-[24px] p-4"
          >
            {c.image ? (
              <Image
                src={c.image}
                alt=""
                width={48}
                height={48}
                className="size-12 shrink-0 object-contain opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
              />
            ) : LOGOS[c.issuer.toLowerCase()] ? (
              <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-bg">
                <span className={`logo-mask bg-text ${c.issuer === "IBM" ? "size-10" : "size-6"}`} style={{ "--logo": `url(${LOGOS[c.issuer.toLowerCase()]})` } as React.CSSProperties} />
              </span>
            ) : (
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-bg font-mono text-xs font-medium"
              >
                {monogram(c.issuer)}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block font-medium leading-snug">{c.name}</span>
              <span className="mt-1 block font-mono text-xs text-muted">
                {c.issuer} · {formatDate(c.date)}
              </span>
            </span>
            <span aria-hidden="true" className="self-start text-muted">
              ↗
            </span>
            <span className="sr-only">(view credential, opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
