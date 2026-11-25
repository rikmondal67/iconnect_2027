import { Link } from "react-router-dom";
import CommitteeBlock from "../../components/CommitteeBlock/CommitteeBlock";
import Reveal from "../../components/Reveal/Reveal";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { committees, homeLeadershipIds } from "../../data/committees";
import "./Leadership.css";

export default function Leadership() {
  const shown = homeLeadershipIds.map((id) => committees.find((c) => c.id === id)).filter(Boolean);
  return (
    <Reveal as="section" className="section leadership" aria-labelledby="lead-title">
      <div className="container">
        <SectionHeading id="lead-title" eyebrow="Organizing Committee" title="Conference Leadership" />
        <div className="leadership__grid">
          {shown.map((c) => (<CommitteeBlock key={c.id} committee={c} headingLevel="h3" />))}
        </div>
        <p><Link to="/committees" className="text-link">View all committees →</Link></p>
      </div>
    </Reveal>
  );
}
