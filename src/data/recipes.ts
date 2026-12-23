// BabyNet's own recipes are kept in this file (like doctors.ts), so they always show, even without the database.
// Recipes shared by parents are in Supabase (see parentRecipes.ts). To add a built-in recipe, copy one object below and change it.
//
// Photos are real photographs from Pexels (free to use, see https://www.pexels.com/license/).
// They are loaded straight from images.pexels.com; each recipe keeps a link to the original
// photo page and the photographer's name, which is shown under the photo.

export type MealType = "Breakfast" | "Lunch" | "Dinner" | "Snack";

export type Recipe = {
  // Built-in recipes use a word id ("banana-oatmeal"); recipes shared by parents use their database number ("12").
  id: string;
  // null for BabyNet's own recipes, otherwise the name of the parent who shared it.
  authorName: string | null;
  isMine: boolean;
  title: string;
  description: string;
  // The youngest age group the recipe is suitable for. Uses the same labels as the community age filter.
  fromAge: string;
  meal: MealType;
  minutes: number;
  servings: string;
  ingredients: string[];
  steps: string[];
  tips: string[];
  allergens: string[];
  photo: string | null;
  // Only for the built-in recipes (Pexels photos); empty for photos uploaded by parents.
  photoAuthor: string;
  photoPage: string;
};

type BuiltInRecipe = Omit<Recipe, "authorName" | "isMine">;

// Age groups a recipe can be "from". Recipes for younger babies are also fine for older children.
export const recipeAges = ["6–12 m", "1–2 y", "2–3 y"];

export const mealTypes: MealType[] = ["Breakfast", "Lunch", "Dinner", "Snack"];

// Allergens a parent can tick when sharing a recipe.
export const allergenOptions = ["Milk", "Egg", "Gluten", "Fish", "Nuts", "Peanuts", "Soy", "Sesame"];

function pexels(id: number): string {
  return "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=900";
}

const builtInRecipes: BuiltInRecipe[] = [
  {
    id: "sweet-potato-puree",
    title: "Sweet potato purée",
    description: "A smooth, naturally sweet first food. Sweet potato is rich in vitamin A and easy for little tummies.",
    fromAge: "6–12 m",
    meal: "Lunch",
    minutes: 25,
    servings: "4 baby portions",
    ingredients: [
      "1 medium sweet potato",
      "Breast milk, formula or cooled boiled water, to thin",
    ],
    steps: [
      "Peel the sweet potato and cut it into small, even cubes.",
      "Steam or boil the cubes for 15–20 minutes, until very soft when pierced with a fork.",
      "Blend or mash until completely smooth.",
      "Add a little milk or water, one spoon at a time, until it is a runny, spoonable texture.",
      "Let it cool and check the temperature before serving.",
    ],
    tips: [
      "As your baby gets used to solids, mash it less to make the texture thicker and lumpier.",
      "Freeze extra portions in an ice cube tray for up to 1 month.",
    ],
    allergens: [],
    photo: pexels(5718130),
    photoAuthor: "Kaboompics.com",
    photoPage: "https://www.pexels.com/photo/close-up-of-a-cream-in-a-bowl-5718130/",
  },
  {
    id: "banana-oatmeal",
    title: "Banana oatmeal",
    description: "A warm, filling breakfast sweetened only with ripe banana. No added sugar needed.",
    fromAge: "6–12 m",
    meal: "Breakfast",
    minutes: 10,
    servings: "1–2 portions",
    ingredients: [
      "3 tablespoons fine rolled oats",
      "120 ml breast milk, formula or water",
      "½ ripe banana",
    ],
    steps: [
      "Put the oats and the liquid in a small pan and bring to a gentle simmer.",
      "Cook for 3–5 minutes, stirring, until thick and creamy.",
      "Mash the banana well with a fork and stir it into the oats.",
      "Let it cool before serving.",
    ],
    tips: [
      "For younger babies, blend the oats into a powder before cooking for a smoother texture.",
      "From 12 months you can use whole cow's milk instead.",
    ],
    allergens: ["Gluten (oats may contain traces)"],
    photo: pexels(9226325),
    photoAuthor: "Александр Трубицын",
    photoPage: "https://www.pexels.com/photo/oatmeal-with-slices-of-bananas-in-blue-ceramic-bowl-9226325/",
  },
  {
    id: "avocado-banana-mash",
    title: "Avocado & banana mash",
    description: "No cooking at all: two soft fruits mashed together into a creamy snack full of healthy fats.",
    fromAge: "6–12 m",
    meal: "Snack",
    minutes: 5,
    servings: "1 portion",
    ingredients: [
      "¼ ripe avocado",
      "¼ ripe banana",
    ],
    steps: [
      "Scoop the avocado out of its skin.",
      "Mash the avocado and banana together with a fork until smooth.",
      "Serve straight away, because avocado turns brown quickly.",
    ],
    tips: [
      "For baby-led weaning, offer finger-length strips of ripe avocado instead.",
    ],
    allergens: [],
    photo: pexels(8830416),
    photoAuthor: "Asya Leonova",
    photoPage: "https://www.pexels.com/photo/a-close-up-shot-of-mashed-avocado-8830416/",
  },
  {
    id: "carrot-lentil-puree",
    title: "Carrot & red lentil purée",
    description: "A cosy, iron-rich purée. Red lentils cook quickly and blend into a soft, smooth mash.",
    fromAge: "6–12 m",
    meal: "Lunch",
    minutes: 30,
    servings: "4 baby portions",
    ingredients: [
      "50 g red lentils",
      "1 carrot",
      "300 ml water",
    ],
    steps: [
      "Rinse the lentils in a sieve until the water runs clear.",
      "Peel and chop the carrot.",
      "Put the lentils, carrot and water in a pan, bring to the boil, then simmer for 20 minutes until soft.",
      "Blend until smooth, adding a little more water if it is too thick.",
      "Let it cool before serving.",
    ],
    tips: [
      "Do not add salt or stock cubes: they are too salty for babies.",
      "Serve with a little fruit rich in vitamin C (like mashed strawberry) to help the body take in the iron.",
    ],
    allergens: [],
    photo: pexels(6120506),
    photoAuthor: "Alesia Kozik",
    photoPage: "https://www.pexels.com/photo/lentil-soup-in-gray-ceramic-bowl-6120506/",
  },
  {
    id: "apple-puree",
    title: "Apple purée",
    description: "Classic stewed apple: soft, smooth and lovely on its own or stirred into porridge.",
    fromAge: "6–12 m",
    meal: "Snack",
    minutes: 20,
    servings: "4 baby portions",
    ingredients: [
      "2 sweet apples",
      "3 tablespoons water",
    ],
    steps: [
      "Peel, core and chop the apples into small pieces.",
      "Put them in a pan with the water, cover and cook gently for 10–15 minutes until very soft.",
      "Blend or mash until smooth.",
      "Let it cool before serving.",
    ],
    tips: [
      "Pears work the same way.",
      "A pinch of cinnamon is fine after 6 months if you want a new flavour.",
    ],
    allergens: [],
    photo: pexels(5440958),
    photoAuthor: "Rachel Loughman",
    photoPage: "https://www.pexels.com/photo/yellow-baby-food-in-ceramic-bowl-5440958/",
  },
  {
    id: "banana-pancakes",
    title: "Banana pancakes",
    description: "Soft little pancakes that are easy to hold. Great for practising self-feeding.",
    fromAge: "1–2 y",
    meal: "Breakfast",
    minutes: 15,
    servings: "6 small pancakes",
    ingredients: [
      "1 ripe banana",
      "1 egg",
      "3 tablespoons fine oats or flour",
      "A little butter or oil for the pan",
    ],
    steps: [
      "Mash the banana in a bowl until smooth.",
      "Beat in the egg, then stir in the oats or flour.",
      "Heat a non-stick pan with a little butter or oil over a medium-low heat.",
      "Add small spoonfuls of batter and cook for 2 minutes on each side, until golden and cooked through.",
      "Cool and cut into strips before serving.",
    ],
    tips: [
      "Make sure the egg is fully cooked, with no runny middle.",
      "Serve with fruit instead of syrup. Never give honey before 12 months.",
    ],
    allergens: ["Egg", "Gluten (if using flour)", "Milk (if using butter)"],
    photo: pexels(7144964),
    photoAuthor: "Monstera Production",
    photoPage: "https://www.pexels.com/photo/pancakes-with-bananas-on-cutting-board-on-table-7144964/",
  },
  {
    id: "veggie-omelette",
    title: "Veggie omelette fingers",
    description: "A quick omelette with finely chopped vegetables, cut into strips your toddler can pick up.",
    fromAge: "1–2 y",
    meal: "Breakfast",
    minutes: 10,
    servings: "1–2 portions",
    ingredients: [
      "2 eggs",
      "2 tablespoons finely chopped vegetables (spinach, pepper, courgette)",
      "1 tablespoon grated cheese",
      "A little oil for the pan",
    ],
    steps: [
      "Beat the eggs in a bowl and stir in the vegetables and cheese.",
      "Heat a little oil in a non-stick pan over a medium heat.",
      "Pour in the egg mixture and cook for 3–4 minutes, then flip and cook the other side.",
      "Check the omelette is cooked all the way through.",
      "Cool and cut into finger-sized strips.",
    ],
    tips: [
      "Grate the vegetables if your toddler picks out the pieces.",
    ],
    allergens: ["Egg", "Milk"],
    photo: pexels(15481458),
    photoAuthor: "Garley Gibson",
    photoPage: "https://www.pexels.com/photo/pancake-with-cucumber-15481458/",
  },
  {
    id: "chicken-vegetable-soup",
    title: "Chicken & vegetable soup",
    description: "A gentle homemade soup with soft vegetables and tender chicken, perfect for the whole family.",
    fromAge: "1–2 y",
    meal: "Lunch",
    minutes: 40,
    servings: "4 portions",
    ingredients: [
      "1 small chicken breast",
      "1 carrot",
      "1 small potato",
      "½ courgette",
      "1 litre water",
      "Fresh parsley",
    ],
    steps: [
      "Peel and dice the carrot and potato into small pieces. Dice the courgette.",
      "Put the chicken and water in a pan, bring to the boil and skim off any foam.",
      "Add the vegetables and simmer for 25 minutes.",
      "Take out the chicken, shred it into very small pieces and put it back.",
      "Stir in some chopped parsley and let the soup cool before serving.",
    ],
    tips: [
      "Season the family's portion at the table, and keep your toddler's portion without salt.",
      "Mash some of the vegetables against the side of the bowl to thicken the soup.",
    ],
    allergens: [],
    photo: pexels(34326228),
    photoAuthor: "Anhelina Vasylyk",
    photoPage: "https://www.pexels.com/photo/warm-chicken-soup-in-white-serving-bowl-34326228/",
  },
  {
    id: "veggie-tomato-pasta",
    title: "Hidden veggie tomato pasta",
    description: "A smooth tomato sauce with carrot and pepper blended in, served with soft pasta.",
    fromAge: "1–2 y",
    meal: "Dinner",
    minutes: 25,
    servings: "3–4 portions",
    ingredients: [
      "150 g small pasta",
      "1 tablespoon olive oil",
      "1 carrot, grated",
      "½ red pepper, chopped",
      "400 g chopped tomatoes (no added salt)",
    ],
    steps: [
      "Cook the pasta a little longer than the packet says, so it is extra soft.",
      "Meanwhile, warm the oil in a pan and cook the carrot and pepper for 5 minutes.",
      "Add the tomatoes and simmer for 10 minutes.",
      "Blend the sauce until smooth.",
      "Mix with the pasta and let it cool before serving.",
    ],
    tips: [
      "Freeze the extra sauce in small portions for quick dinners.",
    ],
    allergens: ["Gluten"],
    photo: pexels(11161425),
    photoAuthor: "Shameel mukkath",
    photoPage: "https://www.pexels.com/photo/penne-pasta-with-tomato-sauce-11161425/",
  },
  {
    id: "salmon-fish-cakes",
    title: "Salmon & potato fish cakes",
    description: "Soft little fish cakes, a tasty way to add oily fish to your child's week.",
    fromAge: "2–3 y",
    meal: "Dinner",
    minutes: 35,
    servings: "8 small fish cakes",
    ingredients: [
      "2 medium potatoes",
      "150 g salmon fillet, without skin",
      "1 tablespoon chopped parsley",
      "1 egg, beaten",
      "3 tablespoons breadcrumbs",
      "A little oil for the pan",
    ],
    steps: [
      "Peel and boil the potatoes until soft, then mash them.",
      "Steam or poach the salmon for about 10 minutes until cooked, then flake it.",
      "Check carefully for bones and remove every one.",
      "Mix the potato, salmon and parsley and shape into 8 small flat cakes.",
      "Dip each cake in the egg, then in the breadcrumbs.",
      "Fry in a little oil for 3 minutes on each side until golden. Cool before serving.",
    ],
    tips: [
      "You can also bake them at 200 °C for 20 minutes, turning once.",
    ],
    allergens: ["Fish", "Egg", "Gluten"],
    photo: pexels(8732583),
    photoAuthor: "Andi Farruku",
    photoPage: "https://www.pexels.com/photo/a-close-up-shot-of-fried-fish-cakes-on-a-wooden-board-8732583/",
  },
  {
    id: "yogurt-berries",
    title: "Yogurt with berries",
    description: "Creamy plain yogurt with soft berries: a snack ready in two minutes.",
    fromAge: "2–3 y",
    meal: "Snack",
    minutes: 2,
    servings: "1 portion",
    ingredients: [
      "4 tablespoons plain full-fat yogurt",
      "A handful of berries (blueberries, raspberries, strawberries)",
    ],
    steps: [
      "Spoon the yogurt into a bowl.",
      "Cut blueberries in half and strawberries into small pieces.",
      "Put the berries on top of the yogurt.",
    ],
    tips: [
      "Always cut small round fruits like blueberries and grapes, because they can be a choking risk.",
      "Choose plain yogurt: flavoured ones often have a lot of added sugar.",
    ],
    allergens: ["Milk"],
    photo: pexels(5945660),
    photoAuthor: "Any Lane",
    photoPage: "https://www.pexels.com/photo/tasty-healthy-dessert-with-berries-served-on-pink-table-with-wooden-spoon-5945660/",
  },
];

// BabyNet's own recipes (always there, even without a connection).
export function getBuiltInRecipes(): Recipe[] {
  return builtInRecipes.map((recipe) => ({ ...recipe, authorName: null, isMine: false }));
}

export function getBuiltInRecipe(id: string): Recipe | null {
  const found = getBuiltInRecipes().find((recipe) => recipe.id === id);
  if (found === undefined) {
    return null;
  }
  return found;
}

// A recipe "from 6–12 m" is also good for a 2 year old, so an age filter shows
// every recipe whose starting age is the same as or younger than the chosen age.
export function isSuitableFor(recipe: Recipe, age: string): boolean {
  if (age === "All") {
    return true;
  }
  return recipeAges.indexOf(recipe.fromAge) <= recipeAges.indexOf(age);
}

// "6–12 m" -> "From 6 m", "1–2 y" -> "From 1 y"
export function fromAgeLabel(age: string): string {
  const parts = age.split("–");
  const unit = age.endsWith("m") ? " m" : " y";
  return "From " + parts[0] + unit;
}
