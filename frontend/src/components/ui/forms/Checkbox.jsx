import { useId } from "react";
import { Check, CircleAlert } from "lucide-react";

const states = {
  default:
    "border-line checked:border-primary checked:bg-primary focus:ring-primary/20",
  error:
    "border-error checked:border-error checked:bg-error focus:ring-error/20",
};

export default function Checkbox({
  label = "",
  id,
  helperText = "",
  error = "",
  required,
  disabled = false,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const stateClassName = error ? states.error : states.default;

  return (
    <div className="flex w-full min-w-0 flex-col gap-xs">
      <label
        htmlFor={inputId}
        className="inline-flex w-fit cursor-pointer items-center gap-sm text-label text-on-surface font-semibold has-disabled:cursor-not-allowed has-disabled:opacity-45"
      >
        <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            id={inputId}
            type="checkbox"
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || helperText ? messageId : undefined}
            className={`peer h-5 w-5 cursor-pointer appearance-none rounded-[6px] border bg-neutral transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed ${stateClassName} ${className}`}
            {...props}
          />
          <Check
            className="pointer-events-none absolute h-3.5 w-3.5 text-surface opacity-0 transition-opacity peer-checked:opacity-100"
            strokeWidth={3}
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
