import { profile } from "@/data/content";
import RichText from "@/components/common/RichText";
import Clock from "@/components/common/Clock";
import { CONTAINER } from "@/components/layout/Section";
import HeroName from "./HeroName";

export default function Hero() {
  return (
    <section id="top" className={`${CONTAINER} flex flex-col gap-10 pt-14 pb-[72px]`}>
      <div
        className="fade-up flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs tracking-[0.06em] text-muted uppercase"
        style={{ animationDelay: "0.1s" }}
      >
        <span className="flex items-center gap-2.5">
          <span aria-hidden="true" className="live-dot size-2 rounded-full bg-live" />
          {profile.status}
        </span>
        <span>
          {profile.location} · <Clock timeZone={profile.timeZone} /> IST
        </span>
      </div>

      <HeroName first={profile.firstName} last={profile.lastName} />

      <div
        className="fade-up flex flex-wrap items-end justify-between gap-x-16 gap-y-8"
        style={{ animationDelay: "0.9s" }}
      >
        <p className="max-w-[580px] text-[clamp(18px,1.6vw,22px)] leading-normal tracking-[-0.01em] text-pretty">
          <RichText segments={profile.heroSub} />
        </p>
        <div className="flex flex-col items-start gap-3.5 font-mono text-[13px]">
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {profile.socials
              .filter((s) => s.inHero !== false)
              .map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" className="lnk ul mag text-muted">
                  {s.label} ↗
                </a>
              ))}
            <a href={profile.resumeUrl} target="_blank" rel="noopener" className="lnk ul mag text-fg">
              Résumé ↗
            </a>
          </div>
          <a href="#about" className="lnk ul text-muted">
            Scroll to explore ↓
          </a>
        </div>
      </div>
    </section>
  );
}
