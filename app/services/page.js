import { PageHead, CtaBand } from "../../components/Blocks";
import { services, steps } from "../../lib/data";

export const metadata = {
  title: "Services",
  description: "Excel automation, VBA, data cleaning, dashboards, PDF data extraction, n8n and AI workflow automation, and custom business apps.",
  alternates: { canonical: "/services/" },
};

export default function Services() {
  return (
    <>
      <PageHead title="Services">
        Everything from a one-off formula fix to a complete reporting system. If your problem isn&apos;t listed, ask anyway.
      </PageHead>
      <section>
        <div className="wrap">
          <div className="services">
            {services.map((s) => (
              <div className="service" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="alt">
        <div className="wrap">
          <div className="section-head"><h2>How it works</h2></div>
          <ol className="steps">
            {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
