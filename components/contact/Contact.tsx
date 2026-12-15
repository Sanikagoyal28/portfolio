import { contact, profile } from "@/data/content";
import RichText from "@/components/common/RichText";
import { CONTAINER } from "@/components/layout/Section";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact" className={`${CONTAINER} flex flex-col gap-9 pt-36 pb-24 md:pt-44`}>
      <div className="reveal flex gap-3 font-mono text-[13px] text-muted">
        <span className="text-accent">(05)</span>
        <span>Contact</span>
      </div>
      <h2 className="reveal text-[clamp(64px,12vw,180px)] leading-[0.9] font-light tracking-[-0.05em]">
        <RichText segments={contact.heading} />
      </h2>
      <p className="reveal max-w-[560px] text-lg text-muted">{contact.body}</p>
      <div className="reveal flex flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href={`mailto:${profile.email}`}
          className="ul mag text-[clamp(22px,3vw,40px)] font-medium tracking-[-0.03em] [overflow-wrap:anywhere]"
        >
          {profile.email}
        </a>
        <CopyEmail email={profile.email} />
      </div>
      <div className="reveal flex flex-wrap gap-x-8 gap-y-2 text-base">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener" className="lnk ul mag text-muted">
            {s.label} ↗
          </a>
        ))}
        <a href={profile.resumeUrl} target="_blank" rel="noopener" className="lnk ul mag text-muted">
          Résumé ↗
        </a>
      </div>
    </section>
  );
}
