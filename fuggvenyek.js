export function masodfoku(a, b, c) {
  const diszkrim = b * b - 4 * a * c;

  if (diszkrim > 0) {
    const x1 = (-b + Math.sqrt(diszkrim)) / (2 * a);
    const x2 = (-b - Math.sqrt(diszkrim)) / (2 * a);
    return { x1: x1, x2: x2 };
  } else if (diszkrim === 0) {
    const x = -b / (2 * a);
    return { x1: x, x2: x };
  } else {
    return "Nincs valós megoldás";
  }
}
