import site from "../../site.config";
import { PageHead, CtaBand } from "../../components/Blocks";

export const metadata = {
  title: "About",
  description: "Waheed Arshad is an Excel, VBA and AI automation specialist with over 1,000 projects delivered for clients worldwide.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <>
      <PageHead title="About Waheed">
        Excel specialist, automation builder and the person you message when a spreadsheet has become a problem.
      </PageHead>
      <section>
        <div className="wrap two-col">
          <div className="prose" style={{ fontSize: "1.15rem" }}>
            <p>
              I&apos;ve spent more than {site.yearsExperience.replace("+", "")} years working with Excel, and for most of that time I&apos;ve
              been solving other people&apos;s data problems: reports that take days to build by hand, contact lists full of
              duplicates, PDFs nobody wants to retype, and dashboards that never quite add up.
            </p>
            <p>
              Today I work as a full-time freelancer on Fiverr, Upwork and directly with clients. I&apos;ve delivered
              {" "}{site.projects} projects for businesses in Austria, Germany, the UK, the US and many other countries,
              from one-person shops to large sales teams.
            </p>
            <p>
              My toolkit has grown with the work. Alongside VBA, Power Query and advanced formulas, I now build
              n8n and AI workflows, Python data pipelines, and small Windows, Android and web apps when a spreadsheet
              is no longer the right tool.
            </p>
            <p>
              On the <a href="/blog/">blog</a> I share practical guides and the tools I rely on day to day.
            </p>
          </div>
          <div>
            <div className="facts">
              <div><strong>{site.yearsExperience}</strong><span>years with Excel</span></div>
              <div><strong>{site.projects}</strong><span>projects delivered</span></div>
              <div><strong>VBA</strong><span>and Power Query</span></div>
              <div><strong>n8n</strong><span>and AI workflows</span></div>
            </div>
            <h3 style={{ marginTop: 40 }}>What clients can expect</h3>
            <ul className="check">
              <li>A clear quote before any work starts</li>
              <li>Solutions tested on your real data</li>
              <li>Files you can re-use without calling me</li>
              <li>Confidential handling of your data</li>
              <li>Fast replies on WhatsApp</li>
            </ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
