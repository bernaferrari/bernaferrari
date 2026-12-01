import { BlogGrid } from "@/components/blog-card";
import { getAllPosts } from "@/lib/posts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Posts and contributions by Bernardo Ferrari",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 pb-8 sm:pt-24">
      <h1 className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl">Blog</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Notes on building software, from interface details to the code underneath.
      </p>
      <BlogGrid posts={getAllPosts()} title="Posts" />
    </div>
  );
}
