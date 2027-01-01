import { useId } from "react";
import { ChevronDown, CircleAlert } from "lucide-react";

const baseSelect =
  "h-11 w-full appearance-none rounded-sm bg-neutral border p-3 pr-10 text-[14px] text-on-surface transition-colors duration-200 focus:outline-none focus:bg-surface focus:ring-2 disabled:cursor-not-allowed disabled:opacity-45";

const states = {
  default: "border-line focus:border-primary focus:ring-primary/20",
  error: "border-error focus:border-error focus:ring-error/20",
};

export default function Select({
  label = "",
  id,
  options = [],
  placeholder = "Select an option",
  helperText = "",
  error = "",
  required,
  disabled = false,
  className = "",
  children,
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

      <div className="relative">
        <select
          id={inputId}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || helperText ? messageId : undefined}
          className={`${baseSelect} ${stateClassName} ${className}`}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {children
            ? children
            : options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
        </select>

        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-control"
          aria-hidden="true"
        />
      </div>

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
