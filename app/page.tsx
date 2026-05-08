import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">
          AI Grocery Cart
        </h1>
        <p className="text-lg text-muted-foreground">
          Type a partial grocery item, AI auto-completes it and adds it to your cart.
          See the difference the background trick makes.
        </p>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Without Background Trick</CardTitle>
              <CardDescription>
                You wait for the AI to respond before seeing anything in the cart.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/bad">
                <Button variant="outline" className="w-full">
                  Try Without
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-green-600">With Background Trick</CardTitle>
              <CardDescription>
                Item appears in your cart instantly while AI confirms in the background.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/good">
                <Button className="w-full">
                  Try With Background
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
