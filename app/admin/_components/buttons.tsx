"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ children, pendingLabel = "Saving…" }: { children: React.ReactNode; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-red disabled:opacity-60">
      {pending ? pendingLabel : children}
    </button>
  );
}

/** Submit button that asks for confirmation first (used for destructive actions). */
export function ConfirmButton({
  children,
  message,
  className = "btn-outline !min-h-[40px] !px-4",
}: {
  children: React.ReactNode;
  message: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`${className} disabled:opacity-60`}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
