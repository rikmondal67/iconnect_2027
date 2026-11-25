import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { announcements } from "../../data/announcements";
import "./Announcements.css";

export default function Announcements({ limit = 4 }) {
  if (!announcements.length) return null;
  return (
    <Reveal as="section" className="section announcements" aria-labelledby="ann-title">
      <div className="container">
        <SectionHeading id="ann-title" eyebrow="Notice Board" title="Important Announcements" />
        <ul className="announcements__list">
          {announcements.slice(0, limit).map((a) => (
            <li key={a.id}>
              <time dateTime={a.date} className="announcements__date">{a.displayDate}</time>
              <div>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
                {a.to && <Link className="text-link" to={a.to}>Details →</Link>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
