import { Apple, Coffee, Moon, Soup, Utensils } from "lucide-react";
import { ageGroups } from "../../data/community";
import { mealTypes } from "../../data/recipes";

const mealIcons = [Utensils, Coffee, Soup, Moon, Apple];

type RecipeFiltersProps = {
  selectedAge: string;
  selectedMeal: string;
  onAgeChange: (age: string) => void;
  onMealChange: (meal: string) => void;
  hasFilters: boolean;
  onClearFilters: () => void;
};

// Age and meal filters, both spread over the full width of the page.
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
      <div className="grid grid-cols-5 gap-2 sm:gap-4">
        {ageGroups.map((age) => {
          const Icon = age.icon;
          const isSelected = age.label === selectedAge;

          let cardStyle =
            "flex min-w-0 cursor-pointer flex-col items-center gap-1.5 rounded-2xl border px-1 py-2.5 transition-colors sm:gap-2 sm:py-4";
          if (isSelected) {
            cardStyle = cardStyle + " border-community-primary bg-white shadow-sm";
          } else {
            cardStyle = cardStyle + " border-community-border bg-white/60 hover:bg-white";
          }

          return (
            <button key={age.label} className={cardStyle} onClick={() => onAgeChange(age.label)} aria-pressed={isSelected}>
              <span
                className={
                  "flex h-10 w-10 items-center justify-center rounded-full text-community-primary-hover sm:h-14 sm:w-14 " +
                  age.color
                }
              >
                <Icon strokeWidth={1.8} className="h-[19px] w-[19px] sm:h-6 sm:w-6" />
              </span>
              <span
                className={
                  "whitespace-nowrap text-[12px] sm:text-[15px] " +
                  (isSelected ? "font-semibold text-community-text" : "text-community-muted")
                }
              >
                <span className="sm:hidden">{age.label}</span>
                <span className="hidden sm:inline">{age.name}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 sm:gap-4">
        {meals.map((meal, index) => {
          const Icon = mealIcons[index];
          const isSelected = meal === selectedMeal;

          let style =
            "flex h-11 flex-1 basis-[30%] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-3 text-sm font-medium sm:basis-0 sm:text-[15px]";
          if (isSelected) {
            style = style + " border-community-primary bg-community-primary text-white";
          } else {
            style = style + " border-community-border bg-white text-community-body hover:bg-community-light";
          }

          return (
            <button key={meal} className={style} onClick={() => onMealChange(meal)} aria-pressed={isSelected}>
              <Icon size={16} strokeWidth={2} />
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
