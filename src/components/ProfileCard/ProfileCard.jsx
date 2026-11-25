import "./ProfileCard.css";

const initials = (name) =>
  name
    .replace(/^(Prof\.|Dr\.?|Mr\.?|Ms\.?|Mrs\.?)\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export default function ProfileCard({ person }) {
  return (
    <article className="profile-card">
      <div className="profile-card__photo">
        {person.photo ? (
          <img src={person.photo} alt={person.name} loading="lazy" />
        ) : (
          <span aria-hidden="true">{initials(person.name)}</span>
        )}
      </div>
      <div className="profile-card__body">
        <h4>{person.name}</h4>
        {person.designation && <p className="profile-card__role">{person.designation}</p>}
        <p className="profile-card__affiliation">{person.affiliation}</p>
      </div>
    </article>
  );
}
