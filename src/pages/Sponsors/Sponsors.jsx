import { Link } from "react-router-dom";
import PageBanner from "../../components/PageBanner/PageBanner";
import SponsorsSection from "../../sections/Sponsors/Sponsors";
import "./Sponsors.css";

export default function Sponsors() {
  return (
    <>
      <PageBanner title="Conference Partners" subtitle="Organizing institute, title sponsors and technical co-sponsorship of I-CoNNECT 2027." />
      <SponsorsSection showLink={false} />
      <section className="section section--alt">
        <div className="container sponsors-page">
          <h2>Sponsorship Enquiries</h2>
          <p>Please contact the Sponsorship Committee through the details on the <Link to="/contact">contact page</Link>.</p>
        </div>
      </section>
    </>
  );
}
