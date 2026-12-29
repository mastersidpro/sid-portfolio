"use client";

import type { ComponentProps, PointerEvent } from "react";

// Keep pointer coordinates local to each surface without re-rendering its children.
export function trackPointer(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType === "touch" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  element.style.setProperty(
    "--pointer-x",
    String((event.clientX - rect.left) / rect.width),
  );
  element.style.setProperty(
    "--pointer-y",
    String((event.clientY - rect.top) / rect.height),
  );
}

export function PortraitFrame(props: ComponentProps<"figure">) {
  return <figure {...props} onPointerMove={trackPointer} />;
}
