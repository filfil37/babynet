import { Apple, Coffee, Moon, Soup } from "lucide-react";

// Same look as the community TopicTag: soft pastel background with a darker text color.
const mealStyles = [
  { meal: "Breakfast", style: "bg-pastel-yellow text-[#7a5a0d]", icon: Coffee },
  { meal: "Lunch", style: "bg-pastel-mint text-[#2e6b4f]", icon: Soup },
  { meal: "Dinner", style: "bg-pastel-lavender text-[#5b4a91]", icon: Moon },
  { meal: "Snack", style: "bg-pastel-peach text-[#9a4f22]", icon: Apple },
];

export default function MealTag({ meal }: { meal: string }) {
  let found = mealStyles.find((m) => m.meal === meal);
  if (found === undefined) {
    found = mealStyles[mealStyles.length - 1];
  }
  const Icon = found.icon;

  return (
    <span className={"inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium " + found.style}>
      <Icon size={12} strokeWidth={2} />
      {meal}
    </span>
  );
}
