import { useId } from "react";
import { CircleAlert } from "lucide-react";

const states = {
  default: "border-line checked:border-primary focus:ring-primary/20",
  error: "border-error checked:border-error focus:ring-error/20",
};

export default function RadioGroup({
  label = "",
  id,
  name,
  options = [],
  value,
  defaultValue,
  onChange,
  helperText = "",
  error = "",
  required,
  disabled = false,
  orientation = "vertical",
  className = "",
  ...props
}) {
  const generatedId = useId();
  const groupId = id ?? generatedId;
  const groupName = name ?? generatedId;
  const messageId = `${groupId}-message`;
  const stateClassName = error ? states.error : states.default;
  const orientationClassName =
    orientation === "horizontal"
      ? "flex flex-row flex-wrap gap-lg"
      : "flex flex-col gap-sm";

  return (
    <fieldset
      id={groupId}
      disabled={disabled}
      aria-invalid={error ? true : undefined}
      aria-describedby={error || helperText ? messageId : undefined}
      className={`flex w-full min-w-0 flex-col gap-xs border-0 p-0 m-0 ${className}`}
      {...props}
    >
      {label && (
        <legend className="mb-xs p-0 text-label text-on-surface font-semibold">
          {label}
        </legend>
      )}

      <div className={orientationClassName}>
        {options.map((option) => {
          const optionId = `${groupId}-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className="inline-flex w-fit cursor-pointer items-center gap-sm text-[14px] text-on-surface has-disabled:cursor-not-allowed has-disabled:opacity-45"
            >
              <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
                <input
                  id={optionId}
                  type="radio"
                  name={groupName}
                  value={option.value}
                  checked={value !== undefined ? value === option.value : undefined}
                  defaultChecked={
                    value === undefined && defaultValue !== undefined
                      ? defaultValue === option.value
                      : undefined
                  }
                  onChange={onChange}
                  disabled={option.disabled || disabled}
                  required={required}
                  className={`peer h-5 w-5 cursor-pointer appearance-none rounded-full border bg-neutral transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed ${stateClassName}`}
                />
                <span
                  className={`pointer-events-none absolute h-2.5 w-2.5 rounded-full opacity-0 transition-opacity peer-checked:opacity-100 ${
                    error ? "bg-error" : "bg-primary"
                  }`}
                  aria-hidden="true"
                />
              </span>
              {option.label}
            </label>
          );
        })}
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
    </fieldset>
  );
}
