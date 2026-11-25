import { assets } from "./assets";

// Order matters: SPARC is the main sponsor and is shown first and largest.
export const sponsors = {
  main: {
    id: "sparc",
    name: "SPARC",
    fullName: "Scheme for Promotion of Academic and Research Collaboration",
    role: "Main Sponsor",
    logo: assets.logos.sparc,
    url: null, // TODO: SPARC website URL
  },
  titleSponsors: [
    // The brochure lists Ministry of Education and SPARC together under "Title Sponsors".
    { id: "moe", name: "Ministry of Education", role: "Title Sponsor", logo: assets.logos.moe, url: null },
  ],
  technicalCoSponsor: {
    id: "ieee",
    name: "IEEE West Bengal",
    logoName: "IEEE Kolkata Section",
    role: "Technical Co-Sponsor",
    statement: "Technically co-sponsored by IEEE West Bengal",
    logo: assets.logos.ieee,
    url: null,
  },
  organizer: {
    id: "nitdgp",
    name: "National Institute of Technology Durgapur",
    role: "Organizing Institute",
    logo: assets.logos.nit,
    url: null,
  },
  others: [], // Additional confirmed sponsors: { id, name, role, logo, url }
};
