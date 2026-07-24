import { Fragment } from "react";

export const btn = "inline-flex items-center gap-2 rounded-lg px-[18px] py-2.5 text-sm font-medium";
export const btnPrimary = `${btn} bg-btn-bg text-btn-fg transition-opacity hover:opacity-85`;
export const btnOutline = `${btn} border border-border transition-colors hover:bg-accent`;
export const card = "rounded-xl border border-border bg-card p-[22px] md:p-8";

/** Renders a string with `**bold**` segments as highlighted <strong> elements. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

export const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted2">{children}</p>
);

export const SectionTitle = ({ children, className = "mb-2" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`mt-3 text-[30px] font-semibold tracking-[-0.025em] ${className}`}>{children}</h2>
);

export const Bullets = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`grid gap-1.5 text-[14.5px] leading-[1.65] text-muted [&_strong]:font-medium [&_strong]:text-fg ${className}`}>
    {children}
  </div>
);

export const Bullet = ({ children }: { children: React.ReactNode }) => (
  <div className="flex gap-2.5"><span className="text-muted2">–</span><span>{children}</span></div>
);

export const Chip = ({ children, mono = false, className = "" }: { children: React.ReactNode; mono?: boolean; className?: string }) => (
  <span className={`rounded-md border border-border px-2.5 py-1 text-[12.5px] text-muted ${mono ? "font-mono" : ""} ${className}`}>
    {children}
  </span>
);

export const Section = ({ id, children, bordered = true }: { id: string; children: React.ReactNode; bordered?: boolean }) => (
  <section id={id} className={`scroll-mt-20 ${bordered ? "border-t border-border" : ""}`}>
    <div className="mx-auto max-w-5xl px-5 pb-20 pt-14 md:px-6 md:py-20">{children}</div>
  </section>
);

export const JobRow = ({ date, place, title, company, children, className = "" }: {
  date: string;
  place: string;
  title: React.ReactNode;
  company?: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`flex flex-wrap gap-x-12 gap-y-4 border-t border-border py-7 md:py-9 ${className}`}>
    <div className="flex w-full shrink-0 items-baseline gap-2.5 md:block md:w-[200px]">
      <p className="font-mono text-[13px]">{date}</p>
      <p className="text-[13px] text-muted2 md:mt-1.5">{place}</p>
    </div>
    <div className="min-w-[300px] flex-1">
      <h3 className="text-[17px] font-semibold tracking-[-0.01em]">
        {title}
        {company && <span className="font-normal text-muted"> · {company}</span>}
      </h3>
      {children}
    </div>
  </div>
);
