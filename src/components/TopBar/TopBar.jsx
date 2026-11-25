import { Link } from "react-router-dom";
import { assets } from "../../data/assets";
import { conference } from "../../data/conference";
import { sponsors } from "../../data/sponsors";
import "./TopBar.css";

/** Institutional header: organiser on the left, main sponsor and technical co-sponsor on the right. White background keeps logos true to colour. */
export default function TopBar() {
  const { organizer } = conference;
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <Link to="/" className="topbar__org" aria-label={`${conference.shortName} home`}>
          <img src={assets.logos.nit} alt="NIT Durgapur logo" className="topbar__nit" width="120" height="48" />
          <span className="topbar__org-text">
            <strong>{organizer.name}</strong>
            <span>{organizer.department}</span>
          </span>
        </Link>
        <div className="topbar__partners">
          <figure className="topbar__partner topbar__partner--main">
            <img src={sponsors.main.logo} alt={`${sponsors.main.name} logo`} className="topbar__sparc" />
            <figcaption>{sponsors.main.role}</figcaption>
          </figure>
          <figure className="topbar__partner">
            <img src={sponsors.technicalCoSponsor.logo} alt={`${sponsors.technicalCoSponsor.logoName} logo`} className="topbar__ieee" />
            <figcaption>{sponsors.technicalCoSponsor.role}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
