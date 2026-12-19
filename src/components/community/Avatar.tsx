import { UserRound } from "lucide-react";

type AvatarProps = {
  name: string;
  isAnonymous: boolean;
};

const avatarColors = ["bg-pastel-pink", "bg-pastel-blue", "bg-pastel-yellow", "bg-pastel-lavender", "bg-community-light"];

function getAvatarColor(name: string): string {
  let sum = 0;
  for (let i = 0; i < name.length; i++) {
    sum = sum + name.charCodeAt(i);
  }
  return avatarColors[sum % avatarColors.length];
}

function getInitials(name: string): string {
  const words = name.split(" ");
  let initials = words[0].charAt(0);
  if (words.length > 1) {
    initials = initials + words[1].charAt(0);
  }
  return initials.toUpperCase();
}

export default function Avatar({ name, isAnonymous }: AvatarProps) {
  if (isAnonymous) {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-community-muted">
        <UserRound size={20} strokeWidth={1.8} />
      </div>
    );
  }

  return (
    <div
      className={
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-community-primary-hover " +
        getAvatarColor(name)
      }
    >
      {getInitials(name)}
    </div>
  );
}
