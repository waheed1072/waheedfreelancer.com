"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

// One dataset through three tabs, modelled on a real project (#1098: monthly user-access
// review, one Outlook email per supervisor). All names are invented.
// Sheets: Raw (monthly master file) -> Review (clean, A:E = Agency, Supervisor, User, Last Login, Status)
//         -> Summary (per supervisor) -> Settings (CC address used by the macro).

const SHEETS = ["Raw", "Review", "Summary", "Settings"];
const COLS = ["A", "B", "C", "D", "E"];
const HEAD = ["Agency", "Supervisor", "User", "Last Login", "Status"];

/* ---------- 1. Clean ---------- */
const raw = [
  { v: ["North Clinic", "Smith,John", "  emma WATSON", "11/28/26", "active"], bad: [1, 2, 3, 4] },
  { v: ["North Clinic", "Smith, John", "liam carter", "2026-10-02", "ACTIVE "], bad: [1, 2, 3, 4] },
  { v: ["North Clinic", "Smith,John", "  emma WATSON", "11/28/26", "active"], drop: "Duplicate of row 2" },
  { v: ["West Care", "Taylor, Grace", "NOAH patel", "Nov 30, 2026", "Inactive"], bad: [1, 2, 3] },
  { v: ["Head Office", "Brown,Mark", "ava jones", "12/01/2026", "Active"], drop: "Agency not in this review" },
  { v: ["West Care", "Taylor,Grace", "mia  clark", "09-15-2026", "inactive"], bad: [1, 2, 3, 4] },
  { v: ["North Clinic", "Smith, John", "oliver king", "12/03/2026 08:15", "Active"], bad: [1, 2, 3] },
];
const review = [
  { raw: 2, v: ["North Clinic", "John Smith", "Emma Watson", "11/28/2026", "Active"] },
  { raw: 3, v: ["North Clinic", "John Smith", "Liam Carter", "10/02/2026", "Active"] },
  { raw: 5, v: ["West Care", "Grace Taylor", "Noah Patel", "11/30/2026", "Inactive"] },
  { raw: 7, v: ["West Care", "Grace Taylor", "Mia Clark", "09/15/2026", "Inactive"] },
  { raw: 8, v: ["North Clinic", "John Smith", "Oliver King", "12/03/2026", "Active"] },
];
const cleanFx = (c, r, v) => [
  `=TRIM(Raw!A${r})`,
  `=TRIM(MID(Raw!B${r},FIND(",",Raw!B${r})+1,99))&" "&LEFT(Raw!B${r},FIND(",",Raw!B${r})-1)`,
  `=PROPER(TRIM(Raw!C${r}))`,
  `${v.replace(/^0/, "").replace("/0", "/")}  · real date, format mm/dd/yyyy`,
  `=PROPER(TRIM(Raw!E${r}))`,
][c];

function Tabs({ active }) {
  return <div className="sheet-tabs">{SHEETS.map((s) => <span key={s} className={s === active ? "on" : ""}>{s}</span>)}</div>;
}
function Cols() {
  return <colgroup><col style={{ width: 30 }} /><col style={{ width: "18%" }} /><col style={{ width: "20%" }} /><col /><col style={{ width: "19%" }} /><col style={{ width: "14%" }} /></colgroup>;
}

function CleanTab() {
  const [state, setState] = useState("raw");
  const [sel, setSel] = useState([0, 1]);
  useEffect(() => {
    if (state !== "busy") return;
    const t = setTimeout(() => { setState("clean"); setSel([0, 1]); }, 850);
    return () => clearTimeout(t);
  }, [state]);
  const done = state === "clean";
  const [sr, sc] = sel;
  const fx = done ? cleanFx(sc, review[sr].raw, review[sr].v[3]) : raw[sr].v[sc];
  const rows = done ? review : raw;
  return (
    <>
      <div className="sheet-bar">
        <span className="sheet-ref">{COLS[sc]}{sr + 2}</span>
        <span className="sheet-fx">{done ? fx : <span className="sd-raw">{fx.replace(/ /g, "\u00a0")}</span>}</span>
      </div>
      <div className="sd-chips">
        {done
          ? ["supervisors → First Last", "names in proper case", "dates → mm/dd/yyyy", "status unified", "duplicate removed", "other agency removed"].map((c) => <span key={c} className="sd-chip ok">✓ {c}</span>)
          : ["Last,First names", "extra spaces", "mixed case", "5 date formats", "duplicate row", "agency not under review"].map((c) => <span key={c} className="sd-chip">{c}</span>)}
      </div>
      <div className="sd-grid">
        <table>
          <Cols />
          <thead><tr><th></th>{COLS.map((c) => <th key={c} className={c === COLS[sc] ? "sd-hl" : ""}>{c}</th>)}</tr></thead>
          <tbody>
            <tr className="head"><td>1</td>{HEAD.map((h) => <td key={h}>{h}</td>)}</tr>
            {rows.map((r, i) => (
              <tr key={(done ? "c" : "r") + i} title={r.drop || undefined}>
                <td className={i === sr ? "sd-hl" : ""}>{i + 2}</td>
                {r.v.map((c, j) => (
                  <td key={j} onClick={() => setSel([i, j])}
                    className={["sd-click", done ? "fixed sd-pop" : r.drop ? "dup" : r.bad?.includes(j) ? "bad" : "", i === sr && j === sc ? "sd-sel" : ""].join(" ")}
                    style={done ? { animationDelay: `${i * 70 + j * 25}ms` } : undefined}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {state === "busy" && <div className="sd-scan" />}
      </div>
      <Tabs active={done ? "Review" : "Raw"} />
      <div className="sheet-foot">
        <span>{done ? "Click any cell to see how it was cleaned." : "The monthly master file, as it arrives."}</span>
        <button className="btn" onClick={() => setState(done ? "raw" : "busy")} disabled={state === "busy"}>
          {done ? "Show original" : state === "busy" ? "Cleaning…" : "Clean this data"}
        </button>
      </div>
    </>
  );
}

/* ---------- 2. Analyze ---------- */
const sum = [
  ["Grace Taylor", "2", "0", "2", "09/15/2026"],
  ["John Smith", "3", "3", "0", "10/02/2026"],
];
const tot = ["Total", "5", "3", "2", "09/15/2026"];
const sumFx = {
  A2: "=SORT(UNIQUE(Review!B2:B6))",
  B2: "=COUNTIFS(Review!B2:B6,A2#)",
  C2: '=COUNTIFS(Review!B2:B6,A2#,Review!E2:E6,"Active")',
  D2: "=B2#-C2#",
  E2: "=MINIFS(Review!D2:D6,Review!B2:B6,A2#)",
  A4: "Total", B4: "=SUM(B2#)", C4: "=SUM(C2#)", D4: "=SUM(D2#)", E4: "=MIN(E2#)",
};
const fxFor = (ref) => sumFx[ref] || `${sumFx[ref[0] + "2"]}  · spilled from ${ref[0]}2`;

function AnalyzeTab() {
  const [ref, setRef] = useState("D2");
  const td = (r, j, c, extra = "") => {
    const id = `${COLS[j]}${r}`;
    return <td key={j} onClick={() => setRef(id)} className={["sd-click", j ? "num" : "", ref === id ? "sd-sel" : "", extra].join(" ")}>{c}</td>;
  };
  return (
    <>
      <div className="sheet-bar">
        <span className="sheet-ref">{ref}</span>
        <span className="sheet-fx">{fxFor(ref)}</span>
      </div>
      <div className="sd-kpis">
        <div><small>Users to review</small><strong>5</strong><span>2 supervisors</span></div>
        <div><small>Active accounts</small><strong>3</strong><span>access confirmed</span></div>
        <div className="warn"><small>Inactive accounts</small><strong>2</strong><span>remove access?</span></div>
      </div>
      <div className="sd-grid sd-boxed">
        <table>
          <colgroup><col style={{ width: 30 }} /><col /><col style={{ width: "13%" }} /><col style={{ width: "13%" }} /><col style={{ width: "15%" }} /><col style={{ width: "22%" }} /></colgroup>
          <thead><tr><th></th>{COLS.map((c) => <th key={c} className={ref[0] === c ? "sd-hl" : ""}>{c}</th>)}</tr></thead>
          <tbody>
            <tr className="head"><td>1</td>{["Supervisor", "Users", "Active", "Inactive", "Oldest login"].map((h, j) => <td key={h} className={j ? "num" : ""}>{h}</td>)}</tr>
            {sum.map((s, i) => (
              <tr key={i}><td>{i + 2}</td>{s.map((c, j) => td(i + 2, j, c, (j === 3 && c !== "0") || (j === 4 && i === 0) ? "sd-flag" : ""))}</tr>
            ))}
            <tr className="sd-tot"><td>4</td>{tot.map((c, j) => td(4, j, c))}</tr>
          </tbody>
        </table>
      </div>
      <p className="sd-legend"><i /> Conditional formatting: inactive users, and logins older than 90 days</p>
      <Tabs active="Summary" />
      <div className="sheet-foot"><span>Dynamic-array formulas: next month&apos;s file updates this by itself. Click a cell.</span></div>
    </>
  );
}

/* ---------- 3. Automate ---------- */
const code = [
  ["k:Option Explicit"],
  [""],
  ["k:Sub ", "f:EmailSupervisors", "()"],
  ["    ", "k:Dim ", "ws ", "k:As ", "Worksheet, olApp ", "k:As Object", ", olMail ", "k:As Object"],
  ["    ", "k:Dim ", "dict ", "k:As Object", ", sup ", "k:As Variant", ", html ", "k:As String"],
  ["    ", "k:Dim ", "lastRow ", "k:As Long", ", r ", "k:As Long"],
  [""],
  ["    ", "k:Set ", "ws = ThisWorkbook.Worksheets(", "s:\"Review\"", ")"],
  ["    lastRow = ws.Cells(ws.Rows.Count, ", "s:\"B\"", ").End(xlUp).Row"],
  [""],
  ["    ", "c:' One entry per supervisor (column B)"],
  ["    ", "k:Set ", "dict = CreateObject(", "s:\"Scripting.Dictionary\"", ")"],
  ["    ", "k:For ", "r = 2 ", "k:To ", "lastRow"],
  ["        dict(ws.Cells(r, ", "s:\"B\"", ").Value) = ", "k:True"],
  ["    ", "k:Next ", "r"],
  [""],
  ["    ", "k:Set ", "olApp = CreateObject(", "s:\"Outlook.Application\"", ")"],
  ["    ", "k:For Each ", "sup ", "k:In ", "dict.Keys"],
  ["        ", "c:' Build an HTML table of this supervisor's users"],
  ["        html = ", "s:\"<table border='1' cellpadding='4' style='border-collapse:collapse'>\"", " & _"],
  ["               ", "s:\"<tr><th>Agency</th><th>User</th><th>Last Login</th><th>Status</th></tr>\""],
  ["        ", "k:For ", "r = 2 ", "k:To ", "lastRow"],
  ["            ", "k:If ", "ws.Cells(r, ", "s:\"B\"", ").Value = sup ", "k:Then"],
  ["                html = html & ", "s:\"<tr><td>\"", " & ws.Cells(r, ", "s:\"A\"", ").Value & _"],
  ["                    ", "s:\"</td><td>\"", " & ws.Cells(r, ", "s:\"C\"", ").Value & _"],
  ["                    ", "s:\"</td><td>\"", " & Format(ws.Cells(r, ", "s:\"D\"", ").Value, ", "s:\"mm/dd/yyyy\"", ") & _"],
  ["                    ", "s:\"</td><td>\"", " & ws.Cells(r, ", "s:\"E\"", ").Value & ", "s:\"</td></tr>\""],
  ["            ", "k:End If"],
  ["        ", "k:Next ", "r"],
  ["        html = html & ", "s:\"</table>\""],
  [""],
  ["        ", "k:Set ", "olMail = olApp.CreateItem(0)   ", "c:' 0 = olMailItem"],
  ["        ", "k:With ", "olMail"],
  ["            .To = sup"],
  ["            .CC = ThisWorkbook.Worksheets(", "s:\"Settings\"", ").Range(", "s:\"B2\"", ").Value"],
  ["            .Subject = ", "s:\"Monthly access review - \"", " & sup"],
  ["            .Display   ", "c:' open for checking; loads the Outlook signature"],
  ["            .HTMLBody = ", "s:\"<p>Dear \"", " & Split(sup, ", "s:\" \"", ")(0) & ", "s:\",</p>\"", " & _"],
  ["                ", "s:\"<p>Please confirm whether these users still need access:</p>\"", " & _"],
  ["                html & .HTMLBody"],
  ["        ", "k:End With"],
  ["    ", "k:Next ", "sup"],
  ["k:End Sub"],
];
function Code() {
  return (
    <pre className="sd-code" tabIndex={0} aria-label="VBA macro EmailSupervisors">
      {code.map((parts, i) => (
        <div key={i}><span className="ln">{i + 1}</span>{parts.map((p, j) => {
          const m = /^([kscf]):(.*)$/s.exec(p);
          return m ? <span key={j} className={m[1]}>{m[2]}</span> : <span key={j}>{p}</span>;
        })}{parts.length === 1 && parts[0] === "" ? "\u00a0" : null}</div>
      ))}
    </pre>
  );
}
const log = [
  "Reading Review sheet: 5 users …",
  "Found 2 supervisors: John Smith, Grace Taylor",
  "Email 1 of 2: John Smith (3 users) …",
  "Email 2 of 2: Grace Taylor (2 users) …",
  "2 emails open in Outlook, ready to check and send",
];
const emails = [
  { to: "John Smith", first: "John", rows: [["North Clinic", "Emma Watson", "11/28/2026", "Active"], ["North Clinic", "Liam Carter", "10/02/2026", "Active"], ["North Clinic", "Oliver King", "12/03/2026", "Active"]] },
  { to: "Grace Taylor", first: "Grace", rows: [["West Care", "Noah Patel", "11/30/2026", "Inactive"], ["West Care", "Mia Clark", "09/15/2026", "Inactive"]] },
];

function AutomateTab() {
  const [n, setN] = useState(0);
  const [view, setView] = useState("code");
  const [e, setE] = useState(0);
  useEffect(() => {
    if (n === 0 || n > log.length) return;
    const t = setTimeout(() => { setN(n + 1); if (n === log.length) { setView("mail"); setE(0); } }, 480);
    return () => clearTimeout(t);
  }, [n]);
  const running = n > 0 && n <= log.length;
  const done = n > log.length;
  const m = emails[e];
  return (
    <>
      {view === "code" ? (
        <>
          <Code />
          <div className="sd-log" aria-live="polite">
            {n === 0 && <div>Module1 · reads the clean Review sheet from tab 1.</div>}
            {log.slice(0, Math.max(0, n - 1)).map((l, i) => <div key={i}>{i === log.length - 1 ? <b>✓ {l}</b> : <>› {l}</>}</div>)}
          </div>
        </>
      ) : (
        <div className="sd-mail">
          <div className="sd-mail-nav">
            {emails.map((x, i) => <button key={x.to} className={i === e ? "on" : ""} onClick={() => setE(i)}>✉ {x.to} <small>({x.rows.length})</small></button>)}
          </div>
          <div className="sd-mail-head">
            <div><span>To</span>{m.to}</div>
            <div><span>Cc</span>access.team@example.com</div>
            <div><span>Subject</span>Monthly access review - {m.to}</div>
          </div>
          <div className="sd-mail-body">
            <p>Dear {m.first},</p>
            <p>Please confirm whether these users still need access:</p>
            <table>
              <thead><tr><th>Agency</th><th>User</th><th>Last Login</th><th>Status</th></tr></thead>
              <tbody>{m.rows.map((r) => <tr key={r[1]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
            </table>
            <p className="sig">Kind regards,<br />Access Review Team</p>
          </div>
        </div>
      )}
      <div className="sheet-foot">
        <span>{done ? (view === "mail" ? "Email " + (e + 1) + " of 2, built from the Review sheet." : "Macro finished.") : "One click: an Outlook email for every supervisor."}</span>
        <div className="sd-btns">
          {done && <button className="btn ghost" onClick={() => setView(view === "code" ? "mail" : "code")}>{view === "code" ? "View emails" : "View code"}</button>}
          <button className="btn" onClick={() => { setView("code"); setN(1); }} disabled={running}>{running ? "Running…" : done ? "Run again" : "▶ Run macro"}</button>
        </div>
      </div>
    </>
  );
}

const tabs = [
  { id: "clean", label: "Clean", C: CleanTab },
  { id: "analyze", label: "Analyze", C: AnalyzeTab },
  { id: "automate", label: "Automate", C: AutomateTab },
];

export default function SheetDemo() {
  const [tab, setTab] = useState("clean");
  const Active = tabs.find((t) => t.id === tab).C;
  return (
    <div className="sd-wrap">
      <div className="sheet sd">
        <div className="sd-title">
          <span className="sd-xl" aria-hidden="true">X</span>
          <span>Access Review Dec 2026.xlsm</span>
        </div>
        <div className="sd-tabs" role="tablist" aria-label="One dataset: clean, analyze, automate">
          {tabs.map((t, i) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}><span>{i + 1}</span>{t.label}</button>
          ))}
        </div>
        <div className="sd-body" role="tabpanel"><Active /></div>
      </div>
      <p className="sd-note">
        Sample based on a real client project (names changed).{" "}
        <Link href="/projects/vba-macro-to-email-each-supervisor-their-staff-access-report-through-outlook/">See the project →</Link>
      </p>
    </div>
  );
}
