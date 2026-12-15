"use client";

import { useState } from "react";
import { projects } from "@/data/content";
import RichText from "@/components/common/RichText";
import Section, { SectionHeading } from "@/components/layout/Section";
import ProjectShot from "./ProjectShot";

const FILTERS = ["All", "Real-time", "Full-stack", "Frontend"] as const;
type Filter = (typeof FILTERS)[number];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = projects
    .map((p, i) => ({ ...p, num: String(i + 1).padStart(2, "0") }))
    .filter((p) => filter === "All" || p.categories.includes(filter));
  const count = `${shown.length} ${shown.length === 1 ? "project" : "projects"}`;

  return (
    <Section id="work" num="03" label="Selected work" extra={count}>
      <div className="reveal flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <SectionHeading segments={[{ text: "Things I've shipped" }]} />
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const on = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={`chip h-11 rounded-full border px-[18px] text-sm ${
                  on ? "border-fg bg-fg text-bg" : "border-line bg-transparent text-fg"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col border-b border-line">
        {shown.map((p) => (
          <article key={p.name} className="proj pop flex flex-wrap gap-x-14 gap-y-7 border-t border-line pt-10 pb-11">
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
              <span className="font-mono text-[13px] text-muted">
                {p.num} — {p.kind}
              </span>
              <h3 className="proj-name text-[clamp(40px,4.6vw,68px)] leading-none font-medium tracking-[-0.045em]">{p.name}</h3>
              <p className="text-lg text-muted">{p.tagline}</p>
              {p.image ? (
                <div className="pt-3">
                  <ProjectShot image={p.image} href={p.links.live ?? p.links.source} name={p.name} />
                </div>
              ) : null}
            </div>

            <div className="flex min-w-0 flex-[1.4_1_420px] flex-col gap-5">
              <p className="text-[17px] leading-[1.65] text-pretty">{p.description}</p>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-base text-muted">
                {p.highlights.map((h, i) => (
                  <li key={i}>
                    <RichText segments={h} />
                  </li>
                ))}
              </ul>
              {p.stats.length ? (
                <div className="flex flex-wrap gap-x-8 gap-y-5">
                  {p.stats.map((st) => (
                    <div key={st.label} className="flex flex-col">
                      <span className="text-3xl leading-[1.1] font-medium tracking-[-0.03em]">{st.value}</span>
                      <span className="font-mono text-xs text-muted">{st.label}</span>
                    </div>
                  ))}
                </div>
              ) : null}
              <ul aria-label="Stack" className="flex flex-wrap gap-2 font-mono text-xs">
                {p.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-chip px-3 py-1">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {p.links.live ? (
                  <a
                    href={p.links.live}
                    target="_blank"
                    rel="noopener"
                    className="mag flex h-[46px] items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg"
                  >
                    Live site <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
                {p.links.source ? (
                  <a
                    href={p.links.source}
                    target="_blank"
                    rel="noopener"
                    className="ibtn mag flex h-[46px] items-center gap-2 rounded-full border border-line px-5 text-sm font-medium text-fg"
                  >
                    Source <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
