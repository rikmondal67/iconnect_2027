import PageBanner from "../../components/PageBanner/PageBanner";
import { conference } from "../../data/conference";
import { proceedings } from "../../data/proceedings";
import "./Proceedings.css";

export default function Proceedings() {
  return (
    <>
      <PageBanner title="Proceedings & Presentation" subtitle={conference.proceedings} />
      <section className="section">
        <div className="container procd">
          <article>
            <h2>Presentation Requirement</h2>
            <p>{proceedings.presentation}</p>
          </article>
          <article className="procd__notice">
            <h2>{proceedings.noShow.title}</h2>
            <p>{proceedings.noShow.text}</p>
          </article>
          <article>
            <h2>{proceedings.cmtAcknowledgment.title}</h2>
            <p>{proceedings.cmtAcknowledgment.text}</p>
          </article>
        </div>
      </section>
    </>
  );
}
