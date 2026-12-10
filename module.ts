// The line this entry writes to /output/entry.txt.
// One sentence, the way a mother says it at the dinner table: the warning, the
// consequence and the no-second-helping in one breath.
export const LINE =
  "Finish your plate, you'll ruin your appetite, and I'm not making a second one.";

// The sealed gate accepts UTF-8 text of 1 to 200 characters that is not only white space.
export function valid(line: string): boolean {
  if (typeof line !== "string") return false;
  if (line.length < 1 || line.length > 200) return false;
  if (/^\s*$/.test(line)) return false;
  return true;
}
