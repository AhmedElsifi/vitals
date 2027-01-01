import { cloneElement, isValidElement, useId } from "react";

export default function Tooltip({ content = "", children, className = "" }) {
  const tooltipId = useId();

  if (!content) return children;

  const trigger = isValidElement(children)
    ? cloneElement(children, { "aria-describedby": tooltipId })
    : children;

  return (
    <span className={`group relative inline-flex ${className}`}>
      {trigger}
      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none invisible absolute bottom-full left-1/2 z-50 mb-sm flex h-7.5 -translate-x-1/2 items-center whitespace-nowrap rounded-sm bg-on-surface px-sm text-xs font-medium text-surface opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
      >
        {content}
      </span>
    </span>
  );
}
