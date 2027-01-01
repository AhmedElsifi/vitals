import Tabs, { BASE_INDICATOR, BASE_TAB } from "./Tabs";

const styles = {
  list: "relative inline-flex h-[42px] max-w-full items-stretch gap-[4px] self-start overflow-x-auto border-b border-line text-[14px] text-muted",
  indicator: `${BASE_INDICATOR} bottom-0 left-0 h-[2px] rounded-full bg-primary`,
  indicatorStyle: ({ left, width }) => ({
    width,
    transform: `translateX(${left}px)`,
  }),
  tab: (active) =>
    `${BASE_TAB} ${active ? "text-primary" : "text-muted hover:text-on-surface"}`,
};

export default function UnderlineTabs(props) {
  return <Tabs {...props} styles={styles} />;
}
