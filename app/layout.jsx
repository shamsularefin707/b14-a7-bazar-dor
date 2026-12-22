import "@fontsource-variable/noto-sans-bengali";
import "./globals.css";
import Link from "next/link";
import { Suspense } from "react";
import { Toaster } from "react-hot-toast";
import { Account, Nav, Notice } from "../components/Nav";
import { catalog } from "../lib/data";
import { bn, unit, change } from "../lib/format";
export const metadata = {
  title: "বাজার দর | BazarDor",
  description: "নিত্যপ্রয়োজনীয় পণ্যের দাম ও বাজারভিত্তিক তুলনা।",
};
export const dynamic = "force-dynamic";
async function Menu() {
  const { categories, items, offline } = await catalog();
  return (
    <>
      <Nav categories={categories} />
      <div className="overflow-hidden bg-[#08482f] text-white text-sm">
        <div className="ticker flex w-max">
          {[0, 1].map((n) => (
            <div key={n} aria-hidden={!!n} className="flex py-2">
              {items.map((p) => (
                <span key={p.id} className="px-5 border-r border-white/20">
                  {p.image} {p.nameBn} · {bn(p.today)} টাকা/{unit(p.unit)}{" "}
                  <b
                    className={
                      p.change.dir === "up"
                        ? "text-green-300"
                        : p.change.dir === "down"
                          ? "text-red-300"
                          : ""
                    }
                  >
                    {change(p.change)}
                  </b>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      {offline && (
        <p className="bg-amber-50 text-center py-1 text-sm">
          সংরক্ষিত নমুনা তথ্য দেখানো হচ্ছে
        </p>
      )}
    </>
  );
}
export default function Root({ children }) {
  const date = new Date().toLocaleDateString("bn-BD", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return (
    <html lang="bn">
      <body className="flex flex-col min-h-screen">
        <Toaster />
        <Suspense>
          <Notice />
        </Suspense>
        <header className="bg-white">
          <div className="wrap flex justify-between items-center py-4 gap-2 flex-wrap">
            <Link href="/">
              <span className="flex gap-2 items-center text-leaf font-extrabold text-2xl">
                <img src="/logo-icon.png" alt="" width="22" height="22" />
                বাজার দর
              </span>
              <span className="text-muted text-xs">{date}</span>
            </Link>
            <Account />
          </div>
          <Suspense fallback={<div className="bg-mint h-20 animate-pulse" />}>
            <Menu />
          </Suspense>
        </header>
        <main className="wrap flex-1">{children}</main>
        <footer className="border-t border-line mt-16">
          <div className="wrap flex flex-wrap justify-between gap-3 py-8 text-sm text-muted">
            <p>
              <b className="text-leaf">বাজার দর</b> — প্রয়োজনীয় পণ্যের দাম এক
              নজরে।
            </p>
            <p>সকল দাম সম্ভাব্য; বাজার অবস্থার ওপর নির্ভর করে পরিবর্তিত হয়।</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
