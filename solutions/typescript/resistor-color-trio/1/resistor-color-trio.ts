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

export function decodedResistorValue(colors: string[]): string {
  let sum: number = 0;
  
  sum = COLORS.indexOf(colors[0]) * 10 + COLORS.indexOf(colors[1]);
  sum = sum * (10 ** COLORS.indexOf(colors[2]));

  if (sum >= 1000 && sum < 1000000)
    return `${sum / 1000} kiloohms`;
  if (sum >= 1000000 && sum < 1000000000)
    return `${sum / 1000000} megaohms`;
  if (sum >= 1000000000)
    return `${sum / 1000000000} gigaohms`;

  return `${sum} ohms`;
}
