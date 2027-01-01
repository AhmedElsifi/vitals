import { isValidElement, useEffect, useRef } from "react";
import { CircleCheck, CircleX, CircleAlert, Info, X } from "lucide-react";

const variants = {
  success: {
    Icon: CircleCheck,
    iconClassName: "bg-success-soft text-secondary",
  },
  error: {
    Icon: CircleX,
    iconClassName: "bg-error-soft text-error",
  },
  warning: {
    Icon: CircleAlert,
    iconClassName: "bg-warning-soft text-warning",
  },
  info: {
    Icon: Info,
    iconClassName: "bg-info-soft text-info",
  },
};

export default function Toast({
  variant = "info",
  icon,
  title = "",
  description = "",
  onClose,
  duration = 30000,
  className = "",
  ...props
}) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const timeout = Math.min(duration, 30000);
    if (timeout <= 0) return;
    const timer = setTimeout(() => onCloseRef.current?.(), timeout);
    return () => clearTimeout(timer);
  }, [duration]);

  const config = variants[variant] ?? variants.info;
  const Icon = icon === undefined ? config.Icon : icon;
  const iconNode = !Icon
    ? null
    : isValidElement(Icon)
      ? Icon
      : <Icon />;
  const isError = variant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`animate-toast-in flex w-full max-w-90 items-start gap-sm rounded-md border border-line bg-surface p-md shadow-lg ${className}`}
      {...props}
    >
      {iconNode && (
        <span
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm [&>svg]:h-4 [&>svg]:w-4 ${config.iconClassName}`}
          aria-hidden="true"
        >
          {iconNode}
        </span>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-xs">
        {title && (
          <p className="text-sm font-semibold text-on-surface">{title}</p>
        )}
        {description && (
          <p className="text-sm text-muted">{description}</p>
        )}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="-m-1 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted transition-colors hover:bg-neutral hover:text-on-surface focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-control"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
