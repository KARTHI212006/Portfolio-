import type { ReactNode } from "react";

const inputClass =
  "mt-2 w-full rounded-2xl border border-line bg-ink px-4 py-3 text-base text-fg placeholder:text-muted/70 focus:border-red focus:outline-none aria-[invalid=true]:border-red";

interface BaseProps {
  name: string;
  label: string;
  defaultValue?: string;
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  placeholder?: string;
}

function Wrapper({ name, label, error, hint, children }: BaseProps & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`f-${name}`} className="label text-muted">
        {label}
      </label>
      {hint && (
        <p id={`f-${name}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`f-${name}-err`} role="alert" className="mt-2 text-sm text-red">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(p: BaseProps) {
  const ids = [p.hint ? `f-${p.name}-hint` : "", p.error ? `f-${p.name}-err` : ""].filter(Boolean).join(" ");
  return ids || undefined;
}

export function TextField(p: BaseProps) {
  return (
    <Wrapper {...p}>
      <input
        id={`f-${p.name}`}
        name={p.name}
        defaultValue={p.defaultValue ?? ""}
        required={p.required}
        placeholder={p.placeholder}
        aria-invalid={Boolean(p.error)}
        aria-describedby={describedBy(p)}
        className={inputClass}
      />
    </Wrapper>
  );
}

export function AreaField(p: BaseProps & { rows?: number }) {
  return (
    <Wrapper {...p}>
      <textarea
        id={`f-${p.name}`}
        name={p.name}
        rows={p.rows ?? 3}
        defaultValue={p.defaultValue ?? ""}
        required={p.required}
        placeholder={p.placeholder}
        aria-invalid={Boolean(p.error)}
        aria-describedby={describedBy(p)}
        className={`${inputClass} resize-y`}
      />
    </Wrapper>
  );
}

export function CheckField({ name, label, defaultChecked }: { name: string; label: string; defaultChecked: boolean }) {
  return (
    <label className="flex min-h-[44px] items-center gap-3 text-sm">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="h-5 w-5 rounded border-line accent-[#E3280C]"
      />
      {label}
    </label>
  );
}
