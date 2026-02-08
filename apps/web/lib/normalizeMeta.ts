export function normalizeMeta(meta: unknown): any | null {
  if (!meta) return null;

  if (typeof meta === "object") return meta;

  if (typeof meta === "string") {
    try {
      return JSON.parse(meta);
    } catch {
      return null;
    }
  }

  return null;
}
