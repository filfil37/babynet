import { Clock } from "lucide-react";
import { Link } from "react-router";
import { getAgeColor } from "../../data/community";
import { fromAgeLabel, type Recipe } from "../../data/recipes";
import MealTag from "./MealTag";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      to={"/recipes/" + recipe.id}
      className="group flex flex-col overflow-hidden rounded-2xl border border-community-border bg-white transition-shadow hover:shadow-md"
    >
      <div className="h-44 overflow-hidden bg-community-light">
        <img
          src={recipe.photo ?? "/no_image.png"}
          alt={recipe.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={"rounded-md px-2 py-0.5 text-xs font-medium text-community-text " + getAgeColor(recipe.fromAge)}>
            {fromAgeLabel(recipe.fromAge)}
          </span>
          <MealTag meal={recipe.meal} />
        </div>

        <h3 className="mt-2 text-lg font-semibold leading-snug text-community-text group-hover:text-community-primary">
          {recipe.title}
        </h3>
        {recipe.authorName !== null && (
          <p className="mt-0.5 text-[13px] text-community-muted">Shared by {recipe.isMine ? "you" : recipe.authorName}</p>
        )}
        <p className="mt-1 flex-1 text-sm leading-relaxed text-community-body">{recipe.description}</p>

        <p className="mt-3 flex items-center gap-1.5 text-sm text-community-muted">
          <Clock size={15} />
          {recipe.minutes} min{recipe.servings !== "" && " · " + recipe.servings}
        </p>
      </div>
    </Link>
  );
}
