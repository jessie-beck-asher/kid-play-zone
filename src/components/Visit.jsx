import { useRef, useState } from "react";
import useReveal from "../hooks/useReveal.js";
import { LOCATIONS } from "../data/locations.js";

export default function Visit() {
  const [active, setActive] = useState("cape");
  const cardRef = useReveal();
  const infoRef = useReveal();
  const headRef = useReveal();
  const tabRefs = useRef({});
  const loc = LOCATIONS[active];

  const keys = Object.keys(LOCATIONS);
  const selectTab = (key) => {
    setActive(key);
    tabRefs.current[key]?.focus();
  };
  const onTablistKeyDown = (e) => {
    const idx = keys.indexOf(active);
    let next;
    if (e.key === "ArrowRight") next = keys[(idx + 1) % keys.length];
    else if (e.key === "ArrowLeft")
      next = keys[(idx - 1 + keys.length) % keys.length];
    else if (e.key === "Home") next = keys[0];
    else if (e.key === "End") next = keys[keys.length - 1];
    if (next) {
      e.preventDefault();
      selectTab(next);
    }
  };

  return (
    <section className="section section--tint" id="visit">
      <div className="section__inner">
        <div className="section__head reveal" ref={headRef}>
          <p className="section__kicker">Come Say Hi</p>
          <h2>
            Two zones, <span className="squiggle">twice</span> the fun
          </h2>
          <p className="section__lede">
            Find us in Orenhall and Vespara - pick your playground.
          </p>
          <div
            className="loc-tabs"
            role="tablist"
            aria-label="Choose a location"
            onKeyDown={onTablistKeyDown}
          >
            {Object.entries(LOCATIONS).map(([key, l]) => (
              <button
                key={key}
                id={`loc-tab-${key}`}
                role="tab"
                aria-selected={active === key}
                aria-controls={`loc-panel-${key}`}
                tabIndex={active === key ? 0 : -1}
                ref={(el) => (tabRefs.current[key] = el)}
                className={`loc-tab ${active === key ? "is-active" : ""}`}
                onClick={() => setActive(key)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="visit__layout"
          key={active}
          role="tabpanel"
          id={`loc-panel-${active}`}
          aria-labelledby={`loc-tab-${active}`}
        >
          <div className="visit__info reveal revealed loc-swap" ref={infoRef}>
            <p className="visit__tagline">{loc.tagline}</p>
            <h3 className="visit__loc-name">Kid Play Zone! {loc.label}</h3>
            <a href={loc.maps} target="_blank">
              {loc.address[0]} <br />
              {loc.address[1]}
            </a>
            <p className="section__lede">{loc.blurb}</p>
          </div>

          <div className="visit__hours reveal revealed loc-swap" ref={cardRef}>
            <h3>
              <span aria-hidden="true">🕐</span> {loc.label} Hours
            </h3>
            <ul>
              {loc.hours.map((h) => (
                <li key={h.day} className={h.closed ? "is-closed" : ""}>
                  <span>{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="visit__hours-note">{loc.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
