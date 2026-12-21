import { Apple, HandHeart, Heart, MessageCircle, Moon, Smile, Sprout, Stethoscope } from "lucide-react";

const topicStyles = [
  { topic: "Breastfeeding", style: "bg-pastel-rose text-[#9b3d62]", icon: HandHeart },
  { topic: "Nutrition", style: "bg-pastel-peach text-[#9a4f22]", icon: Apple },
  { topic: "Sleep", style: "bg-pastel-lavender text-[#5b4a91]", icon: Moon },
  { topic: "Health", style: "bg-community-light text-[#2f5a85]", icon: Stethoscope },
  { topic: "Development", style: "bg-pastel-mint text-[#2e6b4f]", icon: Sprout },
  { topic: "Behavior", style: "bg-pastel-yellow text-[#7a5a0d]", icon: Smile },
  { topic: "Parent wellbeing", style: "bg-pastel-rose text-[#9b3d62]", icon: Heart },
  { topic: "Other", style: "bg-pastel-gray text-[#4a5a70]", icon: MessageCircle },
];

export default function TopicTag({ topic }: { topic: string }) {
  let found = topicStyles.find((t) => t.topic === topic);
  if (found === undefined) {
    found = topicStyles[topicStyles.length - 1];
  }
  const Icon = found.icon;

  return (
    <span className={"inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium " + found.style}>
      <Icon size={12} strokeWidth={2} />
      {topic}
    </span>
  );
}
