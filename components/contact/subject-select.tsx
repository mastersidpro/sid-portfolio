import {
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CodeXml,
  FolderKanban,
  Handshake,
  HelpCircle,
  MessagesSquare,
  PencilLine,
  Tag,
} from "lucide-react";
import { Select } from "radix-ui";

export const subjects = [
  {
    label: "Job Opportunity",
    icon: BriefcaseBusiness,
    prompt:
      "Share the position, company, work arrangement, and job description.",
  },
  {
    label: "Freelance Project",
    icon: FolderKanban,
    prompt:
      "Tell me about your project, preferred technologies, timeline, and estimated budget.",
  },
  {
    label: "Software Development",
    icon: CodeXml,
    prompt:
      "What would you like to build? Tell me who will use it and which features matter most.",
  },
  {
    label: "Project Collaboration",
    icon: Handshake,
    prompt:
      "Tell me about your project and how you’d like us to work together.",
  },
  {
    label: "Technical Consultation",
    icon: MessagesSquare,
    prompt:
      "Describe your technical challenge, current setup, and what you’ve tried so far.",
  },
  {
    label: "General Inquiry",
    icon: HelpCircle,
    prompt: "What would you like to know about my work or availability?",
  },
  {
    label: "Other",
    icon: PencilLine,
    prompt: "Tell me more about how I can help.",
  },
];

type Props = {
  id: string;
  value: string;
  onChange: (subject: string) => void;
  disabled: boolean;
  invalid: boolean;
};

export function SubjectSelect({
  id,
  value,
  onChange,
  disabled,
  invalid,
}: Props) {
  const Icon = subjects.find((subject) => subject.label === value)?.icon ?? Tag;
  return (
    <Select.Root
      required
      value={value}
      onValueChange={onChange}
      disabled={disabled}
    >
      <Select.Trigger
        id={id}
        aria-invalid={invalid}
        aria-describedby={invalid ? id + "-error" : undefined}
        className="cursor-pointer disabled:cursor-wait group"
      >
        <Icon size={17} aria-hidden="true" className="shrink-0 text-accent" />
        <Select.Value placeholder="Select a subject" />
        <Select.Icon asChild>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className="ml-auto shrink-0 text-muted motion-safe:transition-transform group-data-[state=open]:rotate-180"
          />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={6}
          collisionPadding={12}
          className="z-50 max-h-[var(--radix-select-content-available-height)] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-xl border border-line bg-surface text-foreground shadow-xl"
        >
          <Select.Viewport className="p-1">
            {subjects.map(({ label, icon: OptionIcon }) => (
              <Select.Item
                key={label}
                value={label}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm outline-none select-none data-highlighted:bg-primary/15 data-[state=checked]:text-accent"
              >
                <OptionIcon
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-accent"
                />
                <Select.ItemText>{label}</Select.ItemText>
                <Select.ItemIndicator className="ml-auto">
                  <Check size={16} aria-hidden="true" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
