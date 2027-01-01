---
title: "How to Use AI in Excel for Free (No Copilot Needed)"
description: "Free ways to use AI with any version of Excel for formulas, cleaning, charts and dashboards, and where the free limits stop you."
date: "2027-01-01"
category: "AI Tools"
---

Search for how to use AI in Excel for free and it's easy to end up at something with a monthly price. Copilot needs a subscription that includes it. Add-ins often turn into a paid plan. And if your copy of Excel is from 2016, some of them don't support it at all.

There's a simpler way that works with any version. You keep Excel as it is, open a free AI chat in the browser next to it, and move small pieces of text between the two. The AI never touches your workbook. It gives you a formula, a list or a plan, and you put it in the sheet and check it.

This guide shows that method for six jobs: formulas, cleaning, analysis, dashboards, macros and checking the result. I've worked with Excel for about 20 years, and the checking is the part I'd ask you not to skip. The [free practice workbook](/downloads/how-to-use-ai-in-excel-for-free.xlsx) has the data, the prompts and the finished formulas for Excel 2016 and later. The garden shop in it is invented. Plan details come from the official pages linked beside them, opened on January 1, 2027.

**In this article**

1. [What's free and what isn't](#what-s-free-and-what-isn-t)
2. [How to use AI in Excel for free: the side-by-side method](#how-to-use-ai-in-excel-for-free-the-side-by-side-method)
3. [Write and fix formulas](#write-and-fix-formulas)
4. [Clean data](#clean-data)
5. [Analyze data](#analyze-data)
6. [Plan a dashboard](#plan-a-dashboard)
7. [Write macros](#write-macros)
8. [Limits and risks](#limits-and-risks)
9. [Common questions](#common-questions)

## What's free and what isn't

![How to use AI in Excel for free: free chats, built-in features and paid add-ins compared by cost and Excel version](/images/blog/how-to-use-ai-in-excel-for-free-01.webp)

### Free chat tools

Four well-known chats have a free version you can use beside Excel:

| Chat | What the official page says about the free version |
|---|---|
| ChatGPT | [Everyday text messages, data analysis and file uploads](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq), with separate limits for the last two |
| Gemini | ["Standard limits"](https://support.google.com/gemini/answer/16275805?hl=en) for people without a Google AI plan |
| Claude | [Limited usage, including creating files and running code](https://claude.com/pricing) |
| Microsoft Copilot app | [Chatting and uploading files are free](https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app), subject to capacity and limits |

The last one confuses people. The free Copilot app is a chat, like the other three. Copilot inside Excel, with its own panel and the power to edit your sheet, is a different product and needs a license.

For the method in this guide, any of the four will do. They all accept pasted text and answer with text.

### Features built into Excel

Two features in Excel itself are worth trying before you open a chat.

**Flash Fill** is in Excel 2016 and every later desktop version. Type one or two examples of the result you want beside your data, press `Ctrl+E`, and Excel fills the rest when it [senses a pattern](https://support.microsoft.com/en-us/excel/using-flash-fill-in-excel). It's good for pulling a first name out of a full name. The results are plain values, so they don't update when the source changes.

**Analyze Data** is on the Home tab. You select a table, and it suggests summaries and charts or answers a typed question. Microsoft says it's [available to Microsoft 365 subscribers](https://support.microsoft.com/en-us/excel/analyze-data-in-excel), so Excel 2016, 2019 and 2021 don't have it. It works with up to 1.5 million cells, in six languages.

If you don't have Excel at all, [Excel for the web is free](https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web) with a Microsoft account and 5 GB of OneDrive storage. It can't run macros, but the formulas in this guide work there.

### Paid add-ins

An add-in puts the AI inside Excel, so there's no copying. You usually pay for that.

- Copilot in Excel needs [one of the subscriptions Microsoft lists](https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel), such as Microsoft 365 Personal, Family or Premium.
- Claude's add-in isn't in the free plan, according to the pricing page above. I cover both in [Claude in Excel compared with Copilot](/blog/claude-in-excel-vs-copilot/).
- OpenAI's [spreadsheet add-in page](https://chatgpt.com/apps/spreadsheets/) lists Free users, but its Excel instructions tell you to sign in with a paid plan. Try it if you like, and don't plan your work around it.

For other add-ins, look for two things on the price page: what happens when the trial ends, and which Excel versions they support.

## How to use AI in Excel for free: the side-by-side method

Put Excel on the left half of the screen and the chat on the right (`Windows key + Left arrow` and `Windows key + Right arrow`). You copy a sample out, and you bring a formula or a table back.

### Copying the right sample

The AI needs the shape of your data. It rarely needs the data. A good sample has:

- the header row, with the column letters written above or beside it
- three to ten rows, including the awkward ones
- invented names and amounts in place of the real ones
- the row numbers where the data starts and ends
- your Excel version, from **File > Account**

![A real order list beside a safe sample for AI, with customer names replaced by codes and amounts changed](/images/blog/how-to-use-ai-in-excel-for-free-02.webp)

Awkward rows matter most. If one order in fifty has no due date, put that one in the sample. Otherwise you'll get a formula that works on 49 rows and says something strange on the last.

Spaces at the end of a word are easy to lose when you paste. If you suspect them, test a cell with `=LEN(D6)` and tell the AI what you found: "Plants in D6 has 7 characters, so there's an extra space."

### Bringing the answer back

For a formula, copy only the line that begins with `=`. Click the cell, click in the formula bar, paste, and press `Enter`. Three things can go wrong here:

- Curly quotes. Excel wants straight ones (`"`). If the formula fails at once, retype the quotes.
- Separators. Some regional settings use `;` between arguments and not `,`. If yours does, say so in the prompt.
- The formula appears as text. The cell was formatted as Text. Change it to General, then press `F2` and `Enter`.

For a table, copy it from the chat and paste it into an empty sheet, never over your own data. If everything lands in column A, use **Data > Text to Columns**.

## Write and fix formulas

### From plain words to a formula

The practice workbook has 24 orders, and the owner wants to know how late each unpaid one is. In words, that's easy: "days late, if it isn't paid". Here's the same request with the gaps filled in:

```
I use Excel 2016 on Windows. Give me one formula, then explain it in two sentences.
Sheet "Sales", headers in row 1, data in rows 2 to 25.
E = Amount (number), F = Due Date (real date, sometimes empty), G = Paid (Yes or No)
Sheet "Dashboard" cell B2 = the report date.
In Sales I2, show how many days late an unpaid order is on the report date.
Show an empty cell if the order is paid, or if it isn't due yet.
If the due date is missing, show "No due date". I will copy the formula down to I25.
```

A correct answer looks like this:

```
=IF(G2="Yes","",IF(F2="","No due date",IF(Dashboard!$B$2>F2,Dashboard!$B$2-F2,"")))
```

With a report date of December 31, 2026, it finds four late orders: 63, 38, 24 and 3 days.

Now see what the short request could give you. `=IF(G2="Yes","",Dashboard!$B$2-F2)` is a fair reading of "days late, if it isn't paid". On order 1018, which has no due date, it returns **46,387**. Excel treats the empty cell as zero, so you get the serial number of the report date. Order 1023 isn't due until January 1, and it shows -1.

Every line of the longer prompt is there to stop a result like that. My guide to [using ChatGPT for Excel](/blog/how-to-use-chatgpt-for-excel/) has more examples, including lookups and counts, and how to ask for a repair when a formula breaks.

### Asking for older functions

AI chats often answer with new functions, because they're shorter. If you have Excel 2016, you'll see `#NAME?`. Microsoft's [list of functions](https://support.microsoft.com/en-us/excel/excel-functions-by-category) shows the version that introduced each one, and some common ones are newer than people expect:

| You may be given | First in | Ask for this in Excel 2016 |
|---|---|---|
| `XLOOKUP` | Excel 2021 | `INDEX` with `MATCH` |
| `FILTER` | Excel 2021 | A filter, or a pivot table |
| `UNIQUE` | Excel 2021 | **Data > Remove Duplicates** on a copy |
| `MAXIFS` | Excel 2019 | `SUMPRODUCT` with `MAX` |
| `IFS` | Excel 2019 | Nested `IF` |

So to get each customer's latest order date, a chat may offer this:

```
=MAXIFS(Sales!$B$2:$B$25,Sales!$C$2:$C$25,A2)
```

Reply with "My Excel doesn't have MAXIFS. Rewrite this so it works in Excel 2016 without Ctrl+Shift+Enter." One good result is:

```
=SUMPRODUCT(MAX((Sales!$C$2:$C$25=A2)*Sales!$B$2:$B$25))
```

For Ana Reyes it returns December 7, 2026. Try it with a customer who has no orders, though. You get 0, and a cell formatted as a date shows that as January 0, 1900. The Last Order sheet in the workbook puts a `COUNTIF` test in front, so that customer shows "No orders".

## Clean data

### Standard names and categories

Fixing category names by hand is slow, dull typing, and a chat can take over most of it. Our shop has four categories, but people typed them in many ways: `Plants`, `plant`, `PLANTS`, `Plnts`, `Hand tools`, `Pots & planters`, and `Plants` with a space at the end.

Don't ask the AI to clean the column. Ask it for a mapping table, and let Excel do the replacing. Then every change is visible, and the same table works next month.

1. Copy the category column to an empty sheet and use **Data > Remove Duplicates**. Thousands of rows can come down to a few dozen names.
2. Paste that short list into the chat with this prompt:

```
Here is a list of category names typed by different people, one per line.
The only correct names are: Plants, Pots, Tools, Delivery.
Return a two-column table: the name exactly as I typed it, and the correct name.
Keep every line and don't merge any. If you aren't sure, write CHECK, don't guess.
```

3. Read the table. It's short enough to check every line by eye.
4. Paste it into a sheet called Mapping and add a clean column beside your data:

```
=IFERROR(INDEX(Mapping!$B$2:$B$20,MATCH(D2,Mapping!$A$2:$A$20,0)),"CHECK")
```

![Messy category names matched to four correct names through a mapping table, with unknown names marked CHECK](/images/blog/how-to-use-ai-in-excel-for-free-03.webp)

Step 3 is where you earn the result. Is "Hand tools" part of Tools, or a category you want to keep apart? The AI will pick one. Only you know.

`MATCH` ignores capital letters, so `PLANTS` doesn't need its own line, but it does notice the extra space. If a new spelling turns up later, the cell shows CHECK instead of a wrong category. You'll also see CHECK if the chat dropped the space at the end when it wrote the table. In that case use `MATCH(TRIM(D2),...)`, which removes the space before it looks. For names, dates and addresses, use the steps in my [data cleaning checklist](/blog/excel-data-cleaning-checklist/).

### Spotting odd values

You could paste 500 prices and ask which ones look wrong. You'd get an answer, but you couldn't tell which rows it had really looked at. Ask for the tests instead:

```
I have a price list with these columns: Order No, Category, Qty, Unit Price, Order Date.
Don't look for errors yourself. Suggest five checks for odd values that I can build
as Excel 2016 formulas, and say what each one would catch and what it would miss.
```

The Odd Values sheet has four checks of this kind on ten invented rows:

| Check | What it finds there |
|---|---|
| Price over 3 times, or under a third of, the usual price | A pot at 1,450.00 (probably 14.50) and a tool at 189.00 |
| Quantity of zero, or more than 20 | 0 pots and 40 tools |
| Date outside 2026 | 12/10/2062 |
| Order number used twice | Both rows of order 2007 |

An odd value isn't always a wrong one. The 189.00 tool may simply be a good pair of shears, and 40 may be a real bulk order. Go back to the invoice before you change anything, and never let an AI "correct" a number it can't see the source of.

## Analyze data

### Asking good questions

If you want to use AI in Excel for data analysis, build a small summary first and paste that. Twelve numbers are easier to discuss than 24,000 rows, and a summary has no customer names in it.

The Summary sheet uses `SUMIFS` on the clean categories ([how SUMIFS works](/blog/sumifs-countifs-averageifs-excel/)):

| Category | Oct 2026 | Nov 2026 | Dec 2026 | Total |
|---|---|---|---|---|
| Plants | 232.50 | 347.50 | 451.00 | 1,031.00 |
| Pots | 154.00 | 132.00 | 120.00 | 406.00 |
| Tools | 203.50 | 266.00 | 207.00 | 676.50 |
| Delivery | 15.00 | 15.00 | 20.00 | 50.00 |
| Total | 605.00 | 760.50 | 798.00 | 2,163.50 |

Then ask something that has a checkable answer:

```
Below is a summary of sales by category and month, in US dollars.
Use only these numbers. Which two changes from month to month are the largest in dollars?
For each one, show the two numbers you compared and the difference.
Then list three questions I should check in the raw orders. Don't guess at causes.
```

Among the four categories, the right answer is Plants both times: up 115.00 from October to November, and up 103.50 from November to December. You can confirm that with two subtractions.

"Don't guess at causes" is there for a reason. Ask why plant sales rose and you'll get a sensible paragraph about the season or the holidays. Nothing in the table supports it. Good uses for the chat here are ordering, comparing, and suggesting what to look at next:

| Weak question | Better question |
|---|---|
| Analyze my sales | Which category changed most between November and December? |
| Why did pots fall? | Which columns would I need to find out why pots fell? |
| What will January be? | What would a simple forecast assume, and is three months enough? |

### Checking the answer with a pivot table

The summary itself needs a check too. A pivot table gives you one that doesn't depend on any formula you were given:

1. Click inside the Sales data and choose **Insert > PivotTable**, then **OK**.
2. Drag Clean Category to Rows, Order Date to Columns and Amount to Values.
3. If you see single days, right-click a date, choose **Group** and select **Months**.
4. Compare the grand total with the Summary sheet. Both should say 2,163.50.

If Amount shows a count and not a sum, some amounts are stored as text or are empty. I explain that and the rest of the setup in [pivot tables for beginners](/blog/pivot-tables-for-beginners/).

## Plan a dashboard

If you searched for how to use AI in Excel to create a dashboard, this is where a free chat helps least with the clicking and most with the thinking. It can't draw in your workbook from the browser, but it can argue with you about what belongs on the page.

### Choosing the numbers

Begin with a decision, not a chart. What will you do on Monday morning after looking at this page? Call the people who owe money, maybe, or order more plants.

```
I run a small garden shop. I want a one-page dashboard in Excel 2016 that I open every Monday.
I have these columns: Order Date, Customer, Category, Amount, Due Date, Paid.
Suggest at most four numbers and two charts. For each one tell me the decision it helps with,
the columns it needs and the chart type. Then describe the layout by cell ranges, A to H.
Don't suggest anything that needs a column I don't have.
```

Without the limits you tend to get a long list, often with profit or customer satisfaction in it, and this shop records neither. Remove any number you can't name a decision for.

The practice dashboard ended up with these four:

| Number | Value on 12/31/2026 | What it's for |
|---|---|---|
| Sales this month | 798.00 | Is the month on track? |
| Change from last month | 37.50 | Up or down? |
| Overdue amount | 455.00 | Who needs a call? |
| Orders with no due date | 1 | Which record needs fixing? |

### Getting a layout

Ask for the layout as cell ranges, because "a clean modern layout" can't be built. This is the one used in the workbook:

![Dashboard layout by cell range: title in row 1, report date in B2, four numbers in rows 4 and 5, two charts from row 7](/images/blog/how-to-use-ai-in-excel-for-free-04.webp)

If the first answer has pie charts for everything, ask for bars instead. Lengths are easier to compare than slices.

### Building it yourself

1. Make three sheets: one for data, one for the summary, one for the dashboard. Put nothing but results on the last one.
2. Put the report date in one cell, and point every formula at that cell. Don't scatter `TODAY()` through the sheet, or you can't reproduce last month's report.
3. Write the four numbers as formulas. The overdue amount, for example, is:

   ```
   =SUMIFS(Sales!E2:E25,Sales!I2:I25,">0")
   ```

4. Select the totals in the summary and insert a column chart for the months and a bar chart for the categories.
5. Turn off the gridlines under **View**, and remove chart legends that show only one series.
6. Change one amount in the data. The number and the chart should both move. Then undo it.

A bigger dashboard is the same idea repeated. I built a [health dashboard for a coach](/projects/health-performance-dashboard-with-monthly-kpis-and-charts/) where 365 daily entries fill a monthly overview with 24 charts. Before any formula was written, the client and I agreed the rules, such as which habits count as an average and which as a total. No chat can settle that for you.

## Write macros

### A small safe macro

For a first AI macro, choose one that only reads your data and writes to a new sheet. This one lists every spelling in the category column, with its length, which is the list you needed for the mapping table. Unlike Remove Duplicates, it also shows `Plants` and `PLANTS` as two entries.

```
Write a VBA macro for Excel on Windows.
Read column D of the sheet "Sales" from row 2 to the last row.
On a new sheet, list every different spelling once, with the number of characters
and how many times it appears. Capital letters and spaces count as differences.
Never change, sort or delete anything on "Sales". Stop with a message if "Sales" is missing.
Use Option Explicit and comment each step.
```

The kind of code to expect:

```vba
Option Explicit

Sub ListCategorySpellings()
    Dim src As Worksheet, out As Worksheet, ws As Worksheet
    Dim lastRow As Long, r As Long, i As Long, n As Long
    Dim txt As String, found As Boolean

    ' 1. Stop if the Sales sheet is missing
    For Each ws In ActiveWorkbook.Worksheets
        If ws.Name = "Sales" Then Set src = ws
    Next ws
    If src Is Nothing Then
        MsgBox "There is no sheet called Sales. Nothing was changed."
        Exit Sub
    End If

    ' 2. Add a new sheet for the list. Text format keeps spellings as typed
    Set out = ActiveWorkbook.Worksheets.Add(After:=src)
    out.Columns(1).NumberFormat = "@"
    out.Range("A1").Value = "Spelling"
    out.Range("B1").Value = "Characters"
    out.Range("C1").Value = "Times used"

    ' 3. Read column D and count each different spelling
    lastRow = src.Cells(src.Rows.Count, 4).End(xlUp).Row
    For r = 2 To lastRow
        If IsError(src.Cells(r, 4).Value) Then
            txt = "(error)"
        Else
            txt = CStr(src.Cells(r, 4).Value)
        End If
        found = False
        For i = 1 To n
            If StrComp(out.Cells(i + 1, 1).Value, txt, vbBinaryCompare) = 0 Then
                out.Cells(i + 1, 3).Value = out.Cells(i + 1, 3).Value + 1
                found = True
                Exit For
            End If
        Next i
        If Not found Then
            n = n + 1
            out.Cells(n + 1, 1).Value = txt
            out.Cells(n + 1, 2).Value = Len(txt)
            out.Cells(n + 1, 3).Value = 1
        End If
    Next r

    ' 4. Report the result
    MsgBox n & " different spellings listed."
End Sub
```

On the practice data it lists 12 spellings. `Plants` appears twice, once with 6 characters and once with 7, and the 7 is your hidden space. To use the macro on your own file, change the sheet name `Sales` and the column number `4`.

I checked this macro in LibreOffice, which runs most VBA, and not in desktop Excel. It compares each row with the list so far, so it gets slow when there are thousands of different values.

### Testing on a copy

Excel can't undo what a macro did, so save a copy and run it there first.

1. In the copy, press `Alt+F11`, choose **Insert > Module** and paste the code.
2. Read it before you run it. Look for `Delete`, `Clear`, `Kill` and `Save`. This macro has none of them.
3. Press `Alt+F8`, pick the macro and click **Run**.
4. Add up the "Times used" column. It should equal the number of rows, 24 here.

You need desktop Excel for this. Microsoft says you [can't create, run or edit VBA macros in Excel for the web](https://support.microsoft.com/en-us/excel/work-with-vba-macros-in-excel-for-the-web). If the macro repeats a cleaning job every month, [Power Query may suit you better than VBA](/blog/power-query-vs-vba/).

## Limits and risks

### Daily message limits

Free plans stop you at some point, and few of them publish an exact number.

- ChatGPT's free page says everyday text messages are unlimited, subject to safeguards against abuse. Data analysis and file uploads have their own limits.
- Gemini's limit depends on how long and complex your requests are. It refreshes every 5 hours until you reach a weekly limit.
- Claude describes its free plan as limited usage every 5 hours and every week.
- Copilot's free chat depends on available capacity.

These rules change often, so check the pages linked at the top. Pasting text uses less of your allowance than uploading files. Start a new chat for each job, too, because long conversations count for more in some tools, and old instructions can leak into new answers. Keep your prompts in a sheet, and if one chat stops you, paste the same prompt into another.

### Private data

On a free personal account, assume that what you paste may be kept and may be used for training unless you change a setting.

- OpenAI says individuals can [opt out of training](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) on new conversations.
- Google says [human reviewers see some of the data](https://support.google.com/gemini/answer/13594961?hl=en) and asks you not to enter confidential information. Turning History off stops future chats from being used for training.
- Claude has a switch under [**Settings > Privacy**](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings) called "Help Improve our AI models".

Changing the setting doesn't give you permission to share a client's file. Use codes for customers, change the amounts, and keep bank details, ID numbers and salaries out completely. That costs you nothing here, because a formula built on invented rows works on the real ones.

### Errors that look right

An error message is the good outcome, since you know something is wrong. These are harder:

![Sales totals from messy and clean category names, where the messy version is lower by 639.50 and shows no error](/images/blog/how-to-use-ai-in-excel-for-free-05.webp)

Both columns come from the same 24 orders and a correct `SUMIFS`. The first one points at the names as typed. It misses `plant`, `Plnts`, `Hand tools` and every name with a space at the end, so it reports 1,524.00 when the real total is 2,163.50. The formula is right and the answer is wrong.

One habit catches most of this: add a control total. Sum the raw column once, sum your result, and compare them in a cell. On the Summary sheet it looks like this:

```
=IF(ROUND(E6-E7,2)=0,"OK","CHECK")
```

Then test three rows by hand, including one with a blank. If you'd be embarrassed to send the number to your accountant without checking, don't send it just because a chat wrote the formula.

## Common questions

### Is Copilot in Excel free?

Not inside Excel. Microsoft's FAQ lists the licenses it needs, and all of them are Microsoft 365 or Copilot subscriptions. The separate Copilot app has a free chat that accepts files, and you can use it beside Excel like any other chat.

### Does this work in Excel 2016?

Yes. Say "Excel 2016" in every prompt, and the formulas in the practice workbook all work there. Two warnings: [Microsoft ended support for Office 2016 and 2019](https://support.microsoft.com/en-us/office/system-requirements/end-of-support-for-office-2016-and-office-2019) on October 14, 2025, so the program may keep running but brings security risks. And add-ins may not support it (Claude's doesn't), which is why the side-by-side method suits it.

### Which free AI is best for Excel?

I haven't scored them against each other, and the models change too often for a ranking to last. Use the one you already have an account with. If you want to compare, paste prompt 1 from the workbook into two chats and test both formulas on order 1018, the one with no due date. The better tool for you is the one whose answer needs less fixing.

### Can AI build a whole dashboard?

Some can create an Excel file for you. Claude's page says [file creation is available on the free plan](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude), for example. Treat the file as a draft: click the numbers to see whether they're formulas or typed values, and change one input to see what moves. For a page you'll use every week, a plan from the chat and your own formulas are easier to trust and repair.

If your data starts as a PDF, there's an extra step before any of this. See how to [extract data from PDF to Excel using AI](/blog/extract-data-from-pdf-to-excel-ai/).

## Try it on one column

Open the [practice workbook](/downloads/how-to-use-ai-in-excel-for-free.xlsx), copy the mapping prompt and the list of names from the Mapping sheet into a free chat, and compare its table with mine. Then do the same with one messy column of your own. It's a small job, it's easy to check, and nothing private leaves your computer if you paste only the category names.

If you'd rather have a dashboard or a monthly report built and tested for you, that's part of my [Excel services](/services/). [Send me a message](/contact/) with a sample file, private details removed, and tell me what you want to decide from it.
