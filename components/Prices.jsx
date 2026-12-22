"use client";
import Link from "next/link";
import { useState } from "react";
import { bn, unit, change } from "../lib/format";
export function Badge({ value }) {
  return (
    <span
      className={
        "text-sm rounded-full px-2.5 py-1 font-semibold " +
        {
          up: "bg-green-100 text-green-800",
          down: "bg-red-50 text-red-700",
          flat: "bg-gray-100 text-gray-600",
        }[value.dir]
      }
    >
      {change(value)}
    </span>
  );
}
export default function Prices({ items, compact = false }) {
  const [order, setOrder] = useState("default");
  const sorted =
    order === "default"
      ? items
      : [...items].sort(
          (a, b) => (a.today - b.today) * (order === "asc" ? 1 : -1),
        );
  return (
    <>
      {!compact && (
        <label className="flex justify-end gap-3 items-center text-sm mb-4 mt-2">
          সাজান
          <select value={order} onChange={(e) => setOrder(e.target.value)}>
            <option value="default">ডিফল্ট</option>
            <option value="asc">দাম: কম থেকে বেশি</option>
            <option value="desc">দাম: বেশি থেকে কম</option>
          </select>
        </label>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((p) => (
          <Link
            prefetch={false}
            className="card block p-5 hover:border-leaf hover:-translate-y-1 hover:shadow-md"
            key={p.id}
            href={"/product/" + p.slug}
          >
            <div className="flex items-center gap-4">
              <span className="text-4xl bg-[#f5f7ef] rounded-xl p-3">
                {p.image}
              </span>
              <div>
                <h3>{p.nameBn}</h3>
                <p className="text-muted text-sm">প্রতি {unit(p.unit)}</p>
              </div>
            </div>
            <div className="border-t border-line mt-4 pt-3 flex items-end justify-between">
              <div>
                <span className="text-muted text-xs">আজকের দাম</span>
                <strong className="block text-xl">{bn(p.today)} টাকা</strong>
              </div>
              <Badge value={p.change} />
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
