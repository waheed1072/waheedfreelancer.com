---
title: "n8n Google Sheets Integration: Setup, Triggers and Rows"
description: "Connect n8n to Google Sheets, fix the credential errors, then read, add and update rows with three step-by-step examples."
date: "2026-12-30"
category: "Automation"
---

Most people get stuck on the n8n Google Sheets integration before they reach a single row. Google wants a project, two APIs, a consent screen and a redirect address, and one wrong character gives an error page. Then it works for a week and stops.

This guide goes through the login first, then reading, adding and updating rows, starting a workflow from a sheet, and the errors you're most likely to meet. The steps come from the n8n and Google documentation, checked on December 30, 2026. The notes about how the nodes behave come from the node files in n8n's 3.7.5 package, which were run on a small invented order list with no real Google account attached. So try everything on a copy of your sheet before you use the real one.

**In this article**

1. [Pick a login method](#pick-a-login-method)
2. [Set up the credentials](#set-up-the-credentials)
3. [Read rows](#read-rows)
4. [Add and update rows](#add-and-update-rows)
5. [Start a workflow from a sheet](#start-a-workflow-from-a-sheet)
6. [Three examples](#three-examples)
7. [Fix common errors](#fix-common-errors)
8. [Keep large sheets fast](#keep-large-sheets-fast)
9. [Common questions](#common-questions)

## Pick a login method

The Google Sheets node has an **Authentication** setting with two choices, OAuth2 and Service Account.

![Table comparing OAuth2 and a service account for the n8n Google Sheets integration](/images/blog/n8n-google-sheets-integration-01.webp)

### OAuth2 for your own sheets

With OAuth2 you sign in with your Google account, and n8n can open the sheets that account can open. There's nothing to share.

On n8n Cloud this is a **Sign in with Google** button, and you can skip most of the next section. [Self-hosted copies don't have that button](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service), so you make your own Google login once and reuse it.

### Service account for unattended work

A service account is a separate Google identity with its own email address and a private key. Nobody signs in. You share a sheet with that address, the way you'd share it with a colleague, and n8n uses the key.

It has limits. [n8n's service account page](https://docs.n8n.io/integrations/builtin/credentials/google/service-account) says accounts created after April 15, 2025 can't reach files in My Drive and work only with shared drives, unless a Google Workspace administrator sets up wider access. [Google's own Drive page](https://developers.google.com/workspace/drive/api/guides/handle-errors) says something narrower: service accounts can't own files. Because the two don't quite match, test with one shared sheet before you plan anything around it.

### Which one to choose

Choose OAuth2 unless you have a reason not to. [n8n recommends it](https://docs.n8n.io/integrations/builtin/credentials/google) for most people, and it also covers Gmail, which you'll probably want next.

A service account makes sense when the workflow belongs to a company and shouldn't stop because one employee left, and when the sheets are in a shared drive. If you plan to start workflows when a row *changes*, stay with OAuth2. The trigger needs the file's revision history, and its own error message tells service account users to switch to OAuth2 or set up impersonation.

## Set up the credentials

These steps are for self-hosted n8n with OAuth2. Don't have n8n yet? Here's how to [self-host n8n for free](/blog/self-host-n8n-free/).

![Six setup steps from creating a Google Cloud project to signing in from n8n](/images/blog/n8n-google-sheets-integration-02.webp)

### Creating the Google Cloud project

1. Open the [Google Cloud Console](https://console.cloud.google.com/) with the Google account that owns the sheets.
2. Click the project list at the top, then **New project**. Give it a name you'll recognize, such as "n8n login", and click **Create**.
3. Check that the new project is the one selected at the top. If another project is selected, the next steps change the wrong one.

### Turning on the Sheets and Drive APIs

Go to **APIs & Services > Library**. Search for **Google Sheets API** and enable it, then do the same for **Google Drive API**.

People often miss the second one. n8n uses Drive to list your spreadsheets and to see when a file changed, so it needs both.

Next, open **APIs & Services > OAuth consent screen** and click **Get started**. Enter an app name and your email, then choose the audience:

- **Internal** is for people in your own Google Workspace organization.
- **External** is for everyone else, including ordinary Gmail accounts. The app starts in Testing, so open the **Audience** page and add your own address under **Test users**.

If n8n runs on a real domain, add that domain on the **Branding** page under **Authorized domains**.

### Copying the redirect address

After you sign in, Google has to send you back to n8n, and it only sends you to an address you've listed.

1. In n8n, create a credential called **Google Sheets OAuth2 API** and copy its **OAuth Redirect URL**.
2. In Google Cloud, go to **APIs & Services > Credentials > Create credentials > OAuth client ID**. Choose **Web application**.
3. Paste the address under **Authorized redirect URIs** and click **Create**.
4. Copy the **Client ID** and **Client Secret** into n8n, then click the Google sign-in button.

On a laptop, the address looks like this:

```text
http://localhost:5678/rest/oauth2-credential/callback
```

Google accepts `localhost` for this, so you don't need a domain to practice. On a server it must be your real https address. Copy it from n8n and don't type it yourself.

One more thing that surprises people: the **Google Sheets Trigger** has its own credential type, **Google Sheets Trigger OAuth2 API**. It asks for wider Drive access than the normal node. You can use the same Client ID and Secret, but you have to create the credential and sign in a second time.

### Sharing the sheet

With OAuth2, sign in with an account that can already edit the sheet.

With a service account, go to **Credentials > Create credentials > Service account**, open its **Keys** tab and create a **JSON** key. In n8n, copy `client_email` into **Service Account Email** and `private_key` into **Private Key**. Then open the sheet, click **Share**, and add that email as an Editor, or as a Viewer if n8n will only read.

Treat the JSON file like a password. Anyone who has it can open every sheet you shared with that account.

## Read rows

Add a **Google Sheets** node, pick your credential, and choose the operation **Get Row(s)**. Select the document and the tab from the lists. You can also paste the web address of the sheet, which is quicker when you have hundreds of files.

The examples use this small order list:

| Order ID | Customer | Status | Email sent |
|---|---|---|---|
| A-101 | Maria Lopez | New | |
| A-102 | Dan Reed | Shipped | |
| A-103 | Priya Shah | shipped | |

### Getting every row

Leave the filters empty and run the node. Each row becomes one item, and the column headings become field names. In later nodes you reach a value with `{{ $json.Customer }}`, or `{{ $json['Order ID'] }}` when the name has a space.

You also get a field called `row_number`, which is the row's position in the sheet. Don't store it as an ID. It changes when someone sorts the sheet or deletes a line.

Watch what comes *before* this node. It runs once for every item it receives, so three incoming items and a sheet with three rows give you nine rows, each one three times. If you only want one read, open the node's **Settings** tab and turn on **Execute Once**.

### Filtering by a column

Under **Filters**, choose a column and type a value. Two filters are joined with **AND** unless you change **Combine Filters** to **OR**.

The match is exact, and capital letters count. A filter for `Shipped` returns Dan's order and skips Priya's, because someone typed `shipped`. A space at the end does the same damage. A dropdown in the Status column (**Data > Data validation** in Google Sheets) prevents both. If the list is already messy, clean it first. My [data cleaning checklist](/blog/excel-data-cleaning-checklist/) is written for Excel, but the order of steps works for any sheet.

When only one row comes back and you expected several, look in the options. Recent versions have **Return only First Matching Row**, which should be off. In workflows built with older versions of the node, the option is **When Filter Has Multiple Matches**, and it needs **Return All Matches**.

### Starting from the right header row

n8n expects the headings in row 1. Plenty of real sheets have a title, a date and a blank line above them. Then the title becomes a field name and the real headings turn up as data.

![Sheet with a title above the headings and the header row set to 4 and first data row set to 5](/images/blog/n8n-google-sheets-integration-03.webp)

Add the option **Data Location on Sheet**, choose **Specify Range (Rows)**, and set **Header Row** to 4 and **First Data Row** to 5. If the sheet is yours, deleting the title is easier.

## Add and update rows

The three write operations sound alike but do different things. Here is what each does with an order that's in the sheet and one that isn't.

![Three small tables showing the result of Append Row, Update Row and Append or Update Row](/images/blog/n8n-google-sheets-integration-04.webp)

### Appending a row

**Append Row** adds a line at the bottom every time it runs. It never checks whether the record is already there.

For **Mapping Column Mode**, you can choose between two useful settings:

- **Map Each Column Manually** shows your columns, and you say what goes in each.
- **Map Automatically** matches incoming field names to column headings.

Automatic is quick, with one catch. Any field that has no matching column gets a **new column in your sheet**, because that's the default. A form entry, for example, carries `submittedAt` and `formMode` along with the answers. Either map by hand or set **Handling extra fields in input** to **Ignore Them**.

Also look at **Cell Format**. The default lets Google Sheets read the value as if you had typed it. A date becomes a real date, but a phone number such as `03001234567` can lose its first zero, and text that starts with `=` can turn into a formula. For anything strangers type into a public form, choose **Let n8n format**, which [stores the value as it is](https://developers.google.com/sheets/api/reference/rest/v4/ValueInputOption).

### Updating by a matching column

**Update Row** changes a line that already exists. Set **Column to match on** to something unique, such as Order ID, and map only the columns you want to change.

Three details to know before you use it on real data:

- If no row matches, nothing is written and you get no error.
- If two rows have the same ID, only the first one is updated.
- A column that's still in the mapping with an empty value can blank out the cell. Remove the columns you aren't changing.

You can also match on `row_number`. Do that only when the row was read a moment earlier in the same run.

### Add or update in one step

**Append or Update Row** looks for a match first. If it finds one, it updates that row, and if not, it adds a new one. Use it whenever the same record might arrive twice, such as orders, invoices or customers. Running it again does no harm, so you can repeat a failed run without cleaning up afterward.

It needs a column that's really unique. Names aren't. If you have nothing suitable, build a key by joining two fields, for example `{{ $json.Supplier }}-{{ $json.Invoice }}`.

## Start a workflow from a sheet

The **Google Sheets Trigger** node starts a workflow when something in the sheet changes. Set **Trigger On** to one of three events: **Row Added**, **Row Updated**, or **Row Added or Updated**.

Before you press the test button, disconnect any node that sends messages. In a manual test, the trigger hands over **every row** it finds. With a Gmail node attached, that's an email to everyone on the list. Once the workflow is published, the first check only makes a note of where the sheet stands and sends nothing.

### When a row is added

This event works by counting. The trigger remembers how many rows there were, and next time it passes on whatever sits below that number.

![New row at the bottom is sent correctly while a row inserted at the top makes n8n send the last row again](/images/blog/n8n-google-sheets-integration-05.webp)

So new rows must go at the bottom. If someone inserts a row at the top, the count goes up by one and n8n sends the *last* row again. The new one is never sent. Deleting an old row and adding a new one between two checks leaves the count unchanged, and nothing happens at all.

Sheets filled by a form or by another workflow are fine. A sheet that people sort, insert into and tidy by hand is not. For that kind, add a "Processed" column, read the rows on a schedule, and keep the ones where Processed is empty.

### When a row changes

**Row Updated** compares the current sheet with the previous saved version, line by line. Your account needs edit access to the file, and the tab name can't be longer than 31 characters.

Always set the option **Columns to Watch**. If you leave it empty, any edit counts, including the ones your own workflow makes, and a workflow that writes to the sheet that started it can keep starting itself.

Because lines are compared by position, sorting the sheet or inserting a row in the middle makes many unchanged rows look changed. Protect yourself with a second check, such as an "Email sent" column that must be empty.

### How often it checks

Google doesn't call n8n when you type. The trigger looks at the sheet on a timer, set under **Poll Times**, and the default is every minute. Expect a short delay.

Once a minute is more than most jobs need. A check for new rows makes three read requests, and [Google allows 60 per minute for each user](https://developers.google.com/workspace/sheets/api/limits). Every 5 or 15 minutes is enough for a report or a stock list.

If you need an instant reaction, start from the place the data comes from, such as an n8n form or a webhook, and write to the sheet as the second step.

## Three examples

All the names and amounts are invented. Publish each workflow when you're happy with it, or it won't run by itself.

### Form entry to sheet

You need a tab called Enquiries with the columns Date, Name, Email and Message.

1. Add an **n8n Form Trigger** with fields for Name, Email and Message.
2. Add a **Google Sheets** node with **Append Row** and **Map Each Column Manually**.
3. Fill in the columns:

```text
Date:     {{ $today.toFormat('yyyy-MM-dd') }}
Name:     {{ $json.Name.trim() }}
Email:    {{ $json.Email.trim().toLowerCase() }}
Message:  {{ $json.Message }}
```

4. Set **Cell Format** to **Let n8n format**, because the public can type here.

With that setting the date is stored as text. As `2026-12-30` it still sorts correctly, but date formulas in the sheet will need `DATEVALUE` around it.

### Status change to email

When someone changes a status to Shipped, the customer gets one email. The sheet needs the columns Order ID, Customer, Email, Status and Email sent.

1. Add a **Google Sheets Trigger**. Choose **Row Updated** and set **Columns to Watch** to Status.
2. Add an **If** node with two conditions: Status is equal to `Shipped`, and Email sent is empty.
3. On the true side, add a **Gmail** node that sends to `{{ $json.Email }}`.
4. Add a **Google Sheets** node with **Update Row**, matching on Order ID:

```text
Order ID:    {{ $('If').item.json['Order ID'] }}
Email sent:  {{ $today.toFormat('yyyy-MM-dd') }}
```

Step 4 takes the ID from the If node because, after Gmail, the current item is the sent message and not the order. Writing the date doesn't start the workflow again, since only Status is being watched. And if someone sets the order back to New and then to Shipped again, the Email sent check stops a second email.

If email is the whole job and nothing leaves Google, you may not need n8n. A script can [send email from Google Sheets](/blog/google-apps-script-send-email/) for free.

### Daily summary row

This one adds up the day's orders and keeps one line per day on another tab.

![Three orders on December 30 added up into one summary row with a total of 224.49](/images/blog/n8n-google-sheets-integration-06.webp)

1. Add a **Schedule Trigger** for 18:00. Check the time zone in the workflow settings.
2. Add a **Google Sheets** node with **Get Row(s)** on the Orders tab. Filter Order date by `{{ $today.toFormat('yyyy-MM-dd') }}`. The date columns on both tabs must display dates in that same format, because n8n compares the text you see.
3. In that node's **Settings**, turn on **Always Output Data**.
4. Add a **Summarize** node with two fields: **Sum** of Amount and **Count** of Order ID.
5. Add a **Google Sheets** node with **Append or Update Row** on the Daily summary tab, matching on Date:

```text
Date:    {{ $today.toFormat('yyyy-MM-dd') }}
Orders:  {{ $json.count_Order_ID }}
Sales:   {{ $json.sum_Amount }}
```

For orders of 64.50, 120.00 and 39.99 the row reads 3 orders and 224.49. Without step 3, a day with no orders stops the workflow and leaves a gap. With it, you get a row with two zeros, so you can tell a quiet day from a broken workflow. Matching on Date means you can run it twice and still have one row.

If you'd like more ideas after these, I've listed [ten n8n workflows for small business](/blog/n8n-workflows-small-business/) with the steps for each.

## Fix common errors

| What you see | Usual cause | Fix |
|---|---|---|
| `redirect_uri_mismatch` | The address in Google differs from n8n's | Copy it again, including http or https and the port |
| Access denied at sign-in | Your account isn't a test user | Add it on the Audience page |
| `invalid_client` | Client ID or Secret copied badly | Copy both again and check for spaces |
| Missing Google Drive API | Only the Sheets API is on | Enable the Drive API in the same project |
| Column names were updated after the node's setup | A heading was renamed | Refresh the columns in the node |
| 429, too many requests | More than 60 reads or writes in a minute | Send fewer requests, see below |

### Access denied

If it appears during Google sign-in, it's about the app: add your address under **Test users**, or use an Internal app inside your organization.

If the sign-in worked and a node fails with a permission message, it's about the sheet. Open the sheet in a browser with the same account and try to edit a cell. For a service account, check that the sheet is shared with the `client_email` address. Reading may work while writing fails, because Viewer access isn't enough to change anything.

### Login expires after a few days

It's nearly always seven days. When an External app is still in Testing, [Google ends the login after a week](https://developers.google.com/identity/protocols/oauth2). Reconnecting in n8n gives you seven more. For a lasting fix, there are three routes on [Google's audience page](https://support.google.com/cloud/answer/15549945?hl=en):

- Click **Publish app** so the status becomes In production, then sign in again in n8n. Google may show an "unverified app" warning, because your app asks for access to files and Google hasn't reviewed it. Unverified apps are limited to 100 users.
- Choose **Internal**, if you have Google Workspace.
- Start a new project with the **Personal** type. Only the account that created it can sign in, but there's no seven-day limit and no review. You can't switch an existing app to it, and n8n's guide doesn't mention it yet, so follow Google's page.

### Columns not found

n8n saves the column names when you set up the node. If someone later renames "Status" to "Order status", a write node stops with the message about column names in the table above, and a filter stops with `The column "Status" could not be found`.

Open the node, choose the mapping mode again so it reads the headings fresh, and correct the mapping. Then agree with whoever uses the sheet that row 1 stays as it is. You can enforce that with **Data > Protect sheets and ranges** in Google Sheets.

### Too many requests

Google's limit is 60 reads and 60 writes a minute per user, and 300 of each per project (checked on December 30, 2026). Going over it doesn't cost money. The request fails with error 429, and Google says to wait a minute and try again.

The usual cause is a **Get Row(s)** node running once per item. A hundred customers means at least a hundred reads. Read the sheet once at the start, then use a **Merge** node to match the two lists.

The node's **Retry On Fail** setting helps with small hiccups. On its own it can't wait out this limit, though: [n8n caps it](https://docs.n8n.io/integrations/builtin/handle-rate-limits) at 5 tries and 5 seconds between them, which is about 20 seconds in total.

## Keep large sheets fast

A filter in **Get Row(s)** doesn't make the reading lighter. n8n downloads the tab first and filters afterward, so a filter that returns 3 rows out of 40,000 still loads all 40,000. What helps is a smaller tab. Move last year's rows to an archive file, and keep notes and charts on other tabs.

### Working in batches

Writing is more efficient than it looks. Give **Append Row** 200 items at once and it writes them together, in a handful of requests. So don't put it in a loop that handles one row at a time.

For steps that really do make one request per item, slow them down:

1. Add **Loop Over Items** and set **Batch Size** to 20.
2. Connect its **loop** output to the Google Sheets node.
3. Add a **Wait** node of 30 seconds and connect it back to Loop Over Items.

That's about 40 items a minute. Whether it stays under 60 requests depends on how many each item needs, so start lower if you're not sure.

There's also an option called **Minimise API Calls** on the append operations. Use it only when the sheet has no blank rows or columns inside the data. Otherwise, new rows can land in the wrong place.

### When to move to a database

Google's limit is [20 million cells or 100 MB](https://support.google.com/drive/answer/37603?hl=en) for a spreadsheet, but a workflow gets slow and fragile long before that. Think about moving when:

- two workflows write to the same tab at the same time
- you look up single records many times an hour
- a wrong sort or a deleted row would do real damage

n8n has its own **Data tables** for smaller jobs, such as remembering which orders were handled. They share [200 MB of storage by default](https://docs.n8n.io/data/data-tables/). For more than that, use a proper database such as PostgreSQL and let the sheet show a daily copy for the people who like sheets.

## Common questions

### Can n8n read a private sheet?

Yes. With OAuth2 it can read any sheet your Google account can open, and the sheet doesn't have to be public. With a service account, share the sheet with the service account's email. Please don't solve a login problem by setting a customer list to "Anyone with the link".

### Does it work with Excel Online?

Not with this node. n8n has separate nodes for Excel files, [one for OneDrive](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.microsoftexcel) and one for SharePoint. They can read and add rows, but n8n's page lists no trigger for Excel, so you'd check the file on a schedule. They can work with a whole worksheet or with an [Excel table](/blog/excel-tables-guide/), and a table is the tidier choice.

### Why are new rows added twice?

There are four common reasons:

- the workflow ran twice, perhaps because you repeated a failed run
- a customer clicked Send twice
- an earlier node passed on more items than you expected
- someone inserted a row above the last one, and the trigger sent the last row again

Look at the item counts in the execution first. Then change **Append Row** to **Append or Update Row** with a unique column, which takes care of most of it.

### Can I use several sheets at once?

Yes. Each Google Sheets node works with one tab, and a workflow can have as many nodes as you like. The trigger also watches one tab, so add a trigger for each tab you need to watch.

If the job is to keep many tabs in step with each other inside one file, a script may be simpler. For one client I wrote a [two-way MasterSheet in Apps Script](/projects/google-sheets-apps-script-two-way-mastersheet-for-rows-marked-review/) that collects rows marked "review" from every tab and writes the edits back.

## Start with one read

Make a copy of a sheet, connect n8n to it and run one **Get Row(s)** node. When you see your rows, the hard part is over. Add one write step, check it, and only then add anything that emails a customer.

If the Google login won't cooperate, or you'd like the whole workflow built and tested for you, that's part of my [AI and n8n workflow automation service](/services/). [Send me a message](/contact/) with a sample of the sheet, private details removed, and what should happen when a row changes.
