import { Fragment } from "react";
import type { TextSegment } from "@/data/types";

/**
 * Renders structured text segments, replacing raw HTML strings.
 * - `emphasis` → foreground colour (stronger than the surrounding copy)
 * - `highlight` → the serif-italic accent used for key words
 */
export default function RichText({ segments }: { segments: TextSegment[] }) {
  return (
    <>
      {segments.map((segment, i) => {
        if (segment.highlight) {
          return (
            <span key={i} className="font-serif font-normal italic tracking-[-0.01em] text-accent">
              {segment.text}
            </span>
          );
        }
        if (segment.emphasis) {
          return (
            <span key={i} className="text-fg">
              {segment.text}
            </span>
          );
        }
        return <Fragment key={i}>{segment.text}</Fragment>;
      })}
    </>
  );
}
