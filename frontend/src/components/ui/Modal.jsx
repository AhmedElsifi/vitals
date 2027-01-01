import { isValidElement, useEffect, useId } from "react";
import { CircleAlert } from "lucide-react";
import Button from "./Button";

export default function Modal({
  open = false,
  onClose,
  onConfirm,
  onCancel,
  variant = "default",
  icon,
  title = "",
  description = "",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  children,
  className = "",
}) {
  const titleId = useId();
  const descriptionId = useId();
  const isError = variant === "error";

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const Icon =
    icon === undefined
      ? isError
        ? CircleAlert
        : null
      : icon;
  const iconNode = !Icon
    ? null
    : isValidElement(Icon)
      ? Icon
      : <Icon />;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-md">
      <div
        className="absolute inset-0 bg-on-surface/50"
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        className={`relative z-10 w-full max-w-100 overflow-hidden rounded-md border border-line bg-surface shadow-lg ${className}`}
      >
        <div className="flex flex-col gap-sm p-lg">
          {iconNode && (
            <span
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm [&>svg]:h-5 [&>svg]:w-5 ${
                isError
                  ? "bg-error-soft text-error"
                  : "bg-primary-soft text-primary"
              }`}
              aria-hidden="true"
            >
              {iconNode}
            </span>
          )}

          {title && (
            <h3 id={titleId} className="text-[18px] font-semibold text-on-surface">
              {title}
            </h3>
          )}

          {description && (
            <p id={descriptionId} className="text-sm text-muted">
              {description}
            </p>
          )}

          {children && (
            <div className="text-sm text-muted">{children}</div>
          )}
        </div>

        <div className="flex flex-col-reverse gap-sm border-t border-line bg-neutral p-md sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={onCancel ?? onClose}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={isError ? "destructive" : "primary"}
            className="w-full sm:w-auto"
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
