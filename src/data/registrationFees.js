// All amounts in INR; GST is additional.
export const registrationFees = {
  currency: "INR",
  gstPercent: 18,
  gstNote: "All amounts are in INR. 18% GST is additional.",
  columns: [
    { key: "ieee", label: "IEEE Member" },
    { key: "nonIeee", label: "Non IEEE Member" },
  ],
  periods: [
    {
      id: "early-bird",
      title: "Early Bird",
      deadline: null, // TODO: early bird cut-off date
      rows: [
        { category: "Author", ieee: 7000, nonIeee: 8000 },
        { category: "Delegate (Non-Author)", ieee: 6000, nonIeee: 7000 },
        { category: "Student (Author)", ieee: 5000, nonIeee: 5000 },
        { category: "Student (Non-Author)", ieee: 4000, nonIeee: 4000 },
        { category: "Accompanying Person", ieee: 3000, nonIeee: 3000 },
      ],
    },
    {
      id: "late",
      title: "Late Registration",
      deadline: null, // TODO: late registration dates
      rows: [
        { category: "Author", ieee: 7500, nonIeee: 8500 },
        { category: "Delegate (Non-Author)", ieee: 6500, nonIeee: 7500 },
        { category: "Student (Author)", ieee: 5500, nonIeee: 5500 },
        { category: "Student (Non-Author)", ieee: 4500, nonIeee: 4500 },
        { category: "Accompanying Person", ieee: 3500, nonIeee: 3500 },
      ],
    },
  ],
  extraPageCharge: 1000,
  details: [
    "Each author registration covers one paper. One additional paper may be included at half the author registration fee.",
    "Accepted papers may have 6 pages, plus at most 2 additional pages at INR 1,000 per page.",
    "Additional authors wishing to attend must register separately and pay the applicable fee.",
    "Gateway charges, taxes and other applicable levies are borne by the registrant.",
    "IEEE members must upload their membership details. Students must upload the front and back of a valid student ID card.",
    "Keep copies of the transaction IDs from both the payment gateway and bank.",
    "All registration correspondence must include the Paper ID and registration confirmation number.",
    "Accompanying persons have no access to technical sessions.",
  ],
  disclaimer:
    "I-CoNNECT 2027, NIT Durgapur, its Organizing Committee, IEEE India Council and IEEE Kolkata Section will not be responsible for financial or other losses due to improper online transactions. Registrants are responsible for securing their user IDs, passwords and transaction details.",
};
