import Link from "next/link";
export default function Missing() {
  return (
    <section className="text-center py-24">
      <h1 className="text-leaf">৪০৪</h1>
      <h2 className="my-6">এই পাতাটি খুঁজে পাওয়া যায়নি</h2>
      <Link className="btn" href="/">
        হোম পেজে ফিরে যান
      </Link>
    </section>
  );
}
