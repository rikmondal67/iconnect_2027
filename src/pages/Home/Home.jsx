import Hero from "../../sections/Hero/Hero";
import AboutConference from "../../sections/AboutConference/AboutConference";
import Announcements from "../../sections/Announcements/Announcements";
import ImportantDates from "../../sections/ImportantDates/ImportantDates";
import CallForPapersOverview from "../../sections/CallForPapersOverview/CallForPapersOverview";
import ResearchTracks from "../../sections/ResearchTracks/ResearchTracks";
import AboutInstitute from "../../sections/AboutInstitute/AboutInstitute";
import Leadership from "../../sections/Leadership/Leadership";
import Speakers from "../../sections/Speakers/Speakers";
import Sponsors from "../../sections/Sponsors/Sponsors";
import ContactInfo from "../../sections/ContactInfo/ContactInfo";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutConference />
      <Announcements />
      <ImportantDates />
      <CallForPapersOverview />
      <ResearchTracks showLink />
      <AboutInstitute />
      <Leadership />
      <Speakers />
      <Sponsors />
      <ContactInfo />
    </>
  );
}
