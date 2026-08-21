export const COLORS: string[] = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"];

export const colorCode = (color: string): number => {
  let i: number = 0;
  
  for (; i < COLORS.length; ++i) {
    if (COLORS[i] == color)
      break ;
  }
  return i;
}

