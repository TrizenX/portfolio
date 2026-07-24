import { Bullet, Bullets, Chip, Kicker, Rich, Section, SectionTitle, card } from "@/components/ui";
import { caseStudies } from "@/data/profile";

export default function CaseStudies() {
  return (
    <Section id="cases">
      <Kicker>02 — Case Studies</Kicker>
      <SectionTitle>Selected work, in depth</SectionTitle>
      <p className="mb-6 text-[15px] text-muted">The architecture and decisions behind the two systems I&apos;m most proud of.</p>
      <div className="grid gap-5">
        {caseStudies.map((cs) => (
          <div key={cs.title} className={card}>
            <h3 className="text-[19px] font-semibold tracking-[-0.015em]">{cs.title}</h3>
            <p className="mt-1.5 text-sm text-muted2">{cs.org}</p>
            <p className="mt-[18px] max-w-[760px] text-pretty text-[14.5px] leading-[1.7] text-muted">{cs.description}</p>
            <p className="mb-2.5 mt-[22px] text-[13px] font-semibold uppercase tracking-[0.06em] text-muted2">Key decisions</p>
            <Bullets>
              {cs.decisions.map((decision) => (
                <Bullet key={decision}><Rich text={decision} /></Bullet>
              ))}
            </Bullets>
            <div className="mt-[22px] flex flex-wrap gap-2">
              {cs.stack.map((t) => <Chip key={t} mono>{t}</Chip>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
