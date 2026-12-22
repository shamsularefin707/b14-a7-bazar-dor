"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { client } from "../lib/client";
import { LogOut, UserRound } from "lucide-react";
export function Notice() {
  const params = useSearchParams();
  useEffect(() => {
    const value = params.get("notice");
    if (!value) return;
    if (value === "required")
      toast.error("বিস্তারিত দেখতে আগে সাইন ইন করুন", { id: value });
    if (value === "success") toast.success("সাইন ইন সফল হয়েছে", { id: value });
    if (value === "failed") toast.error("সাইন ইন করা যায়নি", { id: value });
    const url = new URL(location.href);
    url.searchParams.delete("notice");
    window.history.replaceState(null, "", url);
  }, [params]);
  return null;
}
export function Account() {
  const { data, isPending } = client.useSession();
  const router = useRouter();
  async function logout() {
    try {
      const result = await client.signOut();
      if (result.error) throw Error();
      toast.success("সাইন আউট হয়েছে");
      router.replace("/");
      router.refresh();
    } catch {
      toast.error("সাইন আউট করা যায়নি");
    }
  }
  if (isPending)
    return <div className="animate-pulse rounded-lg w-28 h-9 bg-mint" />;
  return (
    <div className="flex gap-2 items-center text-sm">
      {data ? (
        <>
          <Link className="btn light" href="/my-profile">
            <UserRound />
            প্রোফাইল
          </Link>
          <button aria-label="সাইন আউট" className="btn" onClick={logout}>
            <LogOut />
            <span className="hidden sm:block">সাইন আউট</span>
          </button>
        </>
      ) : (
        <>
          <Link className="btn light" href="/signin">
            সাইন ইন
          </Link>
          <Link className="btn" href="/signup">
            সাইন আপ
          </Link>
        </>
      )}
    </div>
  );
}
export function Nav({ categories }) {
  const path = usePathname();
  return (
    <nav className="wrap flex overflow-x-auto gap-2 pb-3 text-sm font-semibold">
      {[{ slug: "", nameBn: "সব পণ্য" }, ...categories].map((c) => {
        const href = c.slug ? "/category/" + c.slug : "/";
        return (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            className={
              "whitespace-nowrap px-3 py-2 rounded-full " +
              (path === href ? "bg-leaf text-white" : "hover:bg-mint")
            }
          >
            {c.icon} {c.nameBn}
          </Link>
        );
      })}
    </nav>
  );
}
