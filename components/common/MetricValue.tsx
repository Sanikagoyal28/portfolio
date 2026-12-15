import type { Metric } from "@/data/types";

/**
 * A metric's number. When `count` is set, the number is wrapped in `.count`
 * so the page effects animate it up when it scrolls into view; the rendered
 * text is always the final value, so it reads correctly without JavaScript.
 */
export default function MetricValue({ metric }: { metric: Metric }) {
  if (metric.count === undefined) return <>{metric.value}</>;
  const dec = metric.decimals ?? 0;
  return (
    <>
      {metric.prefix}
      <span className="count" data-to={metric.count} data-dec={dec}>
        {metric.count.toFixed(dec)}
      </span>
      {metric.suffix}
      {metric.unit ? <span className="text-base text-muted"> {metric.unit}</span> : null}
    </>
  );
}
