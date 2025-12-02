/**
 * Transform puzzle input by trimming, splitting on newlines, and applying a transformer to each line.
 *
 * @param inputString - Raw input contents
 * @param transformer - Function to transform each line
 * @returns Array of transformed lines
 */
export function transform<T>(inputString: string, transformer: (line: string) => T): T[] {
  return inputString
    .trim()
    .split("\n")
    .map(transformer);
}

export type InputFile = "example" | "input1" | "input2";

/**
 * Create a loader for input files relative to the calling module's directory.
 *
 * @param importMetaUrl - Pass `import.meta.url` from the calling file
 * @returns A load function that reads files by name
 */
export function createLoader(importMetaUrl: string) {
  return (name: InputFile): string => {
    const url = new URL(`./${name}.txt`, importMetaUrl);
    return Deno.readTextFileSync(url);
  };
}
