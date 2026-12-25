import { notFound } from "next/navigation";
import { PageHead } from "../../../../components/Blocks";
import { PostList, CategoryFilter, slugify } from "../../../../components/PostList";
import { getAllPosts } from "../../../../lib/posts";
import { CATEGORIES } from "../../../../lib/categories";

const allCategories = () => [...new Set([...CATEGORIES.map((c) => c.name), ...getAllPosts().map((p) => p.category)])];
const introOf = (name) => CATEGORIES.find((c) => c.name === name)?.intro;

export const dynamicParams = false;

export function generateStaticParams() {
  return allCategories().map((c) => ({ category: slugify(c) }));
}

function findCategory(slug) {
  return allCategories().find((c) => slugify(c) === slug);
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const name = findCategory(category);
  const empty = !getAllPosts().some((p) => p.category === name);
  return {
    title: `${name} articles`,
    description: introOf(name),
    alternates: { canonical: `/blog/category/${category}/` },
    ...(empty && { robots: { index: false, follow: true } }), // keep a category out of Google until it has an article
  };
}

export default async function Category({ params }) {
  const { category } = await params;
  const name = findCategory(category);
  if (!name) notFound();
  const all = getAllPosts();
  const posts = all.filter((p) => p.category === name);
  return (
    <>
      <PageHead title={name}>{introOf(name) || `All articles filed under ${name}.`}</PageHead>
      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <CategoryFilter posts={all} current={name} />
          {posts.length ? <PostList posts={posts} /> : <p>The first {name} article is coming soon.</p>}
        </div>
      </section>
    </>
  );
}
