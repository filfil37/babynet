import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import dietitianPhoto from "../../assets/doctor3.jpg";

// Links to the dietitian's profile in Consultations (id "henris-smith" in src/data/doctors.ts).
export default function DietitianCard() {
  return (
    <Link
      to="/consultations/henris-smith"
      className="mt-8 flex items-center gap-4 rounded-2xl border border-community-border bg-white p-4 hover:bg-community-light sm:p-5"
    >
      <img src={dietitianPhoto} alt="Henris Smith" className="h-14 w-14 shrink-0 rounded-full object-cover" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">Not sure what your little one should eat?</p>
        <p className="mt-0.5 text-sm text-community-muted">Talk to Henris Smith, our dietitian.</p>
      </div>
      <ChevronRight size={20} className="shrink-0 text-community-primary" />
    </Link>
  );
}
