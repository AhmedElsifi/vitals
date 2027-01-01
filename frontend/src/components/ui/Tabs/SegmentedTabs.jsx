import Tabs, { BASE_INDICATOR, BASE_TAB } from "./Tabs";

const styles = {
  list: "relative inline-flex h-[42px] max-w-full items-stretch gap-[4px] self-start overflow-x-auto rounded-sm border border-line bg-neutral p-[4px] text-[14px] text-muted",
  indicator: `${BASE_INDICATOR} left-0 top-0 rounded-sm border border-line bg-surface`,
  indicatorStyle: ({ left, top, width, height }) => ({
    width,
    height,
    transform: `translate(${left}px, ${top}px)`,
  }),
  tab: (active) =>
    `${BASE_TAB} rounded-sm border border-transparent ${
      active ? "text-on-surface" : "text-muted hover:text-on-surface"
    }`,
};

export default function SegmentedTabs(props) {
  return <Tabs {...props} styles={styles} />;
}
