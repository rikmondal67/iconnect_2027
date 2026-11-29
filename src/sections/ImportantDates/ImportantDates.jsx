import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { conferenceDates, importantDates, pendingDates } from "../../data/importantDates";
import "./ImportantDates.css";

export default function ImportantDates({ showHeading = true, showPending = false, showLink = true }) {
  return (
    <Reveal as="section" className="section section--alt dates" aria-labelledby={showHeading ? "dates-title" : undefined} aria-label={showHeading ? undefined : "Important dates"}>
      <div className="container">
        {showHeading && <SectionHeading id="dates-title" eyebrow="Mark Your Calendar" title="Important Dates" />}
        <ol className="timeline">
          {importantDates.map((d) => (
            <li key={d.id} className="timeline__item">
              <time dateTime={d.date} className="timeline__date">{d.display}</time>
              <span className="timeline__label">{d.label}</span>
            </li>
          ))}
          <li className="timeline__item timeline__item--event">
            <span className="timeline__date">{conferenceDates.display}</span>
            <span className="timeline__label">{conferenceDates.label}</span>
          </li>
          {showPending && pendingDates.map((d) => (
            <li key={d.id} className="timeline__item timeline__item--pending">
              <span className="timeline__date">{d.display ?? "To be announced"}</span>
              <span className="timeline__label">{d.label}</span>
            </li>
          ))}
        </ol>
        {showLink && <p className="dates__more"><Link to="/important-dates" className="text-link">View all dates and deadlines →</Link></p>}
      </div>
    </Reveal>
  );
}
