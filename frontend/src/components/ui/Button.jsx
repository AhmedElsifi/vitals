const variants = {
  primary: `text-surface bg-primary border border-primary enabled:hover:brightness-90 enabled:active:brightness-80`,
  secondary: `text-primary bg-primary-soft border border-primary-soft enabled:hover:brightness-90 enabled:active:brightness-80`,
  outline: `text-on-surface bg-surface border border-line enabled:hover:brightness-90 enabled:active:brightness-80`,
  ghost: `text-primary bg-transparent border-0 enabled:hover:brightness-90 enabled:active:brightness-80`,
  destructive: `text-surface bg-error border border-error enabled:hover:brightness-90 enabled:active:brightness-80`,
  success: `text-surface bg-secondary border border-secondary enabled:hover:brightness-90 enabled:active:brightness-80`,
};

const sizes = {
  small: "py-2 px-3 text-[13px]",
  medium: "py-2.75 px-4 text-[14px]",
  large: "py-4 px-6 text-[15px]",
};

const spinner = (
  <svg
    className="h-4 w-4 animate-spin"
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
);

export default function Button({
  variant = "primary",
  size = "medium",
  icon,
  iconPosition = "left",
  children,
  loading = false,
  disabled,
  className = "",
  type = "button",
  ...props
}) {
  const iconElement = loading ? spinner : icon;
  const hasText =
    children !== undefined &&
    children !== null &&
    children !== false &&
    children !== "";
  const hasIcon = Boolean(iconElement);
  const iconOnRight = iconPosition === "right";
  const gapClassName = hasIcon && hasText ? "gap-sm" : "";

  const isDisabled = Boolean(disabled || loading);
  const variantClassName =
    variant === "outline" && isDisabled
      ? "text-muted bg-neutral border border-line"
      : variants[variant];
  const stateClassName = loading
    ? "cursor-not-allowed opacity-60"
    : isDisabled
      ? "cursor-not-allowed opacity-45"
      : "";

  const btnClassName = `inline-flex items-center justify-center rounded-sm transition-brightness duration-500 ease-out motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#C3BDC9] cursor-pointer disabled:cursor-not-allowed ${variantClassName} ${sizes[size]} ${gapClassName} ${stateClassName} ${className}`;
  const iconClassName = "inline-flex shrink-0 items-center justify-center";

  return (
    <button
      className={btnClassName}
      disabled={isDisabled}
      aria-busy={loading}
      type={type}
      {...props}
    >
      {hasIcon && !iconOnRight && (
        <span className={iconClassName}>{iconElement}</span>
      )}
      {children}
      {hasIcon && iconOnRight && (
        <span className={iconClassName}>{iconElement}</span>
      )}
    </button>
  );
}
