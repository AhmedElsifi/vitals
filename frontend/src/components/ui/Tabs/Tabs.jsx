import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export const BASE_TAB =
  "relative z-10 inline-flex h-full shrink-0 cursor-pointer items-center justify-center gap-xs px-4 font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-control disabled:cursor-not-allowed disabled:opacity-45";
export const BASE_INDICATOR = "pointer-events-none absolute z-0";

export default function Tabs({
  tabs = [],
  value,
  defaultValue,
  onChange,
  styles,
  className = "",
  ...props
}) {
  const baseId = useId();
  const listRef = useRef(null);
  const tabRefs = useRef([]);
  const [internalValue, setInternalValue] = useState(
    () => defaultValue ?? tabs[0]?.value,
  );
  const [indicator, setIndicator] = useState(null);
  const [animated, setAnimated] = useState(false);
  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;
  const activeTab = tabs.find((tab) => tab.value === activeValue) ?? tabs[0];
  const activeIndex = tabs.findIndex((tab) => tab.value === activeTab?.value);
  const hasPanels = tabs.some((tab) => tab.content !== undefined);

  const measure = useCallback(() => {
    const list = listRef.current;
    const tabNode = tabRefs.current[activeIndex];
    if (!list || !tabNode) {
      setIndicator(null);
      return;
    }
    const listRect = list.getBoundingClientRect();
    const tabRect = tabNode.getBoundingClientRect();
    setIndicator({
      left: tabRect.left - listRect.left - list.clientLeft + list.scrollLeft,
      top: tabRect.top - listRect.top - list.clientTop + list.scrollTop,
      width: tabRect.width,
      height: tabRect.height,
    });
  }, [activeIndex]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    if (!indicator || animated) return;
    const frame = requestAnimationFrame(() => setAnimated(true));
    return () => cancelAnimationFrame(frame);
  }, [indicator, animated]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(list);
    tabRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [measure, tabs.length]);

  const selectTab = (nextValue) => {
    if (!isControlled) setInternalValue(nextValue);
    onChange?.(nextValue);
  };

  const handleKeyDown = (event) => {
    const enabled = tabs.flatMap((tab, index) =>
      tab.disabled ? [] : [index],
    );
    if (enabled.length === 0) return;
    const position = enabled.indexOf(activeIndex);
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = enabled[(position + 1) % enabled.length];
        break;
      case "ArrowLeft":
        nextIndex = enabled[(position - 1 + enabled.length) % enabled.length];
        break;
      case "Home":
        nextIndex = enabled[0];
        break;
      case "End":
        nextIndex = enabled.at(-1);
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    if (!nextTab) return;
    selectTab(nextTab.value);
    tabRefs.current[nextIndex]?.focus();
  };

  if (tabs.length === 0) return null;

  return (
    <div className={`flex w-full min-w-0 flex-col gap-md ${className}`}>
      <div
        ref={listRef}
        role="tablist"
        onKeyDown={handleKeyDown}
        className={styles.list}
        {...props}
      >
        {indicator && (
          <span
            aria-hidden="true"
            style={styles.indicatorStyle(indicator)}
            className={`${styles.indicator} ${
              animated
                ? "transition-[transform,width,height] duration-200 ease-out motion-reduce:transition-none"
                : ""
            }`}
          />
        )}

        {tabs.map((tab, index) => {
          const isActive = index === activeIndex;
          const tabId = `${baseId}-tab-${index}`;
          const panelId = `${baseId}-panel-${index}`;

          return (
            <button
              key={tab.value}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={hasPanels ? panelId : undefined}
              tabIndex={isActive ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => !tab.disabled && selectTab(tab.value)}
              className={styles.tab(isActive)}
            >
              {tab.icon && (
                <span
                  className="inline-flex shrink-0 items-center [&>svg]:h-4 [&>svg]:w-4"
                  aria-hidden="true"
                >
                  {tab.icon}
                </span>
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {hasPanels && activeTab && (
        <div
          id={`${baseId}-panel-${activeIndex}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeIndex}`}
          tabIndex={0}
          className="min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-control"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
