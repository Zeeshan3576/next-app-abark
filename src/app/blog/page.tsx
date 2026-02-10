import { Button } from "@/components/ui/button";
import Link from "next/link";

type Post = {
  id: number;
  title: string;
  body: string;
};

export default async function BlogPage() {
  const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!data.ok) {
    throw new Error("Failed to fetch posts");
  }
  const posts: Post[] = await data.json();

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <Button className="bg-black text-white">
        <Link href="/">Home</Link>
      </Button>
      <h1 className="text-2xl font-semibold mt-2">Blog</h1>
      <p>Latest posts.</p>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="border rounded-md p-4">
            <Link href={`/blog/${post.id}`} className="font-medium">
              {post.title}
            </Link>
            <p className="text-sm text-gray-400">{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
