import { useId } from "react";
import { CircleAlert } from "lucide-react";

const baseTextarea =
  "w-full min-h-28 resize-y rounded-sm bg-neutral border p-3 text-[14px] text-on-surface placeholder:text-control transition-colors duration-200 focus:outline-none focus:bg-surface focus:ring-2 disabled:cursor-not-allowed disabled:opacity-45";

const states = {
  default: "border-line focus:border-primary focus:ring-primary/20",
  error: "border-error focus:border-error focus:ring-error/20",
};

export default function Textarea({
  label = "",
  id,
  placeholder = "Enter some text",
  helperText = "",
  error = "",
  required,
  disabled = false,
  rows = 4,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const stateClassName = error ? states.error : states.default;

  return (
    <div className="flex w-full min-w-0 flex-col gap-xs">
      {label && (
        <label
          htmlFor={inputId}
          className="text-label text-on-surface font-semibold"
        >
          {label}
        </label>
      )}

      <textarea
        id={inputId}
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || helperText ? messageId : undefined}
        className={`${baseTextarea} ${stateClassName} ${className}`}
        {...props}
      />

      {error ? (
        <p
          id={messageId}
          className="flex items-center gap-xs text-error text-sm"
        >
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : helperText ? (
        <p id={messageId} className="text-muted text-sm">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
