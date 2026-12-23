import { Baby, Blocks, Milk, UsersRound, Volleyball } from "lucide-react";
import { ageGroups } from "../../data/community";
import { mealTypes } from "../../data/recipes";

// Same age circles as the community filters, so both pages feel like one app.
const ageIcons = [UsersRound, Milk, Baby, Blocks, Volleyball];

type RecipeFiltersProps = {
  selectedAge: string;
  selectedMeal: string;
  onAgeChange: (age: string) => void;
  onMealChange: (meal: string) => void;
  hasFilters: boolean;
  onClearFilters: () => void;
};

export default function RecipeFilters({
  selectedAge,
  selectedMeal,
  onAgeChange,
  onMealChange,
  hasFilters,
  onClearFilters,
}: RecipeFiltersProps) {
  const meals = ["All", ...mealTypes];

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

      <div className="mt-6 flex flex-wrap gap-2">
        {meals.map((meal) => {
          let style = "cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm font-medium";

          if (meal === selectedMeal) {
            style = style + " border-community-primary bg-community-primary text-white";
          } else {
            style = style + " border-community-border bg-white text-community-body hover:bg-community-light";
          }

          return (
            <button key={meal} className={style} onClick={() => onMealChange(meal)} aria-pressed={meal === selectedMeal}>
              {meal === "All" ? "All meals" : meal}
            </button>
          );
        })}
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
