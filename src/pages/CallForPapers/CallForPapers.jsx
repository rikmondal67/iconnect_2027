import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import PageBanner from "../../components/PageBanner/PageBanner";
import { guidelines } from "../../data/guidelines";
import { links } from "../../data/links";
import { linkProps } from "../../utils/linkProps";
import ResearchTracks from "../../sections/ResearchTracks/ResearchTracks";

export default function CallForPapers() {
  return (
    <>
      <PageBanner title="Call for Papers" subtitle="Original research in seven broad tracks." />
      <section className="section">
        <div className="container prose">
          <p className="lede">{guidelines.intro}</p>
          <div className="btn-row">
            <Button variant="primary" {...linkProps(links.cmtSubmission, "/author-guidelines")}>{links.cmtSubmission ? "Submit Paper" : "Submission Guidelines"}</Button>
            <Button variant="outline" to="/author-guidelines">Author Guidelines</Button>
          </div>
          <p><Link to="/important-dates" className="text-link">See submission deadlines →</Link></p>
        </div>
      </section>
      <ResearchTracks alt showHeading />
    </>
  );
}
