import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import Countdown from "../../components/Countdown/Countdown";
import { assets } from "../../data/assets";
import { conference } from "../../data/conference";
import { links } from "../../data/links";
import { sponsors } from "../../data/sponsors";
import { linkProps } from "../../utils/linkProps";
import "./Hero.css";

export default function Hero() {
  const { organizer } = conference;

  return (
    <section className="hero" aria-labelledby="hero-title">

      {/* Compact countdown banner */}
      <div className="hero__countdown">
        <div className="container">
          <Countdown target={conference.countdownTarget} />
        </div>
      </div>

      {/* Hero background image */}
      <div
        className="hero__banner"
        style={{
          backgroundImage: `url("${assets.images.hero}")`,
        }}
      >

        {/* Top-right institutional logos */}
        <div className="hero__brand-logos">

          <img
            className="hero__brand-nit"
            src={sponsors.organizer.logo}
            alt="NIT Durgapur logo"
          />

          <img
            className="hero__brand-sparc"
            src={sponsors.main.logo}
            alt={`${sponsors.main.name} logo`}
          />

        </div>

        {/* Main hero content */}
        <div className="container hero__grid">
          <div className="hero__text">

            <span className="eyebrow">
              {conference.type}
            </span>

            <h1 id="hero-title">
              {conference.shortName}
            </h1>

            <p className="hero__dates">
              {conference.displayDates}
            </p>

            <p className="hero__org">
              {organizer.department}, {organizer.name}
              <br />
              <span>{organizer.address}</span>
            </p>

            <p className="hero__cosponsor">
              {conference.coSponsorStatement}
            </p>

            <div className="btn-row">

              <Button
                variant="primary"
                {...linkProps(
                  links.cmtSubmission,
                  "/author-guidelines"
                )}
              >
                {links.cmtSubmission ? "Submit Paper" : "Submission Guidelines"}
              </Button>

              <Button
                variant="gold"
                {...linkProps(
                  links.registration,
                  "/registration"
                )}
              >
                {links.registration ? "Register Now" : "Registration Details"}
              </Button>

            </div>

            <p className="hero__more">
              <Link
                className="text-link"
                to="/call-for-papers"
              >
                Explore research tracks →
              </Link>
            </p>

          </div>
        </div>
      </div>

      {/* Institute and sponsor logos */}
      <div className="hero__logos">
        <div className="container hero__logos-grid">

          <div className="hero__logo hero__logo--org">

            <span className="hero__logo-label">
              Organizing Institute
            </span>

            <img
              src={sponsors.organizer.logo}
              alt="NIT Durgapur logo"
            />

          </div>

          <div className="hero__logo hero__logo--main">

            <span className="hero__logo-label">
              {sponsors.main.role}
            </span>

            <img
              src={sponsors.main.logo}
              alt={`${sponsors.main.name} logo`}
            />

          </div>

          <div className="hero__logo hero__logo--ieee">

            <span className="hero__logo-label">
              {sponsors.technicalCoSponsor.role}
            </span>

            <img
              src={sponsors.technicalCoSponsor.logo}
              alt={`${sponsors.technicalCoSponsor.logoName} logo`}
            />

          </div>

        </div>
      </div>

    </section>
  );
}