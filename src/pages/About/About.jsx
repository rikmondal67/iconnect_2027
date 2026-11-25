import PageBanner from "../../components/PageBanner/PageBanner";
import Placeholder from "../../components/Placeholder/Placeholder";
import { conference } from "../../data/conference";
import AboutInstitute from "../../sections/AboutInstitute/AboutInstitute";
import "./About.css";

export default function About() {
  const { organizer } = conference;
  return (
    <>
      <PageBanner title="About the Conference" subtitle={`${conference.type} · ${conference.displayDates}`} />
      <section className="section">
        <div className="container about-page">
          <div className="prose">
            <h2>Conference Overview</h2>
            {conference.overview.map((p) => (<p key={p.slice(0, 24)}>{p}</p>))}
            <h2>Objectives</h2>
            {conference.objectives.length ? (
              <ul className="num-list">{conference.objectives.map((o) => (<li key={o}>{o}</li>))}</ul>
            ) : (
              <Placeholder>conference objectives (set `objectives` in data/conference.js). The brochure does not list them.</Placeholder>
            )}
            <h2>Venue</h2>
            {conference.venue ? <p>{conference.venue}</p> : <Placeholder>conference venue (set `venue` in data/conference.js).</Placeholder>}
          </div>
          <aside className="about-page__aside" aria-label="Organizing institute">
            <span className="eyebrow">Organizing Institute</span>
            <p className="about-page__inst">{organizer.name}</p>
            <p>{organizer.department}<br />{organizer.address}</p>
            <p className="about-page__cosponsor">{conference.coSponsorStatement}</p>
          </aside>
        </div>
      </section>
      <AboutInstitute />
    </>
  );
}
