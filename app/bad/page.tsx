import AutoCompleteBad from "@/components/auto-complete-bad";
import Link from "next/link";

export default function BadPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">AI Grocery Cart</h1>
        </div>
        <Link
          href="/good"
          className="text-sm text-muted-foreground underline hover:text-foreground"
        >
          Try the non-blocking version →
        </Link>
      </div>
      <AutoCompleteBad />
    </main>
  );
}
