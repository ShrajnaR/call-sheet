export function nextSceneNumber(numbers: string[]): string {
  let highest = 0;
  for (const value of numbers) {
    const parsed = parseInt(value, 10);
    if (!Number.isNaN(parsed) && parsed > highest) highest = parsed;
  }
  return String(highest + 1);
}