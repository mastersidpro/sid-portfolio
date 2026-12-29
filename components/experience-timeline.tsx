"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

export function ExperienceTimeline({ children }: { children: ReactNode }) {
  const observer = useRef<ResizeObserver | null>(null);

  useEffect(() => () => observer.current?.disconnect(), []);

  function keepHeadingVisible(event: MouseEvent<HTMLOListElement>) {
    if (!(event.target instanceof Element)) return;
    const heading = event.target.closest("summary");
    if (!heading) return;

    observer.current?.disconnect();
    const previous = event.currentTarget.querySelector("details[open]");
    if (!previous || previous.contains(heading)) return;
    if (
      !(
        previous.compareDocumentPosition(heading) &
        Node.DOCUMENT_POSITION_FOLLOWING
      )
    )
      return;

    // Compensate for the space lost above the new heading as the old role closes.
    let top = heading.getBoundingClientRect().top;
    const resize = new ResizeObserver(() => {
      const shift = heading.getBoundingClientRect().top - top;
      if (shift < 0) window.scrollBy({ top: shift, behavior: "instant" });
      top = heading.getBoundingClientRect().top;
      if (
        previous.clientHeight <= previous.querySelector("summary")!.offsetHeight
      ) {
        resize.disconnect();
      }
    });
    observer.current = resize;
    resize.observe(previous);
  }

  return <ol onClick={keepHeadingVisible}>{children}</ol>;
}
