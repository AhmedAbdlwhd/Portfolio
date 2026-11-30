import type { Visual } from "@/lib/projects";

export function LineChart({ data, labels, unit = "" }: Extract<Visual, { type: "line" }>) {
  const w = 400;
  const h = 140;
  const pad = { top: 26, right: 12, bottom: 8, left: 12 };
  const max = Math.max(...data);
  const min = Math.min(...data, 0);
  const x = (i: number) => pad.left + (i / (data.length - 1)) * (w - pad.left - pad.right);
  const y = (v: number) => pad.top + (1 - (v - min) / (max - min)) * (h - pad.top - pad.bottom);
  const line = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1)},${h - pad.bottom} L${x(0)},${h - pad.bottom} Z`;
  const peak = data.indexOf(max);

  // The SVG stretches to fit its box, so the dot and label are HTML on top (they'd distort inside it).
  const peakLeft = `${(x(peak) / w) * 100}%`;
  const peakTop = `${(y(max) / h) * 100}%`;

  // Drawn in its final state: a chart should never show up empty in a screenshot or link preview.
  return (
    <figure aria-hidden="true" className="w-full">
      <div className="relative h-36 sm:h-44">
        <svg viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 size-full overflow-visible" preserveAspectRatio="none">
          <path d={area} className="fill-text/[0.04]" />
          <path
            d={line}
            className="fill-none stroke-text"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span
          className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-text"
          style={{ left: peakLeft, top: peakTop }}
        />
        <span
          className="absolute -translate-x-1/2 -translate-y-[calc(100%+10px)] font-mono text-xs"
          style={{ left: peakLeft, top: peakTop }}
        >
          {max}
          {unit}
        </span>
      </div>
      <figcaption className="mt-2 flex justify-between font-mono text-[11px] text-muted">
        <span>{labels[0]}</span>
        <span>{labels[labels.length - 1]}</span>
      </figcaption>
    </figure>
  );
}
