
const BLOCKED_WORDS = [
  "badword",
];

function normaliseWord(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/@/g, "a")
    .replace(/[4]/g, "a")
    .replace(/[3]/g, "e")
    .replace(/[1!]/g, "i")
    .replace(/0/g, "o")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/[^a-z0-9]/g, "");
}

const normalise = BLOCKED_WORDS.map(normaliseWord);

export function containsBadWord(value: string): boolean {
  const normalised = normaliseWord(value);

  return normalise.some(word =>
    normalised.includes(word)
  );
}
