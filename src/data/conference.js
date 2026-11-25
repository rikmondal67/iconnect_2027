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
    description: null, // TODO: 2–3 sentence description of NIT Durgapur
  },

  coSponsorStatement: "Technically co-sponsored by IEEE West Bengal",

  venue: null, // TODO: Confirm conference venue (brochure marks this as TODO)

  overview: [
    "I-CoNNECT 2027 is an international conference organised by the Department of Physics, National Institute of Technology Durgapur, West Bengal, India, and technically co-sponsored by IEEE West Bengal.",
    "The conference invites prospective authors to submit original research papers that are not being considered for publication and have not been published elsewhere. Authors are invited to describe new theoretical and/or experimental research results across seven broad research tracks, not limited to the listed areas.",
  ],

  objectives: [], // TODO: the brochure does not list conference objectives.

  proceedings: "Accepted and presented papers are submitted to the IEEE Xplore digital library.",
};
