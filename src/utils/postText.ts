const MAX_LEAD_LENGTH = 110;

export function splitPostText(text: string): { lead: string; rest: string } {
  let endIndex = -1;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === "\n") {
      endIndex = i - 1;
      break;
    }

    const isEndMark = char === "." || char === "?" || char === "!";
    const nextIsSpaceOrEnd = nextChar === undefined || nextChar.trim() === "";

    if (isEndMark && nextIsSpaceOrEnd) {
      endIndex = i;
      break;
    }
  }

  if (endIndex === -1 || endIndex + 1 > MAX_LEAD_LENGTH) {
    return { lead: "", rest: text };
  }

  return {
    lead: text.slice(0, endIndex + 1).trim(),
    rest: text.slice(endIndex + 1).trim(),
  };
}
