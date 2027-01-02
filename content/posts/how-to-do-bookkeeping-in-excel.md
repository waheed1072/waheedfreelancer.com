---
title: "How to Do Bookkeeping in Excel for a Small Business"
description: "Set up simple small business books in Excel: accounts list, transactions table, monthly summary and the checks that catch errors. Free template."
date: "2026-12-26"
category: "Small Business"
---

The receipts are in a box, the bank statement is a PDF, and someone asks how much the business made last month. If the honest answer is "I'd have to work it out", you need books. For a small business they can be simple ones.

This guide shows how to do bookkeeping in Excel with five sheets: a list of accounts, one table of transactions, a monthly summary, a list of unpaid invoices, and a page of checks. I worked in finance and accounts jobs for years before I became a freelancer, and the checks are the part I'd never skip. They tell you whether you can trust the profit figure.

You can follow along with the [free bookkeeping template](/downloads/how-to-do-bookkeeping-in-excel.xlsx). The print shop in it is invented, and so are all its customers and amounts.

This article covers record keeping only. Tax rules, sales tax or VAT, payroll and depreciation differ by country, so ask an accountant where you live about those. If you only need to add up staff hours, use my [Excel timesheet with overtime](/blog/employee-timesheet-excel-overtime/).

**In this article**

1. [When Excel is enough and when it isn't](#when-excel-is-enough-and-when-it-isn-t)
2. [How to do bookkeeping in Excel: set up the workbook](#how-to-do-bookkeeping-in-excel-set-up-the-workbook)
3. [Record income and expenses](#record-income-and-expenses)
4. [Build the monthly summary](#build-the-monthly-summary)
5. [Track who owes you and what you owe](#track-who-owes-you-and-what-you-owe)
6. [Checks to run every month](#checks-to-run-every-month)
7. [A basic double-entry version](#a-basic-double-entry-version)
8. [Keep the file safe](#keep-the-file-safe)
9. [Common questions](#common-questions)

## When Excel is enough and when it isn't

### Signs a spreadsheet will do

Excel suits a business where one person keeps the books and can still recognize most of the transactions by looking at them. A freelancer, a small shop, or a landlord with two flats usually fits. You have one or two bank accounts, you send a manageable number of invoices, and what you want to know each month is what came in, what went out and who hasn't paid.

### Signs you need accounting software

Look at software when any of these is true:

| Situation | Why a spreadsheet struggles |
|---|---|
| Several people enter transactions every day | Anyone who can edit the file can change any row, old or new |
| You run payroll with tax deductions | The rules change, and mistakes affect your staff |
| You have to file sales tax or VAT returns from the books | You need a record that matches your tax office's requirements, sometimes sent digitally |
| You carry a lot of stock | Stock value and cost of sales need their own system |
| You have hundreds of transactions a week | Typing them takes longer than the software costs you |

Some tax offices require particular software or digital records. Check that before you choose Excel.

### Single entry or double entry

In single entry, you write each payment once, with a label such as Rent or Sales. In double entry, every transaction is recorded in two accounts, a debit in one and a credit in another. The IRS describes both in [Publication 583](https://www.irs.gov/publications/p583), its guide to starting a business and keeping records.

Single entry is easier to learn, and most of this article uses it. The weak point is that nothing balances by itself, so you have to compare the books with the bank. There is a small double-entry example [further down](#a-basic-double-entry-version).

## How to do bookkeeping in Excel: set up the workbook

### The five sheets you need

![Diagram of a bookkeeping in Excel workbook where Accounts feeds Transactions and Transactions feeds the Summary](/images/blog/how-to-do-bookkeeping-in-excel-01.webp)

Keep all the months in one Transactions sheet. It's tempting to make a sheet per month, but then the yearly total needs a formula that visits twelve places. With one long table, a month is just a filter.

### A simple list of accounts

An account here means a category. Give each one a type, because the type decides where it lands in the profit calculation:

| Account | Type | What goes here |
|---|---|---|
| Sales | Income | Money from customers, and refunds to them |
| Materials | Cost of sales | Things you buy to make or resell |
| Shipping | Cost of sales | Sending orders to customers |
| Rent | Expense | Shop, office or storage |
| Software | Expense | Subscriptions and apps |
| Bank fees | Expense | Charges from the bank or card company |
| Owner money in | Not in profit | Your own money put into the business |
| Owner money out | Not in profit | Money you take for yourself |
| Transfer | Not in profit | Moving money between your own accounts |

The template has 17 accounts. You probably need fewer than you think. If you can't decide between two of them in five seconds, you'll choose differently each time, so merge them.

The last type matters most. Money you put in isn't a sale, and money you take home isn't an expense in this layout. Mixing them with the rest is a quick way to get a wrong profit.

### Formatting the transaction table

1. Type your headings in one row, with no empty columns between them.
2. Click any cell in the list, press `Ctrl+T`, and tick **My table has headers**.
3. On the **Table Design** tab, type `Transactions` in the **Table Name** box and press Enter.
4. Format the date column as a date, and the money columns as numbers with two decimals.

A table grows when you type in the row below it, and formulas in its columns fill down by themselves. Formulas elsewhere can also call a column by name, so `Transactions[Money In]` always means the whole column, however long it gets.

Do the same with the account list and name it `Accounts`.

## Record income and expenses

### Columns to include

You fill in seven columns:

- **Date:** the day the money moved, not the day you got around to typing it.
- **Description:** who and what, such as "Menus, Harbor Cafe".
- **Account:** chosen from your list.
- **Money In** and **Money Out:** fill in one of them, always as a positive number.
- **Paid Through:** Bank, Card or Cash.
- **Reference:** the invoice or receipt number, so you can find the paper later.

![Bookkeeping transactions table with dates, accounts, money in and money out, and two green rows for one cash transfer](/images/blog/how-to-do-bookkeeping-in-excel-02.webp)

Two money columns are safer than one with minus signs, because a forgotten minus sign is hard to see.

The template adds three formula columns at the end. One of them brings in the type of the account:

```text
=IFERROR(INDEX(Accounts[Type],MATCH([@Account],Accounts[Account],0)),"")
```

`[@Account]` means "the Account cell in this row". `MATCH` finds which line of the account list has that name, and `INDEX` returns the type from the same line. `IFERROR` leaves the cell empty when the name isn't in the list. My guide to [essential Excel functions](/blog/essential-excel-functions/) has more on `IFERROR` and other lookups.

A refund to a customer goes in Money Out with the account Sales. It lowers your sales, which is what happened. In February the print shop refunds 80.00 for a misprint, and that's how it is recorded.

### Drop-down lists for accounts

"Utilities", "Utility" and "utilites" are three different accounts to Excel. A drop-down list stops that:

1. Select the Account column in the Transactions table, without the header.
2. Go to **Data > Data Validation** and choose **List** under Allow.
3. Click in the **Source** box and select the account names on the Accounts sheet, without the header.
4. On the **Error Alert** tab, keep the style on **Stop**, so other words are refused.

Because the names are in a table, [Microsoft says](https://support.microsoft.com/en-us/excel/get-started/create-a-drop-down-list) the drop-down updates when you add or remove one. Do the same for Paid Through. For the money columns, choose **Decimal** and **greater than** 0.

Validation only checks what you type. Anything you paste gets past it, which is one reason for the checks later on.

### Handling cash, bank and card

Treat each one as a separate pot of money. When you pay with a credit card, record the purchase on the day you buy, with Card in Paid Through. Paying the card bill later isn't a new expense. It's a transfer, and it takes two rows:

| Date | Description | Account | Money In | Money Out | Paid Through |
|---|---|---|---|---|---|
| 01/28/2026 | Card bill paid | Transfer | | 421.14 | Bank |
| 01/28/2026 | Card bill paid | Transfer | 421.14 | | Card |

If you book the card payment as an expense too, everything you bought on the card is counted twice.

If you download a CSV file from your bank instead of typing, check that the dates and amounts are real dates and numbers before you paste them. My data cleaning checklist shows how to [fix numbers and dates stored as text](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text).

## Build the monthly summary

### SUMIFS by account and month

On the Summary sheet, account names go down column A and months go across. Each month heading is a real date, the first of the month, formatted to show "Jan 2026". In the template those dates are in row 6 and Sales is in row 14, so the money received in January is:

```text
=SUMIFS(Transactions[Money In],Transactions[Account],$A14,
  Transactions[Date],">="&C$6,Transactions[Date],"<"&EDATE(C$6,1))
```

[SUMIFS](https://support.microsoft.com/en-us/excel/functions/sumifs-function) adds the first range where every condition after it is met. Here the account must match, the date must be on or after the first of the month, and it must be before the first of the next month. `EDATE(C$6,1)` moves a date forward one month, so you never have to think about 28, 30 or 31 days.

For income, subtract the same formula with `Money Out`, which takes care of refunds. For costs and expenses, do it the other way around: money out minus money in. The template does both in one formula by looking at the account's type.

Watch how you copy it to the other months. If you drag it sideways with the fill handle, Excel [shifts the column names](https://support.microsoft.com/en-us/excel/using-structured-references-with-excel-tables), and `Transactions[Money In]` turns into `Transactions[Money Out]`. Use `Ctrl+C` and `Ctrl+V` instead, which leaves table names alone. The dollar signs in `$A14` and `C$6` still do their normal job, explained in [my guide to cell references](/blog/excel-cell-references-relative-absolute-mixed/).

### Profit for the month

Add up the accounts of each type with `SUMIF`, then:

```text
Profit = Income - Cost of sales - Expenses
```

For the print shop in January that's 2,523.50 - 366.15 - 1,152.59 = 1,004.76.

![Summary table with January profit of 1,004.76 and February profit of 790.26 outlined in red](/images/blog/how-to-do-bookkeeping-in-excel-03.webp)

This is profit on money that has moved. A job you finished in January and got paid for in March shows up in March. That's called the cash basis. The other way, the accrual basis, counts income when you earn it. Which one you may or must use for tax depends on where you are, so ask before your first return.

Profit also isn't the same as money in the bank. In January the owner put in 2,000.00, so the balance went up by far more than the profit. To plan the bank balance for the months ahead, make a [cash flow forecast in Excel](/blog/cash-flow-forecast-excel/).

### Comparing with last month

One month alone doesn't tell you much. Put the month you want in one cell and let two formulas find it and the month before. In the template the chosen month is in B40 and profit is in row 10:

```text
This month:  =IFERROR(INDEX($C10:$N10,MATCH($B$40,$C$6:$N$6,0)),0)
Last month:  =IFERROR(INDEX($C10:$N10,MATCH(EDATE($B$40,-1),$C$6:$N$6,0)),0)
```

For February this gives 790.26 against 1,004.76, a drop of 214.50. Then look for the reason. Sales were almost the same (26.50 lower), but the shop paid 120.00 for a flyer ad and 38.20 for office supplies, and spent more on paper. One line of notes about that is worth writing while you still remember it.

## Track who owes you and what you owe

An unpaid invoice isn't in the Transactions sheet yet, because no money has moved. Keep it on a separate sheet, called Open Items in the template.

### Unpaid customer invoices

Add a row the day you send the invoice: customer, invoice number, issue date, due date and amount. When a payment arrives, do two things. Update the Paid column here, and add a row in Transactions. Part payments work too. Oakfield School has paid 200.00 of a 540.00 invoice, so its balance is 340.00.

### Supplier bills

Bills you haven't paid go in the same table, marked Supplier bill. Check them before you spend what looks like spare money in the bank. The print shop owes 396.40 at the end of February, and 275.00 of that is already late.

### Ageing in 30-day steps

Ageing means sorting unpaid amounts by how late they are. Put today's date, or the month-end date, in one cell (B3 in the template). Then add two columns to the table:

```text
Days Late:  =IF([@Balance]<=0,0,MAX(0,$B$3-[@Due]))

Ageing:     =IF([@Balance]<=0,"Paid",IF([@[Days Late]]=0,"Not due",
             IF([@[Days Late]]<=30,"1 to 30",IF([@[Days Late]]<=60,"31 to 60",
             IF([@[Days Late]]<=90,"61 to 90","Over 90")))))
```

![Bar chart of unpaid customer invoices by days late, with the 61 to 90 and over 90 bars in red](/images/blog/how-to-do-bookkeeping-in-excel-04.webp)

Of the 1,255.00 customers owe, 505.00 is more than 60 days late. Call those two customers first. For the ones that are only a week or two late, an automatic email is enough, and my n8n article has [a workflow for unpaid invoice reminders](/blog/n8n-workflows-small-business/#reminder-for-unpaid-invoices).

## Checks to run every month

Set aside time for this when the bank statement arrives. Do the checks in this order, because the first one finds most problems.

### Match the bank balance

For each pot of money:

```text
Balance in books = opening balance + money in - money out
```

The bank balance in the template starts at 4,000.00. Up to February 28, money in is 6,655.00 and money out is 3,182.04, so the books say 7,472.96. If the statement for that date says the same, you're done.

![Two bank checks, one with a difference of 15.00 because the bank fee is missing and one that matches](/images/blog/how-to-do-bookkeeping-in-excel-05.webp)

If it doesn't, look at the size of the difference:

- **It equals one transaction.** That row is missing, or it was entered twice. In the picture, the missing 15.00 is the monthly bank fee.
- **It's twice a transaction.** The amount is in the wrong column, Money In instead of Money Out.
- **It divides by 9.** Two digits may be swapped, such as 540 typed as 450. The difference is 90.
- **It's a payment from the last few days.** The bank may not have processed it yet. Write that amount in the Not cleared yet column, and check that it appears next month.

If several things are wrong at once, a full [bank reconciliation in Excel](/blog/bank-reconciliation-in-excel/) compares the two lists line by line.

Count the cash too. For a credit card, enter the amount you owe as a negative balance.

Never add a row called "adjustment" to make the number fit. You'd be hiding the mistake, and it will be harder to find in June.

### Find missing or duplicate entries

The template's Check column looks at each row for a missing date, an unknown account, an amount in both columns or neither, and a repeat. This is the test for repeats:

```text
=SUMPRODUCT((Transactions[Date]=[@Date])
 *(Transactions[Account]=[@Account])
 *(Transactions[Paid Through]=[@[Paid Through]])
 *(Transactions[Money In]=[@[Money In]])
 *(Transactions[Money Out]=[@[Money Out]]))
```

The answer is 1 for a normal row. More than 1 means another row has the same date, account, pot and amount. If you enter February's 118.30 electricity bill twice, both rows show "Repeat?" and the bank check is out by the same 118.30. Look before you delete, because two customers can buy the same thing on one day.

For missing entries, go through regular payments. Rent, software and phone bills should appear every month, and the Summary shows a zero where one is missing.

### Lock the finished month

A closed month shouldn't change after you've used its figures. Locking the Transactions sheet sounds like the answer, but [a table can't grow on a protected sheet](https://techcommunity.microsoft.com/discussions/excelgeneral/can-table-automatically-expand-rows-if-the-sheet-is-protected-without-vba-/1352424), so you couldn't add new rows. The template does this instead:

1. Save a copy of the workbook, for example `Books 2026-01 closed.xlsx`.
2. Type the month's last day in **Books closed through**. The Date column then refuses that date and anything earlier.
3. Type the month's profit in **Profit when closed**. The sheet compares it with the profit now, and shows CHECK if they ever differ.

The third step matters because somebody can still edit an old amount. If you find a real mistake in a closed month, correct it openly, write a note, and enter the new figure.

## A basic double-entry version

You may want this if an accountant asks for it, or if you need a list of what the business owns and owes as well as its profit.

### Debits and credits in one table

Use a table with Date, Entry, Description, Account, Debit and Credit. Each transaction gets a number and at least two rows:

| Entry | Description | Account | Debit | Credit |
|---|---|---|---|---|
| 1 | Owner puts money in | Bank | 2,000.00 | |
| 1 | Owner puts money in | Owner equity | | 2,000.00 |
| 2 | Shop rent | Rent | 950.00 | |
| 2 | Shop rent | Bank | | 950.00 |
| 3 | Invoice to a customer | Customers owe | 1,640.00 | |
| 3 | Invoice to a customer | Sales | | 1,640.00 |
| 4 | Customer pays the invoice | Bank | 1,640.00 | |
| 4 | Customer pays the invoice | Customers owe | | 1,640.00 |
| 5 | Paper bought on credit | Materials | 320.40 | |
| 5 | Paper bought on credit | Owed to suppliers | | 320.40 |

A debit increases what you own, what customers owe you, and your expenses. A credit increases income, what you owe, and the owner's share. Money arriving in the bank is a debit, and paying a bill is a credit to the bank.

Notice entry 3. The sale is recorded on the day of the invoice, before any money moves. The single-entry Transactions sheet has no place for that.

### Trial balance that must equal zero

List each account once and add up its two columns. If your table is called `Journal` and the account name is in H5:

```text
Debits:   =SUMIFS(Journal[Debit],Journal[Account],$H5)
Credits:  =SUMIFS(Journal[Credit],Journal[Account],$H5)
Balance:  =I5-J5
```

![Trial balance with seven accounts where debits and credits are both 6,550.40 and the difference is zero](/images/blog/how-to-do-bookkeeping-in-excel-06.webp)

The balances must add up to zero. If they don't, an entry has only one side or two different amounts.

Zero doesn't prove the books are right, though. If you put rent under Software, or forget a transaction completely, the total is still zero. You need the bank check here as well.

## Keep the file safe

### Backups and versions

Keep the workbook in OneDrive or another cloud folder that saves older versions. With OneDrive, you can right-click the file, choose **Version history** and [restore an earlier copy](https://support.microsoft.com/en-us/excel/restore-a-previous-version-of-an-excel-file). Restoring drops every change made after that version, so save the current file under another name first.

Also keep the closed monthly copies somewhere else, such as an external drive. A cloud folder copies your mistakes as quickly as your work. Store the receipts and bank statements next to them, because the spreadsheet is only a list of what those papers say.

### Protecting formulas

The Summary and Checks sheets contain formulas, so lock them:

1. Select the cells you still need to type in, press `Ctrl+1`, open the **Protection** tab and clear **Locked**.
2. Go to **Review > Protect Sheet**.
3. Choose a password only if you need one.

This prevents accidents, not theft. [Microsoft says](https://support.microsoft.com/en-us/excel/protect-a-worksheet) worksheet protection isn't intended as a security feature, and that it can't recover a forgotten password. The template's sheets have no password, so you can change them. To stop other people opening the file, use **File > Info > Protect Workbook > Encrypt with Password**.

I used the same idea in a [tracker for a pizzeria](/projects/small-business-tracker-for-a-pizzeria-inventory-purchases-sales-cash-register/). Staff can type in the input cells only, and a monthly summary pulls income, purchases, expenses and profit from the daily sheets.

## Common questions

### Can I use Excel instead of QuickBooks?

Yes, for simple books kept by one person. You give up automatic bank feeds, built-in invoicing and tax reports, and you do the checks yourself. If those three save you hours every month, compare the software's current price with your time. Before you decide, ask whoever prepares your tax return which format they accept.

### How long should I keep the records?

It depends on your country. In the United States, [the IRS](https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records) gives 3 years as the basic period, with longer ones in some cases, and at least 4 years for employment tax records. In the UK, [self-employed people](https://www.gov.uk/self-employed-records/how-long-to-keep-your-records) must keep them for at least 5 years after the January 31 submission deadline of the tax year. Both pages were checked on December 26, 2026. Elsewhere, ask your tax office.

### Can two people use the file?

Yes, if both have Microsoft 365 and the file is in OneDrive or SharePoint Online. Microsoft calls this [co-authoring](https://support.microsoft.com/en-us/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring), and AutoSave should be on. Agree who does what. One person entering and another checking works better than two people entering, and it catches more mistakes.

### What is the simplest bookkeeping method?

Single entry on a cash basis: one row each time money moves, one account for each row, and a comparison with the bank every month. If even that is too much at first, begin with the date, description, account and amount. Add the rest when you need it.

## Start with last month

Don't try to enter the whole year this weekend. Take last month's bank statement, type it into the Transactions sheet, and get the bank check to say OK. When that works, do the month before, or start fresh from the first day of your new year with the correct opening balance.

If you want a workbook built around your own accounts, with your bank's CSV layout and the reports you need, that's part of my [Excel automation and VBA services](/services/). [Tell me about your business](/contact/) and what you'd like to see each month.
