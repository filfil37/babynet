import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ImagePlus, X } from "lucide-react";
import { allergenOptions, mealTypes, recipeAges, type MealType, type Recipe } from "../data/recipes";
import { addRecipe, getParentRecipe, updateRecipe } from "../data/parentRecipes";
import { getCurrentUser, type User } from "../data/auth";

// Same limits and styles as the community post form.
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const inputStyle =
  "h-11 w-full rounded-[10px] border border-community-border bg-white px-3 text-[15px] outline-none placeholder:text-community-muted focus:border-community-primary";
const textareaStyle =
  "w-full resize-y rounded-[10px] border border-community-border bg-white px-3 py-2.5 text-[15px] outline-none placeholder:text-community-muted focus:border-community-primary";
const labelStyle = "mb-1.5 block text-[15px] font-semibold";

function releasePreview(url: string | null) {
  if (url !== null && url.startsWith("blob:")) {
    URL.revokeObjectURL(url);
  }
}

// One ingredient / step / tip per line; empty lines are ignored.
function toLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");
}

export default function RecipeForm() {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    async function loadPage() {
      try {
        setUser(await getCurrentUser());
        if (id !== undefined) {
          setEditingRecipe(await getParentRecipe(Number(id)));
        }
      } catch {
      }
      setIsLoading(false);
    }
    loadPage();
  }, [id]);

  if (isLoading) {
    return <p className="min-h-screen bg-community-background py-16 text-center font-community text-sm text-community-muted">Loading...</p>;
  }

  if (user === null) {
    return <Message title="Log in to share a recipe" text="Join BabyNet to share your favourite meals with other parents." />;
  }

  if (id !== undefined && (editingRecipe === null || !editingRecipe.isMine)) {
    return <Message title="You can only edit your own recipes" text="Go back to see all recipes." />;
  }

  return <RecipeFormContent user={user} editingRecipe={editingRecipe} />;
}

type RecipeFormContentProps = {
  user: User;
  editingRecipe: Recipe | null;
};

function RecipeFormContent({ user, editingRecipe }: RecipeFormContentProps) {
  const navigate = useNavigate();

  const [title, setTitle] = useState(editingRecipe ? editingRecipe.title : "");
  const [description, setDescription] = useState(editingRecipe ? editingRecipe.description : "");
  const [fromAge, setFromAge] = useState(editingRecipe ? editingRecipe.fromAge : "");
  const [meal, setMeal] = useState(editingRecipe ? editingRecipe.meal : "");
  const [minutes, setMinutes] = useState(editingRecipe ? String(editingRecipe.minutes) : "");
  const [servings, setServings] = useState(editingRecipe ? editingRecipe.servings : "");
  const [ingredients, setIngredients] = useState(editingRecipe ? editingRecipe.ingredients.join("\n") : "");
  const [steps, setSteps] = useState(editingRecipe ? editingRecipe.steps.join("\n") : "");
  const [tips, setTips] = useState(editingRecipe ? editingRecipe.tips.join("\n") : "");
  const [allergens, setAllergens] = useState<string[]>(editingRecipe ? editingRecipe.allergens : []);
  const [imageUrl, setImageUrl] = useState<string | null>(editingRecipe ? editingRecipe.photo : null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const latestImage = useRef<string | null>(null);

  useEffect(() => {
    latestImage.current = imageUrl;
  }, [imageUrl]);

  useEffect(() => {
    return () => {
      releasePreview(latestImage.current);
    };
  }, []);

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) {
      return;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      setImageError("Please choose a JPG, PNG or WebP photo.");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("This photo is too large. The limit is 5 MB.");
      return;
    }
    releasePreview(imageUrl);
    setImageUrl(URL.createObjectURL(file));
    setImageFile(file);
    setImageError("");
  }

  function removeImage() {
    releasePreview(imageUrl);
    setImageUrl(null);
    setImageFile(null);
  }

  function toggleAllergen(allergen: string) {
    if (allergens.includes(allergen)) {
      setAllergens(allergens.filter((a) => a !== allergen));
    } else {
      setAllergens([...allergens, allergen]);
    }
  }

  function handleClose() {
    navigate(editingRecipe ? "/recipes/" + editingRecipe.id : "/recipes");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const minutesNumber = Number(minutes);
    const ingredientList = toLines(ingredients);
    const stepList = toLines(steps);

    if (title.trim().length < 3) {
      setError("Give your recipe a name (at least 3 letters).");
      return;
    }
    if (fromAge === "") {
      setError("Choose the age the recipe is suitable from.");
      return;
    }
    if (meal === "") {
      setError("Choose a meal.");
      return;
    }
    if (!Number.isInteger(minutesNumber) || minutesNumber < 1 || minutesNumber > 600) {
      setError("Write how many minutes it takes (a whole number).");
      return;
    }
    if (ingredientList.length === 0) {
      setError("Add at least one ingredient.");
      return;
    }
    if (stepList.length === 0) {
      setError("Add at least one step.");
      return;
    }

    const data = {
      title: title.trim(),
      description: description.trim(),
      fromAge,
      meal: meal as MealType,
      minutes: minutesNumber,
      servings: servings.trim(),
      ingredients: ingredientList,
      steps: stepList,
      tips: toLines(tips),
      allergens,
    };
    setIsSaving(true);

    try {
      if (editingRecipe) {
        const keptImageUrl = imageFile !== null ? null : imageUrl;
        await updateRecipe(editingRecipe, data, keptImageUrl, imageFile, user);
        navigate("/recipes/" + editingRecipe.id);
      } else {
        const newId = await addRecipe(data, imageFile, user);
        navigate("/recipes/" + newId);
      }
    } catch {
      setError("Your recipe could not be saved. Please try again.");
      setIsSaving(false);
    }
  }

  function clearError() {
    setError("");
  }

  return (
    <div className="min-h-screen bg-community-background font-community text-community-text">
      <div className="mx-auto max-w-[680px] px-4 py-6 sm:py-10">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-community-border bg-white p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">{editingRecipe ? "Edit recipe" : "Share a recipe"}</h1>
            <button
              type="button"
              onClick={handleClose}
              className="cursor-pointer rounded-lg p-1.5 text-community-muted hover:bg-community-light"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>
          <p className="mt-1 text-sm text-community-muted">Shared by {user.name}</p>

          <div className="mt-5">
            <label htmlFor="recipe-title" className={labelStyle}>Recipe name</label>
            <input
              id="recipe-title"
              value={title}
              onChange={(e) => { setTitle(e.target.value); clearError(); }}
              maxLength={80}
              placeholder="e.g. Pumpkin and rice purée"
              className={inputStyle}
            />
          </div>

          <div className="mt-4">
            <label htmlFor="recipe-description" className={labelStyle}>
              Short description <span className="font-normal text-community-muted">(optional)</span>
            </label>
            <textarea
              id="recipe-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={300}
              rows={2}
              placeholder="Why do you and your little one like it?"
              className={textareaStyle}
            />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="recipe-age" className={labelStyle}>Suitable from</label>
              <select
                id="recipe-age"
                value={fromAge}
                onChange={(e) => { setFromAge(e.target.value); clearError(); }}
                className={inputStyle + " cursor-pointer"}
              >
                <option value="">Choose an age</option>
                {recipeAges.map((age) => (
                  <option key={age}>{age}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="recipe-meal" className={labelStyle}>Meal</label>
              <select
                id="recipe-meal"
                value={meal}
                onChange={(e) => { setMeal(e.target.value); clearError(); }}
                className={inputStyle + " cursor-pointer"}
              >
                <option value="">Choose a meal</option>
                {mealTypes.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="recipe-minutes" className={labelStyle}>Time (minutes)</label>
              <input
                id="recipe-minutes"
                type="number"
                inputMode="numeric"
                min={1}
                max={600}
                value={minutes}
                onChange={(e) => { setMinutes(e.target.value); clearError(); }}
                placeholder="e.g. 20"
                className={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="recipe-servings" className={labelStyle}>
                Makes <span className="font-normal text-community-muted">(optional)</span>
              </label>
              <input
                id="recipe-servings"
                value={servings}
                onChange={(e) => setServings(e.target.value)}
                maxLength={40}
                placeholder="e.g. 4 baby portions"
                className={inputStyle}
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="recipe-ingredients" className={labelStyle}>Ingredients</label>
            <textarea
              id="recipe-ingredients"
              value={ingredients}
              onChange={(e) => { setIngredients(e.target.value); clearError(); }}
              rows={5}
              placeholder={"One ingredient per line, e.g.\n1 small pumpkin\n2 tablespoons rice"}
              className={textareaStyle}
            />
          </div>

          <div className="mt-4">
            <label htmlFor="recipe-steps" className={labelStyle}>Steps</label>
            <textarea
              id="recipe-steps"
              value={steps}
              onChange={(e) => { setSteps(e.target.value); clearError(); }}
              rows={6}
              placeholder={"One step per line, e.g.\nPeel and chop the pumpkin.\nCook it with the rice for 20 minutes."}
              className={textareaStyle}
            />
          </div>

          <div className="mt-4">
            <label htmlFor="recipe-tips" className={labelStyle}>
              Tips <span className="font-normal text-community-muted">(optional, one per line)</span>
            </label>
            <textarea
              id="recipe-tips"
              value={tips}
              onChange={(e) => setTips(e.target.value)}
              rows={2}
              placeholder="e.g. Freezes well for up to a month."
              className={textareaStyle}
            />
          </div>

          <fieldset className="mt-4">
            <legend className={labelStyle}>Contains</legend>
            <div className="flex flex-wrap gap-2">
              {allergenOptions.map((allergen) => {
                const isOn = allergens.includes(allergen);
                return (
                  <button
                    key={allergen}
                    type="button"
                    onClick={() => toggleAllergen(allergen)}
                    aria-pressed={isOn}
                    className={
                      "cursor-pointer rounded-lg border px-3 py-1.5 text-sm font-medium " +
                      (isOn
                        ? "border-[#9a4f22] bg-pastel-peach text-[#9a4f22]"
                        : "border-community-border bg-white text-community-body hover:bg-community-light")
                    }
                  >
                    {allergen}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-xs text-community-muted">Tick every allergen in the recipe, so other parents can check it.</p>
          </fieldset>

          {imageUrl === null ? (
            <div className="mt-5">
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-dashed border-community-border py-4 text-sm font-medium text-community-primary focus-within:ring-2 focus-within:ring-community-primary hover:bg-community-light">
                <ImagePlus size={18} />
                Add a photo of the meal
                <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={handleImageChange} className="sr-only" />
              </label>
              <p className="mt-1.5 text-center text-xs text-community-muted">1 photo · JPG, PNG or WebP · Max 5 MB</p>
            </div>
          ) : (
            <div className="mt-5">
              <div className="relative">
                <img src={imageUrl} alt="Selected photo" className="max-h-72 w-full rounded-xl object-cover" />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute right-2 top-2 cursor-pointer rounded-full bg-white/90 p-1.5 text-community-text hover:bg-white"
                  aria-label="Remove photo"
                >
                  <X size={16} />
                </button>
              </div>
              <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-md text-sm font-medium text-community-primary focus-within:ring-2 focus-within:ring-community-primary hover:underline">
                <ImagePlus size={16} />
                Replace photo
                <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={handleImageChange} className="sr-only" />
              </label>
            </div>
          )}
          {imageError !== "" && <p className="mt-2 text-sm text-rose-600">{imageError}</p>}

          {error !== "" && <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-700">{error}</p>}

          <button
            type="submit"
            disabled={isSaving}
            className="mt-6 h-12 w-full cursor-pointer rounded-[10px] bg-community-primary text-[15px] font-semibold text-white hover:bg-community-primary-hover disabled:cursor-wait disabled:opacity-70"
          >
            {isSaving ? "Saving..." : editingRecipe ? "Save changes" : "Share recipe"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="min-h-screen bg-community-background px-4 py-16 font-community text-community-text">
      <div className="mx-auto max-w-md rounded-2xl border border-community-border bg-white p-8 text-center">
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="mt-1 text-sm text-community-muted">{text}</p>
        <Link
          to="/recipes"
          className="mt-5 inline-block rounded-[10px] bg-community-primary px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-community-primary-hover"
        >
          Back to recipes
        </Link>
      </div>
    </div>
  );
}
