import type { NowCard as NowCardData } from "@/data/types";

/** Plain summary box on the right side of the hero: role, focus, stack. */
export default function NowCard({ card }: { card: NowCardData }) {
  return (
    <div className="now-card">
      <div className="now-title">{card.title}</div>
      <dl>
        {card.items.map((item) => (
          <div className="now-row" key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
