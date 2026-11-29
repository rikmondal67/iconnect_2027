import Button from "../../components/Button/Button";
import FeeTable from "../../components/FeeTable/FeeTable";
import PageBanner from "../../components/PageBanner/PageBanner";
import Placeholder from "../../components/Placeholder/Placeholder";
import { links } from "../../data/links";
import { registrationFees as fees } from "../../data/registrationFees";
import { linkProps } from "../../utils/linkProps";
import "./Registration.css";

export default function Registration() {
  return (
    <>
      <PageBanner title="Registration" subtitle={fees.gstNote} />
      <section className="section">
        <div className="container">
          <div className="reg__tables">
            {fees.periods.map((p) => (<FeeTable key={p.id} period={p} columns={fees.columns} />))}
          </div>
          <p className="reg__note muted">{fees.gstNote} Extra pages (up to two beyond six) are charged at INR {fees.extraPageCharge.toLocaleString("en-IN")} per page.</p>
          <p className="muted">Early bird registration opens on 31 July 2027. Registration closes on 15 August 2027. The early bird cutoff and late registration period are yet to be announced.</p>
          <div className="btn-row">
            <Button variant="primary" {...linkProps(links.registration)}>Register Online</Button>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container reg__info">
          <div>
            <h2>Registration Details</h2>
            <ul className="rule-list">
              {fees.details.map((d) => (<li key={d.slice(0, 30)}>{d}</li>))}
            </ul>
          </div>
          <div>
            <h2>Transaction and Payment Policy</h2>
            <p>{fees.disclaimer}</p>
            <h3>Payment Instructions</h3>
            <Placeholder>Online registration and payment instructions will be announced once available.</Placeholder>
          </div>
        </div>
      </section>
    </>
  );
}
