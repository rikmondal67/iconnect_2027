// Core conference information. Every value shown on the site's hero, about and footer comes from here.
// Use `null` (or an empty array) for anything not yet confirmed: the UI shows a clear placeholder.

export const conference = {
  shortName: "I-CoNNECT 2027",
  type: "International Conference",
  fullName: null, // TODO: expansion of the I-CoNNECT acronym was not given in the brochure.

  startDate: "2027-09-03",
  endDate: "2027-09-05",
  displayDates: "03–05 September 2027",
  // Used by the countdown. The start time of day was not given, so midnight IST is assumed.
  countdownTarget: "2027-09-03T00:00:00+05:30",

  organizer: {
    name: "National Institute of Technology Durgapur",
    shortName: "NIT Durgapur",
    department: "Department of Physics",
    address: "Durgapur-713209, West Bengal, India",
    website: null, // TODO: institute website URL
    description: "The Department of Physics at the National Institute of Technology Durgapur is organizing I-CoNNECT 2027, bringing together research across seven multidisciplinary tracks.",
  },

  coSponsorStatement: "Technically co-sponsored by IEEE West Bengal",

  venue: null, // TODO: Confirm conference venue (brochure marks this as TODO)

  overview: [
    "I-CoNNECT 2027 is an international research conference organized by the Department of Physics, National Institute of Technology Durgapur, West Bengal, India. The conference will take place from 3 to 5 September 2027 and is technically co-sponsored by IEEE West Bengal.",
    "The conference provides a forum for presenting original theoretical and experimental research across seven broad tracks, spanning computing, electronics, communications, energy, intelligent systems and civil engineering. Contributions are invited from researchers working in these and related areas.",
  ],

  objectives: [], // TODO: the brochure does not list conference objectives.

  proceedings: "Accepted papers must be presented in person by a registered author for inclusion in the conference proceedings and subsequent submission to the IEEE Xplore digital library.",
};
