import { PageHead } from "../../components/Blocks";
import { PostList, CategoryFilter } from "../../components/PostList";
import { getAllPosts } from "../../lib/posts";

export const metadata = {
  title: "Blog",
  description: "Practical guides on Excel, VBA, Power Query, data cleaning and n8n / AI automation, plus honest reviews of the tools I use.",
  alternates: { canonical: "/blog/" },
};

export default function Blog() {
  const posts = getAllPosts();
  return (
    <>
      <PageHead title="Blog">Practical Excel and automation guides, and honest notes on the tools I use for client work.</PageHead>
      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <CategoryFilter posts={posts} />
          <PostList posts={posts} />
        </div>
      </section>
    </>
  );
}
