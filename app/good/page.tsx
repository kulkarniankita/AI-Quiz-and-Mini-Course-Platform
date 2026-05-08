import AutoCompleteGood from "@/components/auto-complete-good";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function GoodPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">AI Grocery Cart</h1>
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
            Background Trick
          </Badge>
        </div>
        <Link
          href="/bad"
          className="text-sm text-muted-foreground underline hover:text-foreground"
        >
          ← Try the blocking version
        </Link>
      </div>
      <AutoCompleteGood />
    </main>
  );
}
