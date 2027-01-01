const sizes = {
  small: "h-4 w-4",
  medium: "h-6 w-6",
  large: "h-8 w-8",
  extraLarge: "h-12 w-12",
  xxLarge: "h-16 w-16",
};

const colors = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
  error: "text-error",
  warning: "text-warning",
  info: "text-info",
  muted: "text-muted",
  "on-surface": "text-on-surface",
  surface: "text-surface",
  current: "text-current",
};

export default function Loading({
  size = "medium",
  color = "primary",
  label = "",
  labelPosition = "right",
  className = "",
}) {
  const sizeClassName = sizes[size] ?? sizes.medium;
  const colorClassName = colors[color] ?? colors.primary;
  const isBottom = labelPosition === "bottom";

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center ${isBottom ? "flex-col gap-xs" : "gap-sm"} ${className}`}
    >
      <svg
        className={`shrink-0 animate-spin ${sizeClassName} ${colorClassName}`}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
        />
      </svg>
      {label ? (
        <span className="text-[14px] text-on-surface">{label}</span>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </span>
  );
}
