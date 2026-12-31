---
title: "How to Extract Data From PDF to Excel Using AI"
description: "When AI is the right way to pull tables from PDFs into Excel, prompts that work, and how to check hundreds of rows for errors."
date: "2026-12-31"
category: "AI Tools"
---

You have a PDF with a few hundred lines in it, and you need them in Excel. You upload it to a chat tool, a tidy table comes back, and it looks finished. Then you notice that page 2 had 18 lines and the table has 17.

You can extract data from PDF to Excel using AI, and for scans and awkward layouts it's often the most practical way. But some PDFs don't need it, and every AI table needs checking before you use it. This guide covers both: how to pick the method, a prompt and a script that return clean rows, and the checks that show you which rows are wrong.

You can follow along with three free files. The supplier and every line in them are invented:

- [a digital PDF](/downloads/extract-data-from-pdf-to-excel-ai-digital.pdf), a delivery statement with 45 lines on three pages
- [the same statement as a scan](/downloads/extract-data-from-pdf-to-excel-ai-scanned.pdf), slightly crooked, as scans usually are
- [a check workbook](/downloads/extract-data-from-pdf-to-excel-ai.xlsx) with four errors planted in the extracted rows

Limits and prices below come from the official pages linked beside them, checked on December 31, 2026.

**In this article**

1. [Digital or scanned PDF](#digital-or-scanned-pdf)
2. [When you don't need AI](#when-you-don-t-need-ai)
3. [When AI helps](#when-ai-helps)
4. [Extract data from PDF to Excel using AI: the chat method](#extract-data-from-pdf-to-excel-using-ai-the-chat-method)
5. [Extract many files at once](#extract-many-files-at-once)
6. [Check the result](#check-the-result)
7. [A real example: 1,273 price lists](#a-real-example-1-273-price-lists)
8. [Privacy](#privacy)
9. [Common questions](#common-questions)

## Digital or scanned PDF

### A ten-second test

Open the PDF and try to select one word with the mouse. Then press `Ctrl+F` and search for a word you can see on the page.

- If the word is highlighted and the search finds it, the PDF is digital. The text is stored in the file.
- If the mouse draws a box over the page, or the search finds nothing, it's a scan. Each page is a photo.

![Digital PDF with a selected word beside a scanned PDF where nothing can be selected](/images/blog/extract-data-from-pdf-to-excel-ai-01.webp)

The two sample files look almost the same on screen. A text reader gets 2,685 characters out of the digital one, not counting spaces, and 0 out of the scan.

Test a page in the middle too. Some files are mixed, for example a digital report with scanned receipts at the back. And some scans have already been through text recognition (OCR), so you can select the words but the text underneath is full of mistakes. Copy one line into Notepad and read it.

### Why it changes the method

With a digital PDF, the characters are already right. The only problem is putting them in the correct columns, and ordinary software does that well. With a scan, something has to read the picture first, and that's where a 3 becomes an 8.

So use AI where there is something to interpret. If a normal tool can copy the exact characters, let it.

## When you don't need AI

### Copy and paste

For one small table in a digital PDF, select it, copy it and paste it into Excel. If everything lands in one column, [split it with Text to Columns](/blog/split-combine-columns-excel/). For 20 lines, this is quicker than writing a prompt.

### Power Query for clean tables

Excel can read tables from a digital PDF by itself:

1. Go to **Data > Get Data > From File > From PDF** and open the file.
2. In the Navigator window, click each table to see a preview.
3. Choose **Load** if it looks right, or **Transform Data** to clean it first.

Those are the steps on [Microsoft's import page](https://support.microsoft.com/en-US/Excel/import-data-from-data-sources-power-query). If you don't see **From PDF** in the menu, your version of Excel may not include it.

For long files, [Microsoft's page on the PDF connector](https://learn.microsoft.com/en-us/power-query/connectors/pdf) describes two useful options, `StartPage` and `EndPage`, which limit how many pages Excel reads at a time:

```text
= Pdf.Tables(File.Contents("C:\Statements\november.pdf"),
    [StartPage = 1, EndPage = 20])
```

By default the connector also joins similar tables on consecutive pages. That's handy until the columns change order halfway through, as they do on page 2 of the sample.

If the same report arrives every month in the same layout, stay with Power Query. You set it up once and refresh it, and it reads the file the same way each time. I compare it with macros in [Power Query vs VBA](/blog/power-query-vs-vba/).

## When AI helps

### Scans and photos

Free OCR programs can read clean scans, but tables give them trouble. For this article, the open source engine Tesseract (version 5.3.4) was run on the sample scan with two of its layout settings. With the better one, only 17 of the 45 lines came back with both the note number and the amount correct. The scan is an ordinary one: slightly tilted, a little grainy, with thin lines between the rows.

An AI model that can look at images reads the page more as a person would, using the headings and the lines around each value. That makes it better at finding its way around a table. It also means that when a digit is unclear, it may give you a likely one without saying so.

For a single page, try Excel's own **Data > From Picture** first. [Microsoft's instructions](https://support.microsoft.com/en-us/Excel/insert-data-from-picture) say you can use a picture file or the clipboard, and that you review the values before you click **Insert Data**.

### Layouts that change on every page

On pages 1 and 3 of the sample, the columns run Date, Note no., Item, Qty, Unit price, Amount. On page 2 the order is Note no., Item, Date, Unit price, Qty, Amount, and some descriptions wrap onto a second line.

A fixed rule such as "column 4 is the quantity" fails there. An AI tool can be told to match each value to its heading, page by page. This is the best reason to use one even on digital PDFs.

### Fields inside paragraphs

Contracts, letters and meeting minutes have no table at all. The renewal date is in the middle of a sentence. For these, ask for one row per document, name each field, and also ask for the exact words the value came from:

```text
From each contract, return one row with: file name, supplier, start date (YYYY-MM-DD),
end date (YYYY-MM-DD), notice period in days, monthly fee, currency,
and "source text": the exact sentence that contains the notice period.
If the contract doesn't state a value, write NOT STATED. Don't work it out.
```

The source text column makes checking fast. You search the PDF for that sentence, and it's either there or it isn't.

![Choosing how to extract data from PDF to Excel, using AI or a simpler tool: copy and paste, Power Query, AI chat or a script, by type of PDF and number of pages](/images/blog/extract-data-from-pdf-to-excel-ai-02.webp)

## Extract data from PDF to Excel using AI: the chat method

### Preparing the PDF

First find out whether your tool looks at the pages or only reads the stored text. The answer decides whether a scan will work at all:

| Tool | What its help page says about PDFs |
|---|---|
| [ChatGPT](https://help.openai.com/en/articles/8555545-file-uploads-with-chatgpt) | Outside the Enterprise plan, it takes the digital text and discards the images |
| [Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude) | Looks at the pages in PDFs of up to 100 pages. From 101 to 1,000 pages it uses the text only |
| [Gemini API](https://ai.google.dev/gemini-api/docs/document-processing?hl=en) | Looks at the pages. Up to 50 MB or 1,000 pages |

These rules change, and the ChatGPT page I read doesn't show an exact date, so open the page for your tool before a big job. If yours reads only text, save each scanned page as an image and upload the images.

Then clean up the file:

- Remove the pages you don't need, such as covers and terms.
- Turn sideways pages the right way up. Google's page gives the same advice, and says to avoid blurry ones.
- Scan again if you can't read a number yourself. The AI can't either.
- Write down the number of lines and the total for each page. You'll need them for the check.

### A prompt that returns a clean table

"Convert this to Excel" leaves every decision to the tool. As when you [use ChatGPT for Excel formulas](/blog/how-to-use-chatgpt-for-excel/), the more you say about the layout, the less it has to guess. This prompt was written for the sample file:

```text
Extract every delivery line from the attached PDF into one table.

Columns, in this order:
page | line | date | note_no | item | qty | unit_price | amount

Rules:
1. One row per delivery line, in the order printed. Number the lines from 1 on each page.
2. Match values to columns by the headings on that page. The column order changes between pages.
3. date as YYYY-MM-DD. Dates in the PDF are MM/DD/YYYY.
4. If a description wraps onto a second line, join it into one cell.
5. qty, unit_price and amount: numbers only, exactly as printed. Don't calculate or correct them.
6. If you can't read a value, write UNREADABLE. Never guess.
7. Don't include headings, subtotals or totals as rows.

After the table, list for each page: lines you extracted, line count printed on the page,
sum of amount, and subtotal printed on the page.
Give me the table as a CSV file, or as a code block with | between the columns.
```

![Part of a PDF page with changed column order beside the clean table the prompt asks for](/images/blog/extract-data-from-pdf-to-excel-ai-03.webp)

Three of the rules do most of the work. Rule 2 deals with the changing layout. Rule 5 matters because a tool that "helpfully" recalculates an amount hides a misread quantity, and you lose your best check. Rule 6 gives the tool something to write other than a guess, though it won't always use it.

The `|` separator is there because descriptions contain commas. "Copy paper A4, 5 reams" would break a plain comma list. If you get a code block, paste it into Excel and split the column at `|`. Dates in YYYY-MM-DD form can't be confused between countries. If they arrive as text, see [converting text dates to real dates](/blog/excel-dates-and-times/#converting-text-dates-to-real-dates).

### Long files in parts

A file can be under the upload limit and still be too long for one answer. The reply is limited too, and a table of 900 rows may stop early or skip a stretch in the middle.

Work in parts of 5 to 10 pages. To make a part, open the PDF in your browser, choose **Print**, type the page range and save as PDF. Start a new chat for each part, use the same prompt, and tell it the real page numbers: "These are pages 11 to 20 of the statement." Then compare the counts for that part before you go on. A missing line is easy to find in 10 pages and slow to find in 200.

## Extract many files at once

### A Python script

For more than about 50 pages, copying and pasting becomes the weak point. This script sends one page at a time to Google's Gemini API, writes every line to an Excel file, and compares each page with its printed count and subtotal.

You need Python, a Gemini API key, and three packages:

```bash
pip install google-genai pypdf openpyxl
```

```python
import base64, io, json
from pathlib import Path

from google import genai
from openpyxl import Workbook
from pypdf import PdfReader, PdfWriter

MODEL = "gemini-3.8-flash"      # check Google's model list, names change
PDF_FOLDER = Path("pdfs")       # put your PDF files here
CACHE = Path("pages")           # one saved reply per page
OUTPUT = "extracted.xlsx"

FIELDS = ["date", "note_no", "item", "qty", "unit_price", "amount"]

PROMPT = """Extract every delivery line from this page.
One object per line, in the order printed on the page.
Match values to fields by the column headings on this page. The column order can change.
date: YYYY-MM-DD. Dates on the page are MM/DD/YYYY.
item: the full description. If it wraps onto a second line, join it into one.
qty, unit_price, amount: numbers only, exactly as printed. Do not calculate them.
If a value is missing or you can't read it, use null. Never guess.
Do not return headings, subtotals or totals as lines.
printed_lines: the line count printed on the page, or null.
printed_subtotal: the page subtotal printed on the page, or null."""

TEXT = {"type": ["string", "null"]}
NUMBER = {"type": ["number", "null"]}
LINE = {
    "type": "object",
    "properties": {"date": TEXT, "note_no": TEXT, "item": TEXT,
                   "qty": NUMBER, "unit_price": NUMBER, "amount": NUMBER},
    "required": FIELDS,
}
SCHEMA = {
    "type": "object",
    "properties": {"lines": {"type": "array", "items": LINE},
                   "printed_lines": NUMBER, "printed_subtotal": NUMBER},
    "required": ["lines", "printed_lines", "printed_subtotal"],
}


def one_page_pdf(page):
    writer, buffer = PdfWriter(), io.BytesIO()
    writer.add_page(page)
    writer.write(buffer)
    return buffer.getvalue()


def read_page(client, pdf_bytes):
    reply = client.interactions.create(
        model=MODEL,
        input=[
            {"type": "document", "mime_type": "application/pdf",
             "data": base64.b64encode(pdf_bytes).decode("utf-8")},
            {"type": "text", "text": PROMPT},
        ],
        response_format={"type": "text", "mime_type": "application/json",
                         "schema": SCHEMA},
    )
    return json.loads(reply.output_text)


def main():
    client = genai.Client()     # reads the key from GEMINI_API_KEY
    CACHE.mkdir(exist_ok=True)
    book = Workbook()
    rows = book.active
    rows.title = "Rows"
    rows.append(["file", "page", "line"] + FIELDS)
    log = book.create_sheet("Pages")
    log.append(["file", "page", "lines printed", "lines extracted",
                "subtotal printed", "sum extracted", "status"])

    for pdf in sorted(PDF_FOLDER.glob("*.pdf")):
        for number, page in enumerate(PdfReader(pdf).pages, start=1):
            saved = CACHE / f"{pdf.stem}-{number:04d}.json"
            try:
                if saved.exists():
                    data = json.loads(saved.read_text(encoding="utf-8"))
                else:
                    data = read_page(client, one_page_pdf(page))
                    saved.write_text(json.dumps(data), encoding="utf-8")
            except Exception as error:
                log.append([pdf.name, number, None, None, None, None,
                            f"FAILED: {error}"[:200]])
                continue

            lines = data["lines"]
            total = round(sum(x["amount"] or 0 for x in lines), 2)
            for i, line in enumerate(lines, start=1):
                rows.append([pdf.name, number, i] + [line[f] for f in FIELDS])

            count, subtotal = data["printed_lines"], data["printed_subtotal"]
            if count is None or subtotal is None:
                status = "CHECK BY HAND"
            elif count == len(lines) and round(subtotal - total, 2) == 0:
                status = "OK"
            else:
                status = "CHECK"
            log.append([pdf.name, number, count, len(lines), subtotal, total, status])
            print(pdf.name, number, status)

    book.save(OUTPUT)


if __name__ == "__main__":
    main()
```

To use it, save it as `extract_pdfs.py`, make a folder called `pdfs` next to it, and put your PDFs inside. Set your key as an environment variable named `GEMINI_API_KEY`, so it never sits in the code. In Windows PowerShell that's `$env:GEMINI_API_KEY="your key"`. Then run `python extract_pdfs.py`.

You must replace the field names, the prompt and the schema with those of your own document. If your pages print no line count or subtotal, the status says CHECK BY HAND.

Some notes on how it works:

- The schema makes the reply valid JSON with the fields you named. Google's page on [structured outputs](https://ai.google.dev/gemini-api/docs/structured-output) still tells you to validate the values, because a well-formed reply can hold a wrong number.
- Each reply is saved in the `pages` folder. If page 212 fails, run the script again and it asks only for the pages that are missing. When you change the prompt, delete that folder first.
- A failed page appears in the Pages sheet as FAILED, so it can't disappear quietly.

The script was run on both sample PDFs with google-genai 3.12.0, but against a stand-in server that returned prepared replies, not Google's live service. That test covered the page splitting, the saved replies, a missing row and a failed page. It says nothing about how well the model reads your documents, so begin with five pages you can check by eye.

For digital PDFs with a steady layout, you can leave the AI out. The free library [pdfplumber](https://raw.githubusercontent.com/jsvine/pdfplumber/stable/README.md) reads tables from the stored text. Its own notes say it works best on machine-generated PDFs and has no OCR.

### An n8n workflow

If PDFs arrive one at a time by email or in a folder, a workflow suits the job better than a script:

1. A trigger starts when a new PDF arrives.
2. The [Extract From File](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.extractfromfile) node, with the operation **Extract From PDF**, reads the stored text.
3. An If node checks whether there is any text. Little or none means a scan.
4. Scans go to the [Google Gemini](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-langchain.googlegemini/) node with the operation **Analyze Document** and a prompt like the one above.
5. A Code node turns the reply into rows and compares the count and the total.
6. Good files go to your sheet. The rest go to a "check by hand" list.

Don't leave out step 6. My guide to [connecting n8n to Google Sheets](/blog/n8n-google-sheets-integration/) covers the last part, and [self-hosting n8n](/blog/self-host-n8n-free/) shows how to run it on your own computer.

### Counting pages and cost

Count the pages before you start, because you pay for tokens, and tokens follow pages. Google counts each PDF page as 258 input tokens. What you get back usually costs more than what you send.

Here's an estimate for 1,000 scanned pages. I've assumed 800 input tokens per page (the page, the prompt and the schema) and 1,500 output tokens per page:

| Model | Input price per million | Output price per million | 1,000 pages |
|---|---|---|---|
| Gemini 3.5 Flash-Lite | $0.30 | $2.50 | $3.99 |
| Gemini 3.8 Flash, from January 1, 2027 | $1.50 | $7.50 | $12.45 |

The prices are from Google's [pricing page](https://ai.google.dev/gemini-api/docs/pricing), in a copy dated October 27, 2026. Until December 31, 2026, the same page lists Gemini 3.8 Flash at half those rates. The token counts are my assumption, and "thinking" is billed as output, so your cost can be higher. Run 20 pages, look at the usage in your account, and multiply.

There's also a free tier, but the [terms](https://ai.google.dev/gemini-api/terms) for it matter. See [Privacy](#privacy) before you use it.

## Check the result

The check workbook has 44 rows, as they might come back from an AI tool. The PDF has 45. I planted four errors, one of each common kind, to show what each check can and can't find.

### Row counts by page

In the workbook, the Extract sheet has the page number in column A and the amount in column H. On the Pages sheet, type the line count printed on each page in column B, and let Excel count what you received:

```text
=COUNTIFS(Extract!$A$2:$A$1000,A2)
```

Page 2 shows 17 lines where the PDF has 18, so one is missing. Without a page number on every row, you'd know only that the file is one line short and would have to read all of it.

If your PDF prints no line count, count two or three pages by hand, including the longest one and the last one.

### Totals against the PDF

Do the same with the money:

```text
=SUMIFS(Extract!$H$2:$H$1000,Extract!$A$2:$A$1000,A2)
```

![Check sheet comparing lines and subtotals by page, with pages 1 and 2 marked CHECK](/images/blog/extract-data-from-pdf-to-excel-ai-04.webp)

Page 1 is out by 18.00 although its line count is right. An amount of 246.00 came back as 264.00. Page 2 is out by 24.60, which is exactly the missing line.

Look at the total row as well. The two errors partly cancel, and the whole file is only 6.60 out. Someone in a hurry might call that rounding. Compare page by page whenever the PDF gives you subtotals.

Then add a check to each row. If quantity times price should equal the amount, ask Excel:

```text
=IF(COUNT(C2,F2:H2)<4,"Missing value",
 IF(ROUND(F2*G2,2)<>ROUND(H2,2),"Check amount",
 IF(F2<>INT(F2),"Check qty","OK")))
```

(In the workbook, the multiplication has its own column, so you can see the expected amount.) This points straight to the 264.00 line. It also finds a row where quantity and unit price were swapped: 11.25 packs at 12.00 each. The amount is the same either way, so the totals agree, and only the rule that quantities are whole numbers gives it away. Think about what must be true in your own data. Invoice numbers have a fixed length, dates fall inside the month, and codes exist in your product list.

### Spot checks on random rows

The fourth error is a date. Note D-2337 says November 27 in the PDF and November 21 in the table. It passes every formula above. The only way to find it is to compare rows with the PDF.

You can't compare all of them, so take a sample. The Spot check sheet picks every fourth row, starting from the row number you type. Starting at 4, it lands on the wrong date. Starting at 3, it doesn't, and that's the limit of sampling. This table shows the chance that a random sample contains at least one wrong row, for a file of 500 rows:

| Rows you check | 1% of rows wrong | 2% wrong | 5% wrong |
|---|---|---|---|
| 10 | 10% | 18% | 40% |
| 25 | 23% | 40% | 73% |
| 50 | 41% | 65% | 93% |
| 100 | 67% | 90% | over 99% |

A clean sample of 10 rows tells you very little. Check 50 or more, include the first and last row of several pages, and compare every column. If you find an error, look for its cause and check all the rows that could share it. For columns where a mistake would cost money, such as bank details, check every row.

It also helps to extract the same pages twice, in separate chats or with two different tools, and compare the results in Excel. Rows that differ need a look. Rows that agree are probably right, but both tools can misread the same smudge.

## A real example: 1,273 price lists

One of my projects was a [vehicle price list database built from 1,273 PDFs](/projects/vehicle-price-list-database-built-from-1-273-pdf-price-lists-2020-2027/) for a client in the United States. I'm including it for the layout and the checks, which matter just as much whichever tool reads the pages.

### The layout problem

There was one PDF for every model line, model year and price level, from 2020 to 2027. Each listed models and options with the dealer invoice price and the retail price. The client already had an automatic conversion with 27,793 rows. It was close, but not reliable: descriptions were broken over several lines, and it still had to be checked against every PDF.

### How the columns were set

The target was agreed before anything was extracted. The client needed one row per product, with the invoice and retail price for each price level side by side, ready to import. So the same product had to be matched across all the PDFs of its model line.

![Price rows from separate PDFs turned into one row per product with price levels side by side](/images/blog/extract-data-from-pdf-to-excel-ai-05.webp)

The products and prices in this drawing are invented. The idea is the one from the project: extract long, with the file name and price level on each row, and only then turn it into the wide layout. If a price looks wrong later, you can go straight to its PDF.

There were small rules to follow too. "STD" and "N/C" in the price column became $0.00, because the client asked for that. An AI tool can't know such a rule unless you write it in the prompt.

### How errors were caught

A check sheet listed every PDF with its number of price rows and the totals of its invoice and retail prices, and those were reconciled with the extracted data. The finished master had 32,763 product rows. That sheet is the same idea as the Pages sheet above, with files in place of pages. Listing both sides and explaining the gap is also how you do a [bank reconciliation in Excel](/blog/bank-reconciliation-in-excel/).

Scans need more reading by eye. In another project, a [643-page PDF of scanned meeting minutes](/projects/board-meeting-minutes-extracted-from-a-643-page-pdf-into-an-indexed-excel-regist/) became an Excel register of 147 meetings. The text recognition often misread names and dates, so it was checked against the pages, and all the versions of a person's name were mapped to one list. Every row kept its PDF page number.

## Privacy

### Documents you shouldn't upload

When you attach a PDF to a chat tool, you send a copy to another company. Don't upload these without clear permission from the person or company they belong to, and a tool that has been approved for them:

- bank statements, tax papers and payslips
- ID documents and medical records
- contracts with a confidentiality clause
- any client file, unless the client has agreed

Check the training setting as well. In ChatGPT it's under **Settings > Data Controls**, called [Improve the model for everyone](https://help.openai.com/en/articles/7730893-data-controls-faq). In Claude it's under **Settings > Privacy**, called [Help Improve our AI models](https://privacy.claude.com/en/articles/12109829-what-are-my-privacy-settings). Turning it off stops new chats from being used for training. The file still leaves your computer.

Google's terms for the Gemini API are direct about the free tier: human reviewers may read what you send, and you shouldn't submit sensitive, confidential or personal information. On the paid tier, the terms say your prompts and responses aren't used to improve Google's products.

### Offline options

- **Digital PDFs:** Power Query and pdfplumber read a file on your own computer without sending it to an AI service.
- **Scans:** [OCRmyPDF](https://pypi.org/project/ocrmypdf/) adds a text layer to a scanned PDF with Tesseract. `ocrmypdf --deskew scan.pdf output.pdf` straightens crooked pages too. Expect to correct tables by hand, as the test above shows.
- **AI on your own computer:** [Ollama](https://docs.ollama.com/capabilities/vision) can run models that read images. You save the pages as pictures first. Speed and quality depend on your computer and the model, so try it on pages you've already typed.

If only some columns are private, you may be able to hide them. Cover the names, print the page to a new image, and upload that. Drawing a black box in a PDF editor isn't enough on its own, because the text can still be underneath.

## Common questions

### What's the best free tool?

For a digital PDF, it's the Excel you already have, through **From PDF** or copy and paste. For one scanned page, try **Data > From Picture**. For a few scanned pages that aren't confidential, use the free plan of a chat tool that looks at page images, and check its daily limit first. I can't name one winner, because plans and limits change often.

### Can AI read handwriting?

Sometimes, and you should treat the result as a draft. OCRmyPDF's [documentation](https://ocrmypdf.readthedocs.io/en/stable/introduction.html) says plainly that it can't recognize handwriting. AI models that look at images can try, but names, dates and the pairs 1 and 7 or 4 and 9 need a person to confirm them. Ask for UNREADABLE wherever the writing isn't clear.

### How accurate is it?

Nobody can give you one honest number, because it depends on the scan, the layout and the model. Measure it on your own file. Extract five pages, compare every value, and count the mistakes. If you find 6 wrong values in 600, that's 1%, and in a file of 30,000 values you should expect about 300. Then decide whether the job needs a better scan, a better prompt or a different method.

### Can it handle a 600-page PDF?

Not well in one go. A tool may accept the file and still give you an incomplete table. Claude, for example, reads only the stored text above 100 pages, so a 600-page scan would give it nothing to work with. Send the file page by page with a script like the one above, keep the page number on every row, and check the count for each page.

## Start with five pages

Take five pages from the file you have now, including the ugliest one. Run the ten-second test, choose the method, and put the result through the check workbook. After those five pages you'll know roughly how many errors to expect and which checks your data needs.

If you'd rather hand the job over, extracting tables from PDFs into checked Excel files is part of my [data services](/services/). [Send me a message](/contact/) with the number of pages and what one row should look like. Please describe the document first and don't send confidential files until we've agreed how to share them.
