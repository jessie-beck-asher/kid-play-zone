import { useEffect, useRef } from "react";
import useReveal from "../hooks/useReveal.js";
import useMotionPaused from "../hooks/useMotionPaused.js";
import balloonsGif from "../icons/balloons.gif";
import castleIcon from "../icons/castle.png";
import giftIcon from "../icons/gift.png";
import decorationsIcon from "../icons/flags.png";
import trashIcon from "../icons/clean-up.png";

const PERKS = [
  {
    icon: castleIcon,
    title: "Private playroom",
    desc: "The whole party room is yours - no strangers crashing the cake.",
  },
  {
    icon: giftIcon,
    title: "Gift for the guest of honor",
    desc: "Every birthday kid leaves with a surprise from us.",
  },
  {
    icon: decorationsIcon,
    title: "We Decorate",
    desc: "Decorations already set up when you arrive. Want to decorate yourself? We can do that too.",
  },
  {
    icon: trashIcon,
    title: "Zero cleanup",
    desc: "You take the photos and the leftovers. We handle the rest.",
  },
];

export default function Parties() {
  const bodyRef = useReveal();
  const balloonsRef = useRef(null);
  const motionPaused = useMotionPaused();

  // GIF playback can't be paused with CSS, so when motion is paused we
  // draw the current frame to a canvas and swap the <img> to that still
  // frame; toggling back to playing simply re-points src at the live gif.
  useEffect(() => {
    const img = balloonsRef.current;
    if (!img) return;
    if (!motionPaused) {
      img.src = balloonsGif;
      return;
    }
    const freeze = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      canvas.getContext("2d").drawImage(img, 0, 0);
      img.src = canvas.toDataURL();
    };
    if (img.complete && img.naturalWidth) {
      freeze();
    } else {
      img.addEventListener("load", freeze, { once: true });
      return () => img.removeEventListener("load", freeze);
    }
  }, [motionPaused]);

  return (
    <section className="section parties" id="parties">
      <div className="section__inner parties__layout">
        <div className="parties__scene">
          <img
            ref={balloonsRef}
            src={balloonsGif}
            alt=""
            className="parties__balloons float-slow"
          />
        </div>

        <div className="parties__body reveal" ref={bodyRef}>
          <p className="section__kicker">Best. Birthday. Ever.</p>
          <h2>
            You bring the kid. <br />
            We bring the <span className="squiggle">wow.</span>
          </h2>
          <p className="section__lede">
            Two hours of exclusive playroom access for your crew, with setup and
            cleanup handled by our party team.
          </p>
          <ul className="parties__perks">
            {PERKS.map((p) => (
              <li key={p.title}>
                <img
                  src={p.icon}
                  alt=""
                  className="parties__perk-icon"
                  aria-hidden="true"
                />
                <div>
                  <strong>{p.title}</strong>
                  <p>{p.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="parties__cta-row">
            <a href="#/book-party" className="btn btn--primary btn--lg">
              Check Party Dates
            </a>
            <span className="parties__price">
              Packages from <strong>$150</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
