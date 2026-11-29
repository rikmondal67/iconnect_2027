// Navigation structure. Items with `children` render as dropdowns.
export const navigation = [
  { label: "Home", to: "/" },
  {
    label: "Conference",
    children: [
      { label: "About", to: "/about" },
      { label: "Committees", to: "/committees" },
      { label: "Important Dates", to: "/important-dates" },
    ],
  },
  {
    label: "Authors",
    children: [
      { label: "Call for Papers", to: "/call-for-papers" },
      { label: "Author Guidelines", to: "/author-guidelines" },
      { label: "Proceedings", to: "/proceedings" },
    ],
  },
  { label: "Registration", to: "/registration" },
  { label: "Partners", to: "/sponsors" },
  { label: "Contact", to: "/contact" },
];
