import { Bullet, Bullets, JobRow, Kicker, Rich, Section, SectionTitle } from "@/components/ui";
import { jobs } from "@/data/profile";

export default function Experience() {
  return (
    <Section id="work" bordered={false}>
      <Kicker>01 — Experience</Kicker>
      <SectionTitle>Where I&apos;ve worked</SectionTitle>
      <p className="mb-6 text-[15px] text-muted">Six years across enterprise AI, logistics platforms, and high-traffic products.</p>

      {jobs.map((job) => (
        <JobRow key={job.date} date={job.date} place={job.place} title={job.title} company={job.company}>
          <div className="mt-5 grid gap-5">
            {job.projects.map((project, i) => (
              <div key={project.name ?? i}>
                {project.name && (
                  <p className="mb-2 text-sm font-medium">
                    {project.name}
                    {project.tag && <span className="font-normal text-muted2"> — {project.tag}</span>}
                  </p>
                )}
                <Bullets>
                  {project.bullets.map((bullet) => (
                    <Bullet key={bullet}><Rich text={bullet} /></Bullet>
                  ))}
                </Bullets>
              </div>
            ))}
          </div>
        </JobRow>
      ))}
    </Section>
  );
}
