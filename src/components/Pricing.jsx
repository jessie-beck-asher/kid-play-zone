import useReveal from "../hooks/useReveal.js";

const PLANS = [
  {
    name: "Day Pass",
    price: "$10",
    per: "per child",
    highlight: false,
    features: [
      "Unlimited playtime - stay all day",
      "Orenhall: $10 flat per child",
      "Vespara: $12 first child, $10 siblings",
      "Adults always free",
      "Re-entry with same-day wristband",
    ],
    cta: "Just show up!",
  },
  {
    name: "Zone Member",
    price: "$25",
    per: "per month",
    highlight: true,
    features: [
      "Unlimited visits at both locations",
      "10% off birthday parties",
      "Free pair of grip socks each month",
      "Members-only early play hours",
      "Sibling add-on just $15/mo",
    ],
    cta: "Become a Member",
  },
  {
    name: "Play Pack",
    price: "$40",
    per: "5 visits",
    highlight: false,
    features: [
      "Five day passes, never expires",
      "Shareable between siblings",
      "Save $10 vs. single visits",
      "Makes a great gift",
    ],
    cta: "Grab a Pack",
  },
];

function Plan({ plan, index }) {
  const ref = useReveal();
  return (
    <article
      ref={ref}
      className={`plan reveal ${plan.highlight ? "plan--featured" : ""}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {plan.highlight && <span className="plan__flag">Most Popular</span>}
      <h3>{plan.name}</h3>
      <p className="plan__price">
        {plan.price} <span>{plan.per}</span>
      </p>
      <ul>
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <a
        href="#visit"
        className={`btn ${plan.highlight ? "btn--primary" : "btn--outline"}`}
      >
        {plan.cta}
      </a>
    </article>
  );
}

export default function Pricing() {
  const headRef = useReveal();
  const noteRef = useReveal();
  return (
    <section className="section section--tint" id="pricing">
      <div className="section__inner">
        <div className="section__head reveal" ref={headRef}>
          <p className="section__kicker">Simple Pricing</p>
          <h2>
            One price. <span className="squiggle">All-day</span> play.
          </h2>
          <p className="section__lede">
            No tokens, no timers, no fine print. Pay once for the day.
            Wristbands are good for re-entry at either location.
          </p>
        </div>
        <div className="pricing__grid">
          {PLANS.map((p, i) => (
            <Plan key={p.name} plan={p} index={i} />
          ))}
        </div>
        <p className="pricing__note reveal" ref={noteRef}>
          🧦 <strong>Grip socks are required</strong> for all climbers - bring
          your own or grab a pair at the front desk for $3.
        </p>
      </div>
    </section>
  );
}
