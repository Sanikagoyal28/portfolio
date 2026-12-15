import type { ReactNode } from "react";
import { education, experience } from "@/data/content";
import type { ExperienceEntry, ExperienceRole } from "@/data/types";
import RichText from "@/components/common/RichText";
import Section, { SectionHeading } from "@/components/layout/Section";
import TimelineFill from "./TimelineFill";

const MONO = "font-mono text-xs text-muted";

function Badge({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="xp-mono flex size-12 flex-none items-center justify-center rounded-[14px] border border-line bg-surface-2 font-mono text-[13px] font-medium text-fg transition-colors duration-300"
    >
      {children}
    </span>
  );
}

function Item({ children }: { children: ReactNode }) {
  return (
    <article className="xp-item reveal relative pt-7 pb-8 pl-12 sm:pl-16">
      <span className="xp-dot" aria-hidden="true" />
      {children}
    </article>
  );
}

function Header({
  badge,
  title,
  subtitle,
  period,
  current,
  big,
}: {
  badge: ReactNode;
  title: string;
  subtitle: string;
  period?: string;
  current?: boolean;
  big?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Badge>{badge}</Badge>
      <div className="flex min-w-0 flex-[1_1_240px] flex-col">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3
            className={
              big
                ? "text-[clamp(26px,2.6vw,34px)] leading-[1.15] font-medium tracking-[-0.03em]"
                : "text-[22px] leading-[1.3] font-medium tracking-[-0.02em]"
            }
          >
            {title}
          </h3>
          {current ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-[3px] font-mono text-[11px] text-fg">
              <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-live" />
              Current
            </span>
          ) : null}
        </div>
        <span className="text-[15px] text-muted">{subtitle}</span>
      </div>
      {period ? (
        <span className={`${MONO} rounded-full border border-line px-3 py-[5px] whitespace-nowrap`}>{period}</span>
      ) : null}
    </div>
  );
}

function Role({ role }: { role: ExperienceRole }) {
  return (
    <div className="flex flex-col gap-3.5">
      {role.title ? (
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className="text-xl font-semibold tracking-[-0.015em]">{role.title}</span>
          {role.period ? <span className="font-mono text-[13px] text-muted">{role.period}</span> : null}
        </div>
      ) : null}
      <ul className="xp-list flex max-w-[820px] list-disc flex-col gap-3 pl-5 text-base leading-[1.65] text-muted">
        {role.points.map((point, i) => (
          <li key={i}>
            <RichText segments={point} />
          </li>
        ))}
      </ul>
      {role.impact?.length ? (
        <div className="flex flex-wrap gap-2 text-[13px] text-muted">
          {role.impact.map((m) => (
            <span key={m.label} className="rounded-[10px] border border-dashed border-line px-3 py-1.5">
              <b className="mr-1 font-semibold text-accent">{m.value}</b>
              {m.label}
            </span>
          ))}
        </div>
      ) : null}
      {role.tags?.length ? (
        <ul aria-label="Stack" className="flex flex-wrap gap-2 font-mono text-xs">
          {role.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-chip px-3 py-1">
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Entry({ entry }: { entry: ExperienceEntry }) {
  const multi = entry.roles.length > 1 || !!entry.roles[0]?.title;
  return (
    <Item>
      <div className={`flex flex-col ${multi ? "gap-7" : "gap-4"}`}>
        <Header
          badge={entry.monogram}
          title={entry.title}
          subtitle={entry.subtitle}
          period={entry.period}
          current={entry.current}
          big={multi}
        />
        {entry.roles.map((role, i) => (
          <div key={role.title ?? i} className="flex flex-col gap-7">
            {role.transition ? (
              <div aria-hidden="true" className="xp-step flex items-center gap-2.5 font-mono text-xs text-muted">
                <span className="text-accent">↑</span> {role.transition}
              </div>
            ) : null}
            <Role role={role} />
          </div>
        ))}
      </div>
    </Item>
  );
}

function EducationEntry() {
  return (
    <Item>
      <div className="flex flex-col gap-4">
        <Header
          badge={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10L12 5 2 10l10 5 10-5z" />
              <path d="M6 12v5c3 2 9 2 12 0v-5" />
            </svg>
          }
          title="Education"
          subtitle="Where it started"
        />
        <div className="flex flex-col gap-2.5 text-base">
          {education.map((ed) => (
            <div key={ed.degree} className="flex flex-wrap justify-between gap-x-6 gap-y-1">
              <span>
                {ed.degree} · {ed.school}
                {ed.gpa ? <span className="text-muted"> — {ed.gpa}</span> : null}
              </span>
              <span className="font-mono text-[13px] text-muted">{ed.period}</span>
            </div>
          ))}
        </div>
      </div>
    </Item>
  );
}

export default function Experience() {
  return (
    <Section id="experience" num="02" label="Experience" extra="2022 — now">
      <SectionHeading segments={[{ text: "Where I've " }, { text: "worked", highlight: true }]} />
      <div className="xp relative flex flex-col gap-2">
        <TimelineFill />
        {experience.map((entry) => (
          <Entry key={`${entry.title}-${entry.subtitle}`} entry={entry} />
        ))}
        <EducationEntry />
      </div>
    </Section>
  );
}
