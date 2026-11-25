import { Link } from "react-router-dom";

/**
 * Button / link. Pass `to` for internal routes, `href` for external URLs.
 * With neither, it renders an inert "coming soon" state so nothing fake is ever clickable.
 */
export default function Button({ to, href, variant = "primary", children, className = "" }) {
  const cls = `btn btn--${variant} ${className}`.trim();
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  if (href) {
    return <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>;
  }
  return (
    <span className={`${cls} btn--disabled`} role="link" aria-disabled="true" title="This link will be available soon">
      {children} <span className="btn__note">(coming soon)</span>
    </span>
  );
}
