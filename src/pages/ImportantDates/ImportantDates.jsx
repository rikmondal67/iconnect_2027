import PageBanner from "../../components/PageBanner/PageBanner";
import ImportantDatesSection from "../../sections/ImportantDates/ImportantDates";
import "./ImportantDates.css";

export default function ImportantDates() {
  return (
    <>
      <PageBanner title="Important Dates" subtitle="Submission, notification and registration deadlines." />
      <ImportantDatesSection showHeading={false} showPending showLink={false} />
      <section className="section">
        <div className="container prose">
          <p className="muted">
            Dates are listed as published in the conference brochure. The early bird cut-off and late registration dates have not yet been announced.
          </p>
        </div>
      </section>
    </>
  );
}
