import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { conference } from "../../data/conference";
import "./AboutConference.css";

export default function AboutConference() {
  const facts = [
    ["Dates", conference.displayDates],
    ["Organised by", `${conference.organizer.department}, ${conference.organizer.shortName}`],
    ["Technical co-sponsor", "IEEE West Bengal"],
    ["Venue", conference.venue ?? "To be confirmed"],
  ];
  return (
    <Reveal as="section" className="section about-conf" aria-labelledby="about-conf-title">
      <div className="container about-conf__grid">
        <div>
          <SectionHeading id="about-conf-title" eyebrow="Conference Overview" title={`About ${conference.shortName}`} />
          {conference.overview.map((p) => (<p key={p.slice(0, 24)}>{p}</p>))}
          <Link to="/about" className="text-link">Read more about the conference →</Link>
        </div>
        <dl className="about-conf__facts">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}
