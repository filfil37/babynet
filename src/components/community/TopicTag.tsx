import { topicStyles } from "../../data/topicStyles";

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
