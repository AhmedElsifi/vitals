import { useId, useState } from "react";
import { CircleAlert, Eye, EyeOff, Search } from "lucide-react";

const baseInput =
  "h-11 w-full rounded-sm bg-neutral border p-3 text-[14px] text-on-surface placeholder:text-control transition-colors duration-200 focus:outline-none focus:bg-surface focus:ring-2 disabled:cursor-not-allowed disabled:opacity-45";

const states = {
  default: "border-line focus:border-primary focus:ring-primary/20",
  error: "border-error focus:border-error focus:ring-error/20",
};

const iconClassName =
  "pointer-events-none absolute top-1/2 -translate-y-1/2 inline-flex h-[18px] w-[18px] items-center justify-center text-control";

export default function Input({
  type = "text",
  label = "",
  id,
  placeholder = "Enter some text",
  helperText = "",
  error = "",
  required,
  disabled = false,
  className = "",
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;

  const isSearch = type === "search";
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const paddingClassName = isSearch ? "pl-10" : isPassword ? "pr-10" : "";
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
        {isSearch && (
          <span className={`${iconClassName} left-3`} aria-hidden="true">
            <Search className="h-4.5 w-4.5" />
          </span>
        )}

        <input
          id={inputId}
          type={inputType}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? messageId : undefined}
          className={`${baseInput} ${stateClassName} ${paddingClassName} ${className}`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={disabled}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center text-control disabled:cursor-not-allowed"
          >
            {showPassword ? (
              <EyeOff className="h-4.5 w-4.5" />
            ) : (
              <Eye className="h-4.5 w-4.5" />
            )}
          </button>
        )}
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
