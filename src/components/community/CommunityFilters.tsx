import { useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { ageGroups, sortOptions, topics } from "../../data/community";

type CommunityFiltersProps = {
  selectedAge: string;
  selectedTopic: string;
  sort: string;
  onAgeChange: (age: string) => void;
  onTopicChange: (topic: string) => void;
  onSortChange: (sort: string) => void;
  hasFilters: boolean;
  onClearFilters: () => void;
};

const selectStyle =
  "h-11 w-full cursor-pointer appearance-none rounded-[10px] border border-community-border bg-white pl-3 pr-9 text-[15px] font-normal text-community-text outline-none focus:border-community-primary";

// Filters for phones and tablets. Large screens use CommunitySidebar.
export default function CommunityFilters({
  selectedAge,
  selectedTopic,
  sort,
  onAgeChange,
  onTopicChange,
  onSortChange,
  hasFilters,
  onClearFilters,
}: CommunityFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const topicName = selectedTopic === "All" ? "All topics" : selectedTopic;
  const isChanged = selectedTopic !== "All" || sort !== "Newest";

  return (
    <div className="mt-5 lg:hidden">

      <div className="grid grid-cols-5 gap-1 sm:flex sm:gap-6">
        {ageGroups.map((age) => {
          const Icon = age.icon;

          let circleStyle =
            "flex h-10 w-10 items-center justify-center rounded-full border-2 text-community-primary-hover transition-colors sm:h-[52px] sm:w-[52px] " +
            age.color;
          let textStyle = "whitespace-nowrap text-[13px] text-community-muted sm:text-sm";

          if (age.label === selectedAge) {
            circleStyle = circleStyle + " border-community-primary";
            textStyle = "whitespace-nowrap text-[13px] font-semibold text-community-text sm:text-sm";
          } else {
            circleStyle = circleStyle + " border-transparent";
          }

          return (
            <button
              key={age.label}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-lg sm:w-20"
              onClick={() => onAgeChange(age.label)}
              aria-pressed={age.label === selectedAge}
            >
              <span className={circleStyle}>
                <Icon strokeWidth={1.8} className="h-[19px] w-[19px] sm:h-[23px] sm:w-[23px]" />
              </span>
              <span className={textStyle}>{age.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-[10px] border border-community-border bg-white">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="flex h-11 w-full cursor-pointer items-center gap-2 rounded-[10px] px-3 text-sm font-semibold"
        >
          <SlidersHorizontal size={16} className="shrink-0 text-community-muted" />
          Filters
          <span className={"ml-auto truncate " + (isChanged ? "text-community-primary" : "font-normal text-community-muted")}>
            {topicName}
            {sort !== "Newest" && " · " + sort}
          </span>
          <ChevronDown size={16} className={"shrink-0 text-community-muted transition-transform " + (isOpen ? "rotate-180" : "")} />
        </button>

        {isOpen && (
          <div className="grid gap-3 border-t border-community-border p-3 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Topic
              <span className="relative mt-1 block">
                <select value={selectedTopic} onChange={(e) => onTopicChange(e.target.value)} className={selectStyle}>
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic === "All" ? "All topics" : topic}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-community-muted" />
              </span>
            </label>

            <label className="text-sm font-semibold">
              Sort by
              <span className="relative mt-1 block">
                <select value={sort} onChange={(e) => onSortChange(e.target.value)} className={selectStyle}>
                  {sortOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-community-muted" />
              </span>
            </label>
          </div>
        )}
      </div>

      {hasFilters && (
        <button
          className="mt-3 cursor-pointer text-sm font-medium text-community-primary hover:underline"
          onClick={onClearFilters}
        >
          Reset filters
        </button>
      )}
    </div>
  );
}
