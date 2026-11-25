// Single place to swap logos and photographs.
// Replace a file in /src/assets/... (keeping the same name) or change the import here.
import nitLogo from "../assets/logos/nitdgp.png";
import sparcLogo from "../assets/logos/sparc.png";
import ieeeLogo from "../assets/logos/ieee.png";
import moeLogo from "../assets/logos/moe_black.png";
import heroImage from "../assets/images/nit-main-gate.jpg";

export const assets = {
  logos: {
    nit: nitLogo,
    sparc: sparcLogo,
    ieee: ieeeLogo,
    moe: moeLogo,
  },
  images: {
    hero: heroImage, // Homepage hero. Replace with a high-resolution campus photograph.
    campus: heroImage, // About NIT Durgapur block.
  },
};
