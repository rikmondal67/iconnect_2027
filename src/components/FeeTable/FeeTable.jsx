import "./FeeTable.css";

const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

/** Fee table; stacks into label/value rows on small screens (cells carry data-label). */
export default function FeeTable({ period, columns }) {
  return (
    <div className="fee-table">
      <h3>{period.title}</h3>
      {period.deadline && <p className="muted">Until {period.deadline}</p>}
      <table>
        <caption className="visually-hidden">{period.title} registration fees in INR</caption>
        <thead>
          <tr>
            <th scope="col">Category</th>
            {columns.map((c) => (
              <th scope="col" key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {period.rows.map((row) => (
            <tr key={row.category}>
              <th scope="row">{row.category}</th>
              {columns.map((c) => (
                <td key={c.key} data-label={c.label}>{formatINR(row[c.key])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
