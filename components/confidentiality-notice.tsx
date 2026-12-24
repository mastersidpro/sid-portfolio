import { LockKeyhole } from "lucide-react";

export function ConfidentialityNotice() {
  return (
    <p className="flex items-start gap-2 text-sm text-muted">
      <LockKeyhole aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
      Visuals and data are confidential and are withheld under an NDA.
    </p>
  );
}
