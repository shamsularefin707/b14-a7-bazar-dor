import { cache } from "react";
import products from "./products.json";
import categories from "./categories.json";
const hosts = [
  "openapi.programming-hero.com",
  "api.api-store.workers.dev",
  "api.abcz.workers.dev",
];
async function read(path, valid, fallback) {
  try {
    const data = await Promise.any(
      hosts.map(async (host) => {
        const res = await fetch("https://" + host + "/api/bazardor/" + path, {
          next: { revalidate: 900 },
          signal: AbortSignal.timeout(3500),
        });
        if (!res.ok) throw Error("API unavailable");
        const value = await res.json();
        if (!valid(value)) throw Error("Invalid response");
        return value;
      }),
    );
    return { data, offline: false };
  } catch {
    return { data: fallback, offline: true };
  }
}
const list = (items) =>
  Array.isArray(items) &&
  items.length > 0 &&
  items.every(
    (p) => p.slug && p.change && p.nameBn && Number.isFinite(Number(p.today)),
  );
export const catalog = cache(async () => {
  const [p, c] = await Promise.all([
    read("products", list, products),
    read(
      "categories",
      (x) => Array.isArray(x) && x.length && x.every((c) => c.slug && c.nameBn),
      categories,
    ),
  ]);
  return { items: p.data, categories: c.data, offline: p.offline || c.offline };
});
export function byCategory(slug, items) {
  return read(
    "products?category=" + encodeURIComponent(slug),
    (x) => list(x) && x.every((i) => i.category === slug),
    items.filter((i) => i.category === slug),
  );
}
export function single(item) {
  return read(
    "products/" + item.id,
    (x) => x.slug === item.slug && x.markets?.length,
    item,
  );
}
export function summary({ markets, ...item }) {
  return item;
}
