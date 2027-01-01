import { useId } from "react";
import { CircleAlert } from "lucide-react";

const variants = {
  default:
    "border-line peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-primary/20",
  success:
    "border-line peer-checked:border-secondary peer-checked:bg-secondary peer-focus-visible:ring-secondary/20",
};

const checkedColors = {
  default: "peer-checked:border-primary peer-checked:bg-primary",
  success: "peer-checked:border-secondary peer-checked:bg-secondary",
};

export default function Switch({
  variant = "default",
  label = "",
  id,
  helperText = "",
  error = "",
  disabled = false,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const variantClassName = variants[variant] ?? variants.default;
  const stateClassName = error
    ? `border-error peer-focus-visible:ring-error/20 ${checkedColors[variant] ?? checkedColors.default}`
    : variantClassName;

  return (
    <div className={`flex w-full min-w-0 flex-col gap-xs ${className}`}>
      <label
        htmlFor={inputId}
        className="inline-flex w-fit cursor-pointer items-center gap-sm text-label text-on-surface font-semibold has-disabled:cursor-not-allowed has-disabled:opacity-45"
      >
        <span className="relative inline-flex h-6 w-11 shrink-0 items-center">
          <input
            id={inputId}
            type="checkbox"
            role="switch"
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || helperText ? messageId : undefined}
            className="peer sr-only"
            {...props}
          />
          <span
            className={`absolute inset-0 rounded-full border bg-neutral transition-colors duration-200 peer-focus-visible:ring-2 peer-disabled:cursor-not-allowed ${stateClassName}`}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute left-0.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-surface shadow-sm transition-transform duration-200 peer-checked:translate-x-5"
            aria-hidden="true"
          />
        </span>
        {label}
      </label>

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
