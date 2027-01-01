---
title: "n8n vs Make vs Zapier vs Power Automate: Which to Pick"
description: "Four automation tools compared on price, ease, AI features and limits, with a clear pick for each kind of small business."
date: "2027-01-01"
category: "Automation"
---

All four of these tools do the same basic job. Something happens in one app, and they carry the information to another. The difference shows up later, when the bill arrives, when a run fails at night, or when you want to move and find that your workflows won't come with you.

This comparison of n8n vs Make vs Zapier vs Power Automate looks at those later moments as well as the first day. Two things to know before you trust it. I offer n8n workflow work as a service, so read my preference for it with that in mind. And this is a comparison from each company's own pricing and help pages, not a speed test.

Prices and limits were checked on January 1, 2027. Some of the pages I read that day were copies saved between October and December 2026. Numbers in this field change often, so open the linked page before you pay. The businesses and numbers in the examples are invented.

**In this article**

1. [The short answer](#the-short-answer)
2. [n8n vs Make vs Zapier: how each one charges](#n8n-vs-make-vs-zapier-how-each-one-charges)
3. [Ease of use](#ease-of-use)
4. [Apps and connections](#apps-and-connections)
5. [AI features](#ai-features)
6. [Control and privacy](#control-and-privacy)
7. [When things fail](#when-things-fail)
8. [Which one to choose](#which-one-to-choose)
9. [Moving from one to another](#moving-from-one-to-another)
10. [Common questions](#common-questions)

## The short answer

![n8n vs Make vs Zapier vs Power Automate in one table: what you pay for, the free option and who each tool suits](/images/blog/n8n-vs-make-vs-zapier-01.webp)

### Best for beginners

Zapier. It lists the most apps, you don't have to think about servers, and the basic pattern is easy to follow: when this happens, do that. You pay for that comfort once the number of actions grows.

### Best on a small budget

Make, if you want someone else to run it. The free plan has 1,000 credits a month, and the first paid plan starts at $9 a month for 10,000.

n8n, if you can look after your own copy. The Community edition has no license fee, so your cost is the computer it runs on and your time. I explain the whole setup in my guide to [self-hosting n8n for free](/blog/self-host-n8n-free/).

### Best for Microsoft offices

Power Automate. Many Microsoft 365 licenses already let people build flows with standard connectors, so check what you have before you buy another tool.

## n8n vs Make vs Zapier: how each one charges

### Tasks, operations and executions

Every tool has its own word for what it counts, and the words aren't equal.

- **Zapier counts tasks.** A task is [an action that works](https://zapier.com/pricing). Triggers, failed actions, filters and formatting steps don't count.
- **Make counts credits.** These were called operations until 2025. Most modules [use one credit each time they run](https://help.make.com/how-features-use-credits), and that includes the trigger. Filters and routers are free.
- **n8n counts executions.** One execution is [a single run of the whole workflow](https://n8n.io/pricing/), however many steps it has. Test runs you start by hand [don't count](https://docs.n8n.io/build/understand-workflows/understand-executions).
- **Power Automate sells licenses per user.** It also [counts every trigger and action](https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations) as a request, but only against a daily limit.

Here are the published starting prices.

| Tool | Plan | Price per month | What's included |
|---|---|---|---|
| Zapier | Free | $0 | 100 tasks, two-step Zaps only |
| Zapier | Professional | $19.99, billed yearly | 750 tasks |
| Zapier | Team | $69, billed yearly | 2,000 tasks, 25 users |
| Make | Free | $0 | 1,000 credits |
| Make | Core | $9 | 10,000 credits |
| Make | Pro | $16 | 10,000 credits, more features |
| n8n | Community, self-hosted | No license fee | Your own server sets the limit |
| n8n Cloud | Starter | €20, billed yearly | 2,500 executions |
| n8n Cloud | Pro | €50, billed yearly | 10,000 executions |
| Power Automate | Free or Microsoft 365 | $0 extra | Standard connectors, 6,000 requests a day |
| Power Automate | Premium | $15 per user, paid yearly | Standard, premium and custom connectors |

The Make prices come from [Make's own comparison page](https://www.make.com/compare/make-vs-zapier), which doesn't say whether they are the monthly or the yearly rate. Check the switch on [its pricing page](https://www.make.com/pricing). n8n showed me euros, and you may see another currency. Microsoft says its [listed prices](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing) may differ from what you're charged.

### The same workflow priced four ways

Take a common job. A customer fills in your website form. The tool adds a row to a sheet, emails you, and sends the customer a reply. That's one trigger and three actions.

![One form enquiry counted as 3 Zapier tasks, 4 Make credits, 1 n8n execution and 4 Power Automate requests](/images/blog/n8n-vs-make-vs-zapier-02.webp)

With 200 enquiries a month:

- **Zapier:** 600 tasks, so the Professional plan at $19.99. The free plan is ruled out twice, by the 100 tasks and by the two-step limit.
- **Make:** 800 credits, which fits the free plan. This assumes an instant trigger, where the form calls Make.
- **n8n Cloud:** 200 executions. That's a small part of the 2,500 in the €20 plan, but there is no smaller plan.
- **Power Automate:** 800 requests in the whole month, far below the daily limit. It costs nothing extra if every app involved has a standard connector, and $15 a user if one of them is premium.

Now the business grows to 1,000 enquiries. Zapier needs 3,000 tasks, which is more than the starting size of either the Professional or the Team plan. Make needs 4,000 credits, so Core covers it. n8n uses 1,000 executions, still on the smallest plan.

Steps matter as much as volume. Add five more actions to the same workflow and run it 1,000 times. Zapier goes from 3,000 tasks to 8,000, and Make from 4,000 credits to 9,000. n8n stays at 1,000 executions.

To do this for your own job, write down runs per month and actions per run:

```text
Zapier tasks          = runs x actions
Make credits          = runs x (actions + 1)
n8n executions        = runs
Power Automate        = runs x (actions + 1), checked per day
```

These formulas are for simple workflows that handle one item at a time. If a run reads a list and does something for each row, count the actions for every row in Zapier, Make and Power Automate.

### Costs people miss

**Checking for nothing.** A Make trigger that looks for new data on a schedule uses a credit for every look, even when it finds nothing. Make's default schedule is [every 15 minutes](https://help.make.com/schedule-a-scenario).

![A Make trigger that checks every 15 minutes uses 2,880 credits in 30 days even with no new data](/images/blog/n8n-vs-make-vs-zapier-03.webp)

Use an instant trigger where the app offers one, or check less often. Once an hour is 720 credits in 30 days. Zapier doesn't charge for these checks, and n8n counts one only when it finds something new.

**Going over the limit.** Zapier bills extra tasks at a higher rate if you turn on pay-per-task billing. Make's extra credits cost [25% more](https://help.make.com/adjustments-to-plans-and-pricing) than the ones in your plan.

**AI steps.** In Zapier, one AI by Zapier step uses [1, 3 or 5 tasks](https://zapier.com/blog/zapier-pricing/), depending on the model. In Make, its built-in AI uses extra credits based on the length of the text.

**Your own time.** A free n8n copy needs updates and backups. If an hour of yours each month is worth more than €20, the cloud plan is the cheaper one.

## Ease of use

### First workflow in each

The building blocks are close to identical. Mostly the names change.

| | Zapier | Make | n8n | Power Automate |
|---|---|---|---|---|
| A workflow is called | Zap | Scenario | Workflow | Flow |
| A step is called | Step | Module | Node | Action |
| You build it as | A list, top to bottom | A map of circles | A map of boxes | A list, top to bottom |
| Make it live with | Publish | Scheduling switch | Publish | Save |

Zapier asks you to choose an app, an event and an account, one step after another. There is now a second kind, called [Next Gen Zaps](https://docs.zapier.com/zaps/zap-limitations), which you describe to an AI in words. Zapier calls them an open beta that may change or be discontinued. For work that matters, I'd stay with the classic editor for now.

Make shows data moving through the modules, which helps once a workflow splits into branches. Expect to spend an evening learning how it handles several items at once.

n8n shows the data going in and out of each node, and it helps to be comfortable with field names and short expressions such as `{{ $json.Email }}`. My article on [n8n workflows for small business](/blog/n8n-workflows-small-business/) explains those with ten examples.

Power Automate feels familiar if you live in Outlook, Excel and Teams. Be careful with older tutorials, though. Microsoft [retired Copilot in the cloud flow designer](https://learn.microsoft.com/en-us/power-automate/create-cloud-flow-from-description) on November 30, 2026, so videos that show you chatting with it to build a flow no longer match. You can still build by hand or start from a template.

### Finding help

Each one has free official documentation and a public forum. Make also has a course site, Make Academy, and Microsoft has training modules on Microsoft Learn.

Before you choose, do a ten-minute test. Take the two apps you care about most and search for both names plus the tool's name. If you find a recent answer to the kind of problem you'd have, that's worth more than a long list of features. Look at the dates too, since the menus change.

## Apps and connections

### Built-in apps

Zapier says it connects to [more than 10,000 apps](https://zapier.com/blog/n8n-vs-zapier/). Make gives two figures on one page, over 3,000 and 3,500+. n8n's site says 1,000+. Microsoft publishes a [list of its connectors](https://learn.microsoft.com/en-us/connectors/connector-reference/connector-reference-powerautomate-connectors) instead of a headline number.

These are the companies' own counts, and the total doesn't help you much. You need five or six apps. Check three things for each:

1. Is the app there?
2. Does it have the exact trigger you need, such as "invoice paid" and not only "invoice created"?
3. Is it included in the plan you'd buy?

The third one catches people. In Power Automate, each connector is standard or premium. Gmail and Google Sheets are standard, while SQL Server is premium. There's a second catch with Gmail: a personal `@gmail.com` account can only be [combined with a short approved list of services](https://learn.microsoft.com/en-us/connectors/gmail/) in one flow. Google Workspace accounts don't have that limit.

### Connecting anything else

If an app isn't listed but has an API (a documented way for other programs to talk to it), you can often connect it yourself.

- **n8n:** the HTTP Request node, in every edition, including the free one.
- **Make:** the HTTP modules, which Make says are [on all plans](https://www.make.com/compare/make-vs-n8n). Its Code app needs a paid plan.
- **Zapier:** webhooks, which are listed with the Professional plan.
- **Power Automate:** a custom connector, which needs a Premium license.

If your whole job lives inside Google's apps, you may not need any of these four. A short script can [send emails from a Google Sheet](/blog/google-apps-script-send-email/) without another subscription.

## AI features

### AI steps

An AI step reads or writes text in the middle of a workflow. It can sort a message as sales or support, pull the total out of an invoice, or draft a reply for you to check.

Zapier has AI by Zapier built in, so you don't need an account with an AI company. Make has its own AI provider on every plan, and on paid plans you can [connect your own OpenAI or Anthropic key](https://help.make.com/adjustments-to-plans-and-pricing) and pay that company directly.

With n8n you normally connect your own account with an AI provider. The bill for the model is separate, and you choose how much to spend.

Microsoft is the confusing one this winter. The AI Builder credits that came with some licenses [reached their end on November 1, 2026](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits). Existing customers keep theirs until the contract or add-on ends. Everyone else needs Copilot Credits for AI steps, so ask your license seller for a price first.

### Building agents

An agent gets a goal and a set of tools, and decides for itself which one to use next. That suits messy jobs, such as answering varied customer questions. It's a poor choice for anything that should happen the same way every time.

- **Zapier Agents** are [counted in activities](https://help.zapier.com/hc/en-us/articles/26559132765325-How-is-Zapier-Agents-usage-measured), apart from tasks. The free plan has 400 a month and the Pro plan 1,500.
- **Make AI Agents** use credits for each operation, plus more for the text they read and write if you use Make's own AI.
- **n8n** has an AI Agent node. You can require a person to [approve a tool before it runs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/tools-agent), for example before an email goes to a customer.
- **Microsoft** handles agents in Copilot Studio, a separate product with its own credits.

Whichever you use, keep a person's approval in front of anything that sends money, deletes records or writes to customers.

## Control and privacy

### Where your data goes

Your customers' names, emails and orders pass through the tool, and a copy usually stays in its run history for a while.

| Tool | Where the company says data is kept |
|---|---|
| Zapier | [Amazon servers in the United States](https://zapier.com/legal/data-privacy), with no EU-only option |
| Make | [US or EU](https://help.make.com/organizations). You choose when you create the organization, and it can't be changed |
| n8n Cloud | The European Union, in Frankfurt, Germany |
| n8n self-hosted | Wherever you run it |
| Power Automate | The [region of your company's environment](https://learn.microsoft.com/en-us/power-automate/regions-overview) |

The Make choice is easy to click past on the first day. If your customers are in Europe, decide before you build anything.

If you handle health, legal or payment records, ask whoever advises you on privacy rules before you connect those apps. A table like this can't answer that question. You can also send less. Most workflows need a name and an email address, not the whole record.

### Hosting it yourself

Only n8n gives you a full copy to run on your own computer or server. Make says it is cloud only, with a small agent for reaching local networks on its Enterprise plan. Zapier runs everything for you. Power Automate is a cloud service too, though it has a gateway for reaching files and databases inside an office.

Hosting n8n yourself means the data goes only to the apps you connect. It also makes you responsible for updates, backups and security. An old, unpatched copy on the internet is worse for your customers than a well-run cloud service.

One license rule matters here. You can use the free edition for your own business, but you can't sell access to it so that customers build their own workflows. The self-hosting guide covers [what is free and what isn't](/blog/self-host-n8n-free/#what-is-free-and-what-isn-t).

## When things fail

Logins expire, a column gets renamed, an app is down for an hour. Every tool will fail at some point, so see how you'd hear about it.

![Table of who finds out when a Zapier, Make, n8n or Power Automate run fails, and what to watch for](/images/blog/n8n-vs-make-vs-zapier-04.webp)

### Error alerts

**Zapier** emails you. If autoreplay is on, though, the email is sent [only after the last attempt fails](https://help.zapier.com/hc/en-us/articles/19220226086797-What-is-replay). In Zapier's own example, a step that first fails at 1:00 PM makes its last try at 11:35 PM. Don't rely on that email for something urgent.

**Make** emails you about errors [by default](https://help.make.com/manage-your-email-preferences). It also switches a scenario off after three failed runs in a row, or [after the first error](https://help.make.com/Overview-of-error-handling) if it starts from an instant trigger. That can stop a bad run from repeating, but it also means new orders are no longer processed until you turn it on again.

**n8n** needs a small setup. Create a workflow that starts with the **Error Trigger** node and sends you a message, then choose it under **Options > Settings > Error workflow** in [each workflow you want watched](https://docs.n8n.io/build/flow-logic/handle-errors-gracefully). One is enough for all of them. These error runs don't count toward your quota.

**Power Automate** sends the flow's owner [an email with repair tips](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures). Make sure the owner is someone who reads it.

### Retrying a failed run

- **Zapier:** autoreplay tries a failed step up to five times, on paid plans. On the free plan you can replay an error by hand.
- **Make:** add a [Retry error handler](https://help.make.com/retry-error-handler) to the module. You must also allow incomplete executions in the scenario settings.
- **n8n:** turn on **Retry On Fail** in the node's settings. Later, you can open the failed execution and choose [**Retry execution**](https://docs.n8n.io/workflows/executions/all-executions/), with either the original or the corrected workflow.
- **Power Automate:** set a retry policy on the action, or open the failed run and choose **Resubmit**.

Before you retry by hand, check what had already happened. If the email went out and only the sheet failed, running everything again sends the customer a second email.

## Which one to choose

![Five questions in order that lead to self-hosted n8n, Power Automate, Zapier, Make or n8n](/images/blog/n8n-vs-make-vs-zapier-05.webp)

### One-person business

You have a form, a calendar, a sheet and an inbox, and nobody else to fix things.

Start with Make's free plan if you don't mind a slightly harder first evening. Choose Zapier if the app you need is only there, or if you have one or two short jobs and want them finished today. The free plan allows a trigger and one action, which covers "new form entry, add a row".

Skip self-hosting at this stage, unless you enjoy it. The day your server has a problem will be a day you have client work.

### Shop or restaurant

Here the count climbs fast. Say a shop takes 60 orders a day, and each one updates stock, adds a row and messages the kitchen or the packer. That's 1,800 orders and 5,400 actions in 30 days.

| Tool | Count for 30 days |
|---|---|
| Zapier | 5,400 tasks |
| Make, instant trigger | 7,200 credits |
| n8n | 1,800 executions |

Make's Core plan and n8n's Starter plan both cover that at their first size. I'd choose n8n if more steps are coming, because extra steps don't raise the count. Choose Make if nobody wants to touch expressions.

First make sure the shop's ordering or till system can send data out at all. If it only exports a file once a day, you're automating a file, which is a different and simpler job. That might be a [sheet that fills itself through n8n](/blog/n8n-google-sheets-integration/).

### Office on Microsoft 365

Use Power Automate first. Approval requests, files saved from Outlook to SharePoint, and reminders in Teams are everyday uses for it, and the people in your office already have accounts.

Look up each app outside Microsoft before you plan around it. If one needs a premium connector, every user who needs that license adds $15 a month. At that point, compare the total with one n8n or Make subscription.

There's also a change coming. From April 2027, Microsoft plans to start counting the daily request limit [per user instead of per flow](https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations). If one person owns all the busy flows, those flows will share that person's limit.

### Agency

An agency builds for other people, so handover matters most.

n8n Cloud and Make both work well, with one rule: each client has their own account, in their own name, with their own logins. You get invited in. When the contract ends, you leave and nothing breaks.

If you run many similar workflows, n8n's count per run keeps the cost easy to predict. Running client workflows on your own free n8n copy is allowed as long as the clients have no access to it. Then you carry the responsibility for everyone's data, so price that in.

## Moving from one to another

### What can't be exported

There is no button that turns a Zap into a Make scenario or an n8n workflow. Each tool saves in its own format.

| Tool | What you can export | What to know |
|---|---|---|
| Zapier | [Classic Zaps as a JSON file](https://help.zapier.com/hc/en-us/articles/8496308481933-Import-and-export-Classic-Zaps-in-your-Team-or-Enterprise-account), on Team and Enterprise | Next Gen Zaps can't be exported |
| Make | [A blueprint file](https://help.make.com/blueprints) for each scenario | Your app connections aren't in it |
| n8n | [A JSON file](https://docs.n8n.io/build/manage-workflows/export-and-import) for each workflow | It has the names of your logins, not the logins |
| Power Automate | [A .zip package](https://learn.microsoft.com/en-us/power-automate/export-import-flow-non-solution), or a solution | Only the owner or a co-owner can export |

These files are good backups, and they help you move between two accounts of the same tool. For a different tool, you rebuild.

Rebuilding is easier if you write the workflow down in plain words first. For each one, note the trigger, every step in order, the fields that go across, the filters, and what happens when something is missing. An hour of this also tends to show you two or three workflows that nobody needs any more.

### Running both for a week

Don't switch the old one off on the day the new one starts.

1. Build the new workflow and point it at a copy of your sheet and your own email address.
2. Let both run on the same real events for a week. The old one does the work, and the new one only writes to the copy.
3. Compare the two sheets. The number of rows should match, and so should the details in them.
4. Point the new workflow at the real sheet and real customers, and turn the old one off in the same few minutes. If both are live, customers get everything twice.
5. Keep the old workflow, switched off, for a month. Then cancel the plan.

Check the renewal date before you start. If you paid for a year, the old plan may run for months anyway, so there's no reason to rush.

## Common questions

### Is n8n cheaper than Zapier?

Usually, once a workflow has several steps or runs often, because n8n counts the run and Zapier counts each action. For one small job the answer can turn around: Zapier's free plan costs nothing, while n8n Cloud starts at €20 a month. Your own copy of n8n has no license fee, but you look after it.

### Can I use n8n without coding?

Yes, for most everyday workflows. You pick apps and fields from menus and use short expressions for the rest. You'll get stuck sooner than in Zapier if field names and data formats are new to you.

### Is Make better than Zapier?

Make gives you more runs for the money and is stronger when a workflow branches. Zapier has more apps and is quicker to learn. If your apps are in both, try the same small workflow in each free plan and keep the one you understood.

### Which has the best free plan?

For a hosted tool, Make, with 1,000 credits a month against Zapier's 100 tasks. n8n Cloud has a free trial of 1,000 executions but no lasting free plan. If you can run your own copy, the n8n Community edition allows the most. In a Microsoft office, Power Automate may already be paid for.

## Try one real job first

Choose the job that wastes the most of your time each week. Count its runs and actions with the formulas above, rule out the tools that don't have your apps, and build that one job on a free plan or a trial. A week of real use will tell you more than another comparison.

If you'd like help choosing, or want the workflows built and handed over in your own account, see my [AI and n8n workflow automation service](/services/). You can also [send me a message](/contact/) with your apps and the job you want to automate.
