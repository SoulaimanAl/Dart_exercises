export const COLORS: string[] = [
  "black",
  "brown",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "violet",
  "grey",
  "white"
];

export function decodedValue(colors: string[]): number {
  let sum: number = 0;

  sum = COLORS.indexOf(colors[0]) * 10 + COLORS.indexOf(colors[1]);
  return sum;
}
