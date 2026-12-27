import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Milk, Plus, Search } from "lucide-react";
import RecipesHeader from "../components/recipes/RecipesHeader";
import RecipeFilters from "../components/recipes/RecipeFilters";
import DietitianCard from "../components/recipes/DietitianCard";
import RecipeCard from "../components/recipes/RecipeCard";
import LoginPrompt from "../components/LoginPrompt";
import { getBuiltInRecipes, isSuitableFor, type Recipe } from "../data/recipes";
import { getParentRecipes } from "../data/parentRecipes";
import { getCurrentUser, type User } from "../data/auth";

const tabs = ["All recipes", "My recipes"];

const savedRecipeView = {
  age: "All",
  meal: "All",
  search: "",
  tab: "All recipes",
};

export default function Recipes() {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [parentRecipes, setParentRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedAge, setSelectedAge] = useState(savedRecipeView.age);
  const [selectedMeal, setSelectedMeal] = useState(savedRecipeView.meal);
  const [search, setSearch] = useState(savedRecipeView.search);
  const [selectedTab, setSelectedTab] = useState(savedRecipeView.tab);
  const [loginMessage, setLoginMessage] = useState("");

  useEffect(() => {
    async function loadPage() {
      try {
        setUser(await getCurrentUser());
      } catch {
        setUser(null);
      }
      try {
        setParentRecipes(await getParentRecipes());
      } catch {
        setErrorMessage("Recipes shared by parents could not be loaded. Check your connection and try again.");
      }
      setIsLoading(false);
    }
    loadPage();
  }, []);

  function handleAgeChange(age: string) {
    setSelectedAge(age);
    savedRecipeView.age = age;
  }

  function handleMealChange(meal: string) {
    setSelectedMeal(meal);
    savedRecipeView.meal = meal;
  }

  function handleSearch(text: string) {
    setSearch(text);
    savedRecipeView.search = text;
  }

  function handleTab(tab: string) {
    if (tab === "My recipes" && user === null) {
      setLoginMessage("Log in to see your recipes");
      return;
    }
    setSelectedTab(tab);
    savedRecipeView.tab = tab;
  }

  function handleNewRecipe() {
    if (user === null) {
      setLoginMessage("Log in to share a recipe");
      return;
    }
    navigate("/recipes/new");
  }

  function clearFilters() {
    handleAgeChange("All");
    handleMealChange("All");
    handleSearch("");
  }

  const hasFilters = selectedAge !== "All" || selectedMeal !== "All" || search.trim() !== "";
  const isNewborn = selectedAge === "0–6 m";
  const myRecipesCount = parentRecipes.filter((recipe) => recipe.isMine).length;

  let visibleRecipes = [...parentRecipes, ...getBuiltInRecipes()];

  if (selectedTab === "My recipes") {
    visibleRecipes = visibleRecipes.filter((recipe) => recipe.isMine);
  }
  if (selectedAge !== "All") {
    visibleRecipes = visibleRecipes.filter((recipe) => isSuitableFor(recipe, selectedAge));
  }
  if (selectedMeal !== "All") {
    visibleRecipes = visibleRecipes.filter((recipe) => recipe.meal === selectedMeal);
  }
  if (search.trim() !== "") {
    const text = search.trim().toLowerCase();
    visibleRecipes = visibleRecipes.filter(
      (recipe) =>
        recipe.title.toLowerCase().includes(text) ||
        recipe.ingredients.some((ingredient) => ingredient.toLowerCase().includes(text))
    );
  }

  let emptyTitle = "No recipes found";
  let emptyText = "Try another age or meal, or clear the filters.";
  if (selectedTab === "My recipes" && myRecipesCount === 0) {
    emptyTitle = "You haven't shared a recipe yet";
    emptyText = "Share a meal your little one loves with other parents.";
  }

  return (
    <div className="min-h-screen bg-community-background pb-28 font-community text-community-text">
      <div className="mx-auto max-w-[1200px] px-4 pb-6 sm:px-6">
        <RecipesHeader />

        <RecipeFilters
          selectedAge={selectedAge}
          selectedMeal={selectedMeal}
          onAgeChange={handleAgeChange}
          onMealChange={handleMealChange}
          hasFilters={hasFilters}
          onClearFilters={clearFilters}
        />

        <div className="mt-6 flex gap-6 border-b border-community-border">
          {tabs.map((tab) => {
            let style = "-mb-px cursor-pointer whitespace-nowrap border-b-2 pb-3 text-[15px]";
            if (tab === selectedTab) {
              style = style + " border-community-primary font-semibold text-community-primary";
            } else {
              style = style + " border-transparent font-medium text-community-muted hover:text-community-text";
            }

            return (
              <button key={tab} className={style} onClick={() => handleTab(tab)} aria-pressed={tab === selectedTab}>
                {tab}
                {tab === "My recipes" && user !== null && (
                  <span className="ml-1.5 text-xs font-normal text-community-muted">{myRecipesCount}</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex gap-3">
          <div className="relative min-w-0 flex-1">
            <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-community-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search recipes or ingredients"
              aria-label="Search recipes"
              className="h-11 w-full rounded-[10px] border border-community-border bg-white pl-10 pr-3 text-[15px] outline-none placeholder:text-community-muted focus:border-community-primary"
            />
          </div>

          <button
            onClick={handleNewRecipe}
            className={
              "hidden h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] border px-4 text-sm font-semibold sm:flex " +
              (user !== null
                ? "border-community-primary bg-community-primary text-white hover:bg-community-primary-hover"
                : "border-community-primary/40 bg-white text-community-primary hover:bg-community-light")
            }
          >
            <Plus size={16} strokeWidth={2.2} />
            Share a recipe
          </button>
        </div>

        {errorMessage !== "" && (
          <p className="mt-4 rounded-[10px] bg-rose-50 px-4 py-3 text-sm text-rose-700">{errorMessage}</p>
        )}

        {isNewborn ? (
          <div className="mt-6 flex gap-4 rounded-2xl border border-community-border bg-white p-5 sm:p-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pastel-pink text-community-primary-hover">
              <Milk size={20} strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <p className="font-semibold">Milk is all they need for now</p>
              <p className="mt-1 text-[15px] leading-relaxed text-community-body">
                For the first 6 months, babies only need breast milk or formula. Most babies are ready for their first
                purées at around 6 months, when they can sit up with support and show interest in food. Talk to your
                pediatrician before you start.
              </p>
              <button
                onClick={() => handleAgeChange("6–12 m")}
                className="mt-3 cursor-pointer text-sm font-semibold text-community-primary hover:underline"
              >
                See first foods for 6–12 months
              </button>
            </div>
          </div>
        ) : (
          <>
            {!isLoading && (
              <p className="mt-5 text-sm text-community-muted">
                {visibleRecipes.length} {visibleRecipes.length === 1 ? "recipe" : "recipes"}
              </p>
            )}

            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>

            {isLoading && <p className="mt-8 text-center text-sm text-community-muted">Loading recipes...</p>}

            {!isLoading && visibleRecipes.length === 0 && (
              <div className="rounded-2xl border border-dashed border-community-border bg-white p-8 text-center">
                <p className="font-semibold">{emptyTitle}</p>
                <p className="mt-1 text-sm text-community-muted">{emptyText}</p>
              </div>
            )}
          </>
        )}

        <DietitianCard />
      </div>

      <button
        onClick={handleNewRecipe}
        className="fixed bottom-5 right-5 flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full bg-community-primary text-white shadow-md hover:bg-community-primary-hover sm:hidden"
        aria-label="Share a recipe"
      >
        <Plus size={24} />
      </button>

      {loginMessage !== "" && <LoginPrompt message={loginMessage} onClose={() => setLoginMessage("")} />}
    </div>
  );
}
