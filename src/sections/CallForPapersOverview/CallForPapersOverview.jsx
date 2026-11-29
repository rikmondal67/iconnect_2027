import Button from "../../components/Button/Button";
import Reveal from "../../components/Reveal/Reveal";
import { researchTracks } from "../../data/researchTracks";
import { links } from "../../data/links";
import { linkProps } from "../../utils/linkProps";
import "./CallForPapersOverview.css";

export default function CallForPapersOverview() {
  return (
    <Reveal as="section" className="section section--navy cfp" aria-labelledby="cfp-title">
      <div className="container cfp__grid">
        <div>
          <span className="eyebrow">Call for Papers</span>
          <h2 id="cfp-title">Submit your original research</h2>
          <p className="cfp__text">
            Authors are invited to submit original, unpublished full-length papers of up to six pages, inclusive of references,
            using the IEEE double-column conference template. Review is double-blind and submission is through Microsoft CMT.
          </p>
          <div className="btn-row">
            <Button variant="gold" {...linkProps(links.cmtSubmission, "/author-guidelines")}>{links.cmtSubmission ? "Submit Paper" : "Submission Guidelines"}</Button>
            <Button variant="outline" to="/call-for-papers">Explore Research Tracks</Button>
          </div>
        </div>
        <div className="cfp__stat">
          <span className="cfp__number">{researchTracks.length}</span>
          <span className="cfp__stat-label">research tracks</span>
          <span className="cfp__number cfp__number--small">6</span>
          <span className="cfp__stat-label">standard page limit, including references</span>
        </div>
      </div>
    </Reveal>
  );
}
