---
title: "Website Not Showing on Google? 12 Checks to Get Indexed"
description: "Find out why Google isn't showing your site and fix it: Search Console, sitemap, noindex, duplicates and links, in order."
date: "2026-12-30"
category: "Websites & Apps"
---

You search for your business name and get your Facebook page, two directories and a company in another city. Your own site isn't there. If your website is not showing on Google, there are only a few possible reasons, and Google will tell you most of them for free.

Work through the 12 checks below in order. The first one matters most, because it tells you which of the others you need. I wrote them from the help pages of Google, Bing, IndexNow and OpenAI, checked on December 30, 2026, and I link to those pages as we go. Menu names change, so if a label looks different, look for the nearest match.

The examples use `example.com`, a name reserved for documentation. Type your own domain instead.

**In this article**

1. [The 12 checks at a glance](#the-12-checks-at-a-glance)
2. [Not indexed or not ranking](#not-indexed-or-not-ranking)
3. [Set up Search Console](#set-up-search-console)
4. [Technical checks when a website is not showing on Google](#technical-checks-when-a-website-is-not-showing-on-google)
5. [Content checks](#content-checks)
6. [How long it takes](#how-long-it-takes)
7. [Bing, IndexNow and AI search](#bing-indexnow-and-ai-search)
8. [Get your first links](#get-your-first-links)
9. [A weekly routine](#a-weekly-routine)
10. [Common questions](#common-questions)

## The 12 checks at a glance

| Check | Question | Where to look |
|---|---|---|
| 1 | Is the page in Google's index at all? | `site:` search, then URL Inspection |
| 2 | Is the whole domain verified? | Search Console, Domain property |
| 3 | Can Google read your sitemap? | Sitemaps report |
| 4 | Is there a noindex tag? | URL Inspection or page source |
| 5 | Does robots.txt block the page? | `/robots.txt` on your site |
| 6 | Does the canonical point to the right address? | URL Inspection or page source |
| 7 | Is the text in the page without JavaScript? | Page source |
| 8 | Does the page say enough to be worth showing? | Read it as a customer |
| 9 | Is the same text on another website? | Search for one of your sentences |
| 10 | Does another page on your site link to it? | Your menu and articles |
| 11 | Has Google had enough time? | The date you published |
| 12 | Does any other website link to you? | Links report |

## Not indexed or not ranking

People say "my website is not showing on Google" about two different problems. Either Google hasn't stored the page (it isn't indexed), or the page is stored but other pages come first (it isn't ranking). The fixes have little in common, so find out which one you have before you change anything.

![Decision chart for a website not showing on Google: search with site, inspect the URL, then fix indexing or work on ranking](/images/blog/website-not-showing-on-google-01.webp)

### The site: search

Type this into Google, with no space after the colon:

```text
site:example.com
```

You get pages Google has stored from that domain, including subdomains. To check one page, use its full address:

```text
site:https://www.example.com/services/
```

If your pages come up, you're indexed. Your problem is ranking, so go to the [content checks](#content-checks) and [links](#get-your-first-links).

An empty result is only a hint. Google says the list is ["not always exhaustive"](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site), and that `site:https://www.example.com` and `site:https://example.com/` don't return the same results. Type the plain domain first. Don't use the number of results as a page count either.

### The URL Inspection report

This one gives you a proper answer. In [Search Console](https://support.google.com/webmasters/answer/9012289?hl=en), paste the full address of a page into the box at the top. If you haven't set up Search Console yet, do [the next section](#set-up-search-console) and come back.

You first see what Google stored on its last visit. **Test live URL** checks the page as it is this minute. Both are useful, and they can disagree: if you removed a noindex tag this morning, the stored version still has it and the live test doesn't.

Open the **Page indexing** part and read these fields:

![Table of five URL Inspection fields with the value you want to see and what a bad value means](/images/blog/website-not-showing-on-google-02.webp)

One of them can fool you. When robots.txt blocks a page, **Indexing allowed?** always says "Yes", because Google can't open the page to see whether there's a noindex tag. Read **Crawl allowed?** first.

### What each result means

| Result | Meaning | Next step |
|---|---|---|
| URL is on Google | Stored and able to appear | Work on content and links |
| URL is on Google, but has issues | Stored, but extras such as rich results may not show | Fix the issue it names |
| URL is not on Google | It can't appear | Read the reason under Page indexing |

The reason behind "not on Google" is what you came for. These are worth knowing for a small site. The [Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en) help page explains the full list:

- **Discovered, currently not indexed.** Google knows the address but hasn't opened it yet. See checks 10, 11 and 12.
- **Crawled, currently not indexed.** Google read the page and left it out. See checks 8 and 9.
- **URL marked 'noindex'.** The page asks to be left out. See check 4.
- **Blocked by robots.txt.** See check 5.
- **Duplicate** (there are a few versions). Google chose another address. See checks 6 and 9.
- **Page with redirect.** Usually fine. The page it leads to is the one that counts.

You don't need every address indexed. Google says to aim for the main version of each important page. Tag pages, old redirects and duplicates can stay out.

## Set up Search Console

Search Console is Google's free tool for site owners. Setting it up covers checks 2 and 3.

### Verifying the domain

1. Open Search Console and add a property.
2. Choose **Domain**, not URL prefix, and type `example.com`.
3. Copy the TXT record it gives you.
4. Where your domain's DNS is managed, add a TXT record. Leave the name blank or use `@`, and paste the text as the value.
5. Go back and click **Verify**.

A Domain property covers `www`, the version without it, `http` and `https` [together](https://support.google.com/webmasters/answer/34592?hl=en). A URL-prefix property covers one of them, which is how people end up looking at an empty report for the wrong address.

If it fails, wait. Google says a new record can take [two or three days](https://support.google.com/webmasters/answer/9008080?hl=en) to be served by your provider. Keep the record there afterwards too, or you lose the verification. My guide to [using a Hostinger domain in Vercel](/blog/use-hostinger-domain-in-vercel/) shows where the DNS list is and which lines you must not delete.

### Submitting the sitemap

A sitemap is a file that lists the pages you want found. Most site builders make one for you, and the usual address is `https://www.example.com/sitemap.xml`. Open it in a browser before you submit it and look for three things:

- The addresses use your real domain, not `localhost` or a free address such as `.vercel.app`.
- They match your main version, with or without `www`.
- Your important pages are in the list.

Then open **Sitemaps** in Search Console, paste the address under **Add a new sitemap** and click **Submit**. "Success" means [Google read the file](https://support.google.com/webmasters/answer/7451001?hl=en). It doesn't mean the pages are indexed. "Couldn't fetch" means Google couldn't get the file at all, so inspect the sitemap's own address with a live test and check that **Page fetch** says "Successful".

### Requesting indexing

Inspect a page, run the live test, and click **Request indexing**. Do this for the homepage and your main service pages, and let the sitemap handle the rest. There's a daily limit, and Google says that asking again for the same address [won't get it crawled any faster](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

If the live test finds something that blocks indexing, you can't make the request. Fix that first.

## Technical checks when a website is not showing on Google

These four can keep a good page out completely. They're also quick to rule out.

### Noindex tags

Check 4. A noindex tag is an instruction to leave the page out of search results. It often starts as a sensible choice, on a test site or behind a "discourage search engines" setting, and nobody turns it off at launch.

Open your page, view its source (Ctrl + U in Chrome) and search for `noindex`. You're looking for this:

```html
<meta name="robots" content="noindex">
```

It can also be sent as a hidden header, `X-Robots-Tag: noindex`, which [does the same job](https://developers.google.com/search/docs/crawling-indexing/block-indexing) and never appears in the page source. URL Inspection catches both kinds. This command shows the headers. Use the Terminal on a Mac or Linux, or the Command Prompt on Windows:

```bash
curl -I https://www.example.com/services/
```

Remove the tag in your site builder, SEO plugin or code, publish, run the live test again, and then request indexing.

### robots.txt blocks

Check 5. Open `https://www.example.com/robots.txt`. These two lines tell every crawler to stay away from the whole site:

```text
User-agent: *
Disallow: /
```

A healthy file for a small site can be as short as this:

```text
User-agent: *
Allow: /

Sitemap: https://www.example.com/sitemap.xml
```

People mix up robots.txt and noindex, and the mix-up causes real trouble. [Google explains](https://developers.google.com/search/docs/crawling-indexing/robots/intro) that a blocked page can still be listed if other sites link to it, only without a description.

![Comparison of robots.txt and noindex: what each one controls, whether the page can still be listed, and when to use it](/images/blog/website-not-showing-on-google-03.webp)

If you want a page out of Google, allow crawling and add noindex. If you use both, Google never reads the noindex.

### Wrong canonical address

Check 6. When one page opens at several addresses, Google groups them and shows one, called the canonical. You can say which one you prefer with a line in the page's `<head>`:

```html
<link rel="canonical" href="https://www.example.com/services/">
```

Trouble starts when the line is wrong. A template may put the homepage address on every page, or a site may move to a new domain and keep the old one in its settings. Then each page tells Google to look elsewhere.

![Four versions of one address, http, https, www and a free hosting address, all pointing to one main address](/images/blog/website-not-showing-on-google-04.webp)

Every page you want found should name its own full address. Google [recommends full addresses](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) over short ones like `/services/`. Redirect the other versions to the main one, and use the main one in your menu and sitemap too.

In URL Inspection, compare **User-declared canonical** with **Google-selected canonical**. If they differ, Google prefers another page. After a fix, it may take [up to two weeks](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting) to look again.

### Pages that need JavaScript

Check 7. Some sites send an almost empty page and let the browser build the content. Google can run JavaScript, but it does so in a [separate step after crawling](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), and it says that not all bots can.

View the source and search for a sentence you can see on the page. If it isn't there, the text arrives through JavaScript. Ask your developer for server-side rendering or pre-rendering, so the text is in the page from the start. Check the menu as well. Google can follow [a normal link with an `href`](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), but a button that only runs a script may lead it nowhere.

If you have Python, this short script does checks 4, 6 and 7 for one page. Save it as `check_page.py`:

```python
import sys
import urllib.request
from html.parser import HTMLParser


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.robots, self.canonical, self.words = [], [], 0
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        if tag in ("script", "style"):
            self.skip += 1
        if tag == "meta" and a.get("name", "").lower() in ("robots", "googlebot"):
            self.robots.append(a.get("content", ""))
        if tag == "link" and a.get("rel", "").lower() == "canonical":
            self.canonical.append(a.get("href", ""))

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip:
            self.words += len(data.split())


request = urllib.request.Request(sys.argv[1], headers={"User-Agent": "page-check"})
with urllib.request.urlopen(request, timeout=20) as answer:
    page = Page()
    page.feed(answer.read().decode("utf-8", "replace"))
    print("Status:       ", answer.status)
    print("Final address:", answer.url)
    print("X-Robots-Tag: ", answer.headers.get_all("X-Robots-Tag") or "none")
print("Robots meta:  ", page.robots or "none")
print("Canonical:    ", page.canonical or "none")
print("Words in HTML:", page.words)
```

Run it with your own address:

```bash
python check_page.py https://www.example.com/services/
```

For a made-up page with every one of these mistakes, the last four lines look like this:

```text
X-Robots-Tag:  ['noindex']
Robots meta:   ['noindex, nofollow']
Canonical:     ['https://my-site.vercel.app/']
Words in HTML: 1
```

There's a hidden noindex header, a noindex tag, a canonical that points to a free hosting address, and a single word of text, which is the page title. On a good page you'd see "none", "none", the page's own address and a few hundred words. If the script stops with an HTTP error such as 404 or 500, the page isn't opening properly, and that comes first. A 403 may only mean the site refuses scripts, so trust URL Inspection there.

## Content checks

If a page is allowed in and Google still leaves it out, look at what's on it.

### Thin pages

Check 8. A thin page gives a visitor little that they couldn't get elsewhere. Five "service area" pages with only the city name changed are thin. So is a services page that says "quality work at fair prices" and nothing more.

Length isn't the test. Google says it has [no preferred word count](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), and asks whether the content offers original information and shows first-hand knowledge. For a small business, that's good news, because you know things a competitor's page doesn't say:

| Thin | Useful |
|---|---|
| "We repair all kinds of roofs." | Which roof types you repair and which you don't |
| "Contact us for a quote." | What changes the price, and what to send for a quote |
| "Fast service." | The areas you cover and how booking works |
| Stock photos | Photos of your own work, with one line about each |

Join weak pages together. One full page about roof repair beats five near-copies.

### The same article on two websites

Check 9. If you publish the same text on two sites of your own, Google will normally show one, and it may not pick the one you want. This isn't a penalty. Google's FAQ says duplicate content [generally isn't a violation](https://developers.google.com/search/help/crawling-index-faq) of its spam policies.

Decide which site should own the article, then do one of these with the other copy:

1. Redirect it to the original with a permanent (301) redirect. For an old domain you no longer use, do this for every page.
2. If visitors need both copies, put noindex on the second one. For articles that partners republish, Google calls [blocking indexing of the copy](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting) the most effective fix.
3. Rewrite the second one for its own readers, with different examples and a different purpose.

To see if someone else has copied you, search Google for one full sentence from your page in quotation marks.

### Pages nobody links to

Check 10. Google finds most pages by following links. If a page is only in the sitemap, you're telling Google it exists while your own site ignores it.

![A small site map where home links to services and blog, while one pricing page has no links pointing to it](/images/blog/website-not-showing-on-google-05.webp)

Google's advice is that every page you care about should have a link from [at least one other page](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) on your site. Add the link where a reader would want it, and use words that describe the page. "Roof repair prices" helps. "Click here" doesn't.

## How long it takes

Check 11. Google's own pages give different figures, because they describe different things:

| What you're waiting for | What Google says |
|---|---|
| A page after **Request indexing** | [Usually about a day](https://support.google.com/webmasters/answer/9012289?hl=en), but it can take longer |
| Crawling in general | [A few days to a few weeks](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) |
| A change showing its effect in results | [Hours to several months](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| **Validate fix** in the Page indexing report | [Up to about two weeks](https://support.google.com/webmasters/answer/7440203?hl=en) |

None of these is a promise. Google says that a request doesn't guarantee inclusion.

### New domains

The most common reason a site isn't indexed, [according to Google](https://developers.google.com/search/help/crawling-index-faq), is that it's too new. So if you launched last week, do checks 2 to 7, request indexing for your main pages, and give it a few weeks.

A domain can be new to you and still have a past. If you bought one that somebody used before, open **Manual actions** and **Security issues** in Search Console. An old problem may have come with it.

### New pages on an older site

This is usually quicker, since Google already visits. Link to the new page from one that's indexed, make sure it's in the sitemap, and request indexing once. If older pages get in within days and one page doesn't after a month, stop waiting and inspect that page.

### What speeds it up

- Links to the new page from your homepage or a popular article.
- A sitemap with an honest `lastmod` date. Change it only when the page really changed.
- A site that opens reliably. If the server returns errors, Google can't read the page.
- One request in Search Console after the live test passes.

Deleting and republishing the page under a new address doesn't help. You lose whatever progress the first address had.

## Bing, IndexNow and AI search

Bing runs its own index. A site can be missing from one search engine and fine in the other, so it's worth ten more minutes.

![Table showing how to reach Google, Bing and ChatGPT search: which tool to use, what to submit and what must not be blocked](/images/blog/website-not-showing-on-google-06.webp)

### Bing Webmaster Tools

Sign in to Bing Webmaster Tools and import your site from Search Console, so you don't have to verify it twice. In [Bing's instructions](https://blogs.bing.com/webmaster/2019/9/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools/), you open **My Sites**, click **Import**, sign in with your Google account and choose the sites. Traffic data can take up to 48 hours to appear. If you'd rather not connect the two accounts, add the site by hand and verify it with a DNS record.

Then submit the sitemap there as well. Bing has its own URL Inspection tool, and it works on the same idea as Google's.

### IndexNow in plain words

With IndexNow, your site tells search engines that a page has changed, so they don't have to find out by themselves. You put a small text file with a key on your site, which proves the site is yours, and then send the changed addresses with that key.

[The IndexNow FAQ](https://www.indexnow.org/faq) lists Amazon, Bing, Naver, Seznam.cz, Yandex and Yep. Google isn't on the list, so IndexNow won't fix a Google problem.

Check your SEO plugin or site builder first, because it may already do this. If you want to send an address yourself, the [documented format](https://www.indexnow.org/documentation) for one page is a normal web address:

```text
https://api.indexnow.org/indexnow?url=https://www.example.com/services/&key=your-key
```

Replace the page address and `your-key`. The same key must be in a file named `your-key.txt` in the main folder of your site. A 200 reply means the address was received. It doesn't mean the page is indexed. Send an address when its content changes in a way that matters, not after every comma.

### Being found by ChatGPT and AI Overviews

**Google AI Overviews.** There's no separate form to fill in. A page must be [indexed and able to show a snippet](https://developers.google.com/search/docs/appearance/ai-features). Google says you don't need AI text files such as `llms.txt` or special markup. Its [guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) asks for the same things as normal search: useful content that isn't a copy of what everyone else says, clear headings, and pages it can crawl. So the way to rank in Google AI Overviews starts with the 12 checks here, and nobody can promise you a place.

There's one switch to know about. In Search Console, **Settings > Search generative AI** controls whether your site can appear in these features. [Sites are included by default](https://support.google.com/webmasters/answer/16908024?hl=en), so just make sure nobody has changed it.

**ChatGPT.** OpenAI uses a crawler named OAI-SearchBot for ChatGPT search. Sites that block it [won't appear in its search answers](https://developers.openai.com/api/docs/bots). A different crawler, GPTBot, collects pages for training, and you can treat the two separately. This robots.txt allows search and refuses training:

```text
User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Disallow: /
```

OpenAI says a robots.txt change takes about 24 hours to reach its search results. If you use a security service or firewall, check that it isn't blocking OAI-SearchBot, since that would override a friendly robots.txt. Allowing the crawler makes you eligible. It doesn't get your website indexed by ChatGPT on demand.

## Get your first links

Check 12. Google [lists having few links from other sites](https://developers.google.com/search/help/crawling-index-faq) among the reasons a site may not be indexed. You need a handful of real ones, from places that already know you.

### Profiles you already own

Start here, because you control these. Add your full address, with `https`, to your Google Business Profile, Facebook page, LinkedIn, YouTube channel and any trade listing you use. Update old profiles that still show a previous domain.

Many of these sites mark their links so they may not count for ranking. They still bring visitors, and they show people which site is yours.

### Client and supplier sites

Think about who already has a page where you'd fit:

- A supplier with a "where to buy" or "our installers" page.
- A trade association or chamber of commerce you belong to.
- A client who'd be happy to name you as the company that did the work.
- A local event, school or charity you support.

Ask for one link to the page that fits. A short message is enough: "You list your installers on your website. Could you add us, with a link to our service page?" Don't tell them what words to use.

### Links to avoid

Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) name buying or selling links for ranking, excessive link exchanges, automated link building and low-quality directory links. An offer of "500 backlinks for $20" is several of those at once.

Paying for an advert or a sponsorship is allowed. The link should then be marked with `rel="sponsored"` or `rel="nofollow"`.

## A weekly routine

Once things work, Search Console needs about ten minutes a week.

### Three reports to open

1. **Page indexing.** Are the pages you care about in? If your site has fewer than 500 pages, Google says you [probably don't need this report](https://support.google.com/webmasters/answer/7440203?hl=en) and can check key pages with a `site:` search. I'd still open it when a number jumps.
2. **Performance.** Which searches show your site, and which pages get clicks? A page with many impressions and few clicks may need a clearer title.
3. **Links.** Who links to you, and which of your own pages have few internal links?

Look at **Manual actions** and **Security issues** once a month. They should be empty.

A small log saves you from asking twice for the same page. Make a sheet with the columns Page, Published, Last inspected, Result and Next step, and turn it into [an Excel table](/blog/excel-tables-guide/) so you can filter for pages that still aren't in.

### What to fix first

Fix problems in this order, because each one hides the ones after it:

1. The site doesn't open, or returns server errors.
2. A noindex tag or robots.txt block on a page that should be public.
3. Wrong canonicals and missing redirects.
4. Pages with no internal links.
5. Thin or copied pages.
6. Titles, extra articles and more links.

Change one kind of thing at a time and write down the date. If you change everything on Monday, you won't know what worked.

## Common questions

### How long does Google take to index a site?

Google says crawling can take from a few days to a few weeks, and it doesn't guarantee that a page will be indexed. If your main pages still aren't in after about a month, use URL Inspection and act on the reason it gives.

### Should I pay for indexing services?

I wouldn't. Search Console lets you request indexing for free, and no outside company can make Google accept a page. Be careful with tools that send ordinary pages through Google's Indexing API. Google says that API is [only for pages with job postings or livestream videos](https://developers.google.com/search/apis/indexing-api/v3/quickstart). Spend the money on a better page.

### Why did my page disappear?

Inspect the address first. If it says "URL is not on Google", the usual suspects are a new noindex tag, a robots.txt change, a changed address without a redirect, or Google choosing another page as the canonical. If the page is still on Google but gets fewer visits, it has dropped in the results or fewer people are searching. Google's [guide to traffic drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) covers that case. Look at Manual actions and Security issues too.

### Do I need a sitemap?

Maybe not. Google says a site with [about 500 pages or fewer](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) that is well linked inside might not need one. It also says a new site with few links from outside might. Most small business sites are new and have few links, so I'd submit one. It costs nothing.

## Start with one address

Pick the page that matters most to your business and inspect it today. The reason Search Console gives you will send you to one of the 12 checks, and most of the fixes are a single line or setting. When that page is in, move to the next.

After people can find the site, you can think about what they do on it. One option is to [add a free AI chatbot to your website](/blog/how-to-add-ai-chatbot-to-website-free/) that answers questions from your own pages.

If Search Console shows a reason you can't fix, or you need a small business site built with these things in place, that's part of [my services](/services/). [Send me the page address](/contact/) and the message you see. Please don't send passwords.
