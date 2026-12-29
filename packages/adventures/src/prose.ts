/**
 * The text of a page, written indented among the code. Every line is a paragraph,
 * an item ("- "), a subtitle ("## ") or something to read aloud ("> ");
 * **bold** stands out and [[a name]] opens that page or creature; ||a passage||
 * that gives something away is blurred for whoever plays alone.
 */
export function prose([text = '']: TemplateStringsArray): string {
  return text
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .trim();
}
