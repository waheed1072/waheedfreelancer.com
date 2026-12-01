import site from "../site.config";
import { getAllPosts } from "../lib/posts";
import { slugify } from "../components/PostList";

export const dynamic = "force-static";

export default function sitemap() {
  const pages = ["", "services", "projects", "about", "contact", "blog", "privacy-policy", "affiliate-disclosure", "disclaimer", "terms", "cookie-policy"];
  const posts = getAllPosts();
  const cats = [...new Set(posts.map((p) => p.category))];
  return [
    ...pages.map((p) => ({ url: `${site.url}/${p ? p + "/" : ""}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 })),
    ...cats.map((c) => ({ url: `${site.url}/blog/category/${slugify(c)}/`, changeFrequency: "weekly", priority: 0.5 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date, changeFrequency: "monthly", priority: 0.8 })),
  ];
}
