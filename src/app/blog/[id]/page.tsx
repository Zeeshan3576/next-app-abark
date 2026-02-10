import { Button } from "@/components/ui/button";
import Link from "next/link";

type Post = {
  id: number;
  title: string;
  body: string;
};

type Comment = {
  id: number;
  name: string;
  email: string;
  body: string;
};

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BlogDetails({ params }: PageProps) {
  const { id } = await params;

  const [postResponse, commentsResponse] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`),
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`),
  ]);

  if (!postResponse.ok) {
    throw new Error("Failed to fetch post");
  }
  const post: Post = await postResponse.json();
  const comments: Comment[] = commentsResponse.ok
    ? await commentsResponse.json()
    : [];

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <Button className=" bg-black text-white">
        <Link href="/blog">Blogs</Link>
      </Button>
      <article className="space-y-3">
        <h1 className="text-2xl font-semibold">{post.title}</h1>
        <p>{post.body}</p>
      </article>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Comments</h2>
        {comments.length === 0 ? (
          <p>No comments yet.</p>
        ) : (
          <ul className="space-y-4">
            {comments.map((comment) => (
              <li key={comment.id} className="border rounded-md p-4">
                <p className="font-medium text-xl">{comment.name}</p>
                <p className="text-sm text-gray-600">{comment.email}</p>
                <p className="text-sm text-gray-400">{comment.body}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
