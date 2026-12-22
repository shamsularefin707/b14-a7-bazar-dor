"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { client } from "../lib/client";
export default function Form({ signup = false, providers = [], name }) {
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const update = name !== undefined;
  const title = update ? "তথ্য আপডেট করুন" : signup ? "সাইন আপ" : "সাইন ইন";
  async function submit(e) {
    e.preventDefault();
    const {
      name: raw,
      email,
      password,
    } = Object.fromEntries(new FormData(e.currentTarget));
    const fullName = raw?.trim();
    if ((signup || update) && !fullName) return toast.error("আপনার নাম লিখুন");
    if (
      !update &&
      (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8)
    )
      return toast.error("সঠিক ইমেইল ও অন্তত ৮ অক্ষরের পাসওয়ার্ড দিন");
    setBusy(true);
    try {
      const response = update
        ? await client.updateUser({ name: fullName })
        : signup
          ? await client.signUp.email({ email, password, name: fullName })
          : await client.signIn.email({ email, password });
      if (response.error)
        return toast.error(response.error.message || "তথ্য যাচাই করুন");
      toast.success(
        update
          ? "তথ্য আপডেট হয়েছে"
          : signup
            ? "নিবন্ধন সফল হয়েছে। সাইন ইন করুন"
            : "সাইন ইন সফল হয়েছে",
      );
      router.replace(update ? "/my-profile" : signup ? "/signin" : "/");
      router.refresh();
    } catch {
      toast.error("আবার চেষ্টা করুন");
    } finally {
      setBusy(false);
    }
  }
  async function social(provider) {
    if (!providers.includes(provider))
      return toast.error("এই সেবার OAuth সেটিংস এখনো যুক্ত হয়নি");
    setBusy(true);
    try {
      const { error } = await client.signIn.social({
        provider,
        callbackURL: "/?notice=success",
        errorCallbackURL: "/signin?notice=failed",
      });
      if (error) throw Error();
    } catch {
      toast.error("সাইন ইন করা যায়নি");
      setBusy(false);
    }
  }
  return (
    <section className="card max-w-md mx-auto mt-12 p-6 sm:p-9">
      <h2 className="text-center mb-6">{title}</h2>
      <form noValidate className="space-y-4" onSubmit={submit}>
        {(signup || update) && (
          <label className="block">
            নাম
            <input
              name="name"
              autoComplete="name"
              defaultValue={name}
              maxLength={80}
              required
            />
          </label>
        )}
        {!update && (
          <>
            <label className="block">
              ইমেইল
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label className="block">
              পাসওয়ার্ড
              <input
                type="password"
                name="password"
                autoComplete={signup ? "new-password" : "current-password"}
                placeholder="অন্তত ৮ অক্ষর"
                required
              />
            </label>
          </>
        )}
        <button disabled={busy} className="btn w-full">
          {busy ? "অপেক্ষা করুন…" : title}
        </button>
      </form>
      {!update && (
        <>
          <div className="text-center text-muted my-4">অথবা</div>
          <div className="grid grid-cols-2 gap-3">
            {["Google", "GitHub"].map((label) => (
              <button
                key={label}
                disabled={busy}
                className="btn light"
                onClick={() => social(label.toLowerCase())}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-6 text-center text-sm">
            {signup ? "অ্যাকাউন্ট আছে?" : "নতুন ব্যবহারকারী?"}{" "}
            <Link
              className="text-leaf font-bold underline"
              href={signup ? "/signin" : "/signup"}
            >
              {signup ? "সাইন ইন" : "সাইন আপ"}
            </Link>
          </p>
        </>
      )}
    </section>
  );
}
