import Button from "../../components/Button/Button";
import PageBanner from "../../components/PageBanner/PageBanner";
import { guidelines } from "../../data/guidelines";
import { links } from "../../data/links";
import { linkProps } from "../../utils/linkProps";
import "./AuthorGuidelines.css";

const Block = ({ title, items }) => (
  <section className="guide-block">
    <h2>{title}</h2>
    <ol className="num-list">{items.map((i) => (<li key={i.slice(0, 30)}>{i}</li>))}</ol>
  </section>
);

export default function AuthorGuidelines() {
  return (
    <>
      <PageBanner title="Author Guidelines" subtitle="Paper preparation, review policy and submission through Microsoft CMT." />
      <section className="section">
        <div className="container guide">
          <div className="prose">
            <p className="lede">{guidelines.intro}</p>
            <Block title="Paper Submission" items={guidelines.submission} />
            <Block title="Review Policy" items={guidelines.review} />
            <Block title="Microsoft CMT Submission" items={guidelines.cmt} />
            <Block title="Camera-Ready Paper" items={guidelines.cameraReady} />
          </div>
          <aside className="guide__aside" aria-label="Templates and submission">
            <h2>Templates &amp; Submission</h2>
            <div className="guide__actions">
              <Button variant="primary" {...linkProps(links.cmtSubmission)}>Submit via Microsoft CMT</Button>
              <Button variant="outline" {...linkProps(links.ieeeTemplateLatex)}>IEEE LaTeX Template</Button>
              <Button variant="outline" {...linkProps(links.ieeeTemplateWord)}>IEEE Word Template</Button>
            </div>
            <p className="muted">Use the double-column IEEE conference template, US letter size.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
