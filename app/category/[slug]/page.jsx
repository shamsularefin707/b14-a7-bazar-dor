import { notFound } from "next/navigation";
import { catalog, byCategory, summary } from "../../../lib/data";
import Prices from "../../../components/Prices";
export default async function Category({ params }) {
  const { slug } = await params;
  const { categories, items } = await catalog();
  const category = categories.find((x) => x.slug === slug);
  if (!category) notFound();
  const { data } = await byCategory(slug, items);
  if (!data.length) notFound();
  return (
    <section className="mt-10">
      <h2>
        {category.icon} {category.nameBn}
      </h2>
      <Prices items={data.map(summary)} />
    </section>
  );
}
