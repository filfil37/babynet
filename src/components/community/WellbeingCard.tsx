import { HeartHandshake } from "lucide-react";
import { Link } from "react-router";

export default function WellbeingCard() {
  return (
    <div className="mt-4 flex items-center gap-3 rounded-xl border border-community-border bg-white px-4 py-3 text-[15px] text-community-body">
      <HeartHandshake size={20} strokeWidth={1.8} className="shrink-0 text-[#9b3d62]" />
      <p>
        Feeling overwhelmed? You're not alone.{" "}
        <Link to="/consultations" className="font-semibold text-community-primary underline underline-offset-2">
          Find a psychologist
        </Link>
      </p>
    </div>
  );
}
