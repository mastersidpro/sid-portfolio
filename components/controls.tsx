"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Dialog } from "radix-ui";
import { motion, MotionConfig } from "motion/react";
import { ThemeProvider, useTheme } from "next-themes";
import { Menu, Moon, Sun, X, Copy, Check } from "lucide-react";
import { Button } from "./ui/button";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      size="icon"
      variant="ghost"
      aria-label="Toggle light and dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <motion.span whileTap={{ scale: 0.85 }}>
        <Moon className="dark:hidden" />
        <Sun className="hidden dark:block" />
      </motion.span>
    </Button>
  );
}

export function MobileMenu({ children }: { children: ReactNode }) {
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button
          ref={trigger}
          className="md:hidden"
          size="icon"
          variant="ghost"
          aria-label="Open menu"
        >
          <Menu />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/30" />
        <Dialog.Content
          asChild
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            // Restoring focus must not interrupt scrolling to the selected section.
            event.preventDefault();
            trigger.current?.focus({ preventScroll: true });
          }}
        >
          <motion.div
            initial={{ y: -12 }}
            animate={{ y: 0 }}
            className="fixed inset-x-0 top-0 z-50 bg-background p-6"
          >
            <Dialog.Title className="sr-only">Navigation</Dialog.Title>
            <Dialog.Close asChild>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-4"
                aria-label="Close menu"
              >
                <X />
              </Button>
            </Dialog.Close>
            <nav className="grid gap-5 text-xl">{children}</nav>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function HeaderLink({
  href,
  ...props
}: ComponentProps<"a"> & { href: string }) {
  // Native anchors scroll even when the current fragment is selected again.
  const pathname = usePathname();
  if (pathname === "/") return <a href={href} {...props} />;

  return <Link href={href} {...props} />;
}

export function MenuLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Close asChild>
      <HeaderLink href={href}>{children}</HeaderLink>
    </Dialog.Close>
  );
}

export function CopyContact({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const copied = status === "copied";
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="max-sm:size-11 max-sm:p-0 data-[copied=true]:border-accent/60 data-[copied=true]:text-accent"
        onClick={copy}
        aria-label={label}
        title={label}
        data-copied={copied}
      >
        <motion.span
          key={status}
          initial={copied ? { scale: 0.6, rotate: -20 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 17 }}
        >
          {copied ? <Check /> : <Copy />}
        </motion.span>
        <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
      </Button>
      <span role="status" className={status === "failed" ? "basis-full text-sm text-muted" : "sr-only"}>
        {copied && "Copied to clipboard"}
        {status === "failed" && "Select the text and copy it manually."}
      </span>
    </>
  );
}

export function ScrollEffects() {
  useEffect(() => {
    // Native view timelines also handle cards added after filtering.
    if (CSS.supports("animation-timeline: view()") &&
        CSS.supports("animation-range: entry 0% entry 50%")) return;

    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let disposed = false;
    let cleanup: (() => void) | undefined;
    if (media.matches)
      import("gsap")
        .then(({ gsap }) => {
          if (disposed || !media.matches) return;
          const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              observer.unobserve(entry.target);
              if (media.matches)
                gsap.from(entry.target, {
                  y: 28,
                  opacity: 0.35,
                  duration: 0.5,
                  clearProps: "transform,opacity",
                });
            }
          });
          document
            .querySelectorAll("[data-reveal]")
            .forEach((el) => observer.observe(el));
          cleanup = () => observer.disconnect();
        })
        .catch((error) => console.warn("Scroll animation unavailable", error));
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return null;
}

export function CopyrightYear() {
  const [year, setYear] = useState("Present");

  useEffect(() => {
    const calendar = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      timeZone: "Asia/Manila",
    });
    const update = () => setYear(calendar.format(new Date()));
    update();
    window.addEventListener("focus", update);
    return () => window.removeEventListener("focus", update);
  }, []);

  return year;
}

const manilaTime = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Manila",
});

export function ManilaTime() {
  const [time, setTime] = useState("UTC+8");

  useEffect(() => {
    const update = () => setTime(manilaTime.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);

  return <span className="min-w-[8ch]">{time}</span>;
}
