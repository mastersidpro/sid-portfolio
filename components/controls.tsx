"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Dialog } from "radix-ui";
import { motion, MotionConfig } from "motion/react";
import { ThemeProvider, useTheme } from "next-themes";
import { Menu, Moon, Sun, X, Copy, Check } from "lucide-react";
import { Button } from "./ui/button";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system">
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
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button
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
        <Dialog.Content asChild aria-describedby={undefined}>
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

export function MenuLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Close asChild>
      <Link href={href}>{children}</Link>
    </Dialog.Close>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Select the email to copy it manually.");
    }
  }
  return (
    <Button variant="outline" onClick={copy}>
      <motion.span
        className="flex items-center gap-2"
        key={message}
        initial={{ y: 2 }}
        animate={{ y: 0 }}
      >
        {message === "Copied" ? <Check /> : <Copy />}
        <span aria-live="polite">{message || "Copy email"}</span>
      </motion.span>
    </Button>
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
