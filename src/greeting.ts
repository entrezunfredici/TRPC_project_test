export function makeGreeting(name: string): string {
  const trimmed = name.trim();
  if (trimmed.length === 0) {
    return "Bonjour!";
  }

  return `Bonjour, ${trimmed}!`;
}
