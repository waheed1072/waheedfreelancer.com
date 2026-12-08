import Link from "next/link";
import site, { waLink } from "../site.config";
import SheetDemo from "../components/SheetDemo";
import { CtaBand, PostCard } from "../components/Blocks";
import { ProjectGrid } from "../components/Projects";
import { services, steps } from "../lib/data";
import { projects } from "../lib/projects";

// Homepage picks: PDF data extraction, CRM data cleaning, VBA automation.
const homeProjects = [1121, 1106, 1098].map((n) => projects.find((p) => p.no === n));
import { getAllPosts } from "../lib/posts";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Your spreadsheets, finally doing the work for you.</h1>
            <p className="lede">
              I&apos;m Waheed Arshad. I automate Excel reports, clean and merge messy data, build dashboards
              and set up n8n / AI workflows for businesses in Europe, the UK, the US and beyond.
            </p>
            <div className="btn-row">
              <a className="btn wa" href={waLink()} target="_blank" rel="noopener">Get your Excel problem solved</a>
              <Link className="btn ghost" href="/projects/">See past work</Link>
            </div>
            <div className="hero-facts">
              <div><strong>{site.yearsExperience}</strong>years with Excel</div>
              <div><strong>{site.projects}</strong>projects delivered</div>
              <div><strong>Fiverr & Upwork</strong>trusted freelancer</div>
            </div>
          </div>
          <SheetDemo />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>What I can take off your plate</h2>
            <p>From a single stubborn formula to a full reporting system. Most jobs fall into one of these.</p>
          </div>
          <div className="services">
            {services.map((s) => (
              <div className="service" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.items.slice(0, 3).map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="section-head">
            <h2>Results from recent projects</h2>
            <p>Client names are kept private. The numbers are real.</p>
          </div>
          <ProjectGrid projects={homeProjects} />
          <p style={{ marginTop: 28 }}><Link href="/projects/">See more projects</Link></p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>How working together goes</h2>
          </div>
          <ol className="steps">
            {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="alt">
          <div className="wrap">
            <div className="section-head">
              <h2>From the blog</h2>
              <p>Practical Excel and automation guides, plus the tools I actually use.</p>
            </div>
            <div className="post-grid">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
            <p style={{ marginTop: 28 }}><Link href="/blog/">Read all articles</Link></p>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
