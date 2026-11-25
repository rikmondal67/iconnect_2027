import ProfileCard from "../ProfileCard/ProfileCard";
import "./CommitteeBlock.css";

/** Renders any committee from data/committees.js: profile cards for leadership, a structured listing otherwise. */
export default function CommitteeBlock({ committee, headingLevel: Heading = "h3" }) {
  const { id, title, layout, members } = committee;
  return (
    <section className="committee" aria-labelledby={`committee-${id}`}>
      <Heading id={`committee-${id}`} className="committee__title">
        {title} <span className="committee__count">{members.length}</span>
      </Heading>
      {layout === "cards" ? (
        <div className="committee__cards">
          {members.map((m) => (
            <ProfileCard key={`${m.name}-${m.affiliation}`} person={m} />
          ))}
        </div>
      ) : (
        <ul className="committee__list">
          {members.map((m) => (
            <li key={`${m.name}-${m.affiliation}`}>
              <span className="committee__name">{m.name}</span>
              <span className="committee__affiliation">{m.affiliation}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
