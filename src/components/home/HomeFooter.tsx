import { ArrowUp } from "lucide-react";
import Logo from "../Logo";

export default function HomeFooter() {
  return (
    <footer className="border-t border-community-border">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-6 lg:py-4">
        <div className="hidden sm:block">
          <Logo />
        </div>
        <p className="text-sm text-community-subtle sm:text-center lg:text-base">© 2026 BabyNet</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex min-h-11 cursor-pointer items-center gap-1 justify-self-end text-sm font-semibold text-community-primary hover:text-community-primary-hover lg:text-base"
        >
          Back to top
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
}
