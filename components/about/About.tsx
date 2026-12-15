import { about } from "@/data/content";
import RichText from "@/components/common/RichText";
import MetricValue from "@/components/common/MetricValue";
import Section, { SectionHeading } from "@/components/layout/Section";

export default function About() {
  return (
    <Section id="about" num="01" label="About">
      <SectionHeading segments={about.heading} />
      <div className="flex flex-wrap gap-12">
        <div className="reveal flex min-w-0 flex-[1_1_420px] flex-col gap-5 text-lg leading-[1.7] text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-pretty">
              <RichText segments={p} />
            </p>
          ))}
        </div>
        <dl className="reveal grid min-w-0 flex-[1_1_380px] grid-cols-2 content-start gap-x-8">
          {about.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse gap-0.5 border-t border-line pt-[18px] pb-[22px]">
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="text-4xl leading-[1.1] font-medium tracking-[-0.03em]">
                <MetricValue metric={fact} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
