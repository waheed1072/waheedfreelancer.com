import site from "../../site.config";
import { PageHead, CtaBand } from "../../components/Blocks";

export const metadata = {
  title: "About",
  description: "Waheed Arshad is an Excel, VBA and AI automation expert with more than 1,100 projects delivered for clients worldwide.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <>
      <PageHead title="About Waheed">
        Excel Expert and Automation Builder, helping businesses turn complex spreadsheets into reliable, efficient systems.
      </PageHead>
      <section>
        <div className="wrap two-col">
          <div className="prose" style={{ fontSize: "1.15rem" }}>
            <p>
              I have more than {site.yearsExperience.replace("+", "")} years of experience with Microsoft Excel, and for most
              of that time I have specialised in solving data problems for businesses: reports that take days to prepare
              manually, contact lists full of duplicates, PDF documents that need to be converted into usable data, and
              dashboards that do not reconcile.
            </p>
            <p>
              Today, I work as a full-time freelancer through Fiverr and Upwork, as well as directly with clients. I have
              delivered more than {site.projects.replace("+", "")} projects for businesses in the United States, Canada,
              the United Kingdom, Germany, Austria, France, Spain, Sweden, Turkey, China, India, Malaysia, Indonesia,
              Australia and many other countries, ranging from sole traders to large sales teams.
            </p>
            <p>
              My expertise has grown alongside my clients&apos; needs. In addition to VBA, Power Query and advanced formulas,
              I develop n8n and AI-powered workflows, Python data pipelines, and custom Windows, Android and web
              applications for situations where a spreadsheet is no longer the right solution.
            </p>
            <p>
              On my <a href="/blog/">blog</a>, I publish practical guides and recommend the tools I rely on in my daily work.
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
