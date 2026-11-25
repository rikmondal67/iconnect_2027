import { Link } from "react-router-dom";
import { conference } from "../../data/conference";
import { contact } from "../../data/contact";
import { navigation } from "../../data/navigation";
import { sponsors } from "../../data/sponsors";
import "./Footer.css";

const flatLinks = navigation.flatMap((i) => (i.children ? i.children : [i])).filter((i) => i.to !== "/");

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h2 className="footer__title">{conference.shortName}</h2>
          <p>{conference.type}<br />{conference.displayDates}</p>
          <p className="footer__small">{conference.coSponsorStatement}</p>
        </div>
        <nav aria-label="Footer">
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__links">
            {flatLinks.map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="footer__heading">Contact</h3>
          <address>
            {contact.address.lines.map((line) => (<span key={line}>{line}<br /></span>))}
          </address>
          <p>
            {contact.generalEmails.map((e) => (<span key={e}><a href={`mailto:${e}`}>{e}</a><br /></span>))}
          </p>
        </div>
        <div>
          <h3 className="footer__heading">{sponsors.main.role}</h3>
          <div className="footer__logo-plate">
            <img src={sponsors.main.logo} alt={sponsors.main.name} />
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p>© 2027 {conference.shortName}. Organised by {conference.organizer.department}, {conference.organizer.shortName}.</p>
        </div>
      </div>
    </footer>
  );
}
