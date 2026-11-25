// Dates exactly as printed in the brochure. `date` is ISO (used for sorting/countdowns); `display` is what visitors see.
export const importantDates = [
  { id: "submission-open", label: "Paper submission begins", date: "2026-12-01", display: "01 December 2026" },
  { id: "submission-deadline", label: "Paper submission deadline", date: "2027-04-30", display: "30 April 2027" },
  { id: "notification", label: "Paper acceptance notification", date: "2027-06-30", display: "30 June 2027" },
  { id: "camera-ready", label: "Registration / camera-ready submission", date: "2027-07-31", display: "31 July 2027" },
  { id: "early-bird-open", label: "Early bird registration opens", date: "2027-07-31", display: "31 July 2027" },
  { id: "registration-ends", label: "Registration ends", date: "2027-08-15", display: "15 August 2027" },
];

export const conferenceDates = {
  label: "Conference",
  display: "03–05 September 2027",
};

// Not provided in the brochure (marked TODO there): early bird cut-off and late registration dates.
export const pendingDates = [
  { id: "early-bird-cutoff", label: "Early bird registration cut-off", display: null },
  { id: "late-registration", label: "Late registration period", display: null },
];
