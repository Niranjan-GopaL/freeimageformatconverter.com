/** Deterministic copy variation so pages in one locale don't repeat verbatim. */
export function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function pick<T>(options: T[], seed: string): T {
  return options[hash(seed) % options.length];
}
