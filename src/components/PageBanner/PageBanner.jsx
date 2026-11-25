import { Link } from "react-router-dom";
import "./PageBanner.css";

export default function PageBanner({ title, subtitle, eyebrow = "I-CoNNECT 2027" }) {
  return (
    <section className="page-banner">
      <div className="container">
        {/* <nav aria-label="Breadcrumb" className="page-banner__crumbs"> 
           <Link to="/">Home</Link> 
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{title}</span>
        </nav> */}
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {subtitle && <p className="lede">{subtitle}</p>}
      </div>
    </section>
  );
}
