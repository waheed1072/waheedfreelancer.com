---
title: "How to Do Bank Reconciliation in Excel (With Formulas)"
description: "Match your bank statement to your books in Excel with formulas, find what's missing and prepare the reconciliation statement."
date: "2026-12-29"
category: "Small Business"
---

Your books say the business has 7,085.34. The bank says 6,511.69. Somewhere in a month of deposits and payments there are 573.65 worth of reasons, and ticking off lines with a pen is a slow way to find them.

This guide shows how to do bank reconciliation in Excel with formulas. You put the bank statement and your own records in two tables, let `COUNTIFS` mark every line that appears in both, and spend your time only on the lines that don't. Then you set out the leftovers in a short statement that proves both balances are right.

You can follow along with the [free practice workbook](/downloads/bank-reconciliation-in-excel.xlsx). It has 30 bank lines and 30 book lines for November 2026, with five differences planted in them. The bike repair shop is invented, and so are its customers and amounts.

If you don't keep books yet, start with [how to do bookkeeping in Excel](/blog/how-to-do-bookkeeping-in-excel/) and come back when you have a month of transactions.

**In this article**

1. [What bank reconciliation checks](#what-bank-reconciliation-checks)
2. [Prepare both lists](#prepare-both-lists)
3. [How to do bank reconciliation in Excel: match with formulas](#how-to-do-bank-reconciliation-in-excel-match-with-formulas)
4. [Work through the differences](#work-through-the-differences)
5. [Prepare the statement](#prepare-the-statement)
6. [Speed it up](#speed-it-up)
7. [A monthly routine](#a-monthly-routine)
8. [Problems that stop a match](#problems-that-stop-a-match)
9. [Common questions](#common-questions)

## What bank reconciliation checks

### Bank balance and book balance

The bank balance is the closing figure on the statement. The book balance is what your own records say you should have on the same day: opening balance, plus money in, minus money out.

Reconciling means explaining the gap between them, line by line, until nothing is left over. The IRS describes the same check for small businesses in [Publication 583](https://www.irs.gov/publications/p583). It says to do it every month, and that the adjusted bank balance should equal the adjusted checkbook balance at the end.

### Why they differ

There are only a few kinds of reason:

| Reason | Who doesn't know about it yet | Which balance you adjust |
|---|---|---|
| A check or payment hasn't cleared | The bank | Bank |
| A deposit hasn't cleared | The bank | Bank |
| Bank fees or interest | You | Books |
| A payment you forgot to record | You | Books |
| A mistake in your records | You | Books |
| A mistake by the bank | The bank | Bank |

Each side gets only the news it was missing. If you adjust the books for a check that hasn't cleared, you count that check twice.

### A small worked example

These are the five planted differences in the practice file:

![How to do bank reconciliation in Excel: bank side and book side adjusted until both show 7,046.69](/images/blog/bank-reconciliation-in-excel-01.webp)

The bank hasn't seen an evening deposit of 920.00 or a check for 385.00. The shop hasn't recorded 6.35 of interest or an 18.00 service fee, and it typed 436.20 for a parts bill that was really 463.20. After those five items, both sides come to 7,046.69.

Neither of the two starting balances was the right one. The shop really has 7,046.69 to work with, and you only know that after reconciling.

## Prepare both lists

### Getting the statement into Excel

Download the statement as a CSV or Excel file if your bank offers one. In Excel, use **Data > Get Data > From File > From Text/CSV**, look at the preview, and load it. Opening a CSV by double-clicking works too, but you get no preview, and dates can be read in the wrong order.

If all you have is a PDF, [Microsoft lists](https://support.microsoft.com/en-us/excel/import-data-from-data-sources-power-query) **From PDF** in the same menu. It shows the tables it finds in the file, and you pick the ones you want. Compare the number of lines and the totals with the PDF afterwards, because a table that runs over several pages may arrive in pieces. For a scanned statement, see how to [extract data from PDF to Excel using AI](/blog/extract-data-from-pdf-to-excel-ai/), and read its privacy section first.

Then make two sheets, `Bank` and `Books`, each with Date, Description and Amount. Click inside each list, press `Ctrl+T`, and name the tables `Bank` and `Books` on the **Table Design** tab. The formulas below use those names. My guide to [Excel tables](/blog/excel-tables-guide/) explains how they work.

### Same date and amount format

The two lists will only match if Excel sees real dates and real numbers in both. Changing the cell format doesn't turn text into a date, so test for it:

```text
=ROWS(Bank[Amount])-COUNT(Bank[Amount])
=ROWS(Bank[Date])-COUNT(Bank[Date])
```

`COUNT` counts numbers only, and a real date is a number in Excel. Both answers should be 0. Run the same pair on `Books`. If one isn't 0, some cells are text or empty, and [converting text dates to real dates](/blog/excel-dates-and-times/#converting-text-dates-to-real-dates) covers the fix.

### One column for money in and out

Many banks use two columns, one for money out and one for money in. Matching is much easier with one signed column, where money in is positive and money out is negative. With money out in C and money in in D:

```text
=ROUND(D2-C2,2)
```

![Bank export with separate money out and money in columns turned into one signed Amount column](/images/blog/bank-reconciliation-in-excel-02.webp)

`ROUND` clears away the tiny decimal leftovers that Excel can create when it subtracts. Without it, two amounts that both show 463.20 may not be equal.

Some banks give one amount column and a second column that says Debit or Credit. With the word in F and the amount in G:

```text
=IF(F2="Debit",-1,1)*ABS(G2)
```

On a bank statement, a debit is money leaving your account and a credit is money arriving. In double-entry books it's the other way around for your bank account, so check a line you recognize before you convert the whole column.

If you use my bookkeeping template, filter Transactions to `Bank` under Paid Through, and work out the amount as Money In minus Money Out.

## How to do bank reconciliation in Excel: match with formulas

### Matching on amount and date

For each bank line, ask how many book lines have the same date and the same amount. Add a column to the Bank table with:

```text
=COUNTIFS(Books[Date],[@Date],Books[Amount],[@Amount])
```

[COUNTIFS](https://support.microsoft.com/en-us/excel/functions/countifs-function) counts the rows where every condition is true. `[@Date]` means the date in this row. A 1 means the line is in the books, and a 0 means nothing matches exactly.

Leave the description out of it. The bank writes "Parts Depot 4471" and you wrote "Parts Depot, invoice 4471", and those will never be equal. Use descriptions when you look at the leftovers by eye.

### COUNTIFS to flag what's missing

Turn the count into a word you can filter:

```text
=IF(COUNTIFS(Books[Date],[@Date],Books[Amount],[@Amount])>0,"Matched","Check")
```

Do the same in the Books table with `Bank` in place of `Books`. You need both directions. The bank side finds fees and forgotten payments, and the book side finds checks and deposits the bank hasn't processed. If you test in one direction only, you miss half the problems.

### Handling equal amounts on the same day

The simple version has a hole in it. On November 16 the shop took two deposits of 45.00. If only one was recorded, both bank lines would still find that one book line, and both would say "Matched".

The fix is to number the repeats. Add a column called `Nth`:

```text
=COUNTIFS(INDEX([Date],1):[@Date],[@Date],INDEX([Amount],1):[@Amount],[@Amount])
```

`INDEX([Date],1):[@Date]` is the range from the first row of the column down to this one, so the first 45.00 gets 1 and the second gets 2. Then compare that number with the count on the other side. I call this column `Exact`:

```text
=IF([@Nth]<=COUNTIFS(Books[Date],[@Date],Books[Amount],[@Amount]),"Matched","Check")
```

The second 45.00 now needs a second 45.00 in the books. If you delete one of them from Books in the practice file, the second bank line changes to "Check", and the reconciliation is out by exactly 45.00.

![Bank table with Nth, Exact and Status columns, where two equal deposits are numbered 1 and 2](/images/blog/bank-reconciliation-in-excel-03.webp)

On the practice data, 23 of the 30 lines on each side match exactly. That leaves seven on each side.

### When dates are a day or two apart

You record a check on the day you write it, and the bank records it on the day it clears. So the next question is whether an unmatched line on the other side has the same amount and a date close by.

Put the number of days you accept in one cell and name it `DaysAllowed`. To name a cell, select it, type the name in the Name Box to the left of the formula bar, and press Enter. This counts the candidates:

```text
=COUNTIFS(Books[Amount],[@Amount],Books[Exact],"Check",
  Books[Date],">="&[@Date]-DaysAllowed,
  Books[Date],"<="&[@Date]+DaysAllowed)
```

It looks only at book lines still marked "Check", so a line that already has an exact partner can't be used again. The Status column in the workbook turns the result into words:

- **Matched:** same date, same amount.
- **Near date:** one candidate within the allowed days, and no rival on this side.
- **Look:** several lines could fit, so you decide.
- **Missing:** nothing fits.

![Four payments with the same amount in books and bank but dates one to five days apart](/images/blog/bank-reconciliation-in-excel-04.webp)

With five days allowed, four more pairs are found. Keep the number small. At 30 days, this month's phone bill could pair with last month's if both cost the same. And read the descriptions on every "Near date" line, because an equal amount in the same week is good evidence but no proof.

## Work through the differences

Now filter Status to "Missing" on both sheets. In the practice file that's three lines on each, and one pair of them turns out to be the same bill. Give every line a reason from a drop-down list. The statement adds up the amounts by reason.

### Payments not cleared yet

These are in your books only, usually dated near the end of the month. Check 1047 for 385.00 was written on November 27, and 920.00 of cash was paid in on the evening of the 30th. Neither needs a correction in the books. They need checking next month, when both should appear on the December statement.

An uncleared item that is still there two or three months later deserves a phone call. The check may be lost. A deposit that never arrives is more urgent, so take it to the bank with the deposit slip straight away.

### Bank charges and interest

These are on the statement only. The bank took 18.00 and paid 6.35, and nobody told your books. Record both with the date from the statement. Look for direct debits and subscriptions in the same place, since they're easy to forget when no invoice arrives.

Don't record a payment only because the bank shows it. If you can't say what it was for, find out first. This is where you'd notice a charge that isn't yours.

### Entry mistakes

A mistake shows up as a missing line on both sides. Here the bank has 463.20 for Parts Depot and the books have 436.20, on the same day. The size of the gap gives it away: it's 27.00, which divides by 9, and that often means two digits were swapped.

| The gap is | Look for |
|---|---|
| Divisible by 9 | Swapped digits, such as 463 and 436 |
| Twice the size of a transaction | Money in entered as money out, or the reverse |
| Equal to a transaction | A line missing or entered twice |
| 9 times a transaction | An amount with one zero too many |

Correct the original entry from the invoice, not from the bank statement. If the invoice says 436.20, the supplier took too much and the books were right.

## Prepare the statement

### Layout to follow

Put the bank side first and the book side under it. Each adjustment is one `SUMIFS` on the Reason column:

```text
Payments not cleared:  =SUMIFS(Books[Amount],Books[Reason],"Payment not cleared")
Bank charges:          =SUMIFS(Bank[Amount],Bank[Reason],"Bank charge")
Books mistakes:        =SUMIFS(Bank[Amount],Bank[Reason],"Books mistake")
                       -SUMIFS(Books[Amount],Books[Reason],"Books mistake")
```

Because the amounts already have a sign, you only ever add. The mistake line takes the right amount minus the wrong one: -463.20 minus -436.20 is -27.00. There's more on this function in my guide to [SUMIFS and COUNTIFS](/blog/sumifs-countifs-averageifs-excel/).

![Finished bank reconciliation statement with a bank side, a book side and a difference of 0.00](/images/blog/bank-reconciliation-in-excel-05.webp)

### Adjusted balances that agree

The last line subtracts one adjusted balance from the other, and it has to be 0.00. In the workbook a cell beside it shows OK or CHECK.

A zero can still be luck, when two mistakes cancel each other. So the workbook also checks that the bank's opening balance plus every bank line equals the closing balance, that all amounts and dates are real, and that no "Missing" or "Look" line is without a reason.

Then enter the book-side items in your real books: the interest, the fee and the corrected bill. Your book balance becomes 7,046.69. The bank-side items need no entry, because your books already have them.

## Speed it up

### Power Query for the monthly import

If the bank gives you the same file layout every month, you only have to clean it once:

1. Make a folder and save each month's statement file in it.
2. Go to **Data > Get Data > From File > From Folder** and choose the folder.
3. Select **Combine > Combine & Transform**.
4. In the editor, keep the columns you need. If the dates come from another country's format, right-click the date column and use **[Change Type > Using Locale](https://support.microsoft.com/en-au/excel/set-a-locale-or-region-for-data-power-query)**.
5. Add a custom column that makes one signed amount, then load the result to a sheet.

For step 5, with columns called Money In and Money Out:

```text
= (if [Money In] = null then 0 else [Money In])
  - (if [Money Out] = null then 0 else [Money Out])
```

The `null` tests matter, because in Power Query a number minus an empty cell is empty. Next month you save the new file in the folder and click **Refresh**. [Microsoft says](https://support.microsoft.com/en-us/excel/import-data-from-a-folder-with-multiple-files-power-query) the files should have the same column headers, data types and number of columns, so keep a separate folder for each bank.

### A macro to match and color

Formulas can only count candidates. A macro can pair the lines one to one and give each pair a number. This one takes equal dates first and then the nearest date within five days:

```vba
Option Explicit

Sub MatchAndColor()
    Const DAYS_ALLOWED As Long = 5
    Dim b As Worksheet, k As Worksheet
    Dim lastB As Long, lastK As Long, i As Long, j As Long
    Dim best As Long, gap As Double, bestGap As Double
    Dim pass As Long, limit As Long, pairNo As Long

    Set b = ThisWorkbook.Worksheets("Bank")
    Set k = ThisWorkbook.Worksheets("Books")
    lastB = b.Cells(b.Rows.Count, 1).End(xlUp).Row
    lastK = k.Cells(k.Rows.Count, 1).End(xlUp).Row

    ' Clear the last run: pair numbers in column I, colors in column C
    b.Range("I1:I" & lastB).ClearContents
    k.Range("I1:I" & lastK).ClearContents
    b.Range("I1").Value = "Pair"
    k.Range("I1").Value = "Pair"
    b.Range("C2:C" & lastB).Interior.Color = RGB(255, 225, 225)
    k.Range("C2:C" & lastK).Interior.Color = RGB(255, 225, 225)

    ' Pass 1 takes equal dates. Pass 2 takes the nearest date within the limit.
    For pass = 1 To 2
        limit = IIf(pass = 1, 0, DAYS_ALLOWED)
        For i = 2 To lastB
            If b.Cells(i, 9).Value = "" Then
                best = 0
                bestGap = limit + 1
                For j = 2 To lastK
                    If k.Cells(j, 9).Value = "" Then
                        If Round(b.Cells(i, 3).Value - k.Cells(j, 3).Value, 2) = 0 Then
                            gap = Abs(b.Cells(i, 1).Value - k.Cells(j, 1).Value)
                            If gap <= limit And gap < bestGap Then
                                best = j
                                bestGap = gap
                            End If
                        End If
                    End If
                Next j
                If best > 0 Then
                    pairNo = pairNo + 1
                    b.Cells(i, 9).Value = pairNo
                    k.Cells(best, 9).Value = pairNo
                    b.Cells(i, 3).Interior.Color = IIf(pass = 1, RGB(223, 247, 234), RGB(255, 233, 184))
                    k.Cells(best, 3).Interior.Color = b.Cells(i, 3).Interior.Color
                End If
            End If
        Next i
    Next pass

    MsgBox pairNo & " pairs found." & vbNewLine & _
           (lastB - 1 - pairNo) & " bank lines and " & _
           (lastK - 1 - pairNo) & " book lines are still open."
End Sub
```

On the practice data it reports 27 pairs, with 3 bank lines and 3 book lines still open, which is the same answer the formulas give. The code was checked in LibreOffice, which runs most VBA, and not in desktop Excel, so try it on a copy of your file first. Excel can't undo what a macro did.

To use it, press `Alt+F11`, choose **Insert > Module**, paste the code, then press `Alt+F8` and run it. It expects sheets called Bank and Books, headings in row 1, dates in column A and amounts in column C. It writes the pair numbers in column I and colors column C: green for the same date, yellow for a near date, red for still open. The download has no macro in it, so save your copy as `.xlsm` if you want to keep the code.

Not sure which of the two you need? I compare them in [Power Query vs VBA](/blog/power-query-vs-vba/).

The same idea works on bigger jobs. For one client I [checked 148 credits from PDF payment statements against 93 Excel statement files](/projects/reconciliation-of-pdf-payment-statements-with-90-excel-statement-files/). A macro collected the date and total of each file, and the match on date and amount showed that 85 credits had no matching file. With that list, the missing statements could be requested.

## A monthly routine

### Order of steps

1. Save the statement as soon as the month closes, and load it into the Bank table.
2. Check the opening and closing balances against the statement.
3. Copy last month's uncleared items to the top of the Books table, with their original dates. Add this month's entries below them.
4. Work through "Near date", "Look" and "Missing", and give each missing line a reason.
5. Get the difference to 0.00.
6. Enter the fees, interest and corrections in your books.
7. List what is still uncleared for next month.

People often forget step 3. In the practice file, check 1039 was written on October 30 and cleared on November 4. It belongs to October's figures, so the formula for this month's total ignores it, but it must be in the list or the bank line finds no partner.

### Who checks the work

The person who pays the bills shouldn't be the only one who sees the reconciliation. The Washington State Auditor's [best practices for bank reconciliations](https://sao.wa.gov/sites/default/files/2023-05/Best-Practices-for-Bank-Reconciliations.pdf) are written for local governments, but two points suit any small office. Somebody else reviews the work and signs and dates it. And where one person has to do several of the jobs, the review should go into much more detail.

If you own the business and someone else keeps the books, that reviewer is you. Open the statement at the bank's own website, not from a file you were sent, compare the closing balance, and ask about the oldest uncleared items. If you work alone, do the review on another day.

### Saving the evidence

Keep these together for each month: the statement as the bank issued it, the finished workbook, and the papers behind each reason, such as a deposit slip or the corrected invoice. Name the files so they sort by themselves, for example `2026-11 bank reconciliation.xlsx`.

The same guide mentions that banks often limit the time you have to report an error, and gives 60 days after the transaction as an example. Look up your own bank's limit. It's a good reason not to leave three months for later.

## Problems that stop a match

### Amounts stored as text

A text amount sits on the left of the cell and often has a small green triangle. `SUM` skips it. `COUNTIFS` can still treat text that looks like a number as equal to that number, so the line may say "Matched" while its amount is missing from every total.

In the practice file, turning the 702.10 deposit into text leaves the final difference at 0.00. The check of the bank's opening balance plus all lines is out by 702.10, though, and that's why the check is there. To repair a column, see [numbers and dates stored as text](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text).

### Hidden duplicates

If you import the same statement twice, or a payment is typed once from the invoice and again from the statement, one copy matches and the other stays open. With `Nth` in place, the second copy says "Missing". Enter the shop's 1,240.00 school payment twice and the difference becomes -1,240.00.

Before you delete a repeat, make sure it is one. Two customers can pay the same amount on one day, as the two 45.00 deposits show. My article on [removing duplicates](/blog/remove-duplicates-in-excel/) has ways to flag repeats without deleting them.

### Opening balance doesn't agree

The two opening balances are allowed to differ, but only by last month's uncleared items. In the example the bank opened at 3,214.60 and the books at 3,064.60. The gap of 150.00 is check 1039.

If the gap is anything else, stop and look at last month before you do this one. Somebody has probably changed, added or deleted an entry in a month that was already finished. Compare the books with the copy you saved. If you've never reconciled this account, begin with a recent month, list the older uncleared items once, and go forward from there.

## Common questions

### How often should I reconcile?

Once a month at least, when the statement comes out. If you have many card sales or several people making payments, do it every week. The lists are shorter and people still remember what each payment was.

### What if one cent is missing?

Find it. One cent usually comes from rounding, such as a tax or currency amount worked out by formula and never rounded. Put `ROUND(...,2)` around those formulas. It can also be the visible part of two larger mistakes that nearly cancel out. If you've checked everything and it's a rounding difference, record it openly in an account for that purpose, with a note.

### Can Excel match partial payments?

Not with the formulas above, because they compare one line with one line. If a customer pays one invoice in two parts, record two payments in the books, and each matches its own bank line. If one bank deposit covers several book lines, add a `Group` column to both tables, type the same code on the lines that belong together, and compare the two totals with `SUMIFS`.

### What is a book balance?

It's the amount of money your own records say is in the account on a given date. It's also called the cash book or ledger balance. It includes checks you've written that the bank hasn't paid yet, so it can be lower than what you see in your banking app. Look at it before you spend money that a check is about to use. It's also the right opening figure for a [cash flow forecast in Excel](/blog/cash-flow-forecast-excel/).

## Try it on one finished month

Pick a month that's already closed and small enough to check by hand. Put it through the workbook, and see whether the leftovers are ones you can explain. After that, the next month is mostly pasting two lists and reading a few lines.

If your statements come from several banks, or you have to match thousands of lines every month, I can build the import and the matching for you as part of my [data cleaning and merging services](/services/). [Send me a message](/contact/) with a description of the files and how many lines they have. Please don't send real bank data until we've agreed how to share it.
