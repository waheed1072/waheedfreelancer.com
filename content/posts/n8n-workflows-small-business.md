---
title: "10 n8n Workflows for Small Business (With Steps)"
description: "Ten n8n workflows a small business can set up, with the trigger, the steps and the mistakes to avoid in each one."
date: "2026-12-25"
category: "Automation"
---

Somebody in your business copies form entries into a sheet, saves invoice PDFs one at a time, and remembers (or forgets) to chase late payments. None of it is hard. It just comes back every day.

This guide covers ten n8n workflows for small business owners who want to hand some of that over. For each one you get the trigger, the steps in order and the thing most likely to go wrong. The node and field names come from n8n's documentation and the current node files, and the short expressions were checked with n8n's own expression library. You still need to test each workflow with your own accounts.

All the names, amounts and invoices in the examples are invented.

**In this article**

1. [What n8n does, in one example](#what-n8n-does-in-one-example)
2. [Workflows for leads and customers](#workflows-for-leads-and-customers)
3. [Workflows for money](#workflows-for-money)
4. [Workflows for admin](#workflows-for-admin)
5. [A workflow for marketing](#a-workflow-for-marketing)
6. [Two add-ons: clean contacts and a weekly backup](#two-add-ons-clean-contacts-and-a-weekly-backup)
7. [Which one to build first](#which-one-to-build-first)
8. [Mistakes that break workflows](#mistakes-that-break-workflows)
9. [What it costs to run](#what-it-costs-to-run)
10. [Common questions](#common-questions)

## What n8n does, in one example

n8n connects the apps you already use and moves information between them. Say a customer fills in your contact form. n8n picks up the entry, adds a row to your Google Sheet and emails you the details. You do nothing.

![Diagram of a simple n8n workflow with a form trigger, a Google Sheets step and a Gmail step](/images/blog/n8n-workflows-small-business-01.webp)

### Triggers, nodes and runs

Three words cover most of it:

- A **trigger** starts the workflow. It can be a form entry, a new email or a time of day.
- A **node** is one step, such as "add a row" or "send an email".
- A **run**, which n8n calls an execution, is the whole workflow going through once.

Nodes pass data along as items. If a sheet node returns 12 rows, the email node after it normally works through all 12, so be careful what you feed it.

You'll also see small pieces of code in double curly brackets. They are called expressions, and they pull a value from an earlier step. `{{ $json.Email }}` means "the Email field of this item".

### What you need before you start

You need n8n itself (the online version or your own copy, see [the costs below](#what-it-costs-to-run)), a login for each app you want to connect, and a tidy sheet with one header row.

Do two things before the first workflow. Set the time zone in the workflow settings, because [n8n uses New York time](https://docs.n8n.io/build/manage-workflows/configure-workflow-settings) if nobody has changed it. And write dates in your sheets as `2026-12-25`. The expressions here expect that format, and it's never confused between countries.

Remember that a workflow only runs by itself after you **publish** it. Later edits stay in draft until you publish again.

![Table of ten n8n workflows showing what starts each one and where the result goes](/images/blog/n8n-workflows-small-business-02.webp)

## Workflows for leads and customers

### Website form to spreadsheet and email

**Trigger:** someone sends your form.

1. Add an **n8n Form Trigger** with fields for name, email, phone and message. If your site already has a form that can send data to a web address, use a **Webhook** node.
2. Add a **Google Sheets** node with the operation **Append Row**. Map each field to a column. Add an Enquiry date column with `{{ $now.toFormat('yyyy-MM-dd') }}` and a Status column with the word New.
3. Add a **Gmail** node that sends you the details.

**Watch out for:** the two addresses. The form has a test URL and a production URL. Only the production one works all the time, and only once the workflow is published. Put that one on your site.

Save the row before you send the email. If the email fails, the lead is still in the sheet.

### WhatsApp reply to a new enquiry

**Trigger:** a customer writes to your business number on the WhatsApp Business Platform. The ordinary WhatsApp app on your phone isn't enough by itself.

1. Add a **WhatsApp Trigger** set to **Messages**.
2. Save the sender and text to a sheet. The sender's number is `{{ $json.messages[0].from }}` and the text is `{{ $json.messages[0].text.body }}`. A photo or voice note has no text, so expect an empty value there.
3. Add a **Remove Duplicates** node set to **Remove Items Processed in Previous Executions**, and Value Is New. In Value to Dedupe On, enter the line below. Each person then gets one automatic reply a day, even if they send six messages.

```text
{{ $('WhatsApp Trigger').item.json.messages[0].from }}-{{ $now.toFormat('yyyy-MM-dd') }}
```

4. Add a **WhatsApp Business Cloud** node that sends a short reply saying when a person will answer.

**Watch out for:** the rules on who you can message and what it costs. A normal reply is allowed for 24 hours after the customer's last message. After that you need an approved template. Meta also changed the charges on October 1, 2026: [its pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) gives each business number 1,000 free service messages a month and charges for the ones above that (checked on December 25, 2026). The n8n trigger has a limit too. You can use only one WhatsApp trigger per Meta app.

If you want the reply to answer questions, you need a list of facts for it to work from. My guide to [adding an AI chatbot to a website](/blog/how-to-add-ai-chatbot-to-website-free/#writing-the-knowledge-file) explains how to write one.

### Follow-up email after three days

**Trigger:** a **Schedule Trigger**, every morning at 9:00.

1. Read the enquiry sheet with **Get Row(s)**, where Status is New. In the options, check that **Return only First Matching Row** is off, or you'll only ever get one customer.
2. Add a **Filter** node. Work out the age of each enquiry with the expression below and keep the rows where it is 3 or more and the Follow-up sent column is empty.

```text
{{ $today.diff(DateTime.fromISO($json['Enquiry date']), 'days').days }}
```

3. Send a two-line email with Gmail.
4. Use **Update Row** to write today's date in Follow-up sent. Match on the email address. After a Gmail node the current item is the sent message, so take the address from the earlier step with `{{ $('Filter').item.json.Email }}`.

![Enquiry sheet with one row that is five days old and has no follow-up date marked for an email](/images/blog/n8n-workflows-small-business-03.webp)

On December 25, an enquiry from December 20 gives 5, so Maria gets an email. Use "3 or more", because a test for exactly 3 would skip her forever if the workflow was off on that one morning.

**Watch out for:** customers who have already replied. The workflow only knows what the sheet says, so someone has to change the Status when a conversation starts. Send the email once, and only to people who contacted you first.

## Workflows for money

### Invoice from inbox to spreadsheet

**Trigger:** a new email with a PDF attached.

1. Add a **Gmail Trigger**. In Search, enter `has:attachment filename:pdf`. Turn off **Simplify** and turn on **Download Attachments**.
2. Add **Extract from File** with **Extract From PDF**. The first attachment is called `attachment_0`, so type that as the input field. If a supplier's emails carry a logo as well, check which attachment is the PDF.
3. Add an **Information Extractor** node with an AI model connected. Ask for supplier, invoice number, invoice date and total, and describe each one in a few words.
4. Add an **If** node. When a field is empty, send yourself the email to check by hand.
5. Save the rest with **Append or Update Row**, matching on a column that joins the supplier and the invoice number.

![Flow diagram of an invoice workflow where a missing field goes to a person and a complete invoice goes to the sheet](/images/blog/n8n-workflows-small-business-04.webp)

**Watch out for:** scanned invoices. A scan is a picture, so there may be no text for step 2 to find. AI can also misread a number and still sound sure. Compare the total with the PDF before anyone pays, and check your AI provider's privacy terms before you send supplier documents through it.

### Reminder for unpaid invoices

**Trigger:** a Schedule Trigger, every weekday morning.

1. Read the invoice sheet, only rows where Paid is No.
2. Work out the days overdue with the same expression as before, using the due date:

```text
{{ $today.diff(DateTime.fromISO($json['Due date']), 'days').days }}
```

3. Keep rows that are 7 to 30 days late with an empty Last reminder column.
4. Email the customer the invoice number, amount and due date.
5. Write today's date in Last reminder.

This is how that rule treats four invoices on December 25, 2026:

| Invoice | Due date | Paid | Days overdue | What happens |
|---|---|---|---|---|
| INV-2031 | 2026-12-11 | No | 14 | Reminder goes out |
| INV-2038 | 2026-12-30 | No | -5 | Nothing, not due yet |
| INV-2033 | 2026-12-10 | Yes | 15 | Nothing, already paid |
| INV-2019 | 2026-10-20 | No | 66 | No email, call them |

**Watch out for:** a sheet that is behind the bank. If payments are entered on Fridays, a Wednesday reminder will annoy someone who paid on Monday. For the first two weeks, change step 4 so it creates a Gmail **draft** and you press Send.

### Daily sales summary

**Trigger:** a Schedule Trigger at 8:00 every morning.

1. Read yesterday's orders with Get Row(s), where the date equals `{{ $today.minus({ days: 1 }).toFormat('yyyy-MM-dd') }}`.
2. Add a **Summarize** node. Set the amount to Sum and group by product. For the grand total, add a second Summarize node with no grouping.
3. Join the product lines together with an **Aggregate** node, so you get one email and not one per product.
4. Send it.

If yesterday had 3 desk lamps at $29.99 and 6 notebook sets at $12.50, the email should show $89.97, $75.00 and a total of $164.97. Check one day by hand like this before you rely on it.

**Watch out for:** quiet days. With no orders, there are no items, and the later steps don't run. You can't tell "no sales" from "it broke". Turn on **Always Output Data** in the settings of the sheet node, then use an If node to send a "no orders" message when the item is empty.

## Workflows for admin

### Email attachments saved to Drive

**Trigger:** a new email with an attachment, from a sender or label you choose.

1. Use the Gmail Trigger with **Download Attachments** on and Simplify off. Filter by sender or label, or it will save every logo in every signature.
2. Add a **Split Out** node and enter `$binary` as the field. An email with three files becomes three items.
3. Add a **Google Drive** node with **Upload**. For the input field use the first expression below, and for the file name use the second.

```text
{{ Object.keys($binary)[0] }}
{{ $now.toFormat('yyyy-MM-dd') }} {{ Object.values($binary)[0].fileName }}
```

A file called inv-2044.pdf is saved as "2026-12-25 inv-2044.pdf", which sorts by date.

**Watch out for:** the Read Status filter. The Gmail Trigger looks at unread emails only unless you change it. If you open a message on your phone before n8n checks, it gets skipped. Choose the option for both read and unread.

### Weekly report sent to the manager

**Trigger:** a Schedule Trigger, Monday at 7:30.

1. Read the sheet, then use a Filter node to keep the last seven days. `{{ $today.minus({ days: 7 }).toFormat('yyyy-MM-dd') }}` gives the start date.
2. Use Summarize to get the few numbers the manager uses, such as orders, sales and open complaints.
3. Send one short email with those numbers and a link to the full sheet.

**Watch out for:** long reports. Five numbers get read. If the manager asks for a sixth, add it then. Also turn off **Append n8n Attribution** in the Gmail options, or the email ends with a line saying it was sent with n8n.

### Low stock alert

**Trigger:** a Schedule Trigger, once a day after closing.

1. Read the stock sheet, which needs In stock, Reorder at and Alert sent columns.
2. Filter the rows where In stock is less than or equal to Reorder at, and Alert sent is empty. Compare them as numbers, because as text "8" is bigger than "10".
3. Send one message with all the low items.
4. Write today's date in Alert sent. Clear it when the delivery arrives.

**Watch out for:** stock figures nobody updates. The alert is only as good as the count. If the sheet is a week old, fix how stock gets recorded first.

## A workflow for marketing

### One post sent to several social accounts

**Trigger:** a Schedule Trigger that checks a content sheet once a day.

1. Set up a sheet with Date, Text, Image link, Approved and Posted columns.
2. Read the rows for today where Approved is Yes and Posted is empty.
3. Send the text to each network. n8n has a **LinkedIn** node that creates posts for a person or an organization. Facebook Pages and Instagram go through the **Facebook Graph API** node, and Instagram takes two calls: one to prepare the post and one to publish it.
4. Write the date in Posted for each network that worked.

**Watch out for:** permissions, which take longer than the workflow. Instagram needs a professional account, and [Meta's publishing guide](https://developers.facebook.com/documentation/instagram-platform/content-publishing) says the image must be on a public web address when the post goes out. To post as a company on LinkedIn, you need an admin role on that page. Start with one network.

Keep the Approved column even if you work alone. It stops a half-written line from going out to everyone.

## Two add-ons: clean contacts and a weekly backup

These are small, and they make the others safer.

**Clean new contacts before saving them.** Put an **Edit Fields** node between the form and the sheet:

```text
Name:   {{ $json.Name.trim().replace(/\s+/g, ' ').toLowerCase().toTitleCase() }}
Email:  {{ $json.Email.trim().toLowerCase() }}
Phone:  {{ $json.Phone.replace(/[^0-9+]/g, '') }}
```

| Field | Typed in the form | Saved in the sheet |
|---|---|---|
| Name | maria LOPEZ with extra spaces | Maria Lopez |
| Email | `Maria@Example.com` with a space after it | `maria@example.com` |
| Phone | (555) 010-4477 | 5550104477 |

The name rule isn't perfect. It turns McDonald into Mcdonald. For a list that is already messy, use this [Excel data cleaning checklist](/blog/excel-data-cleaning-checklist/) before you automate anything. A [win-back campaign project](/projects/win-back-campaign-data-merging-address-matching-and-dashboard/) of mine shows how much work that can be: one customer list had several rows per account and went from 4,651 rows to 3,083 customers.

**Copy important sheets every week.** Use a Schedule Trigger on Sunday night and a Google Drive node with **Copy**. Name the copy `{{ $now.toFormat('yyyy-MM-dd') }} customer list` and choose a backup folder. Open one of the copies now and then to check it's really there and complete.

## Which one to build first

### Count the minutes you spend now

Pick the three jobs you repeat most and time them for a few days. Then multiply. If someone types in 8 invoices a day at 4 minutes each, over 22 working days, that's 8 x 4 x 22 = 704 minutes, or close to 12 hours a month. A report that takes 10 minutes once a week is under an hour a month and can wait.

Take off the time you'll still spend checking. An invoice you check in one minute saves three minutes, not four.

### Start with the workflow that can't lose data

For most small businesses I'd choose the form to spreadsheet workflow. It only adds rows, so a mistake is easy to see and undo. You also learn triggers, sheets and email in one go.

Leave anything that writes to customers until you've had one internal workflow running well for a couple of weeks. A wrong row in a sheet is a small problem. Forty wrong payment reminders is a bad afternoon.

## Mistakes that break workflows

### No error alert

A workflow that fails at 2 AM doesn't phone you. Build one extra workflow for this:

1. Start it with an **Error Trigger** node.
2. Add a Gmail node with this message, then publish the workflow.

```text
{{ $json.workflow.name }} failed: {{ $json.execution.error.message }}
{{ $json.execution.url }}
```

3. Open the settings of each of your other workflows and choose it under **Error workflow**.

One error workflow can cover all the others. According to [n8n's documentation](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger), it only runs when an automatic run fails, so pressing the test button won't set it off. It also can't warn you about a workflow that ran fine and did the wrong thing. For that, open the sheets and look once a week.

### Duplicate rows

Duplicates appear when a run is repeated, or when a customer clicks Send twice. A plain Append Row adds the same thing again each time.

![Two small sheets comparing Append Row, which repeats an invoice, with Append or Update Row, which keeps one](/images/blog/n8n-workflows-small-business-05.webp)

Use **Append or Update Row** and match on something unique, such as an order number. If the number is already there, n8n updates that row. Don't match on a name, because two customers can share one. When there is no sheet to compare with, the Remove Duplicates node can remember values from earlier runs.

### Expired logins

This one is easy to miss when you connect Google to your own copy of n8n. You create a Google Cloud app for the login, and if its user type is External and its status stays on Testing, [Google ends the connection after 7 days](https://developers.google.com/identity/protocols/oauth2). Everything works for a week and then stops. Change the publishing status, or choose Internal if you have Google Workspace. On n8n Cloud, you can use the **Sign in with Google** button and skip that setup.

My guide shows how to [connect n8n to Google Sheets](/blog/n8n-google-sheets-integration/#login-expires-after-a-few-days) and lists each fix.

Changing your Google password can also end a connection that has access to Gmail. Reconnect it the same day, and let the error workflow tell you if you forget.

## What it costs to run

The numbers below were checked on December 25, 2026. Look at [n8n's pricing page](https://n8n.io/pricing/) before you decide.

### Self-hosted

The Community edition has no license fee. You run it on your own computer or a rented server. A computer that sleeps at night won't run your 8:00 AM summary, so most people need a server that stays on.

You also become the IT department: updates, backups and security are yours. Back up the encryption key along with the data, because without it n8n can't read your saved logins. Use Docker. My guide shows how to [self-host n8n for free](/blog/self-host-n8n-free/) on a laptop or a server. The npm install that many older guides show is [deprecated since version 3.0](https://docs.n8n.io/deploy/host-n8n).

### n8n Cloud

n8n runs it for you. The pricing page listed these two plans in euros, billed once a year. It also has bigger plans for larger companies.

| Plan | Price per month | Runs per month |
|---|---|---|
| Starter | €20 | 2,500 |
| Pro | €50 | 10,000 |

One run counts once, however many nodes it has. To estimate yours, count the runs: 120 enquiries, 40 invoices, three daily workflows (about 90 runs) and a weekly report (about 4) come to 254 a month. That's far below 2,500. A schedule that runs every five minutes is different, at 288 runs a day.

There is a free trial with 1,000 runs that doesn't ask for a card. AI models and WhatsApp messages are billed by those companies, not by n8n.

### Paying someone to build it

Paying a developer makes sense when the workflow touches money or customers, or when you've lost two evenings to a login screen. The price depends on how many apps are involved, how messy the data is and how many odd cases there are.

To get a useful quote, send a list of the apps, two or three sample files with private details removed, and one line about what should happen when something is missing. Ask who will fix it when an app changes. Also make sure the n8n account and the app logins are in your name, so you keep everything if you change developer.

## Common questions

### Is n8n free for business use?

Yes, if you host it yourself for your own business. [n8n's license FAQ](https://docs.n8n.io/n8n-community-license/community-license/license-faq) allows free use when you or people in your organization create and change the workflows. It doesn't allow you to host n8n as a service where your clients build their own. The cloud version is paid after the trial.

### Do I need to know coding?

Not for most of these. You choose apps and fields from menus. You'll need short expressions like the ones above, and you can copy those and change the column names.

### Can n8n work with Excel files?

Yes. The **Microsoft Excel (OneDrive)** node reads and adds rows in workbooks stored in OneDrive, and there is a separate node for SharePoint. The Extract from File node can also read an XLSX file that arrives by email. If the job is only about cleaning files inside Excel, you may not need n8n, and [Power Query or VBA](/blog/power-query-vs-vba/) could be simpler.

### How long does one workflow take to build?

It depends on the logins more than the steps. A form that adds a row and sends an email has three nodes. Getting access from Google or Meta can take longer than building the rest. Allow extra time for testing with bad data: an empty field, a missing file, the same order twice.

## Start with one job you do every day

Choose one task from your list, build it, and add the error alert before you build the next. Run it beside your manual work for a week and compare the two. When they match, stop doing it by hand.

If you'd rather have these built and tested for you, that's part of my [AI and n8n automation services](/services/). [Tell me what you need](/contact/), with the apps you use and the job you want to stop doing.
