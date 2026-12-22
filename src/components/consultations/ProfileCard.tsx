import { Link } from "react-router";

type ProfileProps = {
  id: string;
  name: string;
  info: string;
  profilePhoto?: string;
};

export default function ProfileCard({ id, name, info, profilePhoto }: ProfileProps) {
  return (
    <div className="flex flex-col rounded-2xl border border-community-border bg-white p-4">
      <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-community-light">
        <img src={profilePhoto ?? "/no_image.png"} alt={name} className="h-full w-full object-cover" />
      </div>

      <h3 className="mt-3 text-lg font-semibold text-community-text">{name}</h3>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-community-body">{info}</p>

      <Link
        to={"/consultations/" + id}
        className="mt-4 rounded-[10px] bg-community-primary px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-community-primary-hover"
      >
        Check availability
      </Link>
    </div>
  );
}
