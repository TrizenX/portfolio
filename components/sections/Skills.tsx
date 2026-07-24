import { Chip, JobRow, Kicker, Section, SectionTitle } from "@/components/ui";
import { education, skillGroups } from "@/data/profile";

export default function Skills() {
  return (
    <Section id="skills">
      <Kicker>04 — Skills</Kicker>
      <SectionTitle className="mb-9">Technical toolkit</SectionTitle>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-3.5">
        {skillGroups.map(({ group, items }) => (
          <div className="rounded-xl border border-border bg-card p-[22px]" key={group}>
            <p className="mb-3.5 text-sm font-semibold">{group}</p>
            <div className="flex flex-wrap gap-2">{items.map((t) => <Chip key={t}>{t}</Chip>)}</div>
          </div>
        ))}
      </div>
      <JobRow date={education.date} place="Education" title={education.degree} className="mt-14">
        <p className="mt-2 text-[14.5px] text-muted">{education.school}</p>
      </JobRow>
    </Section>
  );
}
