import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { btnOutline, btnPrimary } from "@/components/ui";
import { profile, stats } from "@/data/profile";

export default function Hero() {
  return (
    <header id="top" className="hero-grid relative scroll-mt-20 border-b border-border">
      <div className="relative z-[1] mx-auto flex max-w-5xl animate-rise flex-wrap items-center gap-9 px-5 pb-12 pt-14 md:gap-16 md:px-6 md:pb-[72px] md:pt-24">
        <div className="min-w-[320px] flex-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[13px] text-muted">
            <span className="size-1.5 rounded-full bg-fg" />
            {profile.badge}
          </div>
          <h1 className="mt-7 text-balance text-[clamp(42px,7vw,64px)] font-semibold leading-[1.04] tracking-[-0.035em]">
            {profile.name}
          </h1>
          <p className="mt-[18px] text-[19px] tracking-[-0.01em] text-muted">{profile.role}</p>
          <p className="mt-[22px] max-w-[620px] text-pretty text-base leading-[1.75] text-muted">{profile.summary}</p>
          <div className="mt-[34px] flex flex-wrap gap-3">
            <a className={btnPrimary} href={`mailto:${profile.email}`}><MailIcon />Get in touch</a>
            <a className={btnOutline} href={profile.github} target="_blank" rel="noopener noreferrer"><GitHubIcon />GitHub</a>
            <a className={btnOutline} href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon />LinkedIn</a>
            <a className={btnOutline} href={profile.cvPath} download><DownloadIcon />Download CV</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 border-t border-border pt-7 md:gap-12">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <p className="text-[26px] font-semibold tracking-[-0.02em]">{value}</p>
                <p className="mt-1 text-[13px] text-muted">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-6 font-mono text-[13px] text-muted2">
            <span className="inline-flex items-center gap-[7px]"><PinIcon />{profile.location}</span>
            <span className="inline-flex items-center gap-[7px]"><PhoneIcon />{profile.phone}</span>
            <span className="inline-flex items-center gap-[7px]"><MailIcon s={13} />{profile.email}</span>
          </div>
        </div>
        <div className="w-full min-w-0 md:w-auto md:shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.portrait}
            alt={profile.name}
            className="block aspect-3/4 max-h-[420px] w-full rounded-2xl border border-border object-cover object-top md:aspect-auto md:h-[400px] md:max-h-none md:w-[300px]"
          />
        </div>
      </div>
    </header>
  );
}
