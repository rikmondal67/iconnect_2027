import PageBanner from "../../components/PageBanner/PageBanner";
import Placeholder from "../../components/Placeholder/Placeholder";
import { conference } from "../../data/conference";
import { contact } from "../../data/contact";
import ContactInfo from "../../sections/ContactInfo/ContactInfo";
import "./Contact.css";

export default function Contact() {
  const venue = contact.venue ?? conference.venue;
  return (
    <>
      <PageBanner title="Contact" subtitle="Conference coordinators, enquiries and venue." />
      <ContactInfo showHeading={false} showLink={false} />
      <section className="section">
        <div className="container contact-page">
          <div>
            <h2>Venue</h2>
            {venue ? <p>{venue}</p> : <Placeholder>The conference venue will be announced once confirmed.</Placeholder>}
          </div>
          <div>
            <h2>Organizing Institute</h2>
            <address>
              {contact.address.lines.map((l) => (<span key={l}>{l}<br /></span>))}
            </address>
            {contact.mapUrl && <a className="text-link" href={contact.mapUrl} target="_blank" rel="noopener noreferrer">View on map →</a>}
          </div>
        </div>
      </section>
    </>
  );
}
