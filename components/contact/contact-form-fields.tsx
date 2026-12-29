import type { ReactNode } from "react";
import { AtSign, UserRound } from "lucide-react";
import { motion } from "motion/react";
import { contactLimits } from "@/lib/validations/contact-limits";
import type { ContactFields } from "@/lib/validations/contact.schema";
import { SubjectSelect, subjects } from "./subject-select";
import styles from "./contact-form.module.css";

type FieldName = keyof ContactFields;
export type FieldErrors = Partial<Record<FieldName, string>>;

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
};

function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id}>{label}</label>
        {hint}
      </div>
      {children}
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
}

const textFields = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    icon: UserRound,
    placeholder: "Your name",
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    icon: AtSign,
    placeholder: "you@example.com",
  },
] as const;

type Props = {
  busy: boolean;
  errors: FieldErrors;
  subject: string;
  onSubjectChange: (value: string) => void;
  messageLength: number;
  onMessageLengthChange: (length: number) => void;
  onEdit: (name: FieldName) => void;
};

export function ContactFormFields({
  busy,
  errors,
  subject,
  onSubjectChange,
  messageLength,
  onMessageLengthChange,
  onEdit,
}: Props) {
  const customSubject = subject === "Other";
  const messagePrompt = subjects.find(
    (option) => option.label === subject,
  )?.prompt;

  function inputProps(name: FieldName) {
    return {
      name,
      id: "contact-" + name,
      required: true,
      readOnly: busy,
      maxLength: contactLimits[name],
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
      onChange: () => onEdit(name),
    };
  }

  return (
    <div className={styles.fields}>
      {textFields.map(({ name, label, icon: Icon, type, placeholder }) => (
        <Field
          key={name}
          id={"contact-" + name}
          label={label}
          error={errors[name]}
        >
          <div className={styles.control}>
            <Icon size={17} aria-hidden="true" />
            <input
              {...inputProps(name)}
              type={type}
              autoComplete={name}
              placeholder={placeholder}
            />
          </div>
        </Field>
      ))}
      <Field id="contact-subject" label="Subject" error={errors.subject}>
        <SubjectSelect
          id="contact-subject"
          value={subject}
          disabled={busy}
          invalid={Boolean(errors.subject) && !customSubject}
          onChange={(value) => {
            onSubjectChange(value);
            onEdit("subject");
          }}
        />
        {customSubject && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <label htmlFor="contact-custom-subject">Specify your subject</label>
            <input
              {...inputProps("subject")}
              id="contact-custom-subject"
              placeholder="What’s this about?"
              type="text"
            />
          </motion.div>
        )}
      </Field>
      <Field
        id="contact-message"
        label="Message"
        error={errors.message}
        hint={
          <span
            className={`font-mono text-xs tabular-nums ${messageLength === contactLimits.message ? "text-accent" : "text-muted"}`}
          >
            {messageLength.toLocaleString("en-US")} /{" "}
            {contactLimits.message.toLocaleString("en-US")}
          </span>
        }
      >
        <textarea
          {...inputProps("message")}
          rows={4}
          placeholder={messagePrompt ?? "Tell me what you have in mind…"}
          onInput={(event) =>
            onMessageLengthChange(event.currentTarget.value.length)
          }
        />
      </Field>
    </div>
  );
}
