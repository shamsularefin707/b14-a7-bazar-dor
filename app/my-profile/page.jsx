import Link from "next/link";
import { requireUser } from "../../lib/auth";
export default async function Profile() {
  const user = await requireUser();
  return (
    <section className="card max-w-lg mx-auto p-8 mt-12 text-center break-words">
      <h2>আমার প্রোফাইল</h2>
      <h3 className="mt-8">{user.name}</h3>
      <p className="text-muted mb-6">{user.email}</p>
      <Link className="btn" href="/my-profile/update">
        তথ্য আপডেট করুন
      </Link>
    </section>
  );
}
