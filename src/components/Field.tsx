import { useId, type InputHTMLAttributes, type ReactNode } from "react";

const box = "w-full rounded-2xl border-2 bg-white px-4 outline-none transition-colors duration-300 placeholder:text-muted focus:border-ink";
export const fieldBox = (error?: boolean) => `${box} ${error ? "border-orange" : "border-line"}`;

type FieldProps = { label: string; hint?: string; error?: string; children: (props: { id: string; "aria-invalid": boolean; "aria-describedby": string }) => ReactNode };

/** Label, control, then hint or error, wired together for screen readers. */
export function Field({ label, hint, error, children }: FieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="t-small font-medium">
        {label}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-note` })}
      <p id={`${id}-note`} className={`t-small empty:hidden ${error ? "font-medium text-ember" : "text-muted"}`}>
        {error || hint}
      </p>
    </div>
  );
}

type TextFieldProps = { label: string; hint?: string; error?: string; value: string; onChange: (v: string) => void } & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">;

export const TextField = ({ label, hint, error, value, onChange, ...rest }: TextFieldProps) => (
  <Field label={label} hint={hint} error={error}>
    {(a11y) => <input {...rest} {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 ${fieldBox(Boolean(error))}`} />}
  </Field>
);
