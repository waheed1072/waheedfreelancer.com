# waheedfreelancer.com

Next.js site with a markdown blog, affiliate-link support and legal pages.

## 1. Edit your details

Open `site.config.js` and fill in:

- `email`: leave empty to hide it, or add your email address
- `fiverr`, `upwork`, `linkedin`: profile URLs (optional, shown on Contact page)
- `amazonAssociate`: set to `true` after you're accepted into Amazon Associates. This adds the required
  "As an Amazon Associate I earn from qualifying purchases" line.

Services, case studies and the "how it works" steps are in `lib/data.js`.

## 2. Run it on your computer (optional)

```
npm install
npm run dev
```

Then open http://localhost:3000

## 3. Put it live on Vercel

**If your current site is connected to GitHub:** replace the files in that repository with these files
(keep the `.git` folder), commit and push. Vercel rebuilds automatically.

**If not:** create a new GitHub repo, upload these files, then in Vercel open your project and choose
Settings > Git > Connect, or import the new repo as a project and move the waheedfreelancer.com domain to it
(Settings > Domains).

Vercel detects Next.js automatically. No settings need changing.

## 4. Write a blog post

1. Easiest: use the admin editor at https://www.waheedfreelancer.com/admin/ (see section 5 below).
   Or copy `content/_POST_TEMPLATE.md` into `content/posts/` and rename it, for example `best-laptops-for-excel.md`.
   The file name becomes the URL: `/blog/best-laptops-for-excel/`.
2. Edit the title, description, date and category at the top.
3. Set `affiliate: true` if the post contains affiliate links. A disclosure box then appears at the top.
4. Remove `draft: true` to publish.
5. Commit and push. The post appears on the blog, homepage and sitemap automatically.

### Affiliate links

Write them like a normal markdown link, adding `"affiliate"` after the URL:

```
[Check the price on Amazon](https://amzn.to/xxxx "affiliate")
```

They get `rel="sponsored nofollow"` (what Google requires) and open in a new tab.
For a highlighted product box, copy the `product-box` HTML from the template.

### Images

Put images in `public/images/` and use `![description](/images/file.png)`.

## Pages included

Home, Services, Projects, About, Contact, Blog (with categories), Privacy policy, Affiliate disclosure,
Disclaimer, Terms of use, Cookie policy, 404 page, sitemap.xml and robots.txt.

The legal pages are general templates, not legal advice. Review them, especially if you add analytics
or ads later.

## Before going live

The sample post `tools-for-excel-automation.md` uses placeholder links (`https://example.com/...`).
Replace them with your real affiliate links, or delete the post.

## 5. Admin editor (/admin/)

Open https://www.waheedfreelancer.com/admin/ to edit blog posts, site settings (email, WhatsApp, links,
counts) and the services list without touching code. It uses Sveltia CMS: every Save becomes a commit on
GitHub, and Vercel puts the change live in about a minute.

Sign in with either:

- **Sign in with GitHub** (one-time setup): create a GitHub OAuth App at
  https://github.com/settings/developers with Homepage URL `https://www.waheedfreelancer.com` and
  Authorization callback URL `https://www.waheedfreelancer.com/api/callback/`. Then in Vercel open the
  project, Settings > Environment Variables, add `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` from that
  app, and redeploy.
- **Sign in with token**: create a fine-grained token at https://github.com/settings/personal-access-tokens
  with access to this repository only and "Contents: Read and write" permission, then paste it on the
  admin sign-in screen.

Page texts (About, Contact, homepage headline) are still edited in the files under `app/`.
