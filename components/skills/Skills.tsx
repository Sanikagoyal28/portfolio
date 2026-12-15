import { skills } from "@/data/content";
import { CONTAINER, SectionHeading, SectionLabel } from "@/components/layout/Section";
import GlowGrid from "./GlowGrid";

function MarqueeRun({ words }: { words: string[] }) {
  return (
    <span className="pr-10">
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          {w} <span className="text-accent">✦</span>{" "}
        </span>
      ))}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="toolkit" className="flex flex-col gap-14 pt-32 md:pt-40">
      <div className={`${CONTAINER} flex flex-col gap-6 md:flex-row md:gap-12`}>
        <SectionLabel num="04" label="Toolkit" />
        <div className="min-w-0 flex-1">
          <SectionHeading segments={skills.heading} />
        </div>
      </div>

      <div aria-hidden="true" className="band overflow-hidden border-y border-line py-[22px]">
        <div className="marquee text-[clamp(28px,3.4vw,48px)] font-light tracking-[-0.03em] whitespace-nowrap text-muted">
          <MarqueeRun words={skills.marquee} />
          <MarqueeRun words={skills.marquee} />
        </div>
      </div>

      <div className={`${CONTAINER} flex flex-col gap-6 md:flex-row md:gap-12`}>
        <div className="hidden md:block md:flex-[0_0_220px]" />
        <div className="min-w-0 flex-1">
          <GlowGrid>
            {skills.groups.map((g, i) => (
              <div key={g.title} className="glow-card flex flex-col gap-4 rounded-[22px] border border-line bg-surface p-7">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-[-0.015em]">{g.title}</h3>
                  <span className={`font-mono text-xs ${i === 0 ? "text-accent" : "text-muted"}`}>{g.badge}</span>
                </div>
                <p className="text-[15px] text-muted">{g.note}</p>
                <ul className="flex flex-wrap gap-2 text-sm">
                  {g.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-[13px] py-[5px]">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </GlowGrid>
        </div>
      </div>
    </section>
  );
}
