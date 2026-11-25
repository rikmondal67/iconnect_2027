import Placeholder from "../../components/Placeholder/Placeholder";
import Reveal from "../../components/Reveal/Reveal";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { assets } from "../../data/assets";
import { conference } from "../../data/conference";
import "./AboutInstitute.css";

export default function AboutInstitute() {
  const { organizer } = conference;
  return (
    <Reveal as="section" className="section section--alt about-inst" aria-labelledby="about-inst-title">
      <div className="container about-inst__grid">
        <img src={assets.images.campus} alt="NIT Durgapur main gate" loading="lazy" className="about-inst__img" />
        <div>
          <SectionHeading id="about-inst-title" eyebrow="Organizing Institute" title="About NIT Durgapur" />
          <p className="about-inst__name">{organizer.name}</p>
          <p className="muted">{organizer.department}<br />{organizer.address}</p>
          {organizer.description ? (
            <p>{organizer.description}</p>
          ) : (
            <Placeholder>a short description of NIT Durgapur (set `organizer.description` in data/conference.js).</Placeholder>
          )}
          {organizer.website && <a className="text-link" href={organizer.website} target="_blank" rel="noopener noreferrer">Visit institute website →</a>}
        </div>
      </div>
    </Reveal>
  );
}
