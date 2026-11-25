import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { conference } from "../../data/conference";
import { sponsors } from "../../data/sponsors";
import "./Sponsors.css";

const Logo = ({ s, className = "" }) => {
  const img = <img src={s.logo} alt={`${s.name} logo`} loading="lazy" />;
  return s.url ? (
    <a href={s.url} target="_blank" rel="noopener noreferrer" className={`sponsor-logo ${className}`} aria-label={s.name}>{img}</a>
  ) : (
    <div className={`sponsor-logo ${className}`}>{img}</div>
  );
};

/** Tiered sponsor band: Main sponsor first, then title sponsors, technical co-sponsor, organiser, others. */
export default function Sponsors({ showLink = true, alt = false }) {
  const { main, titleSponsors, technicalCoSponsor, organizer, others } = sponsors;
  return (
    <Reveal as="section" className={`section ${alt ? "section--alt" : "section--white"} sponsors`} aria-labelledby="sponsors-title">
      <div className="container">
        <SectionHeading id="sponsors-title" eyebrow="Our Partners" title="Sponsors & Technical Partners" />

        <div className="sponsors__tier sponsors__tier--main">
          <h3 className="sponsors__tier-label">{main.role}</h3>
          <Logo s={main} className="sponsor-logo--main" />
          <p className="sponsors__fullname">{main.fullName}</p>
        </div>

        <div className="sponsors__row">
          {titleSponsors.length > 0 && (
            <div className="sponsors__tier">
              <h3 className="sponsors__tier-label">Title Sponsor</h3>
              <div className="sponsors__logos">{titleSponsors.map((s) => (<Logo key={s.id} s={s} />))}</div>
            </div>
          )}
          <div className="sponsors__tier">
            <h3 className="sponsors__tier-label">{technicalCoSponsor.role}</h3>
            <Logo s={technicalCoSponsor} />
            <p className="sponsors__fullname">{technicalCoSponsor.statement}</p>
          </div>
          <div className="sponsors__tier">
            <h3 className="sponsors__tier-label">{organizer.role}</h3>
            <Logo s={organizer} />
            <p className="sponsors__fullname">{conference.organizer.department}</p>
          </div>
        </div>

        {others.length > 0 && (
          <div className="sponsors__tier">
            <h3 className="sponsors__tier-label">Other Sponsors</h3>
            <div className="sponsors__logos">{others.map((s) => (<Logo key={s.id} s={s} />))}</div>
          </div>
        )}
        {showLink && <p><Link to="/sponsors" className="text-link">About our sponsors →</Link></p>}
      </div>
    </Reveal>
  );
}
