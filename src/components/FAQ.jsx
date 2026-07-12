import { useState } from "react";
import useReveal from "../hooks/useReveal.js";

const FAQS = [
  {
    q: "What ages is Kid Play Zone! for?",
    a: "Our Orenhall playground is designed for kids 10 and under, with a gated Cub Cove for crawlers and new walkers - and an arcade that’s fair game for every age. Vespara is open to all ages, big kids and grown-ups included.",
  },
  {
    q: "What’s different between the two locations?",
    a: "Orenhall (inside Liberty Mall) is our original zone, built for kids 10 and under, with the arcade. Vespara (at the Vespara Factory Outlet Mall) is our newest and biggest - a spacious playroom, an inflatable zone, and a private party room, open to all ages.",
  },
  {
    q: "Do adults pay admission?",
    a: "Never. Adults are always free, and we keep comfy seating and decent coffee within sight of every play zone.",
  },
  {
    q: "Why grip socks?",
    a: "Grip socks keep little feet from slipping on the climbing structure and keep the whole playground cleaner. Bring your own or grab a pair at the desk for $3 - they’re yours to keep.",
  },
  {
    q: "Can we leave and come back the same day?",
    a: "Yep! Your wristband is good all day. Go grab lunch in the food court and come back for round two.",
  },
  {
    q: "How do I book a birthday party?",
    a: "Tap “Book a Party,” pick a weekend slot, and tell us about your kiddo. We’ll confirm within a day, and a $50 deposit locks in your date.",
  },
  {
    q: "Can I bring outside food?",
    a: "Party bookings can bring their own cake and food for the private room. During open play we ask that snacks stay in the café seating area.",
  },
];

function Item({ q, a, open, onToggle, id }) {
  return (
    <li className={`faq__item ${open ? "is-open" : ""}`}>
      <button
        className="faq__q"
        id={`faq-q-${id}`}
        onClick={onToggle}
        aria-expanded={open}
      >
        {q}
        <span className="faq__chevron" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path
              d="M6 9 L12 15 L18 9"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
      <div className="faq__a" role="region" aria-labelledby={`faq-q-${id}`}>
        <p>{a}</p>
      </div>
    </li>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const headRef = useReveal();
  const listRef = useReveal();
  return (
    <section className="section" id="faq">
      <div className="section__inner section__inner--narrow">
        <div className="section__head reveal" ref={headRef}>
          <p className="section__kicker">Good to Know</p>
          <h2>
            Parents <span className="squiggle">ask</span>, we answer
          </h2>
        </div>
        <ul className="faq reveal" ref={listRef}>
          {FAQS.map((f, i) => (
            <Item
              key={f.q}
              {...f}
              id={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
