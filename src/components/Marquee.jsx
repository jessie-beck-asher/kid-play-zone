import jungleIcon from "../icons/jungle.png";

const ITEMS = [
  "Climb",
  "Slide",
  "Roar",
  "Explore",
  "Bounce",
  "Swing",
  "Party",
  "Play",
];

// Endless scrolling word ticker below the hero. The track renders the word
// list three times back-to-back and CSS animates it left by exactly one
// copy's width, so the loop point is invisible.
export default function Marquee() {
  const row = [...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((word, i) => (
          <span key={i} className="marquee__item">
            {word}{" "}
            <span className="marquee__star">
              <img src={jungleIcon} className="jungle-leaf" alt="" />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
