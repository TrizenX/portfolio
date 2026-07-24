import { ArrowIcon } from "@/components/icons";
import { Chip, Kicker, Section, SectionTitle, card } from "@/components/ui";
import { openSource } from "@/data/profile";

export default function OpenSource() {
  return (
    <Section id="oss">
      <Kicker>03 — Open Source</Kicker>
      <SectionTitle className="mb-9">Things I maintain</SectionTitle>
      <a
        className={`${card} block transition-colors hover:bg-accent`}
        href={openSource.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[17px] font-semibold">{openSource.name}</span>
            <Chip className="rounded-full">{openSource.badge}</Chip>
          </div>
          <span className="text-muted2"><ArrowIcon s={16} /></span>
        </div>
        <p className="mt-[18px] max-w-[760px] text-pretty text-[14.5px] leading-[1.7] text-muted">{openSource.description}</p>
        <div className="mt-[18px] flex flex-wrap gap-2">
          {openSource.tags.map((t) => <Chip key={t}>{t}</Chip>)}
        </div>
      </a>
    </Section>
  );
}
