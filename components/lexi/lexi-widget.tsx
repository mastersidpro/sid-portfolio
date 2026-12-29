"use client";

import { Dialog } from "radix-ui";
import { motion } from "motion/react";
import { ArrowUp, BotMessageSquare, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { maxMessageLength } from "@/lib/lexi/limits";
import { Conversation } from "./conversation";
import { useLexi } from "./use-lexi";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 300);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <motion.a
      href="#top"
      aria-label="Back to top"
      title="Back to top"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className="absolute right-0 bottom-full mb-3 grid size-12 place-items-center rounded-full border border-white/20 bg-primary text-background shadow-lg shadow-black/15 hover:bg-accent"
    >
      <ArrowUp aria-hidden="true" />
    </motion.a>
  );
}

export function LexiWidget() {
  const chat = useLexi();
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const busy = Boolean(chat.pending);

  // Mobile keyboards can shrink the visual viewport without changing 100dvh.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return;
    function resize() {
      if (!panel.current || !viewport) return;
      const inset = window.innerHeight - viewport.height - viewport.offsetTop;
      const keyboard = viewport.scale === 1 && inset > 0;
      panel.current.style.bottom = keyboard ? `${inset + 8}px` : "";
      panel.current.style.maxHeight = keyboard
        ? `${viewport.height - 16}px`
        : "";
    }
    resize();
    viewport.addEventListener("resize", resize);
    viewport.addEventListener("scroll", resize);
    return () => {
      viewport.removeEventListener("resize", resize);
      viewport.removeEventListener("scroll", resize);
    };
  }, [open]);

  function send(message: string) {
    input.current?.focus({ preventScroll: true });
    void chat.send(message);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 sm:right-6 sm:bottom-6">
        {!open && <BackToTop />}
        <Dialog.Trigger asChild>
          <motion.button
            aria-label="Ask Lexi, Sid’s AI assistant"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="flex h-14 cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-primary px-4 font-semibold tracking-tight text-background shadow-lg shadow-black/20 hover:bg-accent sm:px-5"
          >
            <BotMessageSquare aria-hidden="true" />
            <span className="hidden sm:inline">Ask Lexi</span>
          </motion.button>
        </Dialog.Trigger>
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/25" />
        <Dialog.Content
          asChild
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            // Keep the software keyboard closed until a visitor starts typing.
            const target = window.matchMedia("(pointer: coarse)").matches
              ? title
              : input;
            target.current?.focus({ preventScroll: true });
          }}
        >
          <motion.div
            ref={panel}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed right-2 bottom-2 z-50 flex h-[min(43rem,calc(100dvh-1rem))] w-[min(26rem,calc(100vw-1rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-line bg-background text-foreground shadow-2xl sm:right-6 sm:bottom-6 sm:max-h-[calc(100dvh-3rem)] [container-type:size] [@media(max-height:400px)]:bottom-2 [@media(max-height:400px)]:max-h-[calc(100dvh-1rem)]"
          >
            <div className="flex shrink-0 items-center gap-3 border-b border-line bg-surface px-4 py-[clamp(0.25rem,calc(6cqh-1rem),0.75rem)]">
              <div className="grid size-11 place-items-center [@media(max-width:300px)]:hidden rounded-2xl bg-primary text-background">
                <BotMessageSquare aria-hidden="true" />
              </div>
              <div className="flex-1">
                <Dialog.Title
                  ref={title}
                  tabIndex={-1}
                  className="text-xl outline-none"
                >
                  Lexi
                </Dialog.Title>
                <Dialog.Description className="text-xs">
                  Sid’s AI assistant
                </Dialog.Description>
              </div>
              <div className="flex">
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  disabled={
                    !chat.history.length && !busy && !chat.draft && !chat.error
                  }
                  onClick={() => {
                    chat.clear();
                    title.current?.focus();
                  }}
                  className="hover:bg-primary/10"
                >
                  <RotateCcw />
                </Button>
                <Dialog.Close asChild>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label="Close chat"
                    className="hover:bg-primary/10"
                  >
                    <X />
                  </Button>
                </Dialog.Close>
              </div>
            </div>
            <Conversation
              history={chat.history}
              pending={chat.pending}
              error={chat.error}
              onSelect={send}
            />
            <form
              className="shrink-0 px-3 py-[min(3cqh,0.75rem)] pb-[max(min(3cqh,0.75rem),env(safe-area-inset-bottom))]"
              onSubmit={(event) => {
                event.preventDefault();
                send(chat.draft);
              }}
            >
              <div className="flex items-end gap-2 rounded-3xl border border-line bg-surface p-1.5 pl-4 focus-within:border-accent">
                <textarea
                  ref={input}
                  aria-label="Message Lexi"
                  placeholder="Ask about Sid…"
                  rows={1}
                  maxLength={maxMessageLength}
                  readOnly={busy}
                  value={chat.draft}
                  onChange={(event) => chat.setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      !event.shiftKey &&
                      !event.nativeEvent.isComposing
                    ) {
                      event.preventDefault();
                      if (!event.repeat)
                        event.currentTarget.form?.requestSubmit();
                    }
                  }}
                  className="max-h-11 [@container(height>=20rem)]:max-h-[min(20cqh,7rem)] min-w-0 flex-1 resize-none bg-transparent py-2.5 leading-6 placeholder:text-muted focus-visible:outline-none [field-sizing:content]"
                />
                <Button
                  type="submit"
                  size="icon"
                  aria-label="Send message"
                  disabled={!chat.draft.trim() || busy}
                >
                  <ArrowUp />
                </Button>
              </div>
            </form>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
