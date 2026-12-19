import { useState } from "react";
import { splitPostText } from "../../utils/postText";

type PostTextProps = {
  text: string;
  short: boolean;
};

const LONG_TEXT = 220;

export default function PostText({ text, short }: PostTextProps) {
  const [expanded, setExpanded] = useState(false);
  const { lead, rest } = splitPostText(text);

  const isLong = text.length > LONG_TEXT;

  let restStyle = "mt-1 whitespace-pre-line wrap-anywhere text-[15px] leading-relaxed text-community-body sm:text-base";
  if (short && isLong && !expanded) {
    restStyle = restStyle + " line-clamp-3";
  }

  return (
    <div>
      {lead !== "" && (
        <p className="wrap-anywhere text-lg font-semibold leading-snug text-community-text">{lead}</p>
      )}
      {rest !== "" && <p className={restStyle}>{rest}</p>}

      {short && isLong && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
          className="mt-1 cursor-pointer text-sm font-medium text-community-primary hover:underline"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
