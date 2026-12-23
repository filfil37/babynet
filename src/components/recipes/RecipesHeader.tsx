import { Plus } from "lucide-react";

type RecipesHeaderProps = {
  onNewRecipe: () => void;
};

// Same layout as the community header: small illustration, title, one line of text and a button.
function BowlIllustration() {
  return (
    <svg viewBox="0 0 56 48" className="h-10 w-12 shrink-0 sm:h-12 sm:w-14" aria-hidden="true">
      <path d="M22 13c0-4 3-6 3-9M30 13c0-4 3-6 3-9" fill="none" stroke="#C2765A" strokeWidth="1.6" strokeLinecap="round" />

      <path d="M4 22h48a24 20 0 0 1-48 0z" fill="#E3EFFB" stroke="#486D91" strokeWidth="1.6" />

      <path d="M18 40h20" stroke="#486D91" strokeWidth="1.6" strokeLinecap="round" />

      <circle cx="20" cy="20" r="5" fill="#FCE6D9" stroke="#C2765A" strokeWidth="1.4" />
      <circle cx="31" cy="19" r="4" fill="#E2F3EB" stroke="#2E6B4F" strokeWidth="1.4" />
      <path d="M41 21.5s-4-2.4-4-4.9a2.1 2.1 0 0 1 4-1.1 2.1 2.1 0 0 1 4 1.1c0 2.5-4 4.9-4 4.9z" fill="#E68A9F" />
    </svg>
  );
}

export default function RecipesHeader({ onNewRecipe }: RecipesHeaderProps) {
  return (
    <div className="z-20 -mx-4 flex items-center gap-3 border-b border-community-border bg-community-background px-4 py-4 sm:-mx-6 sm:gap-4 sm:px-6">
      <BowlIllustration />

      <div className="min-w-0">
        <h1 className="text-[26px] font-bold leading-tight text-community-text sm:text-[31px]">Recipes</h1>
        <p className="mt-0.5 text-[15px] text-community-subtle sm:text-base">Simple, healthy meals for little ones.</p>
      </div>

      <button
        onClick={onNewRecipe}
        className="ml-auto hidden h-[42px] shrink-0 cursor-pointer items-center gap-2 rounded-[10px] bg-community-primary px-4 text-sm font-semibold text-white hover:bg-community-primary-hover sm:flex"
      >
        <Plus size={18} />
        Share a recipe
      </button>
    </div>
  );
}
