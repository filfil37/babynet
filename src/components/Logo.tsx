import { Heart } from "lucide-react";
import { Link } from "react-router";

export default function Logo() {
  return (
    <Link
      to="/"
      onClick={() => window.scrollTo(0, 0)}
      className="inline-flex min-h-11 items-center gap-2 text-[22px] font-bold text-community-text lg:gap-2.5 lg:text-[28px]"
    >
      <Heart strokeWidth={2} className="h-7 w-7 text-logo-pink lg:h-8 lg:w-8" aria-hidden="true" />
      BabyNet
    </Link>
  );
}
