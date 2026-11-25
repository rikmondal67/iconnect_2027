import "./SectionHeading.css";

export default function SectionHeading({
  eyebrow,
  title,
  children,
  id,
}) {
  return (
    <header className="section-heading">

      {eyebrow && (
        <span className="eyebrow">
          {eyebrow}
        </span>
      )}

      <div className="section-heading__title">

        <h2 id={id}>
          {title}
        </h2>

        <span
          className="section-heading__rule"
          aria-hidden="true"
        />

      </div>

      {children && (
        <p className="lede">
          {children}
        </p>
      )}

    </header>
  );
}