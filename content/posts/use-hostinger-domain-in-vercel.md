---
title: "How to Use a Hostinger Domain in Vercel (Step by Step)"
description: "Connect a domain bought at Hostinger to a site on Vercel: the DNS records, www redirect, email safety and fixes when it won't verify."
date: "2026-12-26"
category: "Websites & Apps"
---

Your site works at an address ending in `.vercel.app`, and the domain you paid for is sitting at Hostinger. Two DNS records join them. The trouble is that the same page in Hostinger also holds your email settings, and one careless delete there can stop your mail.

This guide shows how to use a Hostinger domain in Vercel without moving the domain or touching your email. You add the domain to your Vercel project, copy two values into Hostinger, remove the old records that get in the way, and pick one main address. I wrote the steps from the help pages of Vercel and Hostinger, checked on December 26, 2026, and I link to them as we go. Both companies rename buttons now and then, so if a label looks different, look for the nearest match.

The examples use `example.com`, a name reserved for documentation. Put your own domain wherever you see it.

**In this article**

1. [Before you start](#before-you-start)
2. [Add the domain in Vercel](#add-the-domain-in-vercel)
3. [Change the DNS records in Hostinger](#change-the-dns-records-in-hostinger)
4. [DNS records or Vercel nameservers](#dns-records-or-vercel-nameservers)
5. [Keep your email working](#keep-your-email-working)
6. [Set the www redirect](#set-the-www-redirect)
7. [Fix common problems](#fix-common-problems)
8. [After the domain works](#after-the-domain-works)
9. [Common questions](#common-questions)

## Before you start

![Diagram of how to use a Hostinger domain in Vercel: website records point to Vercel while email records stay with the mail provider](/images/blog/use-hostinger-domain-in-vercel-01.webp)

DNS is the public list that tells browsers and mail servers where to go for your domain. The website and the email use different lines in that list. You're going to change the website lines only.

### What you need from both accounts

From Vercel, you need a project that is already deployed and opens at its `.vercel.app` address. Fix the site first if it doesn't, because a domain won't repair a broken deployment.

From Hostinger, you need a login that can manage the domain. If a friend or an old developer bought it, ask for access now. Your domain must also use Hostinger's nameservers, which are the servers that hold its DNS list. Hostinger says its [DNS editor](https://www.hostinger.com/support/how-to-use-hostingers-dns-zone-editor/) only changes the live records when that is the case. If the domain points to Cloudflare or another provider, add the same records there instead.

### Check whether you use email on this domain

Do you have an address like `info@example.com`? Include the ones that only forward to Gmail. If so, there are MX and TXT records in the same list, and they must stay.

Also think about tools that send mail in your name, such as a newsletter or an invoicing app. They often ask for their own records, and it's easy to forget them because you set them up once, years ago.

### Note your current DNS records

Take a backup before you change anything:

1. In the Hostinger dashboard, open **Domains** and click **Manage** next to the domain.
2. Open **DNS / Nameservers**.
3. Click **Export**. You get a text file with all your records.

Hostinger [recommends this export](https://www.hostinger.com/support/1583249-how-to-manage-dns-records-at-hostinger/) before bulk changes. A photo of the screen is a decent second copy. The same page has a **DNS history** tab, where you can restore an earlier version of the list.

If the domain already runs a busy website, do one more thing a day earlier. Each record has a TTL, the number of seconds other computers may remember it. Hostinger's default is 14400, which is four hours. [Vercel suggests](https://vercel.com/docs/domains/working-with-dns) lowering it to 60 about 24 hours before the move, so the switch happens faster and you can go back quickly. For a new domain with no visitors, skip this.

## Add the domain in Vercel

Start in Vercel, because it gives you the values that Hostinger needs.

### Opening the project's domain settings

1. Open your Vercel dashboard and choose the project.
2. Open **Settings** in the sidebar, then **Domains**.
3. Click **Add Existing**.

There is also a Domains page for your whole team. That one lists the domains you own. The page inside the project decides which site a domain opens, so make sure you're in the right place.

### Adding the main domain and www

Type `example.com` without `https://` and without a slash at the end. For a main domain like this, Vercel [offers to add the www version too](https://vercel.com/docs/domains/working-with-domains/add-a-domain). Accept it. Visitors type both, and each one needs its own record.

You may be asked which one should redirect to the other. Vercel recommends `www` as the main address, and [the redirect section](#set-the-www-redirect) explains why. You can change it later.

### Reading the records Vercel asks for

After you add them, both names will probably show **Invalid Configuration**. That's normal, since you haven't changed anything at Hostinger yet. Open each one and you'll see something like this:

| For this address | Type | Name | Value (examples from Vercel's docs) |
|---|---|---|---|
| `example.com` | A | `@` | `216.198.79.1` |
| `www.example.com` | CNAME | `www` | `d1d4fc829fe7bc7c.vercel-dns-017.com` |

Don't copy the values from this table. [Vercel says](https://vercel.com/docs/domains/troubleshooting) the A record can differ between projects, and each project has its own CNAME. Many older guides print `76.76.21.21`, and some projects still show it, but only the value on your own screen counts.

An A record points a name to a number (an IP address). A CNAME points a name to another name. The main domain gets an A record because DNS rules don't allow a CNAME there.

Keep this tab open.

## Change the DNS records in Hostinger

### Finding the DNS zone

Open a second tab and go back to **Domains > Manage > DNS / Nameservers** in Hostinger. If you have a hosting plan there, you can also get to it from the website's own menu, under **Advanced > DNS Zone Editor**.

You'll see a form for adding a record, and below it the records you already have. Look through the list before you type anything. Here's what an example zone looks like and what happens to each line:

![Example DNS zone with the old A, AAAA and www records marked for removal and the MX, SPF and DKIM records marked to keep](/images/blog/use-hostinger-domain-in-vercel-02.webp)

### Removing records that conflict

Remove these first, so the old and new records never compete:

- Every A record with the name `@`. It points to the old website or a parking page.
- Every AAAA record with the name `@` or `www`. AAAA is for the newer type of IP address, and Vercel doesn't support it for custom domains yet.
- An ALIAS record with the name `@`, if there is one. It does the same job as an A record.
- Any A or CNAME record with the name `www`.

Use the trash icon and confirm. Leave everything else alone, even lines you don't recognize.

If your old site used Hostinger's CDN, turn it off before you add the new A record. [Hostinger's A record guide](https://www.hostinger.com/support/4468886-how-to-manage-a-records-at-hostinger/) asks for this. The switch is in the website's dashboard under [**Performance > CDN**](https://docs.hostinger.com/websites/cdn).

Your old website stops opening at the domain from this point, so have the Vercel values ready and do the next two steps straight away.

### The record for the main domain

In the **Manage DNS records** card, fill in:

- **Type:** A
- **Name:** `@`, which means the domain itself
- **Value:** the number Vercel shows for `example.com`
- **TTL:** leave the default, or use a small number until everything works

Click **Add Record**.

### The record for www

Add a second one:

- **Type:** CNAME
- **Name:** `www`
- **Target:** the name Vercel shows for `www.example.com`
- **TTL:** same as before

Type only `www` in the Name box. Hostinger [adds your domain by itself](https://www.hostinger.com/support/4738777-how-to-manage-cname-records-at-hostinger/), so `www.example.com` there would create a record for the wrong address. Vercel shows the CNAME value with a period at the end, and its docs tell you to copy it exactly, period included.

![The A record and CNAME record from Vercel matched to the Type, Name and Value boxes in Hostinger](/images/blog/use-hostinger-domain-in-vercel-03.webp)

Now return to the Domains page in Vercel. When it finds both records, the warning goes away and Vercel creates the security certificate for you. Hostinger says DNS changes can take up to 24 hours, though they often arrive much sooner. Don't keep editing records while you wait. That's how one small mistake becomes three.

## DNS records or Vercel nameservers

Vercel also offers a second method, where you hand it the whole DNS list. Beginners sometimes choose it because it sounds simpler.

### What each option changes

![Comparison of changing two DNS records and moving to Vercel nameservers, by what changes, where DNS is managed, email and time](/images/blog/use-hostinger-domain-in-vercel-04.webp)

With DNS records, Hostinger stays in charge of the list and you change two lines. With nameservers, the list moves to Vercel, and Hostinger's copy no longer has any effect. Every record you want to keep has to be recreated at Vercel first, including the email ones. Vercel [warns about this](https://vercel.com/docs/domains/working-with-domains/add-a-domain) on its own setup page.

In both cases, the domain stays registered at Hostinger. You still renew it there, so keep the payment card on that account up to date.

### Which one to choose

Choose DNS records for a normal business site. It's a smaller change and easier to undo, and your email isn't involved.

Nameservers make sense if you need a wildcard domain, such as `*.example.com` for an app that gives each customer an address. Vercel needs control of part of the DNS to issue those certificates. Its docs have a workaround for people who can't move nameservers, but moving them is the standard way. If you do move, copy all the records to Vercel first, check them, and only then use **Change Nameservers** in Hostinger. Allow up to 48 hours.

## Keep your email working

Adding a domain to a Vercel project doesn't touch your email. [Vercel's docs](https://vercel.com/docs/domains/managing-dns-records) say so directly. Email breaks when somebody clears out the DNS list, or moves the nameservers and forgets to copy the mail records.

### MX records to leave alone

MX records tell other mail servers where to deliver your messages. If your mailboxes are with Hostinger, the [two records](https://www.hostinger.com/support/8671319-set-up-a-domain-for-hostinger-email-manually/) are:

| Type | Name | Priority | Value |
|---|---|---|---|
| MX | `@` | 5 | `mx1.hostinger.com` |
| MX | `@` | 10 | `mx2.hostinger.com` |

Yours will be different if you use Google Workspace, Microsoft 365 or another provider. Either way, leave them as they are.

The name `@` confuses people here. Your new A record and your MX records both use it, and that's fine. They're different types and do different jobs.

### SPF and DKIM records

These help other mail servers decide that a message really came from you. If you lose them, your mail may still be delivered but it's more likely to land in spam, so the damage is harder to notice.

- **SPF** is a TXT record that starts with `v=spf1`. A domain can have only one.
- **DKIM** records have `_domainkey` in the name.
- **DMARC** is a TXT record named `_dmarc`.

Watch the DKIM ones. For Hostinger Email they are three CNAME records, with names like `hostingermail-a._domainkey`. If you follow advice such as "delete the old CNAME records" without looking at the names, you'll delete these too. The only CNAME you're replacing is `www`.

When you're done, send a message from your domain to a Gmail address, then reply to it. That tests both directions in a minute.

## Set the www redirect

### Choosing one main address

To a browser, `example.com` and `www.example.com` are two different addresses. Both should work, but one should send visitors to the other, so people and search engines see a single site.

![Diagram showing three ways of typing the address that all end at the main address https://www.example.com](/images/blog/use-hostinger-domain-in-vercel-05.webp)

Vercel [recommends www as the main one](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting). The `www` name uses a CNAME, so Vercel can change the server behind it without you editing anything. An A record is a fixed number. If you prefer the shorter address on your business card, that works as well, and Vercel supports it. This site uses `www`.

If an older site is already in Google with one version, keep that version. There's no reason to change every address during the same week as the move.

To set it:

1. In the project, go to **Settings > Domains**.
2. Click **Edit** on the address you do *not* want as the main one.
3. In **Redirect to**, choose the main address.
4. If you're asked for a type, choose a permanent one, 308 or 301, and save.

[Vercel's note on redirect codes](https://vercel.com/changelog/domains-can-now-be-redirected-with-a-custom-status-code) explains the choices. Permanent redirects are remembered by the browser, so be sure about your choice before you save.

### Checking the redirect works

Open a private window and try these one at a time:

- `http://example.com`
- `https://example.com`
- `https://www.example.com`

All three should finish on the same address, with `https`. Then try an inside page, such as `example.com/contact`. It should open the contact page on the main address, not the homepage.

If you're comfortable with a terminal, one command shows every step of the journey:

```bash
curl -IL https://example.com
```

Look for the `location:` line, which holds the address you're being sent to, and a final status of 200.

## Fix common problems

Before you change anything, find out what the public DNS says. On a Mac or Linux computer:

```bash
dig NS example.com +short
dig A example.com +short
dig CNAME www.example.com +short
```

On Windows, use the Command Prompt:

```bat
nslookup -type=ns example.com
nslookup -type=a example.com
nslookup -type=cname www.example.com
```

If you don't like terminals, [Google Public DNS](https://dns.google/) does the same lookup on a web page. Compare each answer with the value in Vercel.

### Invalid configuration message

Work down this list and stop when you find the difference:

| What you find | What to do |
|---|---|
| The nameservers aren't Hostinger's | You edited a list nobody reads. Add the records at the provider shown. |
| Two A records come back | The old one is still there. Delete it. |
| One A record, but the wrong number | You copied it from a guide or another project. Use the one in your own settings. |
| Nothing comes back for `www` | Check the Name box. It should say `www` only. |
| An AAAA record exists | Delete it for `@` and `www`. |
| Everything matches | Wait for the old record's TTL to run out, then look again. |

### Old website still showing

Your computer probably remembers the old address. Try your phone on mobile data, with Wi-Fi off. If the new site appears there, the DNS is right and your computer will catch up. On Windows, you can hurry it along with `ipconfig /flushdns`.

If the old site also shows on the phone, look up the A record again. It either hasn't spread yet or was never changed. And if you see your new site but an older version of it, that's no longer a DNS question. Check in Vercel that your latest changes were deployed to production.

### No padlock in the browser

The padlock needs a certificate. [Vercel creates and renews it](https://vercel.com/docs/domains/working-with-ssl) for you, but only after the DNS records work. So give it a few minutes once the warning is gone.

If it still doesn't appear, look for CAA records in Hostinger. They list the companies allowed to issue certificates for your domain. You don't need any. If you do have some, one must allow Let's Encrypt, which Vercel uses by default:

- **Name:** `@`
- **Flag:** `0`
- **Tag:** `issue`
- **CA domain:** `letsencrypt.org`

Leave the other CAA records where they are.

### Domain linked to another Vercel account

You may be told that another Vercel account is using the domain. It happens when a developer connected it for you, or when you have two accounts yourself. There are three ways out:

1. **You can open the other account.** Transfer the domain to your current account from the Domains page there.
2. **You only want to use it in your project.** Vercel shows a TXT record with the name `_vercel`. Add it at Hostinger with exactly that name and value. This gives your project access without moving the domain between accounts.
3. **You own the domain but can't reach the other account.** On your team's Domains page, use **Connect External**. This also gives you a TXT record, and after it's verified the domain moves to your account.

You can only add that record if you control the DNS, which is the proof Vercel is after. If you remove the domain and add it again, the value changes, so copy the new one.

## After the domain works

### Update Search Console and the sitemap

In [Google Search Console](https://support.google.com/webmasters/answer/34592?hl=en), add a **Domain** property for `example.com`. It covers `www`, the version without it, `http` and `https` together. Google asks you to prove ownership with a TXT record, and you add that in Hostinger as one more line with the name `@`. It doesn't replace your SPF record.

Then check your sitemap, the file that lists your pages. Open `https://www.example.com/sitemap.xml` and read the addresses in it. If they still say `.vercel.app`, the old address is written somewhere in your code or settings. On this site the address lives in one settings file, and the sitemap reads it from there, so there's only one place to change. Fix yours, deploy, and submit the sitemap in the [Sitemaps report](https://support.google.com/webmasters/answer/7451001?hl=en). If the pages still don't appear after a few weeks, these [12 checks to get your website indexed by Google](/blog/website-not-showing-on-google/) will help you find the reason.

Did you only move hosting, with the same domain and page addresses as before? Then you don't need Google's Change of Address tool. It's [for moves to a different domain](https://support.google.com/webmasters/answer/9370220?hl=en).

### Update links on your profiles

Go through the places where customers find you: your Google Business Profile, Facebook, Instagram, LinkedIn, email signature, invoices and any QR code you're about to print. Use the full main address each time.

Then test the parts of your site that depend on its address. Send yourself a message through the contact form. If visitors log in with Google or another service, add the new domain in that service's settings. If you have an API key that only works on certain websites, add it there too. My guide to [adding a free AI chatbot to your website](/blog/how-to-add-ai-chatbot-to-website-free/) covers what else to check when a website uses a key.

## Common questions

### How long does DNS take to update?

Often it's done within a few hours. Hostinger tells you to allow up to 24 hours for records, and Vercel says a nameserver change can take 24 to 48. The old TTL decides most of it: with 14400, some computers may keep the old address for four hours after your change.

### Do I need Hostinger hosting as well?

No. Vercel hosts the site, so the domain alone is enough. Before you cancel an old hosting plan, make sure your mailboxes don't depend on it, and download a copy of the old website and its database. Keep the domain registration itself active.

### Will my email stop working?

Not if you change only the A record for `@` and the record for `www`. The MX, SPF and DKIM records stay as they were. If mail does stop, compare the list with the file you exported, or restore the earlier version from **DNS history** and start again.

### Is Vercel free for a business website?

The free plan isn't meant for that. [Vercel's terms](https://vercel.com/legal/terms) say the Hobby plan is for "personal or non-commercial use" only. A business needs the Pro plan. [Vercel's documentation](https://vercel.com/docs/plans/hobby) lists a developer seat at $20 per user per month, checked on December 26, 2026. There was also a holiday offer on the [pricing page](https://vercel.com/pricing) that day, so look there for the current price.

### Is it the same for Netlify?

The method is the same and the values are different. You add the domain in Netlify, then create one record for `@` and a CNAME for `www` that points to your `.netlify.app` address. [Netlify's guide](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/) prefers an ALIAS record for the main domain when the DNS provider supports it, with an A record as the fallback. [Hostinger supports ALIAS](https://www.hostinger.com/support/10085192-cname-vs-alias-records-at-hostinger/): add a CNAME with the name `@`, and it's saved as one.

## Do it at a quiet time

Set aside an hour when few customers visit your site. Export the records, add the domain in Vercel, change the two lines, and test the website and the email. Keep the exported file for a few weeks in case something small turns up later.

If you'd like someone to check your records before you press delete, or you need a small business site set up from the start, that's part of [my services](/services/). [Send me your domain name](/contact/) and tell me where your email is hosted. Please don't send passwords.
