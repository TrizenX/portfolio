import { ArrowIcon } from "@/components/icons";
import { Kicker, btnPrimary } from "@/components/ui";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-[72px] text-center md:px-6 md:py-[104px]">
        <Kicker>05 — Contact</Kicker>
        <h2 className="mt-4 text-balance text-[clamp(30px,4.5vw,42px)] font-semibold tracking-[-0.03em]">
          Let&apos;s build something together.
        </h2>
        <p className="mx-auto mt-4 max-w-[480px] text-pretty text-base leading-[1.7] text-muted">
          I&apos;m open to senior AI and full-stack roles, consulting, and interesting collaborations.
          My inbox is always open.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className={`${btnPrimary} px-5 py-[11px]`} href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
