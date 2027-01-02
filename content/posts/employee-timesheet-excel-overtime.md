---
title: "Excel Timesheet With Overtime and Lunch Breaks"
description: "Build an Excel timesheet that handles lunch breaks, overtime and night shifts, with every formula explained and a free template."
date: "2026-12-27"
category: "Small Business"
---

Adding up one person's hours on paper takes a few minutes. Do it for eight people, with lunch breaks, a night shift and someone who stayed late on Thursday, and it takes an evening. Then somebody says their pay is wrong, and you have to do it again to find out.

This guide builds an Excel timesheet with overtime calculation, one formula at a time. You type when people started, ate and finished. Excel works out the hours, splits off the overtime and adds up the pay.

You can follow along with the [free timesheet template](/downloads/employee-timesheet-excel-overtime.xlsx). Its four employees, their hours and their rates are invented. Type in the yellow cells and leave the rest alone.

One warning before the formulas. Overtime, breaks and holiday pay are set by law, by contract or by both, and the rules change from place to place. The limits and rates in the template are examples. Replace them with the ones that apply to you, and ask your labor office or an employment adviser if you aren't sure what they are.

**In this article**

1. [Plan the timesheet first](#plan-the-timesheet-first)
2. [Build the layout](#build-the-layout)
3. [Calculate the hours](#calculate-the-hours)
4. [Excel timesheet with overtime calculation: the formulas](#excel-timesheet-with-overtime-calculation-the-formulas)
5. [Work out the pay](#work-out-the-pay)
6. [Make a pay period summary](#make-a-pay-period-summary)
7. [Fix common errors](#fix-common-errors)
8. [Protect the sheet](#protect-the-sheet)
9. [Common questions](#common-questions)

## Plan the timesheet first

Three decisions change the formulas, so make them before you open Excel.

### Weekly, fortnightly or monthly

Match the timesheet to the day you pay people. If you pay every two weeks, one file covers 14 days.

Monthly periods are awkward with weekly overtime. December 2026 starts on a Tuesday and ends on a Thursday, so the first and last weeks of the month are cut in two, and a week you can only see half of can't be tested against a 40-hour limit. If your overtime is weekly, use periods made of whole weeks. The template shows CHECK when the two don't fit together.

### Daily or weekly overtime

With daily overtime, every day has its own limit. With weekly overtime, only the total for the week counts. The same hours can give different answers. Here is Nora's first week in the template:

| Day | Hours | Over 8 in the day |
|---|---|---|
| Monday | 10.00 | 2.00 |
| Tuesday | 8.00 | 0.00 |
| Wednesday | 8.00 | 0.00 |
| Thursday | 9.00 | 1.00 |
| Friday | 5.00 | 0.00 |
| Total | 40.00 | 3.00 |

She has 3 hours of overtime under a daily limit of 8, and none under a weekly limit of 40.

Real rules differ in the same way. The US federal rule is weekly: [covered employees get at least time and a half](https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay) for hours over 40 in a workweek, and you can't average two weeks together. California [also has a daily limit](https://www.dir.ca.gov/dlse/faq_overtime.htm) of 8 hours, with double pay after 12. I checked both pages on December 27, 2026. Other countries have their own limits.

### Who fills it in

If one person types everything from paper cards, a single sheet with all the names is easiest. That's how the template works. If each employee fills in their own hours, you may prefer a tab or a file per person, so nobody sees or edits anyone else's times. You then need a summary that collects the tabs.

I rebuilt one like that for a US home-care business, with [26 person tabs feeding two summaries](/projects/employee-and-contractor-timesheets-with-automatic-pay-period-summaries/). A new person needs a copy of the timesheet tab and their name in the summary list.

## Build the layout

![Diagram of an Excel timesheet with overtime calculation, from Settings and Employees to Timesheet, Summary and Sign Sheet](/images/blog/employee-timesheet-excel-overtime-01.webp)

### Settings for hours and rates

Put every rule in one place, on a sheet called Settings. If a limit is typed inside 200 formulas and then changes, you'll miss one.

| Cell | Setting | Example |
|---|---|---|
| B2 | Period start | 12/14/2026 |
| B3 | Days in the period | 14 |
| B5 | First day of the work week (1 = Monday) | 1 |
| B6 | Overtime method: Weekly, Daily or Both | Weekly |
| B7 | Daily limit | 8 |
| B8 | Weekly limit | 40 |
| B9 | Overtime multiplier | 1.5 |
| B10 | Special day multiplier | 2 |
| B11 | Round each day to the nearest (minutes) | 1 |

Next to it are two short lists: which weekdays get a special rate, and the dates of your holidays. Names and hourly rates go on their own sheet, Employees. That one shows what people earn, so think about who gets the file.

### Date, start, lunch and finish columns

On the Timesheet sheet, each row is one person on one day:

- **A:** Date
- **B:** Employee
- **C:** Start
- **D:** Lunch Out
- **E:** Lunch In
- **F:** Finish

Type times as `9:00 AM` or `17:30`. Leave a space before AM or PM, because `9:00AM` may be stored as text, and Excel can't calculate with text. To refuse bad entries, select the four time columns, open **Data > Data Validation**, choose **Time** under Allow, and set it between 0:00 and 23:59.

Use lunch columns for unpaid breaks only. In the US, for example, [short breaks of about 20 minutes or less count as working time](https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked), while a meal period, typically 30 minutes or more, generally doesn't if the person is fully off duty. Check what your own rules say.

### Drop-downs for employees

"Sam Ortiz" and "Sam Ortiz " with a space at the end are two people to Excel, and the second one won't get paid. So choose names from a list:

1. Select column B, without the header.
2. Go to **Data > Data Validation** and choose **List**.
3. In **Source**, select the names on the Employees sheet.

People can still paste a wrong name over the list. The Check column in the template catches that and shows "Name?". It also flags a half-filled lunch, a repeated day, a date outside the period and a shift longer than 14 hours, which usually means AM and PM were mixed up.

## Calculate the hours

### Finish minus start

Excel stores a time as part of a day. Noon is 0.5 and 6:00 AM is 0.25. That's why you can subtract one time from another:

```text
=F2-C2
```

With a start of 9:00 AM and a finish of 5:30 PM, the result is 8:30, formatted as `h:mm`.

### Taking lunch away

Lunch is a second subtraction. Take it off the first one:

```text
=(F2-C2)-(E2-D2)
```

If lunch was 12:30 PM to 1:00 PM, the answer is 8:00. When both lunch cells are empty, that part is zero and nothing comes off.

Some businesses take off a fixed 30 minutes and don't record the times. The formula is `=(F2-C2)-TIME(0,30,0)`. Be careful with it. People sometimes work through lunch, and an automatic deduction then takes away hours they really worked.

### Shifts that pass midnight

Leo starts at 10:00 PM and finishes at 6:30 AM. The simple formula gives a negative time, because 6:30 is earlier than 22:00 on the clock, and Excel fills the cell with `########`. `MOD` fixes it:

```text
=MOD(F2-C2,1)
```

`MOD` returns the remainder after a division. For a negative result it adds one whole day, and for a normal shift it changes nothing, so you can use the same formula in every row. Leo gets 8:30, less his half-hour break. Put `MOD` around the lunch part too, in case somebody goes on break at 11:45 PM.

![Timesheet rows with start, lunch out, lunch in, finish and hours, and the night shift result of 8.00 outlined in red](/images/blog/employee-timesheet-excel-overtime-02.webp)

I used `MOD` for the same reason in a [weekly payroll sheet for a solar installation company](/projects/google-sheets-weekly-payroll-with-overtime-calculation/), where 21 workers' clock-in and clock-out times had been added up by hand.

This only works for shifts shorter than 24 hours. The template also gives every hour of a shift to the day it started. Leo's Thursday night shift on December 24 runs into Christmas Day, and all 8 hours count as Thursday. If your rules split a shift at midnight, this template isn't built for that, because it allows one row per person per day.

### Turning time into decimal hours

Pay needs hours as a number. 8 hours and 20 minutes is 8.33 hours, not 8.20, and typing it as 8.20 underpays the person by 8 minutes. A day has 24 hours, so multiply:

```text
=(MOD(F2-C2,1)-MOD(E2-D2,1))*24
```

Then change the cell's format from Time to **Number**. The template's version is longer:

```text
=IF(COUNT(C2,F2)<2,"",ROUND(ROUND((MOD(F2-C2,1)-MOD(E2-D2,1))*1440,0)
 /Settings!$B$11,0)*Settings!$B$11/60)
```

`COUNT` leaves the cell empty until there is both a start and a finish. Multiplying by 1,440 turns the time into minutes, which can be rounded to whole numbers, and dividing by 60 makes hours. The dollar signs hold the settings cell still when you copy the formula down, which I explain in my [guide to cell references](/blog/excel-cell-references-relative-absolute-mixed/).

## Excel timesheet with overtime calculation: the formulas

The template splits each day into four columns: Special Hours, Daily Overtime, Weekly Overtime and Normal Hours. They always add up to the day's hours, so nothing gets paid twice or lost.

### Over a daily limit

```text
=MAX(0,G2-Settings!$B$7)
```

G2 holds the day's hours. On a 10-hour day with a limit of 8, the answer is 2. `MAX` turns a negative result, from a short day, into 0. Some people write this with `IF`, and it comes to the same thing.

### Over a weekly limit

For one week in one block, it's just as short: `=MAX(0,SUM(G2:G8)-40)`. A list with several people and several weeks takes more work.

First you need to know which week each row belongs to. Column H finds the first day of that week:

```text
=A2-MOD(WEEKDAY(A2,2)-Settings!$B$5,7)
```

`WEEKDAY` with a 2 numbers the days from Monday (1) to Sunday (7). December 18, 2026 is a Friday, so with weeks starting on Monday the result is December 14.

Next, add up that person's hours for the week, up to and including this row's date, and see how far they are over the limit:

```text
=MAX(0,MIN(G2,SUMIFS(G$2:G$201,B$2:B$201,B2,H$2:H$201,H2,
  A$2:A$201,"<="&A2)-Settings!$B$8))
```

`SUMIFS` adds the hours where the name matches, the week matches and the date isn't later. `MIN` makes sure a day never gets more overtime than the hours worked that day.

![Sam's week in Excel, where the running total reaches 43.50 on Friday and 3.50 hours become weekly overtime](/images/blog/employee-timesheet-excel-overtime-03.webp)

Because the overtime sits on the day it happened, you can answer "which day was that for?" without opening another sheet.

The template formula has two extra parts. It checks the method in Settings, and for the Both method it takes the daily overtime out of the running total before testing the weekly limit. An hour already paid as daily overtime shouldn't be counted again as weekly overtime.

### Weekends and holidays

Not every place pays extra for these. The US federal law [doesn't require overtime pay](https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay) for weekends or holidays as such, but a contract can. If yours does, the test is:

```text
=IF(OR(INDEX(Settings!$F$2:$F$8,WEEKDAY(A2,2))="Yes",
  COUNTIF(Settings!$H$2:$H$16,A2)>0),G2,0)
```

`INDEX` reads Yes or No for that weekday, and `COUNTIF` looks for the date in the holiday list. A match moves the whole day into Special Hours. In the sample, Sunday and December 25 are special, so Leo's Sunday shift gives 8 special hours and Priya's Christmas shift gives 4.

I made a choice here that you should check. Special hours still count toward the 40-hour limit, because the person did work them. The template also refuses a special rate below the overtime rate, so nobody loses out when a holiday shift would have been overtime anyway. If your agreement treats this differently, the formula has to change.

## Work out the pay

### Normal and overtime rates

Multiply each type of hours by its rate:

```text
Normal pay:    =ROUND(C4*G4,2)
Overtime pay:  =ROUND(D4*G4*Settings!$B$9,2)
Special pay:   =ROUND(E4*G4*Settings!$B$10,2)
```

These are on the Summary sheet, where column G holds the hourly rate. Over the two weeks Sam has 77 normal hours at 22.50, which is 1,732.50. His 3.5 overtime hours at time and a half come to 118.13. Together that's 1,850.63.

This is gross pay, before tax and other deductions. The template doesn't calculate those (my [Google Sheets payroll template](/blog/google-sheets-payroll-template/) has places for deductions and payslips), and the hourly rate may not be the whole story either. In the US, for instance, overtime is based on the "regular rate", which includes most other pay for the work, so bonuses can raise it. Ask your payroll provider if you pay anything on top of the hourly wage.

### Rounding rules

Exact minutes are the simplest policy and the easiest one to defend. The template starts with that.

If you're allowed to round and want to, change B11 in Settings to 5, 6 or 15. It rounds the day's total to the nearest step, up or down. With 15, a day of 7 hours 52 minutes becomes 7.75 hours, and 7 hours 53 minutes becomes 8.00.

US guidance shows where the danger is. The Department of Labor [accepts rounding to the nearest quarter hour](https://www.dol.gov/agencies/whd/fact-sheets/53-healthcare-hours-worked), but says an employer who always rounds down may break the law. So stay away from `ROUNDDOWN` in a timesheet, and check that rounding is allowed where you are, because local rules can be stricter.

Round the money once, for each type of pay, as the formulas above do. If you only format a cell to show two decimals, Excel keeps the hidden ones, and the total can be a cent away from the lines above it.

## Make a pay period summary

### SUMIFS by employee

The Summary sheet has one row per person. This formula adds up the normal hours for the name in A4:

```text
=SUMIFS(Timesheet!$L$2:$L$201,Timesheet!$B$2:$B$201,$A4)
```

Change the first range to column I for special hours. For overtime, add two of them together, one for column J and one for K. The names come from the Employees sheet by themselves, so a new employee appears as soon as you add them there.

![Pay period summary by employee with normal, overtime and special hours, rate and a gross pay total of 5,770.30](/images/blog/employee-timesheet-excel-overtime-04.webp)

Below the table are three checks: the number of Timesheet rows that need attention, the hours on Timesheet minus the hours on Summary, and whether the period is made of whole weeks. The second one should be 0.00. If it isn't, some hours belong to a name that isn't on the Employees sheet. Don't pay anyone until all three say OK.

After you've paid, record the total in your accounts. My article on [bookkeeping in Excel](/blog/how-to-do-bookkeeping-in-excel/) covers that side.

### A page to print and sign

The Sign Sheet shows one person's whole period on one page. Pick a name in the yellow cell, and every day fills in with its times and hours. There are two lines at the bottom, for the employee and the manager.

It uses the same function, with the date and the name as conditions:

```text
=SUMIFS(Timesheet!$G$2:$G$201,Timesheet!$A$2:$A$201,$A7,
  Timesheet!$B$2:$B$201,$B$3)
```

`SUMIFS` can fetch a start time as well, because a time is a number and there's only one row for that person and day. A signature before payday is worth the paper. It's easier to correct Tuesday's finish time now than to argue about it next month.

## Fix common errors

![Table of five Excel time display problems, such as 16:00 for 40 hours, with the cause and the fix for each](/images/blog/employee-timesheet-excel-overtime-05.webp)

### Hours showing as a date

You expected 8.5 and got 01/08/1900. The number is fine, but the cell has a date format. Excel counts days from the start of 1900, so 8.5 is the eighth day of January. A time such as 8:30 shows as 01/00/1900 for the same reason.

Press `Ctrl+1` and choose **Number** for decimal hours, or type `h:mm` under **Custom** for a time. The value doesn't change, only the way it's shown. My article on [custom number formats](/blog/professional-excel-formatting/#custom-number-formats) has more of these codes.

### Totals that restart at 24

Five days of 8:00 add up to 40:00, but the cell says 16:00. The `h:mm` format shows a clock, and a clock starts again after 24 hours. Use this custom format for totals:

```text
[h]:mm
```

The square brackets tell Excel to keep counting. It's the fix on [Microsoft's page about adding time](https://support.microsoft.com/en-gb/office/add-or-subtract-time-16aa6697-6d6e-49c1-8e2c-3398a7cad6ad) too. Decimal hours don't have this problem, which is one more reason to convert before you add.

### Rows of hash signs

Two things cause `########`, and Microsoft [lists both](https://support.microsoft.com/en-us/excel/how-to-correct-a-error). The column may be too narrow, so double-click the right edge of its header to widen it. If the signs stay, the result is a negative date or time. In a timesheet that's nearly always a night shift without `MOD`, or a start and finish typed the wrong way round.

`MOD` hides the second mistake. If someone enters 5:00 PM to 9:00 AM for a day shift, the formula sees a 16-hour night. That's why the template warns about long shifts.

## Protect the sheet

### Unlocking input cells only

One typed-over formula can underpay someone for months before anyone notices. Lock the formulas and leave the typing cells open:

1. Select the cells people type in, such as A2:F201 on Timesheet.
2. Press `Ctrl+1`, open the **Protection** tab and clear **Locked**.
3. Go to **Review > Protect Sheet** and click OK. A password is optional.

All cells start out locked, but the lock does nothing until the sheet is protected. The template is already set up this way, with no password, so you can go to **Review > Unprotect Sheet** and change the formulas.

Protection stops accidents. It doesn't hide pay rates, because someone who can open the file can get to them. If staff will see the file, keep the rates and the Summary in a separate workbook.

### Keeping one copy per period

Don't clear last period's hours to make room for new ones. Save a copy first:

1. Finish the checks and get the pages signed.
2. Choose **File > Save As** and name the new file by its period, such as `Timesheet 2026-12-28.xlsx`.
3. In the new file, clear the yellow cells on Timesheet and change the period start in Settings.

The old file stays as the record of what you paid and why. Many countries say how long you must keep time and pay records, so look up your own rule before you delete anything.

Rotas with shift codes, leave and allowances need more than this layout. I built one for a UK quarry operator, a [shift tracker for two sites](/projects/yard-and-quarry-shift-tracker-automatic-leave-allowances-and-staffing-hours/) that counts leave by code and adds up weekly staffing hours.

## Common questions

### How do I subtract lunch in Excel?

Subtract the length of the break from the length of the shift: `=(F2-C2)-(E2-D2)`, where C is start, D is lunch out, E is lunch in and F is finish. For a fixed break, use `=(F2-C2)-TIME(0,30,0)`. If shifts can pass midnight, write `MOD(F2-C2,1)` instead of `F2-C2`.

### Why does my total show 00:00?

There are three usual reasons:

- The total is exactly 24 hours, or 48, and the format is `hh:mm`. Use `[h]:mm`.
- The hours are decimals, such as 8, in a cell with a time format. Excel reads 8 as eight whole days. Change the format to **Number**.
- The times are stored as text, and `SUM` skips text. Test one with `=ISNUMBER(C2)`. If it says FALSE, type the time again with a space before AM or PM.

### How do I calculate night shift hours?

Use `=MOD(F2-C2,1)` for the length of the shift, and multiply by 24 for decimal hours. A shift from 10:00 PM to 6:30 AM gives 8.5. Then take off the unpaid break. For shifts of 24 hours or more, enter the date and the time together in both cells and subtract normally.

### Can staff fill this in on a phone?

They can. Microsoft says [basic editing in the Excel app is free](https://support.microsoft.com/en-us/accounts-billing/subscriptions/microsoft-365-system-requirements) on phones and other devices with screens up to 10.1 inches (checked December 27, 2026). The wide sheet is awkward on a small screen, though, and everyone could see everyone's hours. A short form that sends each entry to a spreadsheet is usually easier for them, and you do the checking on a computer.

## Test it on last month's hours

Before you pay anyone from a new timesheet, type in a period you've already paid. If the totals agree, start using it. If they don't, find out which side is wrong. It could be the sheet, a setting, or the old way of adding up.

Need one with your own overtime rules, a tab per person or a payroll export? That's part of my [Excel automation and VBA services](/services/). [Send me your current timesheet](/contact/) with the names removed, and tell me how you work out overtime today.
