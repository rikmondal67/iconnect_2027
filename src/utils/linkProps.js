// Returns Button props from an external URL (from data/links.js) with an optional internal fallback route.
// Example: linkProps(links.cmtSubmission, "/author-guidelines")
export const linkProps = (url, fallbackPath) => {
  if (url) return { href: url };
  if (fallbackPath) return { to: fallbackPath };
  return {};
};
