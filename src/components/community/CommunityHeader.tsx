import { MessagesSquare } from "lucide-react";

export default function CommunityHeader() {
  return (
    <div className="-mx-4 flex items-center gap-3 border-b border-community-border bg-community-background px-4 py-4 sm:-mx-6 sm:gap-4 sm:px-6 lg:mx-0 lg:px-0 lg:pt-6">
      <span className="flex h-11 w-12 shrink-0 items-center justify-center rounded-[50%] bg-pastel-blue text-community-primary sm:h-12 sm:w-14">
        <MessagesSquare className="h-5 w-5 fill-pastel-pink sm:h-6 sm:w-6" strokeWidth={1.8} aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <h1 className="text-[26px] font-bold leading-tight text-community-text sm:text-[31px]">Community</h1>
        <p className="mt-0.5 text-[15px] text-community-subtle sm:text-base">Parenthood is a little easier together.</p>
      </div>

    </div>
  );
}
