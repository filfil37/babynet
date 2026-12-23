import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { AlertTriangle, ArrowLeft, Check, Clock, Lightbulb, Pencil, Trash2, Users } from "lucide-react";
import MealTag from "../components/recipes/MealTag";
import DietitianCard from "../components/recipes/DietitianCard";
import ConfirmDialog from "../components/community/ConfirmDialog";
import { getAgeColor } from "../data/community";
import { fromAgeLabel, getBuiltInRecipe, type Recipe } from "../data/recipes";
import { deleteRecipe, getParentRecipe } from "../data/parentRecipes";

// Recipes shared by parents have a number as id, BabyNet's own recipes have a word.
function isParentRecipeId(id: string): boolean {
  return /^\d+$/.test(id);
}

export default function RecipeDetails() {
  const { id = "" } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  // Ingredients the parent has ticked off while cooking.
  const [checked, setChecked] = useState<number[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);

    async function loadPage() {
      setChecked([]);
      if (!isParentRecipeId(id)) {
        setRecipe(getBuiltInRecipe(id));
        setIsLoading(false);
        return;
      }
      try {
        setRecipe(await getParentRecipe(Number(id)));
      } catch {
        setErrorMessage("This recipe could not be loaded. Check your connection and try again.");
      }
      setIsLoading(false);
    }
    loadPage();
  }, [id]);

  function toggleIngredient(index: number) {
    if (checked.includes(index)) {
      setChecked(checked.filter((i) => i !== index));
    } else {
      setChecked([...checked, index]);
    }
  }

  async function confirmDelete() {
    if (recipe === null) {
      return;
    }
    try {
      await deleteRecipe(recipe);
      navigate("/recipes");
    } catch {
      setIsDeleting(false);
      setErrorMessage("The recipe could not be deleted. Please try again.");
    }
  }

  if (isLoading) {
    return <p className="min-h-screen bg-community-background py-16 text-center font-community text-sm text-community-muted">Loading...</p>;
  }

  if (recipe === null) {
    return (
      <div className="min-h-screen bg-community-background font-community text-community-text">
        <div className="mx-auto max-w-[800px] px-4 py-10 text-center sm:px-6">
          <p className="text-lg font-semibold">{errorMessage !== "" ? "Something went wrong" : "Recipe not found"}</p>
          <p className="mt-1 text-sm text-community-muted">
            {errorMessage !== "" ? errorMessage : "It may have been moved or removed."}
          </p>
          <Link to="/recipes" className="mt-4 inline-block font-semibold text-community-primary hover:underline">
            Back to recipes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-community-background pb-28 font-community text-community-text">
      <div className="mx-auto max-w-[800px] px-4 pb-6 sm:px-6">
        <Link
          to="/recipes"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-community-muted hover:text-community-text"
        >
          <ArrowLeft size={16} />
          All recipes
        </Link>

        {recipe.photo !== null && (
          <div className="mt-4 overflow-hidden rounded-2xl bg-community-light">
            <img src={recipe.photo} alt={recipe.title} className="max-h-[260px] w-full object-cover sm:max-h-[420px]" />
          </div>
        )}
        {recipe.photoAuthor !== "" && (
          <p className="mt-1.5 text-right text-xs text-community-muted">
            Photo:{" "}
            <a href={recipe.photoPage} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-community-text">
              {recipe.photoAuthor} on Pexels
            </a>
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className={"rounded-md px-2 py-0.5 text-xs font-medium text-community-text " + getAgeColor(recipe.fromAge)}>
            {fromAgeLabel(recipe.fromAge)}
          </span>
          <MealTag meal={recipe.meal} />
        </div>

        <h1 className="mt-2 break-words text-[26px] font-bold leading-tight sm:text-[31px]">{recipe.title}</h1>
        {recipe.authorName !== null && (
          <p className="mt-1 text-sm text-community-muted">Shared by {recipe.isMine ? "you" : recipe.authorName}</p>
        )}
        {recipe.description !== "" && (
          <p className="mt-2 text-[15px] leading-relaxed text-community-body sm:text-base">{recipe.description}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-community-subtle">
          <span className="flex items-center gap-1.5">
            <Clock size={16} />
            {recipe.minutes} min
          </span>
          {recipe.servings !== "" && (
            <span className="flex items-center gap-1.5">
              <Users size={16} />
              {recipe.servings}
            </span>
          )}
        </div>

        {recipe.isMine && (
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to={"/recipes/edit/" + recipe.id}
              className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-community-border bg-white px-4 text-sm font-semibold text-community-text hover:bg-community-light"
            >
              <Pencil size={15} />
              Edit
            </Link>
            <button
              onClick={() => setIsDeleting(true)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[10px] border border-community-border bg-white px-4 text-sm font-semibold text-rose-600 hover:bg-rose-50"
            >
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        )}

        {errorMessage !== "" && (
          <p className="mt-4 rounded-[10px] bg-rose-50 px-4 py-3 text-sm text-rose-700">{errorMessage}</p>
        )}

        {recipe.allergens.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5 text-sm">
            <span className="flex items-center gap-1 font-medium text-[#9a4f22]">
              <AlertTriangle size={15} />
              Contains:
            </span>
            {recipe.allergens.map((allergen) => (
              <span key={allergen} className="rounded-md bg-pastel-peach px-2 py-0.5 text-xs font-medium text-[#9a4f22]">
                {allergen}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-[2fr_3fr]">
          <section className="rounded-2xl border border-community-border bg-white p-5">
            <h2 className="text-lg font-semibold">Ingredients</h2>
            <ul className="mt-3 flex flex-col gap-1">
              {recipe.ingredients.map((ingredient, index) => {
                const isChecked = checked.includes(index);
                return (
                  <li key={index}>
                    <button
                      onClick={() => toggleIngredient(index)}
                      aria-pressed={isChecked}
                      className="flex w-full cursor-pointer items-start gap-2.5 rounded-lg px-1 py-1.5 text-left text-[15px] hover:bg-community-light"
                    >
                      <span
                        className={
                          "mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border " +
                          (isChecked ? "border-community-primary bg-community-primary text-white" : "border-community-border bg-white")
                        }
                      >
                        {isChecked && <Check size={13} strokeWidth={3} />}
                      </span>
                      <span className={"min-w-0 break-words " + (isChecked ? "text-community-muted line-through" : "text-community-body")}>
                        {ingredient}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-2xl border border-community-border bg-white p-5">
            <h2 className="text-lg font-semibold">Method</h2>
            <ol className="mt-3 flex flex-col gap-3">
              {recipe.steps.map((step, index) => (
                <li key={index} className="flex gap-3 text-[15px] leading-relaxed text-community-body">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-community-light text-xs font-semibold text-community-primary">
                    {index + 1}
                  </span>
                  <span className="min-w-0 break-words">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {recipe.tips.length > 0 && (
          <section className="mt-6 rounded-2xl border border-community-border bg-pastel-yellow/60 p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Lightbulb size={18} className="text-[#7a5a0d]" />
              Tips
            </h2>
            <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-community-body">
              {recipe.tips.map((tip, index) => (
                <li key={index} className="break-words">{tip}</li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 text-sm leading-relaxed text-community-muted">
          Every child is different. If your child has allergies or a health condition, check with your pediatrician
          before trying new foods.
        </p>

        <DietitianCard />
      </div>

      {isDeleting && (
        <ConfirmDialog
          title="Delete recipe?"
          message="This recipe will be permanently deleted. This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => setIsDeleting(false)}
        />
      )}
    </div>
  );
}
