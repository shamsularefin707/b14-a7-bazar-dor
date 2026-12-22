import { notFound } from "next/navigation";
import Link from "next/link";
import { catalog, single } from "../../../lib/data";
import { requireUser } from "../../../lib/auth";
import { bn, unit } from "../../../lib/format";
import { Badge } from "../../../components/Prices";
export default async function Product({ params }) {
  const { slug } = await params;
  const { items } = await catalog();
  const match = items.find((x) => x.slug === slug);
  if (!match) notFound();
  await requireUser();
  const { data: p } = await single(match);
  const rows = p.markets;
  const low = Math.min(...rows.map((x) => x.min)),
    high = Math.max(...rows.map((x) => x.max));
  const mean =
    rows.reduce((sum, x) => sum + (Number(x.min) + Number(x.max)) / 2, 0) /
    rows.length;
  return (
    <section className="max-w-4xl mx-auto mt-10">
      <Link
        href={"/category/" + p.category}
        className="bg-mint text-leaf px-4 py-2 rounded-full"
      >
        {p.categoryIcon} {p.categoryNameBn}
      </Link>
      <div className="flex gap-4 items-center my-6">
        <span className="text-5xl sm:text-7xl">{p.image}</span>
        <div>
          <h1>{p.nameBn}</h1>
          <p className="mt-2">
            প্রতি {unit(p.unit)} {bn(p.today)} টাকা <Badge value={p.change} />
          </p>
        </div>
      </div>
      <p className="text-muted">
        {bn(rows.length)}টি বাজারে আজকের দর {bn(low)} থেকে {bn(high)} টাকা।
        গতকাল ছিল {bn(p.yesterday)} টাকা।
      </p>
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6">
        {[
          ["সর্বনিম্ন", low],
          ["সর্বোচ্চ", high],
          ["গড় (আনুমানিক)", mean],
        ].map(([label, n]) => (
          <div key={label} className="card p-3 sm:p-6">
            <p className="text-muted text-sm">{label}</p>
            <strong className="text-leaf sm:text-2xl">
              ৳ {bn(n, Number.isInteger(n) ? 0 : 2)}
            </strong>
          </div>
        ))}
      </div>
      <p className="text-muted text-xs mt-3">
        প্রতিটি বাজারের সর্বনিম্ন ও সর্বোচ্চ দামের মধ্যমান থেকে গড় হিসাব করা হয়েছে।
      </p>
      <h2 className="mt-10 mb-4">বাজারভিত্তিক আজকের দাম</h2>
      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm sm:text-base">
          <thead className="bg-mint">
            <tr>
              {["বাজার", "বিভাগ", "সর্বনিম্ন", "সর্বোচ্চ"].map((key) => (
                <th key={key}>{key}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((x, i) => (
              <tr key={i} className="border-t border-line">
                <td>{x.market}</td>
                <td>{x.division}</td>
                <td>৳{bn(x.min)}</td>
                <td>৳{bn(x.max)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
