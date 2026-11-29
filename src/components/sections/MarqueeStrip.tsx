import { siteConfig } from "@/data/site";

export function MarqueeStrip() {
  const items = [...siteConfig.capabilitiesStrip, ...siteConfig.capabilitiesStrip];

  return (
    <div
      aria-label="Studio capabilities"
      className="overflow-hidden border-y border-border bg-surface/70 py-4"
    >
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              {item}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
