import ProfileCard from "../../components/ProfileCard/ProfileCard";
import Reveal from "../../components/Reveal/Reveal";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { speakers } from "../../data/speakers";
import "./Speakers.css";

/** Renders nothing until data/speakers.js contains confirmed speakers. */
export default function Speakers() {
  if (!speakers.length) return null;
  return (
    <Reveal as="section" className="section section--alt" aria-labelledby="speakers-title">
      <div className="container">
        <SectionHeading id="speakers-title" eyebrow="Programme" title="Keynote & Invited Speakers" />
        <div className="speakers__grid">
          {speakers.map((s) => (<ProfileCard key={s.name} person={s} />))}
        </div>
      </div>
    </Reveal>
  );
}
