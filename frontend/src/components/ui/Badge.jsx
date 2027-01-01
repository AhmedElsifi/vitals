import { isValidElement } from "react";
import {
  CircleEllipsis,
  CircleCheck,
  CircleCheckBig,
  CircleX,
} from "lucide-react";

const statusVariants = {
  pending: {
    Icon: CircleEllipsis,
    className: "bg-warning-soft text-warning",
  },
  confirmed: {
    Icon: CircleCheck,
    className: "bg-success-soft text-secondary",
  },
  completed: {
    Icon: CircleCheckBig,
    className: "bg-info-soft text-info",
  },
  canceled: {
    Icon: CircleX,
    className: "bg-error-soft text-error",
  },
};

const metaVariants = {
  count: "rounded-sm border border-line bg-neutral text-muted",
  meta: "rounded-sm border border-line bg-neutral text-muted",
  tag: "rounded-sm bg-primary-soft text-primary",
  category: "rounded-sm bg-primary-soft text-primary",
  open: "rounded-full bg-success-soft text-secondary",
  availability: "rounded-full bg-success-soft text-secondary",
  selected: "rounded-full bg-tertiary text-on-surface",
};

export default function Badge({
  type = "status",
  variant,
  icon,
  children,
  className = "",
  ...props
}) {
  const isStatus = type === "status";
  const status = statusVariants[variant] ?? statusVariants.pending;
  const variantClassName = isStatus
    ? `rounded-sm ${status.className}`
    : (metaVariants[variant] ?? metaVariants.count);

  const Icon = icon === undefined ? (isStatus ? status.Icon : null) : icon;
  const iconNode = !Icon
    ? null
    : isValidElement(Icon)
      ? Icon
      : <Icon aria-hidden="true" />;

  return (
    <span
      className={`inline-flex items-center gap-xs whitespace-nowrap px-sm py-xs text-xs leading-4 font-semibold ${variantClassName} ${className}`}
      {...props}
    >
      {iconNode && (
        <span
          className="inline-flex shrink-0 items-center [&>svg]:h-3.5 [&>svg]:w-3.5"
          aria-hidden="true"
        >
          {iconNode}
        </span>
      )}
      {children}
    </span>
  );
}
