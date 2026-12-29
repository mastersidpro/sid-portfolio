import { Fragment, useLayoutEffect, useRef } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  FolderOpen,
  Mail,
  UserRound,
  Handshake,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ChatRequest } from "@/lib/validations/chat.schema";

const welcome =
  "Hey there! 👋 I'm Lexi, Sid's personal AI assistant. I can help you explore his projects, technical skills, professional experience, and development journey. What would you like to know?";

const suggestions = [
  ["Who is Sid Bernadas?", UserRound],
  ["What technologies does Sid use?", CodeXml],
  ["Can you show me his projects?", FolderOpen],
  ["What is his professional experience?", BriefcaseBusiness],
  ["Is Sid available for opportunities?", Handshake],
  ["How can I contact Sid?", Mail],
] as const;

function Message({
  text,
  visitor = false,
}: {
  text: string;
  visitor?: boolean;
}) {
  return (
    <div
      className={
        visitor
          ? "ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-background"
          : "w-fit max-w-[94%] rounded-2xl rounded-bl-sm border border-line bg-surface px-4 py-3"
      }
    >
      <span className="sr-only">{visitor ? "You" : "Lexi"}: </span>
      <span className="whitespace-pre-wrap [overflow-wrap:anywhere]">
        {text}
      </span>
    </div>
  );
}

function Typing() {
  const reduced = useReducedMotion();
  return (
    <div
      role="status"
      className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-surface px-4 py-3 text-muted"
    >
      <span className="mr-1 text-xs">Lexi is typing</span>
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="size-1 rounded-full bg-accent"
          animate={reduced ? {} : { y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, delay: index * 0.12 }}
        />
      ))}
    </div>
  );
}

type Props = {
  history: ChatRequest["history"];
  pending: string;
  error: string;
  onSelect: (question: string) => void;
};

export function Conversation({ history, pending, error, onSelect }: Props) {
  const scroll = useRef<HTMLDivElement>(null);
  const empty = !history.length && !pending && !error;

  useLayoutEffect(() => {
    const container = scroll.current;
    if (!container) return;
    if (empty) {
      container.scrollTop = 0;
      return;
    }

    // Keep the newest reply visible as text reflows, unless the visitor
    // scrolled up to read an earlier message.
    const bottom = () => container.scrollHeight - container.clientHeight;
    let previousBottom = bottom();
    container.scrollTop = previousBottom;
    const observer = new ResizeObserver(() => {
      const wasAtBottom = container.scrollTop >= previousBottom - 2;
      previousBottom = bottom();
      if (wasAtBottom) container.scrollTop = previousBottom;
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [history, pending, error, empty]);

  return (
    <div
      ref={scroll}
      tabIndex={0}
      role="region"
      aria-label="Conversation"
      className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain [overflow-anchor:none] px-4 py-[min(4cqh,1.25rem)] text-sm leading-relaxed focus-visible:-outline-offset-4"
    >
      <div role="log" aria-label="Chat messages" className="space-y-3">
        <Message text={welcome} />
        {history.map(({ message, reply }, index) => (
          <Fragment key={index}>
            <Message text={message} visitor />
            <Message text={reply} />
          </Fragment>
        ))}
        {pending && <Message text={pending} visitor />}
      </div>
      {pending && (
        <div className="mt-3">
          <Typing />
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="mt-3 text-sm text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}
      {empty && (
        <div className="mt-5 space-y-2">
          <div className="mb-3 font-mono text-xs tracking-wider text-muted uppercase">
            Suggested questions
          </div>
          {suggestions.map(([question, Icon]) => (
            <button
              key={question}
              onClick={() => onSelect(question)}
              className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-line px-3 py-2 text-left leading-5 transition-colors hover:border-accent hover:bg-primary/10"
            >
              <Icon
                size={16}
                aria-hidden="true"
                className="shrink-0 text-accent"
              />
              {question}
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="ml-auto shrink-0 text-muted"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
