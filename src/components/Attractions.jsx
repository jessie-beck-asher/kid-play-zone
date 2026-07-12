import useReveal from "../hooks/useReveal.js";
import canpyClimbImage from "../images/canopy-climb.jpg";
import ballPitLagoonImage from "../images/ballpit-lagoon.jpg";
import bounceHouseImage from "../images/bounce-house.jpg";
import coveImage from "../images/cove.jpg";
import partyTreehouseImage from "../images/party-treehouse.jpg";
import arcadeImage from "../images/arcade.jpg";
import villageImage from "../images/village.jpg";

const ATTRACTIONS = [
  {
    title: "Ball Pit Lagoon",
    loc: "Both locations",
    desc: "Thousands of balls, zero rules about cannonballs. Dive in, disappear, resurface giggling.",
    color: "var(--sunny)",
    image: ballPitLagoonImage,
  },
  {
    title: "Cub Cove",
    loc: "Both locations",
    desc: "A gated soft zone just for crawlers and new walkers, away from the big-kid stampede.",
    color: "var(--sunny)",
    image: coveImage,
  },
  {
    title: "Canopy Climb",
    loc: "Orenhall",
    desc: "A three-level climb through the treetops - tunnels, rope bridges, and lookout bubbles all the way up.",
    color: "var(--teal)",
    image: canpyClimbImage,
  },
  {
    title: "Jungle Arcade",
    loc: "Orenhall",
    desc: "Classic ticket games and racers for all ages - because grown-ups deserve a turn too.",
    color: "var(--teal)",
    image: arcadeImage,
  },
  {
    title: "Safari Village",
    loc: "Both locations",
    desc: "A mini market, kitchen, and workshop where little pretenders run the whole show.",
    color: "var(--sunny)",
    image: villageImage,
  },
  {
    title: "Inflatable Island",
    loc: "Vespara",
    desc: "A whole zone of bouncy inflatables with room for every age to go airborne - big kids and grown-ups welcome.",
    color: "var(--teal)",
    image: bounceHouseImage,
  },
  {
    title: "Party Treehouse",
    loc: "Both locations",
    desc: "Private party rooms at both zones - Vespara’s comes with its own dedicated space for the whole crew.",
    color: "var(--sunny)",
    image: partyTreehouseImage,
  },
];

function Card({ title, desc, color, icon, loc, index, image }) {
  const ref = useReveal();
  return (
    <article ref={ref} className="attraction__card">
      <h3>{title}</h3>
      {image && (
        <div className="attraction__media">
          <img className="attraction__image" src={image} alt={title} />
          <div className="attraction__overlay">
            <p className="attraction__desc">
              {desc} <br />{" "}
              <span className="attraction__loc" style={{ color }}>
                {loc}
              </span>
            </p>
          </div>
        </div>
      )}
    </article>
  );
}

export default function Attractions() {
  const headRef = useReveal();
  return (
    <section className="section" id="play">
      <div className="section__inner">
        <div className="section__head reveal" ref={headRef}>
          <p className="section__kicker">Welcome to the Jungle</p>
          <h2>
            An indoor playground of <span className="squiggle">wild</span> fun
          </h2>
          <p className="section__lede">
            Every corner is built for climbing, crashing, and discovering.
            Orenhall is tailor-made for kids 10 &amp; under, while Vespara opens
            the fun to all ages - with a padded landing everywhere it counts.
          </p>
        </div>
        <div className="attractions__grid">
          {ATTRACTIONS.map((a, i) => (
            <Card key={a.title} {...a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
