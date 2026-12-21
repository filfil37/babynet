import { Plus } from "lucide-react";

type CommunityHeaderProps = {
  onNewPost: () => void;
};

function ChatIllustration() {
  return (
    <svg viewBox="0 0 56 48" className="h-10 w-12 shrink-0 sm:h-12 sm:w-14" aria-hidden="true">

      <path d="M6 4h26a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H17l-7 6v-6H6a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z" fill="#E3EFFB" stroke="#486D91" strokeWidth="1.6" />

      <path d="M24 16h25a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5h-3v6l-7-6H24a5 5 0 0 1-5-5V21a5 5 0 0 1 5-5z" fill="#FCE6D9" stroke="#C2765A" strokeWidth="1.6" />

      <path d="M36.5 33.5s-6-3.6-6-7.4a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6c0 3.8-6 7.4-6 7.4z" fill="#E68A9F" />
    </svg>
  );
}

export default function CommunityHeader({ onNewPost }: CommunityHeaderProps) {
  return (
    <div className="z-20 -mx-4 flex items-center gap-3 border-b border-community-border bg-community-background px-4 py-4 sm:sticky sm:top-0 sm:-mx-6 sm:gap-4 sm:px-6">
      <ChatIllustration />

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
