import { Link } from "react-router-dom";
import PageBanner from "../../components/PageBanner/PageBanner";

export default function NotFound() {
  return (
    <>
      <PageBanner title="Page not found" />
      <section className="section">
        <div className="container prose">
          <p>The page you are looking for does not exist.</p>
          <Link to="/" className="btn btn--primary">Back to home</Link>
        </div>
      </section>
    </>
  );
}
