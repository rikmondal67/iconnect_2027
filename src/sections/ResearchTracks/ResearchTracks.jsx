import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { researchTracks } from "../../data/researchTracks";
import "./ResearchTracks.css";

export default function ResearchTracks({ showHeading = true, showLink = false, alt = false }) {
  return (
    <Reveal as="section" className={`section ${alt ? "section--alt" : ""} tracks`} aria-labelledby="tracks-title">
      <div className="container">
        {showHeading && (
          <SectionHeading id="tracks-title" eyebrow="Call for Papers" title="Research Tracks">
            Original research in the following broad areas, not limited to the topics listed.
          </SectionHeading>
        )}
        <ol className="tracks__list">
          {researchTracks.map((t) => (
            <li key={t.id} className="tracks__item">
              <span className="tracks__num" aria-hidden="true">{String(t.id).padStart(2, "0")}</span>
              <div>
                <h3>Track {t.id}{t.title ? `: ${t.title}` : ""}</h3>
                <ul className="tracks__topics">
                  {t.topics.map((topic) => (<li key={topic}>{topic}</li>))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        {showLink && <p className="tracks__more"><Link to="/call-for-papers" className="text-link">Full call for papers →</Link></p>}
      </div>
    </Reveal>
  );
}
