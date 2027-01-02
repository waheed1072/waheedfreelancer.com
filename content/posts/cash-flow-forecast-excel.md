---
title: "Cash Flow Forecast in Excel: Build a 12-Month Template"
description: "Make a cash flow forecast in Excel step by step, with late payments, best and worst cases and a free 12-month template."
date: "2027-01-02"
category: "Small Business"
---

Sales look fine, the order book is full, and there still isn't enough in the bank to pay the wages and the timber supplier in the same week. That usually isn't a surprise you have to live with. The rent date, the supplier's terms and the slow customer were all known weeks earlier. Nobody had put them on one page.

This guide builds a cash flow forecast template in Excel that covers 12 months. It handles customers who pay late, stock you buy before you sell it, and a worst, expected and best case you can switch with a drop-down list. You can follow along with the [free cash flow forecast template](/downloads/cash-flow-forecast-excel.xlsx).

Cedar Lane Garden Furniture, the business in the file, is invented, and so are all its amounts. The results I quote come from recalculating the workbook in LibreOffice. A separate calculation in Python gave the same closing cash for all three cases.

The article explains a method. It isn't advice about borrowing, tax or whether your own business can afford something, so take those decisions to an accountant who knows your figures.

**In this article**

1. [Cash flow isn't profit](#cash-flow-isn-t-profit)
2. [Collect the numbers](#collect-the-numbers)
3. [Build the cash flow forecast template in Excel](#build-the-cash-flow-forecast-template-in-excel)
4. [Forecast money coming in](#forecast-money-coming-in)
5. [Forecast money going out](#forecast-money-going-out)
6. [Test different cases](#test-different-cases)
7. [Show it clearly](#show-it-clearly)
8. [Update it each month](#update-it-each-month)
9. [Common questions](#common-questions)

## Cash flow isn't profit

### A shop that makes profit and runs out of cash

Suppose a workshop sells benches for 10,000 in March to a hotel that pays in 60 days. The timber and fittings cost 5,200 and are paid on delivery. Rent and wages are 3,300.

![March shows a profit of 1,500 and a fall in cash of 8,500 because the customer pays in 60 days](/images/blog/cash-flow-forecast-excel-01.webp)

March made a profit of 1,500. The bank balance fell by 8,500. If the workshop started the month with 6,000, it's 2,500 short, and a good sale caused it.

Profit tells you whether the work is worth doing. The cash forecast tells you whether you can pay for it while you wait.

### What to include

Include everything that will pass through the bank, in the month it will pass through. That rule settles most questions:

| Item | In the profit figure? | In the cash forecast? |
|---|---|---|
| A sale the customer hasn't paid yet | Yes, on the accrual basis | Only when the money arrives |
| Loan money you receive | No | Yes |
| The part of a loan payment that repays the loan | No | Yes |
| A machine you buy | Spread over years, as depreciation | The full price, when you pay |
| Depreciation | Yes | No, because no money moves |
| Money you take out for yourself | No, if you're a sole trader | Yes |
| Sales tax or VAT you collect and pass on | No | Yes, in and out |

The Victorian Government's [cash flow forecasting page](https://business.vic.gov.au/business-information/finance/cash-flow/cash-flow-forecasting) also lists some items people forget, including tax refunds, grants, yearly registrations and loan set-up fees.

## Collect the numbers

### Last 12 months of bank data

Download a year of bank transactions and add them up by month. If they're in a table called `Bank`, with a `Date` column and one `Amount` column where payments are negative, and the first of the month is in A6:

```text
Money in:   =SUMIFS(Bank[Amount],Bank[Amount],">0",
              Bank[Date],">="&$A6,Bank[Date],"<"&EDATE($A6,1))

Money out:  =-SUMIFS(Bank[Amount],Bank[Amount],"<0",
              Bank[Date],">="&$A6,Bank[Date],"<"&EDATE($A6,1))
```

`EDATE($A6,1)` is the same day one month later, so the formula works for months of any length. Leave out transfers between your own accounts. If your bank gives two columns for money in and out, my guide to [bank reconciliation in Excel](/blog/bank-reconciliation-in-excel/#one-column-for-money-in-and-out) shows how to make one.

These totals go on the History sheet, which holds the 12 months right before the forecast starts. Next to them, type the **sales you made** in each month, from your invoices or your books. The two are different. Cedar Lane sold 22,800 in April 2026, but only 17,480 came into the bank that month.

The last bank balance on this sheet, 22,600 at the end of December, becomes the opening cash of the forecast. It has to be the real balance. If it isn't, every month after it is wrong by the same amount.

If you don't have sales by month yet, start with [how to do bookkeeping in Excel](/blog/how-to-do-bookkeeping-in-excel/). Even three finished months are useful.

### Regular bills

Go through two or three months of the bank list and write down each payment that repeats: rent, wages, power, software, phone, loan payments. For each one you need the monthly amount, the first month and, if it has one, the last month.

That last date is easy to overlook. Cedar Lane's loan ends in September and its seasonal helper works from April to July, so neither belongs in all 12 columns.

Your own pay goes on the list too. A forecast that only works if the owner takes nothing home isn't finished.

### One-off costs

Now look for the payments that come once or a few times a year. Search the past 12 months for insurance, tax, licenses, repairs and equipment, then add what you already know about the next 12. Each gets a name, an amount, a date and a type.

These items do most of the damage in the example. The yearly insurance, a table saw and a trade fair stand add up to 8,900, and all of it is due before the busy season starts.

## Build the cash flow forecast template in Excel

### Assumptions sheet

Every number you might change goes on one sheet, and the forecast itself contains only formulas. When someone asks "what if the rent goes up in June?", you change one cell.

The Assumptions sheet in the template has four blocks:

1. General inputs: first month, opening cash, the case in use, the lowest balance you're comfortable with, and planned sales for the year.
2. Percentages for the three cases, described [further down](#test-different-cases).
3. Regular bills, each with a start and end month.
4. Planned one-off items with a date and a type.

You type in the yellow cells. Everything else calculates.

I've worked on a bigger model of this kind for a client whose [three-year financial forecast](/projects/3-year-financial-forecast-rebuilt-from-pdf-into-excel-with-formulas/) existed only as a 12-page PDF. No number in it could be changed until the formulas were put back, 1,673 of them. A forecast with typed totals has the same problem from the first day.

### Months across the top

On the Forecast sheet, each line has a row and each month has a column. D4 takes the first month from Assumptions, and the rest count forward:

```text
D4:  =Assumptions!$B$3
E4:  =EDATE(D4,1)
```

These are real dates shown as "Jan 2027", which matters because the formulas below compare them. To start the next year, change that one date and replace the History sheet with the 12 months just before it.

There are three grey columns as well: the two months before the forecast, and the one after it. Late payments need to look back at November and December sales, and materials bought in December depend on sales in January. With those columns in place, one formula works for all 12 months and nobody has to write special versions for January and December.

### Opening and closing cash

The bottom of the sheet is the part you'll read most:

```text
Opening cash, first month:   =Assumptions!$B$4
Opening cash, other months:  =D28
Change in the month:         =D9-D24
Closing cash:                =D26+D27
```

Row 9 is total money in and row 24 is total money out. The closing cash of one month is the opening cash of the next, so a bill you forgot in February lowers every balance after it.

In the expected case, January opens at 22,600. Money in is 10,231, money out is 14,794, and the month closes at 18,037.

## Forecast money coming in

### Sales by month

Start with a total for the year that you can defend. Cedar Lane sold 196,000 last year and plans 210,000, about 7% more. If your sales have no clear season, an average of recent months is a simple starting point for each new month. In one project I [compared moving averages of three to eight years](/projects/demand-forecasting-with-moving-averages-n-3-to-8-and-mad-comparison/) on yearly demand figures, and for that data the three-year average had the smallest error.

Don't divide the yearly total by 12 if your business is seasonal. [Seasonal changes](#seasonal-changes) below has a better way.

### Customers who pay late

This is where a cash flow forecast differs most from a sales plan. Decide what share of a month's sales is paid at once, what share a month later, and what share after two months. To get real percentages, take the invoices of two or three past months and check when each was paid. If 8,000 out of 20,000 was paid in the same month, the first share is 40%.

Cedar Lane's expected case is 40%, 40% and 18%. The remaining 2% is never paid. This is how April works out:

![April receipts of 18,463 made up of 18% of February sales, 40% of March sales and 40% of April sales](/images/blog/cash-flow-forecast-excel-03.webp)

In the workbook, April is column G, and the percentages in use are in E12 to E14 on Assumptions:

```text
=ROUND(G5*Assumptions!$E$12+F5*Assumptions!$E$13+E5*Assumptions!$E$14,0)
```

Row 5 holds the sales. The formula takes this month, last month and the month before that. Copy it across and each column looks back from its own position. The dollar signs hold the percentages still, and my guide to [cell references](/blog/excel-cell-references-relative-absolute-mixed/) explains why.

If you have one big customer, don't bury them in a percentage. Put each of their expected payments in the planned items with the type **Other money in**, and leave their sales out of the yearly total so you don't count them twice.

### Seasonal changes

Each month's share of last year's sales gives you the pattern. In 2026, April was 22,800 out of 196,000, or 11.6%. Apply the same share to the new total, and April 2027 comes to 24,429:

```text
=ROUND(Assumptions!$B$7*SUMPRODUCT((MONTH(History!$A$6:$A$17)=MONTH(G$4))
  *History!$F$6:$F$17)*Assumptions!$E$11,0)
```

`SUMPRODUCT` finds the history row with the same month number and returns its share from column F. B7 is the planned total, and E11 raises or lowers all sales for the case in use.

Look at last year for odd months before you trust the shares. One large order that won't come back makes its month look like a season. Lower that figure in the history and write a note about it.

## Forecast money going out

### Fixed costs

A fixed bill appears in a month if it has started and hasn't ended. For rent, on row 20 of Assumptions, the January cell is:

```text
=IF(AND(D$4>=Assumptions!$C20,
  OR(Assumptions!$D20="",D$4<=Assumptions!$D20)),Assumptions!$B20,0)
```

An empty end month means the bill goes on. For a rent increase, use two lines: the old rent with an end month, and the new rent starting the month after. The start and end cells need to hold the first day of a month, such as 04/01/2027.

### Costs that follow sales

Some costs rise when you sell more. Delivery does, and Cedar Lane pays it in the month of the sale, so it's 5% of that month's sales.

Materials follow sales too, but they're paid earlier. The timber for April's benches is bought in March, so the March column uses the sales of the month to its right:

```text
Materials in March:  =ROUND(G5*Assumptions!$E$16,0)
```

36% of April's 24,429 is 8,794, paid in March, when sales are only 16,714. Growing into a busy season uses up cash before it brings any in. If your suppliers give you 30 days, point the formula at the same month's sales instead, or at last month's.

### Tax, loans and equipment

One-off items are collected by type and month. This is the March cell on the Equipment row, where column A holds the word Equipment:

```text
=SUMIFS(Assumptions!$B$30:$B$45,Assumptions!$D$30:$D$45,$A22,
  Assumptions!$C$30:$C$45,">="&F$4,
  Assumptions!$C$30:$C$45,"<"&EDATE(F$4,1))
```

The same formula serves Tax, Insurance and fees, and Other money in. There's more about it in my guide to [SUMIFS](/blog/sumifs-countifs-averageifs-excel/).

Ask your accountant for tax dates and amounts, and enter those. The figures in the file are only examples. If you collect sales tax or VAT, include it in the money that comes in and in the payment to the tax office, because that money sits in your account for a while and isn't yours.

For a loan, enter the whole monthly payment, interest included. For a new loan, the amount you receive is **Other money in**.

One of the lines on the Checks sheet compares the total of your planned items with what reached the forecast. If you type a date outside the 12 months or leave out a type, it says CHECK.

## Test different cases

### Best, expected and worst

One forecast is one guess. Three sets of assumptions show you how much depends on things you don't control:

![Table of worst, expected and best assumptions with a drop-down set to Expected](/images/blog/cash-flow-forecast-excel-02.webp)

Make the worst case something that could really happen: sales 15% lower, customers slower to pay, timber more expensive. If you imagine a complete disaster, you'll ignore the result.

### A drop-down to switch cases

Cell B5 on Assumptions has a drop-down with the three names. [Data validation](/blog/excel-data-validation-drop-down-list/) makes it in a minute: **Data > Data Validation**, allow **List**, and type `Worst,Expected,Best`. The "In use" column then picks the right percentage:

```text
=INDEX(B11:D11,MATCH($B$5,$B$10:$D$10,0))
```

`MATCH` finds the chosen name in the headings and `INDEX` returns the value under it. The Forecast sheet reads only this column, so changing one word changes all 12 months.

Excel has its own tools for this under **Data > What-If Analysis**. [Scenario Manager](https://support.microsoft.com/en-us/excel/switch-between-various-sets-of-values-by-using-scenarios) saves sets of input values, up to 32 cells in each, and can write a summary report. Microsoft notes that the report doesn't update when you change a scenario, so you'd have to make a new one. [Goal Seek](https://support.microsoft.com/en-us/excel/introduction-to-what-if-analysis) works backwards from a result to one input, for example the yearly sales you'd need for April to close at zero. I used a drop-down in the template because you can see every assumption on the sheet.

### The month cash runs short

A drop-down shows one case at a time. The Cases sheet calculates all three together and answers the question you came for:

![Line chart and table of closing cash, lowest at -11,349 in the worst case, -3,056 expected and 1,834 best](/images/blog/cash-flow-forecast-excel-05.webp)

```text
Lowest closing cash:   =MIN($D$29:$O$29)
Month it happens:      =INDEX($D$11:$O$11,MATCH(C4,$D$29:$O$29,0))
Extra cash needed:     =MAX(0,Assumptions!$B$6-C4)
```

Those are for the expected case. The year as a whole looks healthy, with cash up by 1,745. Still, April closes at -3,056, and keeping the 3,000 cushion the owner wants would take 6,056 more.

With the shortfall on paper in January, there's time to try things. These results come from changing one input at a time in the expected case:

| Change | Lowest month-end cash |
|---|---|
| Nothing | -3,056 |
| Buy the 5,800 table saw in July instead of March | 2,744 |
| Customers pay faster: 55%, 35% and 8% | -391 |
| Customers pay slower: 30%, 30% and 38% | -5,782 |
| Sales 15% lower | -4,748 |

For this invented shop, slower payment does more harm in April than losing 15% of its sales. Moving the saw keeps the expected case above zero, but not the worst case, which would still reach -5,549 in May. Your figures will rank these differently, which is the reason to run them.

Month-end figures can also hide a bad week. If wages go out on the 25th and customers pay on the 30th, a month that closes at 1,422 may have been below zero a few days earlier. For a tight month, list the payments day by day.

## Show it clearly

### A chart of closing cash

Most people won't read 12 columns of numbers, but they'll look at one chart.

![Cash flow forecast template in Excel: column chart of closing cash with April in red at -3,056](/images/blog/cash-flow-forecast-excel-04.webp)

To get a red column without coloring it by hand, the sheet splits closing cash into two rows:

```text
At or above zero:  =MAX(D28,0)
Below zero:        =MIN(D28,0)
```

Select both rows with the month headings and insert a **stacked column** chart. Make the first series blue and the second red. Each month has a value in only one of them, so the color changes by itself when the numbers do. My [guide to Excel charts](/blog/excel-charts-guide/) covers titles, axes and clean-up.

### Red for negative months

The closing cash row uses two [conditional formatting](/blog/excel-conditional-formatting/) rules. Select D28 to O28, choose **Home > Conditional Formatting > New Rule > Use a formula to determine which cells to format**, and add one rule for each color:

```text
Red:    =D28<0
Amber:  =D28<D29
```

Row 29 repeats the lowest balance you want to hold. Then open **Manage Rules** in the same menu, move the red rule to the top and tick **Stop If True** for it, because a month below zero also meets the amber rule. In the expected case March and May are amber and April is red.

## Update it each month

### Replacing forecast with actual

When a month is finished, type what really happened on the Actual sheet, line by line, and enter the closing balance from the bank statement at the bottom. The sheet tells you if the two don't agree. Then change **Last month with actual figures** on Assumptions.

The Latest sheet now shows actual figures for finished months and the forecast for the others:

```text
=IF(D$3="Actual",Actual!D7,Forecast!D7)
```

It starts from the cash you really have. In the sample, January closed at 14,785 instead of 18,037. One shop paid its 900 December invoice late, so 900 is entered in February, in the yellow row for late money. April's forecast has now dropped from -3,056 to -5,408, and March is below zero as well. That's an early warning in the first week of February.

The Forecast sheet doesn't change when you do this. You need the original guess to compare with. Save a copy of the file each month too, with a name like `Cash forecast 2027-01.xlsx`.

### Learning from the gap

The Gap sheet compares one month's forecast with what happened:

![January forecast against actual with receipts 2,381 lower, materials 719 higher and a total effect of -3,252](/images/blog/cash-flow-forecast-excel-06.webp)

Ask of each difference whether it's about timing or about the amount.

- **Timing:** the money will still come, or the bill will still go out, in another month. The 900 invoice is one of these. Move it and keep your assumptions.
- **Amount:** the money isn't coming, or the cost really is higher. Materials were 4,730 instead of 4,011. If the new timber price stays, 36% is too low and every later month is too optimistic.

Receipts were 2,381 short. The late invoice explains 900. January sales were 957 below plan, and 40% of that is another 383. That leaves 1,098 to look for in the list of unpaid invoices. If the same customers turn up each month, [automatic reminders for unpaid invoices](/blog/n8n-workflows-small-business/#reminder-for-unpaid-invoices) cost you less effort than phone calls.

Don't rewrite the percentages after one odd month. When the gap points the same way three months in a row, change them.

## Common questions

### How far ahead should I forecast?

Twelve months suits most small businesses, because it covers every season and every yearly bill once. Treat the later months as a rough outline. When cash is tight, add a second sheet by week for the next 13 weeks, which is one quarter, and use real invoices and due dates in it.

### What's the formula for closing cash?

Closing cash = opening cash + money in - money out. In Excel, with those three in D26, D9 and D24, it's `=D26+D9-D24`. The next month's opening cash is this month's closing cash.

### Direct or indirect method?

This template uses the direct method: it lists the money you expect to receive and pay. The indirect method [starts from net profit](https://quickbooks.intuit.com/au/blog/running-a-business/direct-vs-indirect-cash-flow/) and adjusts it for items such as depreciation and changes in what customers owe you. For seeing whether you can pay next month's bills, the direct method is easier to build and to check against the bank.

### Can I do this in Google Sheets?

Yes. The formulas are ordinary ones that Google Sheets also has, and the file has no macros. To make a cash flow forecast on Google Sheets from the template, open a blank spreadsheet, choose **File > Import**, and upload the file. Google [describes the import here](https://support.google.com/docs/answer/9331167). The calculations were checked in LibreOffice and not in Google Sheets itself, so after importing, look at the Checks tab. All eight lines should say OK, and December should close at 24,345. The charts may look a little different.

## Fill in the next three months first

Start with the real bank balance, the regular bills and the one-off payments you already know about. That takes less time than the sales side, and it often shows the difficult month by itself. Add sales and payment percentages after that, then switch to the worst case and look at the lowest number.

If you'd like a forecast that reads your own bank export or accounting file, with the charts your partner or accountant asks for, that's part of my [dashboards and reporting work](/services/). [Send me a message](/contact/) with a short description of how money comes in and goes out. Please leave out real account details until we've agreed how to share them.
