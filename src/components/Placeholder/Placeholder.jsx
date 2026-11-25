/** Clearly marked stand-in for content that has not been supplied yet. Styles: global.css (.placeholder). */
export default function Placeholder({ children }) {
  return (
    <div className="placeholder" role="note">
      <strong>To be supplied: </strong>
      {children}
    </div>
  );
}
