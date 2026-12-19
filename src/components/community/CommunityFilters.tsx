import { Baby, Blocks, ChevronDown, Milk, SlidersHorizontal, UsersRound, Volleyball } from "lucide-react";
import { ageGroups, topics } from "../../data/community";

const ageIcons = [UsersRound, Milk, Baby, Blocks, Volleyball];

type CommunityFiltersProps = {
  selectedAge: string;
  selectedTopic: string;
  onAgeChange: (age: string) => void;
  onTopicChange: (topic: string) => void;
  hasFilters: boolean;
  onClearFilters: () => void;
};

export default function CommunityFilters({
  selectedAge,
  selectedTopic,
  onAgeChange,
  onTopicChange,
  hasFilters,
  onClearFilters,
}: CommunityFiltersProps) {
  return (
    <div className="mt-6">

      <div className="grid grid-cols-5 gap-1 sm:flex sm:gap-6">
        {ageGroups.map((age, index) => {
          const Icon = ageIcons[index];

          let circleStyle =
            "flex h-10 w-10 items-center justify-center rounded-full border-2 text-community-primary-hover sm:h-[52px] sm:w-[52px] " +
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

      <div className="mt-6 hidden flex-wrap gap-2 sm:flex">
        {topics.map((topic) => {
          let style = "cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm font-medium";

          if (topic === selectedTopic) {
            style = style + " border-community-primary bg-community-primary text-white";
          } else {
            style = style + " border-community-border bg-white text-community-body hover:bg-community-light";
          }

          return (
            <button key={topic} className={style} onClick={() => onTopicChange(topic)} aria-pressed={topic === selectedTopic}>
              {topic}
            </button>
          );
        })}
      </div>

      <div className="relative mt-5 sm:hidden">
        <SlidersHorizontal size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-community-muted" />
        <select
          value={selectedTopic}
          onChange={(e) => onTopicChange(e.target.value)}
          aria-label="Topic"
          className="h-11 w-full cursor-pointer appearance-none rounded-[10px] border border-community-border bg-white pl-9 pr-9 text-sm font-medium text-community-text outline-none focus:border-community-primary"
        >

          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic === "All" ? "All topics" : topic}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-community-muted" />
      </div>

      {hasFilters && (
        <button
          className="mt-3 cursor-pointer text-sm font-medium text-community-primary hover:underline"
          onClick={onClearFilters}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
