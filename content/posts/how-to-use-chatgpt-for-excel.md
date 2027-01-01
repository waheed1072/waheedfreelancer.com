---
title: "How to Use ChatGPT for Excel Formulas, Macros and Analysis"
description: "Prompts for getting Excel formulas and macros from ChatGPT, with ways to test the answer before you trust it. Free practice workbook."
date: "2026-12-27"
category: "AI Tools"
---

You ask ChatGPT for a formula, paste it into Excel, and a number appears. It looks reasonable. Whether it's right is a separate question, and the cell won't tell you.

This guide covers how to use ChatGPT for Excel in a way that lets you check the result: what to put in the prompt, what a correct formula looks like for three common jobs, how to ask for a macro, and what to do before you upload a file. I've worked with Excel and VBA for about 20 years, and checking matters as much with AI formulas as with anyone else's.

The [free practice workbook](/downloads/how-to-use-chatgpt-for-excel.xlsx) has the data, the formulas and all the prompts. The orders and names in it are invented. ChatGPT words its answers differently each time, so I don't quote replies here. The wrong formulas below are examples of common mistakes that I put together to show how to catch them.

**In this article**

1. [What ChatGPT is good at in Excel](#what-chatgpt-is-good-at-in-excel)
2. [How to write a prompt that works](#how-to-write-a-prompt-that-works)
3. [How to use ChatGPT for Excel formulas: three examples](#how-to-use-chatgpt-for-excel-formulas-three-examples)
4. [Fixing a broken formula](#fixing-a-broken-formula)
5. [Asking for a VBA macro](#asking-for-a-vba-macro)
6. [Uploading a file for analysis](#uploading-a-file-for-analysis)
7. [Where it goes wrong](#where-it-goes-wrong)
8. [A five-minute test for any AI formula](#a-five-minute-test-for-any-ai-formula)
9. [Common questions](#common-questions)

## What ChatGPT is good at in Excel

### Writing formulas

This is the obvious use. You know what you want in words, such as "count the unpaid orders from the East region", and you don't know which function does it. ChatGPT can turn that sentence into a formula you paste into a cell.

It suits small, well-defined jobs. If you need a whole workbook designed, ask for one piece at a time, because one formula is easy to check and thirty aren't.

### Explaining someone else's formula

You open a file from a former colleague and find a formula four lines long. Paste it in and ask:

```
Explain this Excel formula from the inside out, one function at a time.
Then tell me in one sentence what the final result means.
```

This is one of the safer uses. You can follow the explanation in the cells, step by step, and see whether it matches.

### Drafting macros

ChatGPT can write a VBA macro from a description. Treat the result as a first draft. A formula can only give a wrong answer in its own cell, but a macro can delete rows or overwrite a sheet, so it needs more care. There's a full example [below](#asking-for-a-vba-macro).

## How to write a prompt that works

In a normal chat, ChatGPT can't see your screen. If you leave something out, it has to guess your column letters, your data types and your Excel version. A good prompt removes the guessing.

![How to use ChatGPT for Excel: the parts of a good prompt, from version, layout, sample rows, the task and the exceptions](/images/blog/how-to-use-chatgpt-for-excel-01.webp)

### Give the column letters and headers

Write the sheet name, the row where the data starts and ends, and what each column holds. "Price is in column G" can be used directly in a formula. "The price column" can't.

Say what type each column is as well. Dates that are real dates and dates stored as text need different formulas, and they look the same on the screen. If you aren't sure, test one cell with `=ISNUMBER(B2)`. A real date gives TRUE.

### Show two sample rows

Two rows show the format better than a paragraph does. Choose one normal row and one awkward row, such as a name with an extra space or an order with no quantity. Change real names and amounts to invented ones first. The formula only needs the shape of your data.

### Name your Excel version

New functions don't work in old versions. Microsoft says [XLOOKUP](https://support.microsoft.com/en-us/excel/functions/xlookup-function) isn't available in Excel 2016 or 2019, and lists [TEXTSPLIT](https://support.microsoft.com/en-us/excel/functions/textsplit-function) for Microsoft 365, Excel for the web and Excel 2024. If you don't mention your version, you may get a formula your copy of Excel can't run. To find yours, open **File > Account**.

If other people will open the file, name the oldest version any of them has.

Put together, a prompt looks like this:

```
I use Excel 2019 on Windows. Give me one formula, then explain it in two sentences.

Sheet "Orders": headers in row 1, data in rows 2 to 11.
D = Product Code (text), E = Qty (number), G = Price (empty, this is where the formula goes)

Sheet "Products": headers in row 1, data in rows 2 to 7.
A = Product Code (text), B = Product (text), C = Unit Price (number)

Sample row from Orders: A-104 | 6
Sample row from Products: A-104 | Office chair | 89.00

In Orders G2, return the Unit Price for the code in D2. Exact match only.
If the code isn't in Products, show "Not found". I will copy the formula down to G11.
```

The last two lines do a lot of the work. They say what should happen when the code is missing, and that the formula will be copied, which means some references need [dollar signs](/blog/excel-cell-references-relative-absolute-mixed/#absolute-references-with).

## How to use ChatGPT for Excel formulas: three examples

For each job below you get what to ask, a formula that gives the right result on the practice data, and the mistake to look for in the answer.

### A lookup across two sheets

The prompt above asks for this one. In Excel 2019, a correct answer could be a `VLOOKUP`:

```
=IFERROR(VLOOKUP(D2,Products!$A$2:$C$7,3,FALSE),"Not found")
```

Or `INDEX` with `MATCH`, which is what the workbook uses:

```
=IFERROR(INDEX(Products!$C$2:$C$7,MATCH(D2,Products!$A$2:$A$7,0)),"Not found")
```

In Excel 2021 or Microsoft 365, `XLOOKUP` is shorter:

```
=XLOOKUP(D2,Products!$A$2:$A$7,Products!$C$2:$C$7,"Not found")
```

If you use ChatGPT for VLOOKUP in Excel, look at the end of the formula first. Without `FALSE`, VLOOKUP looks for an approximate match. Order 1005 in the workbook has the code A-109, which isn't in the product list:

![Lookup result with and without FALSE: a missing product code returns Not found or a wrong price of 35.00](/images/blog/how-to-use-chatgpt-for-excel-02.webp)

The version without `FALSE` returns 35.00. That's the price of A-107, the nearest code before it in the sorted list. You get no error and no warning, just a price for a product that doesn't exist. The sales total goes from 2,918.00 to 3,023.00.

### Counting with several conditions

```
Excel 2019. Sheet "Orders", data in rows 2 to 11.
B = Order Date (real dates, some include a time), C = Region (text), F = Status (Paid or Unpaid)

Count the rows where Region is East, Status is Unpaid and the date is in November 2026.
Include orders placed at any time of day on November 30.
```

A correct answer:

```
=COUNTIFS(C2:C11,"East",F2:F11,"Unpaid",B2:B11,">="&DATE(2026,11,1),B2:B11,"<"&DATE(2026,12,1))
```

The result is 3. A version that looks just as good ends with `"<="&DATE(2026,11,30)`, and it gives 2.

![Orders table where the November 30 order at 14:30 is missed by a COUNTIFS that ends at November 30](/images/blog/how-to-use-chatgpt-for-excel-03.webp)

Excel stores a date as a whole number and the time as a fraction. Order 1009 was placed on November 30 at 14:30, so its value is a little higher than November 30, and `<=` leaves it out. Counting everything before December 1 avoids the problem. If your dates never contain a time, both versions agree, which is why this mistake can sit in a report for months.

### Splitting messy text

The Contacts sheet has entries like these: `Smith, John (Austin)`, `Jones,Mary (New York)` with no space after the comma, `  Brown , Peter (Dallas) ` with extra spaces, and `Green, Linda` with no city. Paste all four into the prompt. If you show only the first one, you'll probably get a formula that only handles the first one.

```
Last name:   =TRIM(LEFT(A2,FIND(",",A2)-1))
First name:  =TRIM(MID(A2,FIND(",",A2)+1,FIND("(",A2&"(")-FIND(",",A2)-1))
City:        =IFERROR(TRIM(MID(A2,FIND("(",A2)+1,FIND(")",A2)-FIND("(",A2)-1)),"")
```

![Messy contact list split into last name, first name and city, with one missing city left empty](/images/blog/how-to-use-chatgpt-for-excel-04.webp)

The `A2&"("` part adds a bracket at the end, so `FIND` still has something to find when the city is missing. Without it, Linda Green's row returns `#VALUE!`.

With Excel 2024 or Microsoft 365 you can ask for `TEXTBEFORE` and `TEXTAFTER`, which are easier to read. My guide to [Excel text functions](/blog/excel-text-functions-clean-data/#textbefore-textafter-and-textsplit-microsoft-365) explains both.

## Fixing a broken formula

### Pasting the error and the data

"My formula doesn't work" gives ChatGPT nothing to go on. Send four things: the formula, the exact error, what the cells it refers to contain, and what you expected.

```
This formula in Orders H6 returns #VALUE!: =E6*G6
E6 contains 3. G6 contains the text "Not found", which comes from a lookup.
Tell me why it fails, then give me a version that shows "Check code" in that case.
Don't change anything else.
```

A sensible fix is `=IF(ISNUMBER(G6),E6*G6,"Check code")`. Be careful if the answer is `=IFERROR(E6*G6,0)`. It removes the error, but it also turns a missing price into a sale of zero, and nobody will look for it again.

"Don't change anything else" is worth adding every time. Otherwise you may get a rewritten formula and lose track of which part fixed the problem.

### Asking for a simpler version

Working formulas can still be hard to read. This one gives a discount of 0%, 5%, 10% or 15% based on quantity:

```
=IF(AND(A2>=1,A2<10),0,IF(AND(A2>=10,A2<50),0.05,IF(AND(A2>=50,A2<100),0.1,IF(A2>=100,0.15,0))))
```

Ask for a shorter form, and also ask for **any input where the new version gives a different result**. One shorter form is:

```
=LOOKUP(A2,{0,10,50,100},{0,0.05,0.1,0.15})
```

The Discounts sheet compares the two. They agree on 0, 1, 9, 10, 49, 50, 99, 100 and 1,000. They don't agree on -5, a returned item: the long formula gives 0% and the short one gives `#N/A`. That may be fine, or even better, but you should find out before your colleague does.

Test the numbers on each side of a limit, such as 9 and 10. Mistakes with `<` and `<=` show up there.

## Asking for a VBA macro

### Describing the job step by step

Write the steps as you would do them by hand, and say what the macro must never do.

```
Write a VBA macro for Excel on Windows.

1. Read the sheet "Orders". Headers are in row 1, columns A to H. The number of rows changes.
2. Create a new sheet called "Unpaid" after it, with the same headers.
3. Copy every row where column F is "Unpaid" to the new sheet, as values.
4. Show a message with the number of rows copied.

Never change or delete anything on "Orders". If a sheet called "Unpaid" already exists, stop and tell me.
Use Option Explicit and add a short comment above each step.
```

This is the kind of code you want back:

```vba
Option Explicit

Sub CopyUnpaidOrders()
    Dim src As Worksheet, dst As Worksheet, ws As Worksheet
    Dim lastRow As Long, r As Long, nextRow As Long

    ' 1. Stop if the result sheet already exists
    For Each ws In ThisWorkbook.Worksheets
        If LCase(ws.Name) = "unpaid" Then
            MsgBox "A sheet called Unpaid already exists. Nothing was changed."
            Exit Sub
        End If
    Next ws

    ' 2. Find the last order
    Set src = ThisWorkbook.Worksheets("Orders")
    lastRow = src.Cells(src.Rows.Count, 1).End(xlUp).Row

    ' 3. Create the new sheet and copy the headers
    Set dst = ThisWorkbook.Worksheets.Add(After:=src)
    dst.Name = "Unpaid"
    dst.Range("A1:H1").Value = src.Range("A1:H1").Value
    dst.Columns(2).NumberFormat = "mm/dd/yyyy"

    ' 4. Copy the unpaid orders as values
    nextRow = 2
    For r = 2 To lastRow
        If src.Cells(r, 6).Value = "Unpaid" Then
            dst.Range("A" & nextRow & ":H" & nextRow).Value = _
                src.Range("A" & r & ":H" & r).Value
            nextRow = nextRow + 1
        End If
    Next r

    ' 5. Report the result
    MsgBox (nextRow - 2) & " unpaid orders copied."
End Sub
```

On the practice data it reports 6 orders, the same number you see when you filter Status by Unpaid. The macro was checked in LibreOffice, which runs most VBA, and not in desktop Excel, so follow the next step there too. To use it, change the sheet names, the column number `6` and the range `A` to `H` to match your file.

### Running it on a copy first

[Excel can't undo what a macro changed](https://learn.microsoft.com/en-us/answers/questions/cdc02b3a-f316-4138-b8c1-4737ebbdb2cb/how-to-undo-after-creating-a-macro-in-excel?forum=msoffice-all). `Ctrl+Z` won't bring back deleted rows.

1. Save a copy of the workbook and close the original.
2. In the copy, press `Alt+F11`, choose **Insert > Module**, and paste the code.
3. Press `Alt+F8`, choose the macro, and click **Run**.
4. Compare the row count and the total with the original.
5. If you want to keep the macro, save as **Excel Macro-Enabled Workbook (*.xlsm)**.

Leave the default macro setting alone. Microsoft says that [enabling all macros isn't recommended](https://support.microsoft.com/en-us/excel/change-macro-security-settings-in-excel), so don't follow an AI answer that tells you to do it.

### Reading the code before you run it

You don't have to know VBA to spot the risky lines. Search the code for these words:

| Word in the code | What it can do |
|---|---|
| `Delete`, `Clear`, `ClearContents` | Removes rows, sheets or values |
| `Kill` | Deletes a file from your disk |
| `Save`, `SaveAs` | Can overwrite the original file |
| `DisplayAlerts = False` | Hides the "are you sure?" messages |
| `On Error Resume Next` | Skips errors and carries on, so a failure looks like success |
| `Shell`, `CreateObject` | Starts or controls something outside the workbook |

None of them is always wrong. If you find one, ask what that line does and why the job needs it.

A macro can also run without any error and still be wrong. A client once sent me a macro for [item-wise PayPal subtotals](/projects/vba-macro-for-item-wise-subtotals-of-paypal-transactions/) that somebody else had written. It ran, but the subtotals were off, because the last row wasn't adjusted as subtotal lines were added. Comparing its output with totals worked out by hand is what showed the problem. AI code deserves the same check.

If the same file arrives every month and only needs cleaning, you may not need a macro at all. I compare the two options in [Power Query vs VBA](/blog/power-query-vs-vba/).

## Uploading a file for analysis

You can also use ChatGPT for Excel data analysis by attaching the workbook. OpenAI's page on [data analysis with ChatGPT](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt) says it accepts .xls, .xlsx and .csv files. It looks at the first few rows to understand the columns, then writes and runs Python code. The page gives a limit of about 50 MB for a CSV file or spreadsheet, depending on the size of the rows (checked on December 27, 2026).

It works better with a plain table: clear headers in the first row, one record per row, no empty rows or columns, and one table per sheet. My [data cleaning checklist](/blog/excel-data-cleaning-checklist/) covers how to get there.

### What to remove before uploading

Make a copy and take out everything the question doesn't need:

- names, emails, phone numbers and addresses
- bank, card and ID numbers
- salaries and health details
- hidden sheets, hidden columns and comments
- anything a client or employer told you to keep private

If you need to tell customers apart, replace each name with a code such as C001 and keep the list of codes on your own computer. **File > Info > Check for Issues > Inspect Document** helps you find hidden content.

### Questions that give useful answers

"Analyze this file" gets you a general summary. Begin with a question that shows what was read:

```
Use the Orders sheet only. Before you analyze anything, tell me how many data rows you read,
the first and last Order Date, and the total of the Amount column.
List any rows you skipped or couldn't read, and why.
Then give me the total Amount by Region in a table.
```

For the practice file, the correct reply is 10 rows, from November 3 to December 2, 2026, with a total of 2,918.00. It should also point out order 1005, where Amount contains the text "Check code". If any of that is wrong, stop there, because everything after it is built on the same data.

### Checking the totals yourself

Totals by region should add up to the grand total:

| Region | Amount |
|---|---|
| East | 1,861.50 |
| South | 552.50 |
| West | 504.00 |
| Total | 2,918.00 |

Make the same table with a pivot table or `SUMIFS` in your own file. It takes a minute. You can also open the code behind the answer: OpenAI's page describes a **View Analysis** link that shows it. Look for lines that drop or fill rows, for example `dropna` or `fillna`. They're often reasonable, but you want to know they're there.

There's also an add-in, which many people call the ChatGPT Excel plugin. OpenAI's page for [ChatGPT in Excel and Google Sheets](https://chatgpt.com/apps/spreadsheets/) says you add it from **Home > Add-ins**, and it works in a panel beside your sheet. The same page says macros and VBA, Power Query and data validation aren't supported. Which plans and regions get it can change, so check that page before you count on it.

## Where it goes wrong

### Functions your version doesn't have

The sign is `#NAME?`. Excel doesn't recognize a word in the formula, either because your version is too old for the function or because the function doesn't exist. Look the name up in Microsoft's [list of Excel functions](https://support.microsoft.com/en-us/excel/excel-functions-by-category). If it's there but too new for you, reply with "I use Excel 2019, rewrite it without XLOOKUP".

A quieter version of this problem is a formula that works for you and fails for the person you send it to.

### Invented numbers

OpenAI says that ChatGPT [might give you incorrect or misleading information](https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth) and can make up things like quotes and citations. A number is no different. If you paste 200 rows into the chat as text and ask for the sum, you have no way to see how it got the figure.

Ask for the formula instead of the answer. Excel then does the arithmetic, and you can click the cell to see where the number came from. The same goes for facts from outside your file, such as tax rates or exchange rates. Take those from the official source.

### Confident but wrong logic

This is the hard one, because nothing looks broken. Both mistakes from earlier are of this type: the missing `FALSE` and the `<=` that loses the last afternoon of the month. Other places to look:

| Look at | Ask yourself |
|---|---|
| Ranges | Does it reach the last row, and still reach it when I add data? |
| Dollar signs | Does the lookup range stay fixed when I copy the formula down? |
| Averages | Should zero quantities count, or be left out? |
| Percentages | Is it dividing by the old value or the new one? |
| Duplicates | If a code appears twice, which row should win? |

These are questions about your business, and only you know the answers. ChatGPT picks one if you don't say.

## A five-minute test for any AI formula

![Six test inputs for a price lookup, with an extra space at the end of the code failing the exact match](/images/blog/how-to-use-chatgpt-for-excel-05.webp)

### Try blanks and zeros

Copy the formula to a spare sheet and feed it inputs you can judge by eye. For the price lookup, the Tests sheet has eight:

| Test | Code | What you want | Exact match gives |
|---|---|---|---|
| Normal code | K-210 | 42.00 | 42.00 |
| Code not in the list | A-109 | Not found | Not found |
| Blank cell | (empty) | Not found | Not found |
| Zero | 0 | Not found | Not found |
| Space at the end | K-210 + space | 42.00 | Not found |
| Lower case | k-210 | 42.00 | 42.00 |
| First row of the list | A-101 | 24.50 | 24.50 |
| Last row of the list | K-215 | 18.50 | 18.50 |

One test fails. A space after the code makes the lookup miss a product that is in the list. Changing `MATCH(D2,...)` to `MATCH(TRIM(D2),...)` fixes it. The first and last rows are there to catch a range that starts or ends one row out.

You can ask ChatGPT for help with the tests too: "List six inputs that could break this formula, and what it returns for each." Then try them in Excel and don't rely on the list.

### Compare with a manual count

Pick a part of the data small enough to count by hand.

1. Turn on the filter with `Ctrl+Shift+L`.
2. Filter Region to East, Status to Unpaid and the dates to November.
3. Read the count in the status bar at the bottom of the window, or count the rows.
4. Compare it with the formula.

The filter shows orders 1003, 1005 and 1009, so the answer is 3. The formula that returned 2 is caught in under a minute. For a sum, select the filtered amounts and compare the Sum in the status bar.

If the two disagree, don't assume the formula is wrong. Look at the row that makes the difference, because now and then the manual count is the mistake.

## Common questions

### Is ChatGPT free for Excel help?

There is a free plan, and asking for a formula in a normal chat works on it. For cleaning, dashboards and other chats too, see how to [use AI in Excel for free](/blog/how-to-use-ai-in-excel-for-free/). OpenAI's [free tier page](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq) says it includes data analysis and file uploads, each with its own usage limit (checked on December 27, 2026). The limits change, so look at that page for the current ones.

### Can ChatGPT open my Excel file?

Yes, you can attach .xls, .xlsx and .csv files. It reads the data with Python code, so it isn't the same as opening the workbook in Excel. Don't expect it to run your macros. If your data is in a PDF, I have a separate guide on how to [extract data from PDF to Excel using AI](/blog/extract-data-from-pdf-to-excel-ai/).

### Is it safe to upload company data?

Ask your employer or client first, and follow their rules. OpenAI says it [may use content from its services for individuals](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) to train its models, that you can opt out, and that it doesn't use content from its business products for this by default. Opting out covers training only. The file still goes to another company's servers. For formula help you rarely need to upload anything: column letters and two invented rows are enough.

### ChatGPT or Claude for Excel?

For a formula or a macro in a chat, either can do it. Give both the same prompt and run the same tests on the answers. Both companies also have an Excel add-in. [Anthropic's page for Claude in Excel](https://claude.com/docs/office-agents/excel) lists it for the Pro, Max, Team and Enterprise plans, says Excel 2016 and 2019 aren't supported, and says macros aren't either (checked on December 27, 2026). If you already pay for one of them, begin with that one. If you use Microsoft 365, see [Claude in Excel compared with Copilot](/blog/claude-in-excel-vs-copilot/) too.

## Start with one formula

Take a formula you already trust, describe the job to ChatGPT without showing it the formula, and compare the two results on the same data. You'll see how much detail your prompts need, with nothing at risk. The [practice workbook](/downloads/how-to-use-chatgpt-for-excel.xlsx) works for this too.

If you have a macro that runs but gives odd totals, or a report that has outgrown copy and paste, that's part of my [Excel automation and VBA services](/services/). [Send me a message](/contact/) with a sample file, with private details removed, and tell me what the result should be.
