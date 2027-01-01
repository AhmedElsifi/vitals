import { cloneElement, isValidElement, useEffect, useId, useRef, useState } from "react";
import Divider from "./Divider";

export default function Dropdown({
  trigger,
  items = [],
  align = "left",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        wrapperRef.current
          ?.querySelector('[aria-haspopup="menu"]')
          ?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleTriggerClick = (event) => {
    trigger?.props?.onClick?.(event);
    setOpen((prev) => !prev);
  };

  const triggerNode = isValidElement(trigger)
    ? cloneElement(trigger, {
        onClick: handleTriggerClick,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? menuId : undefined,
      })
    : trigger;

  return (
    <div ref={wrapperRef} className={`relative inline-flex ${className}`}>
      {triggerNode}

      {open && (
        <div
          id={menuId}
          role="menu"
          className={`absolute top-full z-50 mt-xs min-w-48 rounded-sm border border-line bg-surface p-xs shadow-lg ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {items.map((item, index) => {
            if (item.divider) {
              return <Divider key={`divider-${index}`} className="my-xs" />;
            }

            const Icon = item.icon;
            const isDestructive = item.variant === "destructive";

            return (
              <button
                key={item.label ?? index}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={(event) => {
                  item.onClick?.(event);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center gap-sm rounded-sm px-sm py-2 text-left text-[14px] transition-colors focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-control disabled:cursor-not-allowed disabled:opacity-45 ${
                  isDestructive
                    ? "text-error hover:bg-error-soft"
                    : "text-on-surface hover:bg-neutral"
                }`}
              >
                {Icon && (
                  <span
                    className="inline-flex shrink-0 items-center [&>svg]:h-4 [&>svg]:w-4"
                    aria-hidden="true"
                  >
                    {isValidElement(Icon) ? Icon : <Icon />}
                  </span>
                )}
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
