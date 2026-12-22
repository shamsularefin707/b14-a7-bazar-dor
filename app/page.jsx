import { ArrowDown } from "lucide-react";
import { catalog, summary } from "../lib/data";
import Prices from "../components/Prices";
import { bn } from "../lib/format";
export default async function Home() {
  const { items, categories } = await catalog();
  const all = items.map(summary);
  const top = (dir) =>
    all
      .filter((p) => p.change.dir === dir)
      .sort((a, b) => Math.abs(b.change.pct) - Math.abs(a.change.pct))
      .slice(0, 6);
  return (
    <>
      <section className="mt-6 rounded-3xl bg-gradient-to-r from-[#dff5e7] to-[#f0f5d9] flex flex-col sm:flex-row items-center justify-between py-7 px-6 md:px-14">
        <div>
          <b className="text-leaf text-sm">● আজকের বাজারদর</b>
          <h1 className="mt-3 mb-2">
            নিত্যপণ্যের দাম
            <br />
            <span className="text-leaf">এক নজরে</span>
          </h1>
          <p className="text-muted">
            কোন পণ্যের দাম কতটা বদলেছে, দেখে নিন বাজারে যাওয়ার আগেই।
          </p>
          <a className="btn mt-5" href="#সব-পণ্য">
            সব পণ্য দেখুন <ArrowDown />
          </a>
        </div>
        <img
          src="/bazar-hero.png"
          className="w-52 sm:w-[32%] max-w-[315px]"
          alt="সবজি ও নিত্যপণ্যের ঝুড়ি"
        />
      </section>
      {["up", "down"].map((dir) => (
        <section key={dir} className="mt-10">
          <h2 className="mb-5">
            {dir === "up" ? (
              <>
                আজ দাম বেড়েছে <span className="text-leaf">▲</span>
              </>
            ) : (
              <>
                আজ দাম কমেছে <span className="text-red-600">▼</span>
              </>
            )}
          </h2>
          <Prices compact items={top(dir)} />
        </section>
      ))}
      <section id="সব-পণ্য" className="pt-10">
        <h2>সব পণ্য</h2>
        <p className="text-muted">
          {bn(categories.length)}টি বিভাগে {bn(all.length)}টি পণ্যের দাম
        </p>
        <Prices items={all} />
      </section>
    </>
  );
}
