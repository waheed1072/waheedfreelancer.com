---
title: "Google Sheets Payroll Template With Overtime"
description: "Build a weekly payroll sheet in Google Sheets with hours, overtime, deductions and payslips, plus a free copy to start from."
date: "2027-01-02"
category: "Google Sheets"
---

It's the evening before payday, and the hours are in three places: a clock-in sheet, a message from the shift manager and a note that Ben borrowed 300 in November. You add it all up, check it once and hope nobody was underpaid.

This Google Sheets payroll template puts those pieces in one file. You type the shifts, and the sheet works out the hours, splits off the overtime, takes away the deductions and fills in a payslip. I explain each formula, so you can change the parts that don't match how you pay people.

Get the [free payroll template](/downloads/google-sheets-payroll-template.xlsx). It's an .xlsx file that you load into Google Sheets:

1. Open a blank spreadsheet in Google Sheets.
2. Choose **File > Import** and upload the file.
3. Choose **Replace spreadsheet**, then **Import data**.

The results in this article come from recalculating the file in LibreOffice, so do one quick check after the import: on the Payroll tab, Anna's net pay for the week of 12/21/2026 should be 751.15.

Type in the yellow cells and leave the rest alone. The six employees, their hours, pay and email addresses are invented.

Please read this before you use it for real pay. The overtime limit, tax rates and contribution rate in the file are examples and don't match any country. Overtime, tax, deductions and pay records are set by law, and the rules differ from place to place. Enter your own, and have an accountant or payroll adviser check the first run. Where I mention US rules, they come from the official pages I link to. Open the links for the current wording.

**In this article**

1. [Is a sheet enough for your payroll?](#is-a-sheet-enough-for-your-payroll)
2. [Set up the employee list](#set-up-the-employee-list)
3. [Enter hours](#enter-hours)
4. [Calculate gross pay](#calculate-gross-pay)
5. [Handle deductions](#handle-deductions)
6. [Summarise by week and month](#summarise-by-week-and-month)
7. [Make payslips](#make-payslips)
8. [Keep your Google Sheets payroll template secure](#keep-your-google-sheets-payroll-template-secure)
9. [Common questions](#common-questions)

## Is a sheet enough for your payroll?

### Team size

The number of people matters less than how different they are. Fifteen workers on an hourly wage, all under the same overtime rule, fit in a sheet without trouble. Four people in two countries, with a pension plan and sales commission, may not.

The template has room for 25 people, 999 shifts and 999 lines of pay history. With six people on five shifts a week, that's more than half a year of shifts. Start a fresh copy each year, or sooner if the Hours tab fills up.

I built a similar sheet for a solar installation company with [21 workers and weekly overtime](/projects/google-sheets-weekly-payroll-with-overtime-calculation/). The owner had been adding up everyone's hours by hand at the end of each week. Their sheet has one tab per week, and the overtime is time and a half above 40 hours.

### What it won't do for you

A spreadsheet multiplies the numbers you give it. It doesn't:

- know your tax tables or notice when they change
- work out what you owe as the employer on top of wages
- file returns or pay anyone
- track sick pay, holiday balances or minimum wage

If a mistake in any of those would cost you a penalty, use payroll software or a payroll service for the official run. A sheet is still handy for collecting the hours and checking the result.

## Set up the employee list

![Diagram of a Google Sheets payroll template: Settings, Employees, Hours and Advances feed Payroll, which feeds the Log, Summary and Payslip](/images/blog/google-sheets-payroll-template-01.webp)

Start with the **Settings** tab. It holds the overtime limit (40), the multiplier (1.5), the first day of your work week, the number of days between the end of the week and payday, and a contribution rate. Every formula reads them from there, so a change takes one edit.

### Pay type and rate

The **Employees** tab has one row per person:

| Column | What goes in it |
|---|---|
| A Employee | The name, spelled the same way everywhere |
| B Pay type | Hourly or Salary |
| C Hourly rate | For hourly staff |
| D Weekly salary | For salaried staff |
| E Overtime? | Yes if this person is owed overtime |
| F Tax rate | An example percentage. Replace it |
| G Tax amount this week | Optional. An exact amount that replaces the rate |
| H Active? | No hides a person who has left |
| I Email | For sending payslips |

When somebody leaves, set Active to No and keep the row. Their earlier pay still has to appear in the year's totals.

### Protecting private columns

This tab shows what everyone earns. You might think of hiding columns C to G, or protecting them, and then sharing the file with the whole team. Don't.

Protection stops people from editing. Google's help page says it [shouldn't be used as a security measure](https://support.google.com/docs/answer/1218656?hl=en&co=GENIE.Platform%3DDesktop), because people can print, copy and export a protected spreadsheet. Hidden sheets can be reached too. Anyone who mustn't see the pay rates should have no access to the file at all. I come back to that in the [last section](#who-can-see-what).

## Enter hours

### One row per shift

On the **Hours** tab you enter the date, the name, the start, the end and the unpaid break in minutes. Someone who works lunch and then the evening gets two rows, and both count. Three columns calculate themselves.

Hours worked:

```text
=IF(COUNT(A2,C2,D2)<3,"",ROUND(MOD(D2-C2,1)*1440-E2,0)/60)
```

Sheets stores a time as part of a day, so end minus start gives a fraction. `MOD(...,1)` keeps it correct when a shift passes midnight: 10:00 PM to 6:30 AM is 8.5 hours, and 8 after a half-hour break. Multiplying by 1,440 turns the fraction into minutes. Dividing by 60 makes decimal hours.

Week start:

```text
=IF(A2="","",A2-MOD(WEEKDAY(A2,2)-Settings!$B$2,7))
```

This returns the Monday of the shift's week, or whichever day you chose in Settings. A night shift belongs to the day it started. If your rules split a shift at midnight, enter it as two rows, one ending at 12:00 AM and one starting then.

### Drop-downs and checks

Names come from a drop-down list, because "Anna Redd" would never be matched to Anna Reed's pay. To add one to a sheet of your own:

1. Select the name cells.
2. Choose **Insert > Dropdown**.
3. Under Criteria, pick **Dropdown from a range** and select the names on Employees.

By default, Google Sheets [rejects an entry that isn't on the list](https://support.google.com/docs/answer/186103?hl=en&co=GENIE.Platform%3DDesktop). Pasted data can still bring in a wrong name, so the last column checks every row again.

![Hours tab with one row per shift, a night shift of 8.00 hours outlined, and two rows marked Name? and Missing](/images/blog/google-sheets-payroll-template-02.webp)

| Check says | What happened |
|---|---|
| Missing | No date, start or end |
| Name? | The name isn't on Employees |
| Times? | The hours are zero or less |
| Long shift | Over 14 hours, often AM and PM mixed up |
| Repeat | Same person, date and start time twice |

### Copying from a timesheet

If your staff already fill in a timesheet, paste from it. Use **Edit > Paste special > Values only**, or `Ctrl+Shift+V`, so you don't overwrite the template's formats. Then read down the Check column.

My [Excel timesheet with overtime](/blog/employee-timesheet-excel-overtime/) records lunch as two times. This template wants minutes, and you can convert them in a spare column of the timesheet:

```text
=ROUND(MOD(E2-D2,1)*1440,0)
```

D2 is when lunch started and E2 is when it ended.

Dates are the other thing to watch. If a pasted date sits on the left of its cell, it's probably text, and the row will say Missing. Typing it again fixes one row. For a whole column, select it and try **Format > Number > Date**.

If the hours live in another Google Sheet, [`IMPORTRANGE`](https://support.google.com/docs/answer/3093340?hl=en-GB) can pull them in. Do it in one direction only, from the hours file into the payroll file. Google says that once access is granted, any editor of the receiving file can pull from any part of the source. Pulling from payroll into a staff file would open your payroll to everyone who edits that file.

## Calculate gross pay

The **Payroll** tab works out one week at a time. Type any date from the week in the yellow cell, C1, and it lists every active employee with their hours and pay.

![Payroll tab for one week, with Anna Reed's 3.50 overtime hours and 105.00 overtime pay outlined in red](/images/blog/google-sheets-payroll-template-03.webp)

### Normal hours

First, add up each person's hours for the week:

```text
=SUMIFS(Hours!$G$2:$G$1000,Hours!$B$2:$B$1000,$C6,Hours!$H$2:$H$1000,$A6)
```

That reads: add column G where the name matches C6 and the week start matches A6. [`SUMIFS` works the same way in Excel](/blog/sumifs-countifs-averageifs-excel/). Normal hours are the total less the overtime, and normal pay is those hours times the rate, rounded to two decimals.

### Overtime

```text
=IF(Employees!E2="Yes",MAX(0,E6-Settings!$B$3),0)
```

E6 is the week's hours and B3 is the limit. `MAX` turns a negative answer into 0 for anyone below the limit. Overtime pay is then:

```text
=ROUND(G6*H6*Settings!$B$4,2)
```

Anna worked 43.5 hours in the week of December 21, 2026. Her 40 normal hours at 20.00 come to 800.00. The other 3.5 hours, at 20.00 times 1.5, add 105.00, so her gross pay is 905.00.

The template has a weekly limit only. That fits the [US federal rule](https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay), which gives covered employees at least time and a half for hours over 40 in a workweek and doesn't let you average two weeks together. If you have a daily limit or a holiday rate, use the timesheet article linked above. It covers both.

Bonuses can change the overtime rate as well. Under the federal rule, overtime is based on a "regular rate" that includes most other pay for the work, not just the hourly wage. The template doesn't handle that.

### Salaried staff

A salary doesn't always mean no overtime. In the US, the exemptions are [narrowly defined](https://www.dol.gov/agencies/whd/compliance-assistance/handy-reference-guide-flsa), and the Department of Labor tells employers to check the exact terms. So the template asks about overtime separately:

- **Overtime No.** Ella gets 950.00 every week, whatever hours are entered.
- **Overtime Yes.** Frank earns 880.00 for a 40-hour week, which is 22.00 an hour. He worked 42 hours, so he gets 2 × 22.00 × 1.5 = 66.00 on top.

The second line assumes the salary covers hours up to your weekly limit. If it was agreed for 45 hours, or for however many hours the job takes, the US calculation is different, and the fact sheet has worked examples.

A salaried person who starts or leaves in the middle of a week still gets a full week's pay here. For that one week, change the salary to the amount due, and change it back after you close the week.

## Handle deductions

![Bar chart from Ben's gross pay of 749.25, less tax, contribution and an advance repaid, to net pay of 586.86](/images/blog/google-sheets-payroll-template-04.webp)

### Rates as inputs

The template takes a percentage of gross pay for tax and another for a contribution, such as a pension or social security. Both are in yellow cells, and both are examples.

Real income tax is rarely one flat percentage. In the US, for instance, the [IRS withholding method](https://www.irs.gov/pub/irs-prior/p15t--2026.pdf) depends on how often you pay and on what the employee wrote on Form W-4. That link is the 2026 edition, and the amounts for each year are in that year's edition. For this reason Employees has the column **Tax amount this week**. Work out the exact figure with your tax office's tables or calculator, type it in, and it's used in place of the percentage:

```text
=IF(Employees!G2<>"",Employees!G2,ROUND(K6*Employees!F2,2))
```

Clear that column before you start the next week, or last week's tax will be used again.

Some deductions come off before tax, and some contributions stop at a yearly maximum. The template does neither. If that applies to you, ask your accountant for the order and change the formulas to match.

### Advances and loans

Ben got an advance of 300.00 in November and pays back 50.00 a week. On the **Advances** tab, that's one row marked Given and a row marked Repaid for each week, dated inside that week. The small table beside it shows what he still owes, which is 50.00 after the week of December 21.

Payroll picks up the repayments for the week you've chosen:

```text
=SUMIFS(Advances!$D$2:$D$200,Advances!$B$2:$B$200,$C6,
 Advances!$C$2:$C$200,"Repaid",Advances!$E$2:$E$200,$A6)
```

Get the repayment plan in writing, signed by the employee, and check what you're allowed to take back. US federal law, for example, doesn't allow [some deductions](https://www.dol.gov/agencies/whd/compliance-assistance/handy-reference-guide-flsa), such as cash shortages and uniforms you require, if they take pay below the minimum wage or cut into overtime. Local rules can be stricter.

### Net pay

```text
=ROUND(K6-L6-M6-N6,2)
```

That's gross less tax, contribution and repayment. For Ben: 749.25 − 74.93 − 37.46 − 50.00 = 586.86.

Each line ends with a check. It says "No hours" for an hourly worker with an empty week, "Fix Hours" if one of that person's shifts has a problem, and "Net below zero" when the deductions are larger than the pay. Cell C3 counts the faulty shift rows, including the ones with a name it can't match. Don't pay anyone until C3 is 0 and every line says OK.

## Summarise by week and month

The reports don't read the Payroll tab, which only ever shows one week. They read the **Log**, where each finished week is pasted as plain values. [Closing a pay period](#closing-a-pay-period) explains how.

### QUERY or SUMIFS

The **Summary** tab uses `SUMIFS`, because it works the same in Google Sheets and Excel. This is the month's gross pay, with the first day of the month in H14:

```text
=SUMIFS(Log!$K$2:$K$1000,Log!$B$2:$B$1000,">="&$H14,
 Log!$B$2:$B$1000,"<"&EDATE($H14,1))
```

Months go by payday, which is column B of the Log. The week that began on November 23 was paid on December 3, so it counts in December. Ask your accountant whether your reports should follow payday or the days worked.

`QUERY` exists only in Google Sheets, and it's good for questions you didn't plan for. Type this in an empty tab:

```text
=QUERY(Log!A1:O1000,
 "select C, sum(K), sum(O)
  where B >= date '2026-12-01' and B < date '2027-01-01'
  group by C
  label sum(K) 'Gross pay', sum(O) 'Net pay'", 1)
```

With the sample Log you should get:

| Employee | Gross pay | Net pay |
|---|---|---|
| Anna Reed | 3,130.00 | 2,597.90 |
| Ben Castillo | 2,846.69 | 2,219.68 |
| Carla Mendez | 3,264.00 | 2,611.20 |
| Dan Fisher | 1,567.50 | 1,363.71 |
| Ella Novak | 3,800.00 | 2,926.00 |
| Frank Osei | 3,619.00 | 2,931.39 |

Dates inside the query have to be written as year, month, day with the word `date` in front, as [Google's query reference](https://developers.google.com/chart/interactive/docs/querylanguage) shows.

### Year to date

Type a year in B1 of Summary to see each person's gross, tax, contribution and net for that year, again by payday. The payslip has its own year-to-date line, which stops at the payday you're looking at.

Three checks on the right should all be 0. They compare the monthly and employee totals, test that gross less deductions equals net in the Log, and look for a person whose week was pasted twice.

Once wages are paid, they belong in your accounts too. My guide to [bookkeeping in Excel](/blog/how-to-do-bookkeeping-in-excel/) covers that side.

## Make payslips

### One payslip page with a drop-down

![Payslip for Anna Reed for the week of 12/14/2026 with the employee and week drop-downs outlined and net pay of 713.80](/images/blog/google-sheets-payroll-template-05.webp)

On the **Payslip** tab, choose a name and a week. Every figure is looked up in the Log with the same kind of formula:

```text
=SUMIFS(Log!$K$2:$K$1000,Log!$C$2:$C$1000,$B$4,Log!$A$2:$A$1000,$B$5)
```

Only closed weeks appear in the list. That's deliberate: a payslip should show what was paid, even if the rate changes next month. If the status cell says "Not in Log" or "In Log twice", the figures stay blank.

To save one as a PDF, choose **File > Print**, pick [**Current sheet**](https://support.google.com/docs/answer/7663148?hl=en&co=GENIE.Platform%3DDesktop) and save it as a PDF from your browser's print window. Look at the preview first, so you don't send somebody the whole workbook. The law may also say what a payslip has to show, so compare this one with your local list.

### Emailing them as PDFs

With a few people, save each PDF and attach it yourself. With more, a short Apps Script can go through the list. It needs the `tabToPdf` function from my article on how to [send email from Google Sheets with Apps Script](/blog/google-apps-script-send-email/#attach-the-sheet-as-a-pdf), pasted into the same project, along with this:

```js
function emailPayslips() {
  const WEEK = "12/14/2026"; // week start, exactly as the Log shows it

  const file = SpreadsheetApp.getActive();
  const log = file.getSheetByName("Log");
  const slip = file.getSheetByName("Payslip");
  const people = file.getSheetByName("Employees").getDataRange().getDisplayValues();
  const emails = new Map(people.map(row => [row[0], row[8].trim()]));

  const shown = log.getDataRange().getDisplayValues();
  const values = log.getDataRange().getValues();

  for (let i = 1; i < shown.length; i++) {
    const name = shown[i][2];
    const email = emails.get(name);
    if (shown[i][0] !== WEEK || shown[i][15] !== "" || !email) continue;

    slip.getRange("B4").setValue(name);
    slip.getRange("B5").setValue(values[i][0]);
    SpreadsheetApp.flush();

    // Stop if the payslip isn't this person's, or the net pay differs
    const matches = slip.getRange("B4").getDisplayValue() === name &&
      slip.getRange("B6").getDisplayValue() === "Ready" &&
      slip.getRange("D19").getDisplayValue() === shown[i][14];
    if (!matches) throw new Error("Payslip doesn't match the Log: " + name);

    const pdf = tabToPdf("Payslip", "Payslip " + WEEK.replace(/\//g, "-"));
    MailApp.sendEmail(email, "Your payslip, week of " + WEEK,
      "Hello " + name + ",\n\nYour payslip is attached.",
      { attachments: [pdf], name: "Oak Street Bakery" });
    log.getRange(i + 1, 16).setValue("Sent"); // column P
  }
}
```

Change the week at the top, the business name at the bottom and the wording of the email. The code follows the template's layout, so if you move a column or cell, the numbers in it have to change too.

Before each email, the script checks that the name on the payslip is right and that the net pay matches the Log. If not, it stops. It writes "Sent" in column P of the Log, so running it again skips the people who already have theirs, and it passes over anyone without an email address.

This code was checked with made-up data outside Google, not in a live account. Test it on a copy first, with your own address in every row of Employees. Keep other people out of the file while it runs, because someone changing the drop-down halfway could switch the payslip. And ask your staff whether they're happy to get payslips by email, since not everyone has a private inbox.

## Keep your Google Sheets payroll template secure

### Who can see what

![Table showing who needs the hours file, the payroll file and their own payslip, with No for managers and employees under payroll](/images/blog/google-sheets-payroll-template-06.webp)

Use two files. Staff or shift managers enter hours in one, and the payroll file stays with the one or two people who run payroll. Then, in the payroll file:

1. Click **Share** and set general access to **Restricted**, so only people you've added can open it.
2. Give your accountant Viewer access, or send a copy.
3. In the sharing settings, decide whether editors can change permissions. Google says [they can by default](https://support.google.com/drive/answer/7166529?hl=en-MQ).
4. Turn on [2-Step Verification](https://support.google.com/accounts/answer/185839?hl=en&co=GENIE.Platform%3DDesktop) for every account that can open the file.

Keep ID numbers and bank account numbers out of the sheet if you can. None of the formulas need them, and your bank already has the account details.

Protection is still worth having, to prevent accidents. Go to **Data > Protect sheets and ranges** and protect Payroll, Summary and the heading rows, so that nobody types over a formula.

### Version history

Google Sheets keeps earlier versions under **File > Version history**. Name the current version each payday, for example "Paid 12/31/2026". Google says unnamed versions [may be merged](https://support.google.com/docs/answer/190843?hl=en&co=GENIE.Platform%3DDesktop), and naming one prevents that.

For one cell, right-click it and choose **Show edit history** to see who changed it. Google warns that some changes might not appear there, so don't treat it as a full audit trail.

### Closing a pay period

This is the step people skip, and it's the one that keeps your history correct. If old weeks were still formulas, a raise for Anna in January would also change what the sheet says she earned in November.

1. On Payroll, choose the week. Check that C3 is 0 and every line says OK.
2. Compare the total with last week's. If it's very different, find out why.
3. Select the employee lines, columns A to O, and copy them. Leave out the headings and the total.
4. In the Log, click column A of the next empty row and choose **Edit > Paste special > Values only**.
5. Go back to Payroll. Each line should now say "Already in Log".
6. Look at the three checks on Summary, name the version, then make the payslips.

If you find a mistake after paying, don't edit the old line. Ask your accountant how to correct it in the next pay period, and write down what you did.

Save a copy of the finished year as well, outside your main Google account. In the US, employers covered by the federal law must [keep payroll records for at least three years](https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping), and time cards for two. Other countries and states have their own periods.

## Common questions

### Is it safe to run payroll in Google Sheets?

It can be, for a small team, if very few people can open the file and each of them uses 2-Step Verification. The likely dangers are a file shared too widely and a formula someone typed over. Keep hours and pay in separate files, protect the formula tabs and paste finished weeks as values.

### How do I calculate overtime?

Add up the hours for the week, subtract the limit and multiply what's left by the overtime rate. With 43.5 hours in B2, a limit of 40 and a rate of 20.00 in C2, `=MAX(0,B2-40)*C2*1.5` gives 105.00. Check which limit and rate apply to you first.

### Can it make payslips?

Yes. Close the week in the Log, choose a name and a week on the Payslip tab, and save the page as a PDF. The sample shows hours, rates, deductions, net pay and year to date. Add anything else your local law asks for.

### When should I use payroll software?

Use it when you have to file payroll taxes yourself, when people work under different tax rules, or when nobody has time to keep the rates up to date. It's also the safer choice if the whole process depends on one person who understands the sheet.

## Run it next to your old method first

For two or three pay periods, work out the pay your usual way and in the sheet, and compare the totals for each person. When they differ, find the reason before you trust either one. After that, clear the sample data from Hours, Advances and the Log, put in your own people, and close your first week.

If you need daily overtime, several pay rates, tips or a monthly run, I can build it around the way you pay people. That's part of my [automation services](/services/). [Send me a message](/contact/) with your current sheet, names and pay details removed.
