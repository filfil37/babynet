import { Check, LayoutGrid, PanelLeftClose } from "lucide-react";
import { ageGroups, topics } from "../../data/community";
import { topicStyles } from "../../data/topicStyles";

type CommunitySidebarProps = {
  selectedAge: string;
  selectedTopic: string;
  onAgeChange: (age: string) => void;
  onTopicChange: (topic: string) => void;
  hasFilters: boolean;
  onClearFilters: () => void;
  onClose: () => void;
};

const itemStyle =
  "flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 text-left text-sm transition-colors";
const activeStyle = " bg-community-light font-semibold text-community-text";
const inactiveStyle = " text-community-body hover:bg-community-header";

export default function CommunitySidebar({
  selectedAge,
  selectedTopic,
  onAgeChange,
  onTopicChange,
  hasFilters,
  onClearFilters,
  onClose,
}: CommunitySidebarProps) {
  return (
    <aside aria-label="Filters" className="hidden w-[252px] shrink-0 border-r border-community-border lg:block">
      <div className="sticky top-0 max-h-[calc(100vh-77px)] overflow-y-auto py-6 pr-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex items-center gap-1.5 pr-2">
        <button
          onClick={onClose}
          aria-label="Hide filters"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-community-muted hover:bg-community-header hover:text-community-text"
        >
          <PanelLeftClose size={20} strokeWidth={1.8} />
        </button>
        <h2 className="text-lg font-semibold">Filters</h2>
        <button
          onClick={onClearFilters}
          disabled={!hasFilters}
          className="ml-auto cursor-pointer text-[13px] font-semibold text-community-primary hover:underline disabled:cursor-default disabled:text-community-muted disabled:no-underline disabled:opacity-60"
          aria-label="Reset filters"
        >
          Reset
        </button>
      </div>

      <h3 className="mt-3 px-2 text-sm font-semibold">Age</h3>
      <div className="mt-1.5 flex flex-col gap-0.5">
        {ageGroups.map((age) => {
          const Icon = age.icon;
          const isActive = age.label === selectedAge;

          return (
            <button
              key={age.label}
              onClick={() => onAgeChange(age.label)}
              aria-pressed={isActive}
              className={itemStyle + " py-1" + (isActive ? activeStyle : inactiveStyle)}
            >
              <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-community-primary-hover " + age.color + (isActive ? " ring-2 ring-community-primary" : "")}>
                <Icon size={17} strokeWidth={1.8} />
              </span>
              {age.name}
              {isActive && <Check size={16} className="ml-auto text-community-primary" />}
            </button>
          );
        })}
      </div>

      <h3 className="mt-3 border-t border-community-border px-2 pt-3 text-sm font-semibold">Topics</h3>
      <div className="mt-1.5 flex flex-col">
        {topics.map((topic) => {
          const found = topicStyles.find((t) => t.topic === topic);
          const Icon = found ? found.icon : LayoutGrid;
          const isActive = topic === selectedTopic;
          const iconColor = topic === "Pregnancy" ? "text-[#9c4450]" : "text-community-primary";

          return (
            <button
              key={topic}
              onClick={() => onTopicChange(topic)}
              aria-pressed={isActive}
              className={itemStyle + " py-1.5" + (isActive ? activeStyle : inactiveStyle)}
            >
              <span className="flex w-8 shrink-0 justify-center">
                <Icon size={16} strokeWidth={1.8} className={iconColor} />
              </span>
              {topic === "All" ? "All topics" : topic}
              {isActive && <Check size={16} className="ml-auto text-community-primary" />}
            </button>
          );
        })}
      </div>
      </div>
    </aside>
  );
}
