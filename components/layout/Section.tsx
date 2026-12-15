import type { ReactNode } from "react";
import type { TextSegment } from "@/data/types";
import RichText from "@/components/common/RichText";

export const CONTAINER = "mx-auto w-full max-w-[1360px] px-[clamp(20px,4vw,48px)]";

/** Narrow mono label column: "(02)" / "Experience" / optional extra line. */
export function SectionLabel({ num, label, extra }: { num: string; label: string; extra?: ReactNode }) {
  return (
    <div className="reveal flex flex-col gap-1 font-mono text-[13px] text-muted md:flex-[0_0_220px]">
      <span className="text-accent">({num})</span>
      <span>{label}</span>
      {extra ? <span>{extra}</span> : null}
    </div>
  );
}

export function SectionHeading({ segments }: { segments: TextSegment[] }) {
  return (
    <h2 className="reveal text-[clamp(32px,3.6vw,52px)] leading-[1.05] font-medium tracking-[-0.035em] text-balance">
      <RichText segments={segments} />
    </h2>
  );
}

interface SectionProps {
  id: string;
  num: string;
  label: string;
  extra?: ReactNode;
  children: ReactNode;
}

/** Two-column section: label on the left, content on the right (stacks on phones). */
export default function Section({ id, num, label, extra, children }: SectionProps) {
  return (
    <section id={id} className={`${CONTAINER} pt-32 md:pt-40`}>
      <div className="flex flex-col gap-6 md:flex-row md:gap-12">
        <SectionLabel num={num} label={label} extra={extra} />
        <div className="flex min-w-0 flex-1 flex-col gap-12">{children}</div>
      </div>
    </section>
  );
}
