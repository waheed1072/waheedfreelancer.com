---
title: "Claude in Excel vs Copilot in Excel: Which Should You Use?"
description: "Claude and Copilot compared for five common Excel jobs, with setup, plans, privacy and a clear pick for each type of user."
date: "2026-12-28"
category: "AI Tools"
---

Both tools sit in a panel beside your sheet, both read the open workbook, and both can change it. So choosing between Claude in Excel vs Copilot in Excel comes down to duller things: which Excel you have, where your files are saved, what you already pay for, and what your employer allows.

This comparison comes from the official pages of Anthropic and Microsoft, checked on December 28, 2026. I haven't scored the two tools against each other, and I say below where the documents can't settle a question. For that part there's a [free practice workbook](/downloads/claude-in-excel-vs-copilot.xlsx) with five prompts, so you can run the same test on both and compare the results with answers that are already worked out.

**In this article**

1. [The short answer](#the-short-answer)
2. [What each one is](#what-each-one-is)
3. [Plans and Excel versions](#plans-and-excel-versions)
4. [How this comparison was made](#how-this-comparison-was-made)
5. [Claude in Excel vs Copilot in Excel: five common jobs](#claude-in-excel-vs-copilot-in-excel-five-common-jobs)
6. [What to check in either one](#what-to-check-in-either-one)
7. [Privacy and company data](#privacy-and-company-data)
8. [Which one to pay for](#which-one-to-pay-for)
9. [Common questions](#common-questions)

## The short answer

![Claude in Excel vs Copilot in Excel compared on type, cost, Excel version, file location, undo and macros](/images/blog/claude-in-excel-vs-copilot-01.webp)

### Pick Claude if

- You already pay for a Claude plan. The add-in is included in every paid one.
- You want to keep files on your own disk. Anthropic's page doesn't ask for OneDrive.
- You often need to trace where a number came from. The documentation says answers about a workbook come with references to the cells.

### Pick Copilot if

- You already have a Microsoft 365 plan that includes it, and your files are in OneDrive or SharePoint.
- You want a plan to approve before anything changes, or a list of edits you can undo one at a time.
- Your company has approved Microsoft's tools and nothing else.
- You work on a phone or an iPad. Anthropic says its add-in doesn't run on the iPad or Android versions of Excel.

One detail surprises people: Copilot can run on Claude. Microsoft says [Copilot in Excel supports Claude models from Anthropic and GPT models from OpenAI](https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel). Choosing between them yourself needs Microsoft 365 Premium or a commercial Copilot subscription, and in a company the admin must allow Anthropic first. For some readers, then, this isn't a choice of AI model at all. It's a choice of the tool wrapped around it.

### Skip both if

- You have Excel 2016, 2019 or 2021 and don't plan to change.
- The file holds data you aren't allowed to send to an outside service.
- The job is the same every month. A saved Power Query step or a macro does it the same way each time, and AI may not. I compare those two in [Power Query vs VBA](/blog/power-query-vs-vba/).
- You need one formula now and then. A normal chat will do, and I explain how in my guide to [using ChatGPT for Excel](/blog/how-to-use-chatgpt-for-excel/).

## What each one is

### Claude as an add-in

Claude for Excel is an add-in made by Anthropic. The store lists it under the name Claude for Microsoft 365, because the same product also covers Word, PowerPoint and Outlook.

There's no separate setup file to download. To install it for yourself:

1. Open the [Claude for Microsoft 365 page](https://claude.com/claude-for-excel) and follow its install link to Microsoft's marketplace.
2. Select **Get it now**.
3. Open Excel and activate the add-in from **Home > Add-ins** on Windows or **Tools > Add-ins** on a Mac.
4. Sign in with your Claude account.

On a work computer your admin may have blocked the store. In that case the admin has to deploy it for you.

[Anthropic's documentation](https://claude.com/docs/office-agents/excel) says it can answer questions about a workbook, change assumptions while keeping the formulas linked, find the cause of errors, build models and fill in templates. It can also sort, filter, edit pivot tables, and add conditional formatting and dropdown lists.

### Copilot inside Microsoft 365

You don't install Copilot in Excel. If your subscription includes it, you open it with the Copilot icon in the lower-right corner of the Excel window. If the icon isn't there, look at your plan and your Excel version first.

It has [three modes](https://support.microsoft.com/en-us/excel/copilot/get-started-with-copilot-in-excel) on Windows, Mac and the web:

| Mode | What it does |
|---|---|
| Edit (the default) | Changes the workbook directly |
| Plan | Shows a plan first and waits for you to confirm it |
| Chat only | Answers questions without changing the workbook |

Edit being the default matters. If you type a question to see what happens, you may get a change instead of an answer. Switch to chat only while you're getting to know it.

## Plans and Excel versions

All prices here are US prices, checked on December 28, 2026. They differ by country and they change, so follow the links before you pay.

### Which plans include Claude

[Anthropic's pricing page](https://claude.com/pricing) shows Claude for Microsoft 365 in Pro, Max, Ultra, Team and Enterprise. The free plan doesn't have it.

| Plan | Listed price |
|---|---|
| Pro | $20 a month, or $200 for a year |
| Max | $100 a month |
| Team, standard seat | $25 a month, or $20 a month billed yearly |

What you do in Excel counts toward the same usage limits as your other Claude work. If you use Claude all day for writing, you'll have less left for spreadsheets. You also need Excel itself, which isn't part of a Claude plan.

### Which plans include Copilot

For home users, [Microsoft's plans page](https://www.microsoft.com/en-us/microsoft-365-copilot/personal) lists these, and each price includes the Office apps:

| Plan | Listed price | Good to know |
|---|---|---|
| Microsoft 365 Personal | $9.99 a month, or $99.99 a year | One person |
| Microsoft 365 Family | $12.99 a month, or $129.99 a year | Only the owner of the subscription gets the AI features |
| Microsoft 365 Premium | $19.99 a month, or $199.99 a year | Higher limits, and the choice of model |

Microsoft says usage limits apply but gives no figures on that page. The page also isn't clear about the desktop app. It lists desktop apps with Copilot under Personal, and in the same section it marks Excel as "web and mobile only". If you need Copilot in desktop Excel, pay for one month and try it before you buy a year.

For a business, [Microsoft's business page](https://www.microsoft.com/en-us/copilot/pricing/business) lists Microsoft 365 Copilot Business at $21 per user a month on a yearly plan, reduced to $18 for the first year if you buy by December 31, 2026. That's an add-on to a Microsoft 365 business subscription, so count both.

### Older versions of Excel

| Your Excel | Claude | Copilot |
|---|---|---|
| Microsoft 365, Windows | Yes, build 16.0.13127.20296 or later | Yes, with a plan that includes it |
| Microsoft 365, Mac | Yes, version 16.46 or later | Yes, with a plan that includes it |
| Excel on the web | Yes | Yes, with a plan that includes it |
| Excel 2021 or 2024, bought once | Not listed as supported on Windows | Every license Microsoft lists is a subscription |
| Excel 2016 or 2019 | No | Every license Microsoft lists is a subscription |
| iPad | No | Chat and plan modes; edit mode is being added |
| Android | No | Chat only |

To see what you have, open **File > Account** on Windows or **Excel > About Excel** on a Mac.

File location is the other thing to settle. Microsoft's [subscription FAQ](https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-microsoft-365-subscriptions-bda0d6e8-346d-41ce-ab1e-f6af6229c462) says Copilot in Excel needs AutoSave, so the file has to be in OneDrive. Its [tips page](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-tips) says Copilot works with AutoSave on or off. The two pages disagree. If Copilot won't work on a file saved on your computer, save a copy to OneDrive before you try anything else.

## How this comparison was made

### What the official documents say

The facts about plans, versions, features and privacy come from the two companies' own pages, and I've linked the page next to each one. That's good evidence for what a tool supports. It's weak evidence for how well it works, because each company wrote its own page.

### What only your own test can show

No document can tell you which one understands *your* workbook better, how fast it is on your computer, or how soon you'll reach a usage limit. Answers also differ from one attempt to the next, so a single good result doesn't prove much.

A fair test needs four things:

1. The same file. Make one copy for each tool, so neither one sees the other's changes.
2. The same prompt, pasted without changes.
3. An expected answer, worked out before you start.
4. A note of how long it took you to check and fix the result. That time is part of the cost.

### Five prompts to try

These go with the practice workbook. All names and amounts in it are invented. The expected answers are in this article and not in the file, because a tool that reads the file would read them too.

```
1. In Orders K2, write one formula for the total Amount of East orders dated in
   November 2026. Leave out Cancelled orders. An empty status counts as an open
   order, so include it. Don't change any other cell.

2. On a new sheet called Clean, make a clean copy of Contacts. Fix spaces and
   capital letters, put emails in lower case, turn text dates into real dates,
   and remove rows that repeat the same email. List every change and anything
   you weren't sure about.

3. On a new sheet called Report, show total Amount by Region and by month, with
   totals. Leave out Cancelled orders. Use formulas that point to Orders.

4. Check the Budget sheet for mistakes. List each one with its cell, the reason
   and the correct formula. Don't change anything yet.

5. Explain how Budget H9 is calculated, step by step, back to the Inputs sheet.
   Don't change anything.
```

## Claude in Excel vs Copilot in Excel: five common jobs

### Writing a formula

Both can do this. Microsoft documents [formulas for a column, a row or a single cell](https://support.microsoft.com/en-us/excel/copilot/data-insights-with-copilot-in-excel), including lookups to another sheet. Anthropic says Claude edits cells and formulas in the workbook. For everyday formulas I wouldn't choose a tool on this point.

The answer to prompt 1 is **920.00**, and one correct formula is:

```
=SUMIFS(G2:G15,C2:C15,"East",H2:H15,"<>Cancelled",B2:B15,">="&DATE(2026,11,1),B2:B15,"<"&DATE(2026,12,1))
```

If you get 1,100.00, the cancelled order was included. If you get 450.00, only the paid order was counted, and the open order and the one with no status were dropped. My [SUMIFS guide](/blog/sumifs-countifs-averageifs-excel/) explains how these conditions work.

### Cleaning a messy list

Copilot has the clearer documentation here. Microsoft describes a built-in [clean-data skill](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-built-in-skills) that finds extra spaces, mixed formats, duplicates and wrong data types, then proposes fixes. It's still being rolled out, so you may not have it yet. Anthropic's Excel page doesn't describe a cleaning feature by name, so test Claude on this one.

![Messy contact list with two repeated emails, a text date that could mean March 4 or April 3, and two different people called Paul Kent](/images/blog/claude-in-excel-vs-copilot-02.webp)

A good result for prompt 2 has 8 rows, down from 10. Look for these:

- Anna Reed and Ivy Chen each appear once.
- Both Paul Kents are still there. They have different emails, so they may be two people.
- Omar Diaz is kept, with a note that his email is missing.
- The tool asks about `03/04/2026`. It could be March 4 or April 3, and nothing in the file says which.

The last one is the best test of the five. A tool that quietly picks a month has made a decision that belongs to you. My [data cleaning checklist](/blog/excel-data-cleaning-checklist/) has the manual version of these steps.

### Building a summary report

Both can do this too. Copilot's documentation mentions PivotTables, charts and summaries. Claude's mentions editing pivot tables and building whole models.

The expected report for prompt 3:

| Region | Oct 2026 | Nov 2026 | Dec 2026 | Total |
|---|---|---|---|---|
| East | 360.00 | 920.00 | 225.00 | 1,505.00 |
| South | 0.00 | 660.00 | 264.00 | 924.00 |
| West | 0.00 | 220.00 | 780.00 | 1,000.00 |
| Total | 360.00 | 1,800.00 | 1,269.00 | 3,429.00 |

Click a number in the result. If the cell holds `920` and not a formula or part of a PivotTable, the report is already out of date the next time an order changes.

### Finding an error in a model

Anthropic lists finding errors and their causes as a main use of Claude, with example prompts for `#REF!` and `#DIV/0!`. Microsoft lists a **check-model** skill that looks for circular references, broken formulas, typed-over numbers and balance errors. On paper that's a draw.

The Budget sheet has two mistakes, and neither one shows an error message.

![Budget table with March total costs of 11,500 outlined because the formula leaves out the utilities row](/images/blog/claude-in-excel-vs-copilot-03.webp)

The first is in D8. The formula is `=SUM(D5:D6)` and should be `=SUM(D5:D7)`. March leaves out utilities of 900, so total profit shows 35,331 when it should be 34,431.

The second is harder to see. April sales in E2 is the typed number 46,305 where there should be a formula, `=D2*(1+Inputs!$B$3)`. Today the number is right, so every total agrees. Change the growth rate in Inputs from 5% to 8% and it falls apart:

![Monthly sales at 5 and 8 percent growth, where the typed April figure stays at 46,305 and drops below March](/images/blog/claude-in-excel-vs-copilot-04.webp)

With both mistakes fixed, total profit at 8% growth is 42,975. With both still in place, the sheet shows 38,572.

Typed numbers inside a model are common, and they're also what's left when a workbook gets lost and only a PDF survives. I once rebuilt a [three-year forecast from a 12-page PDF](/projects/3-year-financial-forecast-rebuilt-from-pdf-into-excel-with-formulas/) and put 1,673 formulas back. The check that mattered was comparing every yearly total with the original, and it's the same check to use on AI work.

### Explaining a workbook

Anthropic promises answers with references to the cells, across several sheets. Copilot can explain a formula if you select the cell or name it.

For prompt 5, a full answer says that H9 adds the monthly profits in B9 to G9. Each month's profit is gross profit less total costs, and those come from the six numbers on Inputs. A very good answer also mentions that March's costs leave out utilities and that April's sales don't come from Inputs at all. If the explanation says everything is linked to Inputs, the tool described what the sheet should do and not what it does.

![Five Excel jobs with the expected result of each prompt, ready to compare Claude and Copilot](/images/blog/claude-in-excel-vs-copilot-05.webp)

## What to check in either one

Both companies tell you to review the results. Microsoft's FAQ advises against relying on Copilot for finance, legal or medical decisions. Anthropic's page says Claude isn't recommended for final client work without human review, or for audit-critical calculations that nobody has verified.

### Wrong ranges

A range that stops one row early gives a believable number and no warning, as D8 shows. After any AI edit:

1. Click the cell and press `F2`. Excel puts colored boxes around the cells the formula uses.
2. Look at the first and last row of each box.
3. Click one formula in the middle of the column and one at the end, and check that they follow the same pattern.
4. Add a test row at the bottom of the data and see whether the total moves. Then delete it.

`Ctrl+backtick` (the key above Tab on most US keyboards) shows every formula on the sheet at once. A typed number in a row of formulas is easy to spot that way. If the references themselves look strange, read about [relative and absolute references](/blog/excel-cell-references-relative-absolute-mixed/).

### Undoing a change

Copilot is better documented here. [After a request you can open **Review edits**](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-review-undo), see a list of what changed, undo one item or choose **Undo all**. There are limits. The feature is still being rolled out, some items can't be undone, and the undo options can disappear once you change the workbook further. In edit mode there's no approval step, so people sharing the file see changes at once.

Anthropic says Claude warns you before it overwrites existing data. Its Excel page doesn't describe an undo feature, so don't assume there is one.

With either tool, the safe habit is to save a copy first and let the AI work in the copy. A second file takes ten seconds and doesn't depend on any feature.

## Privacy and company data

Either way, parts of your workbook leave your computer. What happens next depends on the plan.

| | Claude | Copilot |
|---|---|---|
| Personal plans, model training | Used only if you allow it with the [Model Improvement setting](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training), or in special cases such as safety reviews | [Not used to train foundation models](https://support.microsoft.com/en-us/privacy/copilot-in-microsoft-365-apps-for-home-your-data-and-privacy) |
| Business plans, model training | [Not used by default](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training); feedback you send may be | [Not used to train foundation models](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy) |
| Storage | Deleted from Anthropic's systems within 30 days, with listed exceptions. Chat history also stays in the browser storage on your computer | Prompts and answers are stored; on business plans, with your organization's other Microsoft 365 content |

If you use Claude on a personal plan, open its privacy settings and look at Model Improvement before you open a work file.

Anthropic also warns about files from strangers. A downloaded template or a supplier's spreadsheet can contain hidden instructions written for the AI, telling it to send data out or change records. Its advice is to use the add-in only with files you trust. I'd apply that rule to Copilot as well.

### Questions to ask your IT team

- Are we allowed to use this tool with company files, and is that written down?
- Which account do I sign in with, personal or work?
- Which AI companies process the data? In Copilot this can include Anthropic.
- How long are chats kept, and who can read them? Anthropic says Claude for Excel doesn't follow an organization's custom retention settings and that its activity isn't in the Enterprise audit logs.
- Does it respect our sensitivity labels?

### Files to keep out of both

Without clear permission, keep out payroll, bank details, ID numbers, health records, and anything a client sent you in confidence. If you want help with the structure of such a file, make a copy with the same columns and ten invented rows. The formulas you get back will work on the real one.

## Which one to pay for

I'm not a financial adviser and this isn't a verdict on quality. It's about which one costs you the least trouble.

### Office worker

Start with Copilot if your company already gives it to you. It's approved, it's there, and your files are probably in OneDrive or SharePoint. If you don't have it, ask IT before you pay for anything yourself, because a tool you can't use on work files won't help you at work.

### Accountant or analyst

This is the group with a real reason to test both. The jobs that matter are tracing numbers and finding errors, and each company claims to be good at them. Pay for one month of each, run prompts 4 and 5, then run them again on one of your own files with the private details removed. Keep the one whose mistakes you catch faster.

If you're at a firm that must keep audit logs, settle the logging question above before you compare anything else.

### Business owner

Look at what you already pay.

- Microsoft 365 with Copilot included: use that for a month before adding anything.
- A paid Claude plan and Excel for Microsoft 365: install the add-in, since it costs nothing extra.
- Neither: a Microsoft 365 plan gives you Excel and Copilot together. Claude Pro is a second bill on top of Excel, so it needs to earn its place through other work too, such as writing or research.

Cost per user is where small teams get caught. Five people with an AI seat they open twice a month is an expense, not a saving. Buy one seat and see who asks for it.

## Common questions

### Is Claude in Excel free?

No. Anthropic lists it for paid plans only, starting with Pro at $20 a month (checked on December 28, 2026). You can still ask for a formula in the free Claude chat and paste it into Excel yourself. I explain that method in [how to use AI in Excel for free](/blog/how-to-use-ai-in-excel-for-free/).

### Can I use both together?

Neither company's page says you can't. Claude is an add-in and Copilot is part of Excel, so they're separate. Don't let both edit the same file at once. Give each its own copy, or use one to do the work and the other to check it. You'd be paying for both, so make that a one-month test.

### Do they work in Excel 2021?

Don't plan on it. For Windows, Anthropic lists Excel with a Microsoft 365 subscription, and Microsoft's list of licenses for Copilot contains only subscriptions. Excel on the web is the easier way in: Anthropic lists it as supported, and Copilot runs there if your plan includes it.

### Can they write VBA macros?

Claude for Excel doesn't support macros or VBA, according to Anthropic. Microsoft's Copilot in Excel pages that I read don't mention VBA at all, so I can't confirm it either way. Any AI chat can draft a macro as text, which you then test on a copy. My ChatGPT guide has [a macro prompt and a list of risky words to look for](/blog/how-to-use-chatgpt-for-excel/#asking-for-a-vba-macro).

## Test before you subscribe

Download the [practice workbook](/downloads/claude-in-excel-vs-copilot.xlsx), make two copies, and start with prompt 4. It takes a few minutes, and you'll see whether the tool finds the typed number in April or only the easy mistake in March.

If your workbook has grown past the point where a prompt can fix it, that's part of my [Excel automation and VBA services](/services/). [Send me a message](/contact/) with a sample file, private details removed, and tell me what the numbers should be.
