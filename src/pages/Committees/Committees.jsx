import { useState } from "react";
import CommitteeBlock from "../../components/CommitteeBlock/CommitteeBlock";
import PageBanner from "../../components/PageBanner/PageBanner";
import { committeeGroups, committees } from "../../data/committees";
import "./Committees.css";

export default function Committees() {
  const [active, setActive] = useState("all");
  const visibleGroups = committeeGroups.filter((g) => active === "all" || active === g.id);

  return (
    <>
      <PageBanner title="Committees" subtitle="The people organising I-CoNNECT 2027." />
      <section className="section">
        <div className="container">
          <div className="committees__filter" role="group" aria-label="Filter committees">
            {[{ id: "all", title: "All" }, ...committeeGroups].map((g) => (
              <button
                key={g.id}
                type="button"
                className={`committees__tab${active === g.id ? " is-active" : ""}`}
                aria-pressed={active === g.id}
                onClick={() => setActive(g.id)}
              >
                {g.title}
              </button>
            ))}
          </div>

          {visibleGroups.map((group) => (
            <div key={group.id} className="committees__group">
              <h2>{group.title}</h2>
              {committees.filter((c) => c.group === group.id).map((c) => (
                <CommitteeBlock key={c.id} committee={c} headingLevel="h3" />
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
