export function format(name: string, number: number): string {
  let leftOver: number = number % 100;

  if (leftOver !== 11 && leftOver % 10 === 1)
    return `${name}, you are the ${number}st customer we serve today. Thank you!`;
  if (leftOver !== 12 && leftOver % 10 === 2)
    return `${name}, you are the ${number}nd customer we serve today. Thank you!`;
  if (leftOver !== 13 && leftOver % 10 === 3)
    return `${name}, you are the ${number}rd customer we serve today. Thank you!`;

  return `${name}, you are the ${number}th customer we serve today. Thank you!`;
}
