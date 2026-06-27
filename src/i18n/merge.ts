import type { Dict } from "./locales/en";

export type { Dict };

// A language file may translate any subset of keys; anything omitted falls back
// to English. Arrays are treated as leaves (provide the whole array or none).
export type DeepPartial<T> = T extends ReadonlyArray<unknown>
  ? T
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

/** Deep-merge a partial translation onto the full English base. */
export function deepMerge<T>(base: T, override?: DeepPartial<T>): T {
  if (override == null) return base;
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return (override as unknown as T) ?? base;
  }
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    const ov = (override as Record<string, unknown>)[key];
    if (ov === undefined) continue;
    const bv = (base as Record<string, unknown>)[key];
    out[key] = isPlainObject(bv) && isPlainObject(ov) ? deepMerge(bv, ov) : ov;
  }
  return out as T;
}
