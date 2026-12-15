"use client";

import { useEffect, useState } from "react";

function format(timeZone: string) {
  try {
    return new Date()
      .toLocaleTimeString("en-IN", { timeZone, hour: "numeric", minute: "2-digit" })
      .toUpperCase();
  } catch {
    return "";
  }
}

/** Live local time in the given zone. Renders empty on the server to avoid a hydration mismatch. */
export default function Clock({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(format(timeZone));
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 15000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [timeZone]);

  return <span suppressHydrationWarning>{time}</span>;
}
