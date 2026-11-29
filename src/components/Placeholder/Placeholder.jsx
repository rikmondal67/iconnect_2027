/** Clearly marked stand-in for content that has not been supplied yet. Styles: global.css (.placeholder). */
export default function Placeholder({ children }) {
  return (
    <div className="placeholder" role="note">
      <strong>Information update: </strong>
      {children}
    </div>
  );
}
