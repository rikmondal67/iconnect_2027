import { Link } from "react-router-dom";
import PageBanner from "../../components/PageBanner/PageBanner";
import SponsorsSection from "../../sections/Sponsors/Sponsors";
import { sponsors } from "../../data/sponsors";
import "./Sponsors.css";

export default function Sponsors() {
  return (
    <>
      <PageBanner title="Sponsors" subtitle="I-CoNNECT 2027 is supported by SPARC and technically co-sponsored by IEEE West Bengal." />
      <SponsorsSection showLink={false} />
      <section className="section section--alt">
        <div className="container sponsors-page">
          <h2>Interested in sponsoring?</h2>
          <p>Please contact the Sponsorship Committee through the details on the <Link to="/contact">contact page</Link>.</p>
          {sponsors.others.length === 0 && <p className="muted">No additional sponsors have been confirmed yet.</p>}
        </div>
      </section>
    </>
  );
}
