---
title: "Google Apps Script: Send Email From Google Sheets"
description: "Ready-to-use Apps Script code to email from Google Sheets: many recipients, PDF attachments, form replies and schedules."
date: "2026-12-29"
category: "Google Sheets"
---

You have a sheet full of names, email addresses and amounts, and you're copying each one into Gmail by hand. It takes an hour, and somewhere around row 30 Anna gets Ben's invoice.

With Google Apps Script, you can send email straight from the sheet. The script reads each row, writes the message, sends it and marks the row so nobody hears from you twice. This guide has the code for a list of customers, a PDF of one tab, an automatic reply to a form and a schedule that skips weekends.

You don't need to know how to program, but you do need to change a few names in the code, and I point out which ones. The methods and limits come from Google's own documentation, checked on December 29, 2026. All names, addresses and amounts are invented. Try every script on a copy of your sheet, with your own address in the email column, before it goes near a customer.

**In this article**

1. [Your first email script](#your-first-email-script)
2. [Email everyone in a list](#email-everyone-in-a-list)
3. [Attach the sheet as a PDF](#attach-the-sheet-as-a-pdf)
4. [Send when a form is submitted](#send-when-a-form-is-submitted)
5. [Send on a schedule](#send-on-a-schedule)
6. [Google Apps Script send email limits](#google-apps-script-send-email-limits)
7. [Fix common errors](#fix-common-errors)
8. [Apps Script or n8n](#apps-script-or-n8n)
9. [Common questions](#common-questions)

## Your first email script

### Opening the script editor

Open your Google Sheet on a computer and choose **Extensions > Apps Script**. A new browser tab opens with a file called `Code.gs` and an empty function in it. Delete what's there.

A script opened this way belongs to that spreadsheet. If you copy the spreadsheet, the copy gets its own copy of the script.

### The shortest script that works

Paste this in and replace `you@example.com` with your own address:

```js
function sendTestEmail() {
  MailApp.sendEmail(
    "you@example.com",
    "Test from Google Sheets",
    "If you can read this, the script works."
  );
}
```

The three pieces of text are the recipient, the subject and the body, in that order. Save the project with `Ctrl+S` (`Cmd+S` on a Mac), check that `sendTestEmail` is selected in the toolbar, and click **Run**.

### Giving permission

The first run stops and asks for permission, because the script is about to send email as you. Choose your Google account and read what it asks for. Google may also warn you that the app isn't verified. For a script you've just pasted in yourself, Google's documentation says to select [**Advanced**, then **Go to (project name) (unsafe)**](https://developers.google.com/apps-script/api/troubleshoot-authentication-authorization).

Don't do that for a script a stranger sent you. The warning is there because the code gets real access to your account, so read it first or ask someone who can.

Once you've allowed it, check your inbox. If the message hasn't arrived, click **Run** again, since the first click may only have dealt with the permission.

Every email goes out from the account that runs the script. If a colleague runs it, the email comes from the colleague.

## Email everyone in a list

This script needs a tab named **Customers**, with headers in row 1 and these five columns:

![Customer list used by a Google Apps Script send email example, with sent rows marked in the Status column and blank ones still waiting](/images/blog/google-apps-script-send-email-01.webp)

```js
function sendReminders() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return; // another run is still busy

  const sheet = SpreadsheetApp.getActive().getSheetByName("Customers");
  const rows = sheet.getDataRange().getDisplayValues();
  const today = Utilities.formatDate(
    new Date(), Session.getScriptTimeZone(), "MM/dd/yyyy");

  for (let i = 1; i < rows.length; i++) {
    const [name, email, dueDate, amount, status] = rows[i];
    if (email.trim() === "" || status !== "") continue;
    if (MailApp.getRemainingDailyQuota() < 1) break;

    let result = "Sent " + today;
    try {
      MailApp.sendEmail({
        to: email.trim(),
        subject: "Payment reminder: " + amount + " due " + dueDate,
        body: "Hello " + (name.trim() || "there") + ",\n\n" +
          "Your payment of " + amount + " is due on " + dueDate + ".\n" +
          "If you have already paid, please ignore this email.\n\n" +
          "Oak Street Supplies"
      });
    } catch (err) {
      result = "Error: " + err.message;
    }
    sheet.getRange(i + 1, 5).setValue(result); // column E = Status
    SpreadsheetApp.flush();
  }
  lock.releaseLock();
}
```

Change three things: the tab name `"Customers"`, the wording between the quotes, and the business name in the last line of the email.

### Reading rows from the sheet

`getDisplayValues()` returns the cells as you see them, so $250.00 stays $250.00 in the email. The more common `getValues()` returns the raw number and a full date object, and your customer would read something like "Tue Jan 05 2027 00:00:00 GMT-0500".

The line starting `const [name, email, ...` gives each column a name, from left to right. If your sheet has other columns, change that list to match and keep the order. The 5 in `getRange(i + 1, 5)` is the Status column, so update it if yours isn't column E.

Counting starts at 1 in the loop because row 0 in the code is your header row.

### Personal greetings

The name comes from column A. If it's empty, the email says "Hello there" and not "Hello ,". `trim()` removes stray spaces around names and addresses, which are common in pasted lists. If the list is messier than that, clean it first. My guide to [text functions that clean data](/blog/excel-text-functions-clean-data/) is written for Excel, but `TRIM`, `PROPER` and `SUBSTITUTE` work in Google Sheets too.

![One row of the sheet beside the finished email, showing where the name, amount and due date appear](/images/blog/google-apps-script-send-email-02.webp)

### Marking rows as sent

The script only emails rows where Status is blank. After each email it writes "Sent" and the date, and `SpreadsheetApp.flush()` saves that to the sheet before moving on. If the script stops at row 40, run it again and it carries on from the next blank row.

A failed row gets "Error" and the reason. Fix the address, clear the Status cell and run it again.

`MailApp` sends the message or reports an error, but it can't tell you whether the message was delivered. A mistyped address that looks valid is still marked as sent, and the bounce arrives in your Gmail later.

To send one identical email to several people, you don't need the loop. Separate the addresses with commas:

```js
MailApp.sendEmail({
  to: "you@example.com",
  bcc: "anna@example.com,ben@example.com",
  subject: "Closed on Friday",
  body: "We're closed this Friday and open again on Monday."
});
```

Use `bcc` for customers. With `to` or `cc`, everyone sees everyone else's address.

## Attach the sheet as a PDF

Say your invoice is on a tab called **Invoice**, with the invoice number in B2 and the customer's email in B4. This code turns that one tab into a PDF and sends it.

```js
function tabToPdf(tabName, fileName) {
  const file = SpreadsheetApp.getActive();
  const sheet = file.getSheetByName(tabName);
  if (!sheet) throw new Error("No tab called " + tabName);
  SpreadsheetApp.flush(); // finish pending changes first

  const settings = [
    "format=pdf",
    "gid=" + sheet.getSheetId(), // this tab only
    "size=0",                    // 0 = Letter, 7 = A4
    "portrait=true",             // false = landscape
    "fitw=true",                 // fit to page width
    "gridlines=false",
    "top_margin=0.50",
    "bottom_margin=0.50",
    "left_margin=0.50",
    "right_margin=0.50"
  ].join("&");

  const url = "https://docs.google.com/spreadsheets/d/" +
    file.getId() + "/export?" + settings;
  const response = UrlFetchApp.fetch(url, {
    headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true
  });
  if (response.getResponseCode() !== 200) {
    throw new Error("PDF export failed: " + response.getResponseCode());
  }
  return response.getBlob().setName(fileName + ".pdf");
}

function emailInvoicePdf() {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Invoice");
  const invoiceNo = sheet.getRange("B2").getDisplayValue();
  const email = sheet.getRange("B4").getDisplayValue().trim();

  const pdf = tabToPdf("Invoice", "Invoice " + invoiceNo);
  DriveApp.createFile(pdf); // keeps a copy in your Drive

  MailApp.sendEmail(email, "Invoice " + invoiceNo,
    "Hello,\n\nYour invoice is attached.\n\nOak Street Supplies",
    { attachments: [pdf], name: "Oak Street Supplies" });
}
```

Run `emailInvoicePdf`. The other function, `tabToPdf`, does the converting, and you can use it for any tab. My [Google Sheets payroll template](/blog/google-sheets-payroll-template/) uses it to email payslips.

### Exporting one tab

The script asks Google Sheets for its own PDF export through a web address, the same way [Google's invoice sample](https://developers.google.com/apps-script/samples/automations/generate-pdfs) does. The `gid` setting picks the tab. Without it you'd get the whole workbook, including any tab with your costs on it.

This script asks for more permissions than the first one, because it also reads the sheet, opens a web address and saves a copy in your Drive.

One caution. Google's sample uses this address without explaining the settings, and [one developer reported in July 2026](https://gist.github.com/Spencer-Easton/78f9867a691e549c9c70) that the export had started failing with error 500. That's a single report on a developer page, not a notice from Google, but the script allows for it. If the export fails, it stops with "PDF export failed" and sends nothing.

There's a documented fallback that turns the whole spreadsheet into a PDF, without the page settings:

```js
const pdf = SpreadsheetApp.getActive()
  .getAs("application/pdf")
  .setName("Invoice.pdf");
```

If you need it, keep the invoice in a spreadsheet of its own, so nothing private goes out with it.

### Naming the file

The name is built from cell B2, so invoice 1042 arrives as `Invoice 1042.pdf`. To add the customer's name, read another cell the same way and join the two with `+`.

### Paper size and margins

![Table of PDF export settings for paper size, orientation, width, gridlines and margins](/images/blog/google-apps-script-send-email-03.webp)

The size numbers come from [a list kept by script developers](https://gist.github.com/andrewroberts/c37d45619d5661cab078be2a3f2fd2bb), so open your first PDF and check the paper size before you send any. The same list says to give all four margins together, with two decimals.

If columns are cut off, check `fitw=true` first. If the text comes out tiny, the tab is too wide for the page. Try `portrait=false`, or delete the empty columns on the right.

## Send when a form is submitted

This one answers a Google Form. The office gets the details and the customer gets a short thank-you.

First connect the form to a sheet. In the form, open **Responses** and click [**Link to Sheets**](https://support.google.com/docs/answer/139706). Then open that spreadsheet, go to **Extensions > Apps Script** and paste this:

```js
function onEnquiry(e) {
  const answer = question => (e.namedValues[question] || [""])[0].trim();
  const name = answer("Your name");
  const email = answer("Email address");
  const message = answer("How can we help?");

  // 1. Tell the office
  MailApp.sendEmail({
    to: "office@example.com",
    subject: "New enquiry from " + name,
    body: "Name: " + name + "\nEmail: " + email + "\n\n" + message
  });

  // 2. Thank the customer
  if (email === "") return;
  MailApp.sendEmail({
    to: email,
    replyTo: "office@example.com",
    name: "Oak Street Supplies",
    subject: "We received your message",
    body: "Hello " + (name || "there") + ",\n\n" +
      "Thanks for writing. We'll reply within one working day."
  });
}
```

### Adding the trigger

A trigger tells Google when to run a function. To add one:

1. In the script editor, click **Triggers** (the alarm clock) on the left.
2. Click **Add Trigger** at the bottom right.
3. Choose the function `onEnquiry`.
4. For the event source, choose **From spreadsheet**.
5. For the event type, choose **On form submit**.
6. Click **Save** and give permission if you're asked.

Then fill in the form yourself. Don't test with the **Run** button here. There's no form answer to read when you press Run, so you'll get "Cannot read properties of undefined (reading 'namedValues')". That error only means the function was started by hand.

### Using the answers in the email

`e.namedValues` holds the answers, listed by question. The text in the code must match the question exactly, including capitals and the question mark.

![Diagram showing a form question, the matching text in the script and the email the customer receives](/images/blog/google-apps-script-send-email-04.webp)

If an answer comes out empty, compare the two letter by letter. Somebody has often reworded the question in the form since the script was written.

Keep the customer's reply short and fixed, as it is here. Anyone can type someone else's address into a public form, and you don't want your account sending a stranger's text to that person.

### Copying yourself in

Add a `cc` or `bcc` line to the second email if you want to see what the customer got:

```js
bcc: "office@example.com",
```

Every address in `to`, `cc` and `bcc` counts toward your daily limit. With that line, each form entry uses three: the office, the customer and your copy.

`replyTo` is worth keeping. When the customer presses Reply, the answer goes to the office and not to whoever set up the script.

## Send on a schedule

The code below runs `sendReminders` from earlier every weekday morning, so put it in the same project.

```js
function setUpSchedule() {
  // Remove the old trigger first, so there is never more than one
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "weekdayReminders")
    .forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger("weekdayReminders")
    .timeBased()
    .everyDays(1)
    .atHour(8)
    .create();
}

function weekdayReminders() {
  const day = Utilities.formatDate(
    new Date(), Session.getScriptTimeZone(), "EEE");
  if (day === "Sat" || day === "Sun") return;
  sendReminders();
}
```

Run `setUpSchedule` once. After that, Google starts `weekdayReminders` for you, and your computer can be off.

Each morning it emails every row with a blank Status, and it doesn't compare the due date with today's date. Leave a row out of the list, or put any word in Status, until you want that person to be emailed.

### Daily and weekly triggers

`atHour(8)` means some time between 8 and 9. Google picks a moment inside that hour and [keeps to about the same time each day](https://developers.google.com/apps-script/guides/triggers/installable). If you need it closer, add `.nearMinute(30)`, which is accurate to about 15 minutes either way. Apps Script isn't the tool for an email that has to leave at 8:00 exactly.

For a weekly email, replace the whole `ScriptApp.newTrigger` block with this one:

```js
ScriptApp.newTrigger("weekdayReminders")
  .timeBased()
  .onWeekDay(ScriptApp.WeekDay.MONDAY)
  .atHour(8)
  .create();
```

If you'd rather not use code, the **Add Trigger** window has a time-driven option too. Use one method or the other. With both, you have two triggers.

### Skipping weekends

A daily trigger has no weekday setting, so the function checks the day itself. On Saturday and Sunday it stops before it sends anything. The rows stay blank and go out on Monday.

Public holidays need a list. Put the dates in a tab called **Holidays**, column A, displayed as `mm/dd/yyyy`, and add this below the weekend line:

```js
const today = Utilities.formatDate(
  new Date(), Session.getScriptTimeZone(), "MM/dd/yyyy");
const holidays = SpreadsheetApp.getActive().getSheetByName("Holidays")
  .getDataRange().getDisplayValues().flat();
if (holidays.includes(today)) return;
```

### Time zone settings

The schedule uses the time zone of the script, and the spreadsheet has a separate setting of its own. If emails arrive five hours early, this is the first place to look.

- For the script, open **Project Settings** (the gear on the left) and [choose the time zone there](https://developers.google.com/apps-script/guides/projects).
- For the spreadsheet, go to **File > Settings**.

Set both to the same place, then run `setUpSchedule` again so the trigger is created with the new setting.

## Google Apps Script send email limits

### Free and Workspace accounts

These are the numbers on [Google's quotas page](https://developers.google.com/apps-script/guides/services/quotas), checked on December 29, 2026. Google can change them at any time.

![Comparison of Apps Script email limits for a free Gmail account and a Google Workspace account](/images/blog/google-apps-script-send-email-05.webp)

| Limit | Free Gmail account | Google Workspace |
|---|---|---|
| Recipients per day | 100 | 1,500 |
| Recipients per message | 50 | 50 |
| Email body | 200 KB | 400 KB |
| Attachments, total per message | 25 MB | 25 MB |
| One run of a script | 6 minutes | 6 minutes |
| All triggers together, per day | 90 minutes | 6 hours |

The daily limit counts people, and an email to 10 people uses 10. A new Workspace account may start lower: Google says trial accounts have extra limits, which are lifted after the domain has paid at least $100 and 60 more days have passed.

If you have 400 customers and a free account, the reminder script still works. It stops when the day's allowance is gone, and the next run starts at the first blank row, so the list takes at least four days. For regular newsletters use a proper email service. It handles unsubscribes, and this script doesn't.

### Checking what's left today

```js
function showEmailsLeft() {
  Logger.log("Recipients left today: " + MailApp.getRemainingDailyQuota());
}
```

Run it and read the number in the execution log. According to Google, quotas reset 24 hours after the first request, which isn't always midnight. The reminder script makes the same check before every email.

## Fix common errors

When a scheduled script fails, nothing appears on your screen. Open **Executions** in the left menu of the script editor to see each run and its error. Google also emails the person who created the trigger, with the subject ["Summary of failures for Apps Script"](https://developers.google.com/apps-script/guides/triggers/installable). Don't filter those messages away.

### Authorization is required

["Authorization is required to perform that action"](https://developers.google.com/apps-script/guides/support/troubleshooting) usually means the code uses something you haven't approved yet, often because you've just added a new part. Open the editor, run any function by hand and accept the new request.

Two other causes look similar:

- The code is inside `onEdit` or `onOpen`. Google calls these simple triggers, and [they can't send email](https://developers.google.com/apps-script/guides/triggers). Give the function another name and add it under **Triggers**.
- You're signed in to several Google accounts in one browser. Google says Apps Script doesn't support that. Use a private window with only the right account.

### Empty emails

An empty name or amount nearly always means the code is reading a different place from the one you're looking at.

| What you see | Likely cause | Fix |
|---|---|---|
| "Hello there" for everyone | A column was added or moved | Match the `const [name, ...` line to the sheet |
| No emails at all | There is no Status column, or its cells aren't blank | Add the Status header, or clear the cells |
| Form answers are blank | The question was reworded | Copy the question text from the form into the code |
| "Cannot read properties of null" | The tab was renamed | Correct the name in `getSheetByName` |

### The same email sent twice

Check for two triggers first. Open **Triggers** and look for the same function listed more than once, then delete the extra one. Ask your colleagues too, because a trigger someone else created runs from their account.

The next suspect is a script that doesn't mark its rows, or marks them all at the end. If it stops halfway, the next run starts from the top. The script in this article marks each row straight after sending.

Two runs at the same moment can also read the same blank row. The `LockService` lines prevent that: the second run sees that the first is still working and gives up.

One small gap remains. If a run is cut off after an email leaves and before the Status is saved, that one row will be sent again. Before you rerun a script that was cut off, look in your Sent folder for the last name.

## Apps Script or n8n

### When a script is simpler

Stay with Apps Script when everything happens inside Google: a sheet, a form, a PDF and an email. There's no server to look after and no extra account. It's also enough when one person looks after it and the job runs a few times a day.

A script can do more than email. For one client I wrote a [two-way MasterSheet in Apps Script](/projects/google-sheets-apps-script-two-way-mastersheet-for-rows-marked-review/) that collects every row marked "review" from many tabs and writes the edits back to where they came from. If your company uses Excel and Outlook, a VBA macro does a similar job. [This project](/projects/vba-macro-to-email-each-supervisor-their-staff-access-report-through-outlook/) prepares one email per supervisor with that person's staff in a table. It can open every email for checking, save drafts or send them, which is a good order to work in for any script like this.

### When a workflow tool is better

Look at n8n when the job leaves Google. Perhaps a new row should also send a WhatsApp message, create an invoice in your accounts program or wait two days and then check for a reply. You see the steps as boxes on a screen, so someone who doesn't read code can follow them. One [error workflow](https://docs.n8n.io/build/flow-logic/handle-errors-gracefully) can also report failures from many workflows.

The cost is setup. You need n8n's paid cloud service or your own copy, and a copy you host yourself also needs Google login credentials made in Google Cloud Console. The steps are in my guide to the [n8n and Google Sheets connection](/blog/n8n-google-sheets-integration/). I've written about [ten n8n workflows for small businesses](/blog/n8n-workflows-small-business/) and [how to run n8n yourself for free](/blog/self-host-n8n-free/).

## Common questions

### Is Apps Script free?

There's no separate charge for the scripts in this article. Google's product page says [all you need is a Gmail account](https://workspace.google.com/intl/en/products/apps-script/). What you get for nothing is limited by the daily quotas above, and a Workspace subscription raises them.

### Can I send from another address?

Yes, if that address is already set up as an alias in your Gmail settings. Use `GmailApp` in place of `MailApp`, because it accepts a `from` option:

```js
GmailApp.sendEmail("anna@example.com", "Your order", "It ships today.", {
  from: "sales@example.com"
});
```

Google says the address [must be one that `GmailApp.getAliases()` returns](https://developers.google.com/apps-script/reference/gmail/gmail-app). `GmailApp` also asks for much wider access to your mailbox. If you only want replies to go somewhere else, `replyTo` in `MailApp` is enough.

### Why did my trigger stop?

Look in **Executions** for the last run and its message. The usual reasons are:

- The code changed and needs a new permission.
- The function was renamed, and the trigger still looks for the old name.
- The daily limit for emails or trigger time was used up.
- The person who created the trigger has left or lost access. Triggers run under their creator's account, so someone else has to create it again.

### Can I send HTML emails?

Yes. Add `htmlBody` next to `body`:

```js
MailApp.sendEmail({
  to: "you@example.com",
  subject: "Your order",
  body: "Your order ships today.",
  htmlBody: "<p>Your order ships <strong>today</strong>.</p>"
});
```

Keep the plain `body` as well, for mail programs that don't show HTML. Test links and layout by sending it to yourself and opening it on a phone.

## Send it to yourself first

Copy your sheet, put your own address in three rows and run the reminder script. Read the three emails as if you were the customer. Then run it a second time and check that nothing arrives. If both runs behave, add one real customer before you add the rest.

If you'd like the emails, PDFs or approvals built around your own sheet, that's part of my [automation services](/services/). [Send me a message](/contact/) with a copy of the sheet, private details removed, and tell me who should get what, and when.
