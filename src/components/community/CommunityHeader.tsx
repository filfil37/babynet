import { MessagesSquare, Plus } from "lucide-react";

type CommunityHeaderProps = {
  onNewPost: () => void;
};

export default function CommunityHeader({ onNewPost }: CommunityHeaderProps) {
  return (
    <div className="z-20 -mx-4 flex items-center gap-3 border-b border-community-border bg-community-background px-4 py-4 sm:sticky sm:top-0 sm:-mx-6 sm:gap-4 sm:px-6">
      <span className="flex h-12 w-14 shrink-0 items-center justify-center rounded-[50%] bg-pastel-blue text-community-primary sm:h-14 sm:w-16">
        <MessagesSquare className="h-6 w-6 fill-pastel-pink sm:h-7 sm:w-7" strokeWidth={1.8} aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <h1 className="text-[26px] font-bold leading-tight text-community-text sm:text-[31px]">Community</h1>
        <p className="mt-0.5 text-[15px] text-community-subtle sm:text-base">Parenthood is a little easier together.</p>
      </div>

      <button
        onClick={onNewPost}
        className="ml-auto hidden h-[42px] shrink-0 cursor-pointer items-center gap-2 rounded-[10px] bg-community-primary px-4 text-sm font-semibold text-white hover:bg-community-primary-hover sm:flex"
      >
        <Plus size={18} />
        New post
      </button>
    </div>
  );
}
