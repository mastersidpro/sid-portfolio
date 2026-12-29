"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import {
  AtSign,
  CheckCircle2,
  LoaderCircle,
  Send,
  UserRound,
} from "lucide-react";
import { motion } from "motion/react";
import styles from "./contact-form.module.css";
import { SubjectSelect, subjects } from "./subject-select";
import { prepareForm } from "./form-token";
import { retryMessage } from "@/lib/retry";
import { Button } from "@/components/ui/button";
import { contactLimits } from "@/lib/validations/contact-limits";
import type { ContactFields } from "@/lib/validations/contact.schema";

const fields = [
  {
    name: "name",
    label: "Full Name",
    autoComplete: "name",
    icon: UserRound,
    placeholder: "Your name",
  },
  {
    name: "email",
    label: "Email Address",
    autoComplete: "email",
    icon: AtSign,
    placeholder: "you@example.com",
  },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message" },
] as const;

type FieldErrors = Partial<Record<keyof ContactFields, string>>;
type Status = "idle" | "sending" | "sent" | "failed" | "unconfirmed";

export function ContactForm() {
  const preparation = useRef<ReturnType<typeof prepareForm> | null>(null);
  const [retryHint, setRetryHint] = useState("");
  const submitting = useRef(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [messageLength, setMessageLength] = useState(0);
  const [subject, setSubject] = useState("");
  const customSubject = subject === "Other";
  const messagePrompt = subjects.find(
    (option) => option.label === subject,
  )?.prompt;
  const busy = status === "sending";
  const retry = status === "failed" || status === "unconfirmed";

  const invalidField = useRef<string | null>(null);

  // Wait for validation to finish and the subject selector to be re-enabled.
  useEffect(() => {
    if (invalidField.current) {
      document.getElementById(invalidField.current)?.focus();
      invalidField.current = null;
    }
  }, [errors]);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    // The API accepts one subject, whether selected or written by the visitor.
    if (!customSubject) values.subject = subject;
    const website = values.website;
    delete values.website;
    let deliveryStarted = false;
    setStatus("sending");
    setErrors({});
    setRetryHint("");

    try {
      // Load Zod only when a visitor submits the form.
      const { contactSchema } =
        await import("@/lib/validations/contact.schema");
      const parsed = contactSchema.safeParse(values);
      if (!parsed.success) {
        const messages: FieldErrors = {};
        for (const issue of parsed.error.issues) {
          const name = issue.path[0] as keyof ContactFields;
          messages[name] ??= issue.message;
        }
        if (!subject) messages.subject = "Select a subject.";
        setErrors(messages);
        setStatus("idle");
        const first = Object.keys(messages)[0];
        invalidField.current =
          first === "subject" && customSubject
            ? "contact-custom-subject"
            : "contact-" + first;
        return;
      }

      let ticket = await preparation.current;
      if (!ticket || (ticket.expires && ticket.expires <= Date.now())) {
        ticket = await prepareForm();
      }
      preparation.current = null;
      if (!ticket?.token) {
        if (ticket?.response?.status === 429)
          setRetryHint(retryMessage(ticket.response));
        setStatus("failed");
        return;
      }
      // Autofill can complete before the server-issued token is ready.
      const wait = ticket.readyAt - Date.now();
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));

      deliveryStarted = true;
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website, token: ticket.token }),
        signal: AbortSignal.timeout(20_000),
      });
      if (response.ok && (await response.json())?.ok === true) {
        form.reset();
        setSubject("");
        setMessageLength(0);
        setStatus("sent");
      } else {
        if (response.status === 429) setRetryHint(retryMessage(response));
        setStatus(
          response.status === 502 || response.status === 504
            ? "unconfirmed"
            : "failed",
        );
      }
    } catch {
      setStatus(deliveryStarted ? "unconfirmed" : "failed");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form
      aria-label="Contact Sid"
      action="/api/contact"
      method="post"
      noValidate
      onFocus={() => {
        preparation.current ??= prepareForm();
      }}
      onSubmit={submit}
      className={`${styles.form} min-w-0 self-start rounded-3xl border border-line p-5 sm:p-7`}
    >
      <div hidden aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" autoComplete="off" tabIndex={-1} />
        </label>
      </div>
      <div className={styles.header}>
        <h3 className="text-2xl font-semibold tracking-tight">New message</h3>
        <svg
          className={styles.flight}
          viewBox="0 0 128 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 25C22 39 60 32 57 14C54 -2 27 21 51 31C66 37 86 26 96 17"
            stroke="currentColor"
            strokeDasharray="3 5"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
          <Send x="99" y="2" width="26" height="26" strokeWidth={1.8} />
        </svg>
      </div>
      <div className={styles.fields}>
        {fields.map((field) => {
          const { name, label } = field;
          const id = `contact-${name}`;
          const error = errors[name];
          const props = {
            name,
            id,
            required: true,
            readOnly: busy,
            maxLength: contactLimits[name],
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? id + "-error" : undefined,
            onChange: () => {
              if (status !== "idle") setStatus("idle");
              if (error)
                setErrors((previous) => ({ ...previous, [name]: undefined }));
            },
          };
          return (
            <div key={name} className={styles.field}>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor={id}>{label}</label>
                {name === "message" && (
                  <span
                    className={`font-mono text-xs tabular-nums ${messageLength === contactLimits.message ? "text-accent" : "text-muted"}`}
                  >
                    {messageLength.toLocaleString("en-US")} /{" "}
                    {contactLimits.message.toLocaleString("en-US")}
                  </span>
                )}
              </div>
              {name === "subject" ? (
                <>
                  <SubjectSelect
                    id={id}
                    value={subject}
                    disabled={busy}
                    invalid={Boolean(error) && !customSubject}
                    onChange={(value) => {
                      setSubject(value);
                      props.onChange();
                    }}
                  />
                  {customSubject && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4"
                    >
                      <label htmlFor="contact-custom-subject">
                        Specify your subject
                      </label>
                      <input
                        {...props}
                        id="contact-custom-subject"
                        placeholder="What’s this about?"
                        type="text"
                      />
                    </motion.div>
                  )}
                </>
              ) : name === "message" ? (
                <textarea
                  {...props}
                  rows={4}
                  placeholder={
                    messagePrompt ?? "Tell me what you have in mind…"
                  }
                  onInput={(event) =>
                    setMessageLength(event.currentTarget.value.length)
                  }
                />
              ) : (
                <div className={styles.control}>
                  <field.icon size={17} aria-hidden="true" />
                  <input
                    {...props}
                    type={name === "email" ? "email" : "text"}
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                  />
                </div>
              )}
              {error && (
                <div
                  role="alert"
                  id={id + "-error"}
                  className="mt-1 text-sm text-red-700 dark:text-red-300"
                >
                  {error}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="grid text-center">
        <Button
          type="submit"
          disabled={busy}
          className={`${styles.submit} w-full rounded-xl text-base`}
        >
          {busy ? "Sending…" : retry ? "Try again" : "Send message"}
          {busy ? (
            <LoaderCircle
              aria-hidden="true"
              className="motion-safe:animate-spin"
            />
          ) : (
            <Send aria-hidden="true" />
          )}
        </Button>
        <div role="status" className="text-sm text-accent">
          {busy && <span className="sr-only">Sending your message</span>}
          {status === "sent" && (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={18} aria-hidden="true" />
              Thanks! Your message was sent.
            </motion.span>
          )}
        </div>
        {retry && (
          <div
            role="alert"
            className="mt-4 text-sm text-red-700 dark:text-red-300"
          >
            {retryHint ||
              (status === "unconfirmed"
                ? "We couldn't confirm delivery. Your message may have been sent."
                : "We couldn't send your message. Please try again or email Sid directly.")}
          </div>
        )}
      </div>
    </form>
  );
}
