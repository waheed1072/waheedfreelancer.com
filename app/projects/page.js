import { PageHead, CtaBand, CaseList } from "../../components/Blocks";
import { cases } from "../../lib/data";

export const metadata = {
  title: "Projects & case studies",
  description: "Selected Excel automation, data cleaning, PDF extraction and dashboard projects with measurable results.",
  alternates: { canonical: "/projects/" },
};

export default function Projects() {
  return (
    <>
      <PageHead title="Projects & case studies">
        A selection of recent work. Client names stay confidential; the problems and results are real.
      </PageHead>
      <section>
        <div className="wrap"><CaseList cases={cases} /></div>
      </section>
      <CtaBand title="Got a similar problem?" />
    </>
  );
}
