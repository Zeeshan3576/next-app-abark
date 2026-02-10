import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Blog Demo</h1>
      <p>Read posts fetched from JSONPlaceholder.</p>
      <Button className="bg-black text-white">
        <Link href="/blog">View blog</Link>
      </Button>
    </div>
  );
}
