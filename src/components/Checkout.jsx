import { useEffect, useState } from "react";
import { LOCATIONS } from "../data/locations.js";
import {
  PACKAGES,
  PIZZA_PRICE_PER_GUEST,
  CAKE_PRICE,
  EXTRA_TIME_PRICE,
  DEPOSIT_AMOUNT,
  loadDraft,
  saveDraft,
  clearDraft,
  bookingTotal,
} from "../data/booking.js";

const FULL_DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function makeOrderNumber() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `KPZ-${code}`;
}

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function expiryInPast(expiry) {
  const [mm, yy] = expiry.split("/").map(Number);
  const now = new Date();
  const year = 2000 + yy;
  return (
    year < now.getFullYear() ||
    (year === now.getFullYear() && mm < now.getMonth() + 1)
  );
}

export default function Checkout() {
  const [draft] = useState(loadDraft);
  const [fields, setFields] = useState(() => ({
    firstName: draft?.contact?.firstName ?? "",
    lastName: draft?.contact?.lastName ?? "",
    email: draft?.contact?.email ?? "",
    theme: draft?.contact?.theme ?? "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  }));
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const loc = draft ? LOCATIONS[draft.locKey] : null;
  const pkg = draft ? PACKAGES.find((p) => p.id === draft.packageId) : null;
  const date = draft?.dateISO ? new Date(draft.dateISO) : null;
  const hasBooking =
    loc && pkg && date && !Number.isNaN(date.getTime()) && draft.time;
  const isDreamTeam = pkg?.id === "dream";
  const total = hasBooking ? bookingTotal(draft) : 0;
  const remainingBalance = total - DEPOSIT_AMOUNT;

  /* Keep contact info (never card details) saved so backing out of the form
   * doesn't lose it. */
  useEffect(() => {
    if (order || !hasBooking) return;
    saveDraft({
      contact: {
        firstName: fields.firstName,
        lastName: fields.lastName,
        email: fields.email,
        theme: fields.theme,
      },
    });
  }, [fields.firstName, fields.lastName, fields.email, fields.theme, order, hasBooking]);

  const setField = (name) => (e) => {
    let value = e.target.value;
    if (name === "cardNumber") value = formatCardNumber(value);
    if (name === "expiry") value = formatExpiry(value);
    if (name === "cvc") value = value.replace(/\D/g, "").slice(0, 4);
    setFields((f) => ({ ...f, [name]: value }));
    setErrors((errs) => {
      if (!errs[name]) return errs;
      const { [name]: _cleared, ...rest } = errs;
      return rest;
    });
  };

  const validate = () => {
    const errs = {};
    if (!fields.firstName.trim()) errs.firstName = "We need a first name for the party tag.";
    if (!fields.lastName.trim()) errs.lastName = "A last name too, please.";
    if (!fields.email.trim()) {
      errs.email = "We need an email for your confirmation.";
    } else if (!EMAIL_PATTERN.test(fields.email.trim())) {
      errs.email = "That doesn't look like an email address.";
    }
    if (isDreamTeam && !fields.theme.trim()) {
      errs.theme = "The Dream Team needs a theme - dinosaurs? mermaids? dinosaur mermaids?";
    }
    const cardDigits = fields.cardNumber.replace(/\s/g, "");
    if (cardDigits.length < 13) {
      errs.cardNumber = "Card numbers are 13-16 digits (any digits - this register is pretend).";
    }
    if (!/^\d{2}\/\d{2}$/.test(fields.expiry)) {
      errs.expiry = "Use MM/YY format.";
    } else {
      const mm = Number(fields.expiry.slice(0, 2));
      if (mm < 1 || mm > 12) errs.expiry = "That month doesn't exist on our calendar.";
      else if (expiryInPast(fields.expiry)) errs.expiry = "That card has expired, even in make-believe.";
    }
    if (fields.cvc.length < 3) errs.cvc = "3 or 4 digits from the back of the card.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setOrder({
      number: makeOrderNumber(),
      email: fields.email.trim(),
      firstName: fields.firstName.trim(),
      total,
      remainingBalance,
    });
    clearDraft();
    window.scrollTo(0, 0);
  };

  if (order) {
    return (
      <section className="section section--tint book checkout" id="checkout">
        <div className="section__inner">
          <div className="checkout__confirm loc-swap">
            <p className="section__kicker">Order confirmed</p>
            <h2>
              You're <span className="squiggle">booked</span>, {order.firstName}!
            </h2>
            <p className="checkout__order-num">
              Confirmation number: <strong>{order.number}</strong>
            </p>
            <p>
              A confirmation email is on its way to <strong>{order.email}</strong> with
              all the party details.
            </p>
            <p>
              We charged your <strong>${DEPOSIT_AMOUNT} deposit</strong> today. The
              remaining balance of <strong>${order.remainingBalance}</strong> (of your
              ${order.total} total) will be collected before the party.
            </p>
            <p className="checkout__fine-print">
              Okay, true confession: no email was actually sent. This is a demo,
              so your inbox stays as quiet as our playroom never is.
            </p>
            <a className="btn btn--primary btn--lg" href="#top">
              Back to Kid Play Zone
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (!hasBooking) {
    return (
      <section className="section section--tint book checkout" id="checkout">
        <div className="section__inner">
          <div className="checkout__confirm">
            <h2>Nothing to check out yet</h2>
            <p>Pick a day, time, and package first - then we'll take it from there.</p>
            <a className="btn btn--primary btn--lg" href="#/book-party">
              Go pick a party day
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--tint book checkout" id="checkout">
      <div className="section__inner">
        <div className="section__head">
          <p className="section__kicker">Checkout</p>
          <h2>
            Almost <span className="squiggle">party</span> time
          </h2>
          <p className="section__lede">
            One quick form and the playroom is yours. (This is a demo checkout -
            no real charges, no real emails, 100% real fun.)
          </p>
        </div>

        <div className="checkout__layout">
          <form className="checkout__form" onSubmit={handleSubmit} noValidate>
            <fieldset className="checkout__group">
              <legend>Who's booking?</legend>
              <div className="checkout__row">
                <div className="checkout__field">
                  <label htmlFor="co-first">First name</label>
                  <input
                    id="co-first"
                    type="text"
                    autoComplete="given-name"
                    value={fields.firstName}
                    onChange={setField("firstName")}
                    aria-invalid={!!errors.firstName}
                  />
                  {errors.firstName && (
                    <p className="checkout__error" role="alert">{errors.firstName}</p>
                  )}
                </div>
                <div className="checkout__field">
                  <label htmlFor="co-last">Last name</label>
                  <input
                    id="co-last"
                    type="text"
                    autoComplete="family-name"
                    value={fields.lastName}
                    onChange={setField("lastName")}
                    aria-invalid={!!errors.lastName}
                  />
                  {errors.lastName && (
                    <p className="checkout__error" role="alert">{errors.lastName}</p>
                  )}
                </div>
              </div>
              <div className="checkout__field">
                <label htmlFor="co-email">Email</label>
                <input
                  id="co-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={fields.email}
                  onChange={setField("email")}
                  aria-invalid={!!errors.email}
                />
                <p className="checkout__help">
                  Where we'd send your confirmation, if this demo sent emails.
                </p>
                {errors.email && (
                  <p className="checkout__error" role="alert">{errors.email}</p>
                )}
              </div>
              {isDreamTeam && (
                <div className="checkout__field">
                  <label htmlFor="co-theme">Party theme</label>
                  <input
                    id="co-theme"
                    type="text"
                    placeholder="Space pirates, princess ninjas, you name it"
                    value={fields.theme}
                    onChange={setField("theme")}
                    aria-invalid={!!errors.theme}
                  />
                  <p className="checkout__help">
                    The Dream Team decorates in any theme you can dream up.
                  </p>
                  {errors.theme && (
                    <p className="checkout__error" role="alert">{errors.theme}</p>
                  )}
                </div>
              )}
            </fieldset>

            <fieldset className="checkout__group">
              <legend>Payment</legend>
              <p className="checkout__help checkout__help--group">
                Today we only charge a ${DEPOSIT_AMOUNT} deposit - the remaining
                ${remainingBalance} is collected before the party. (And relax -
                this register is pretend. Nothing gets charged, stored, or sent
                anywhere.)
              </p>
              <div className="checkout__field">
                <label htmlFor="co-card">Card number</label>
                <input
                  id="co-card"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="4242 4242 4242 4242"
                  value={fields.cardNumber}
                  onChange={setField("cardNumber")}
                  aria-invalid={!!errors.cardNumber}
                />
                {errors.cardNumber && (
                  <p className="checkout__error" role="alert">{errors.cardNumber}</p>
                )}
              </div>
              <div className="checkout__row checkout__row--compact">
                <div className="checkout__field">
                  <label htmlFor="co-expiry">Expiry</label>
                  <input
                    id="co-expiry"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="MM/YY"
                    value={fields.expiry}
                    onChange={setField("expiry")}
                    aria-invalid={!!errors.expiry}
                  />
                  {errors.expiry && (
                    <p className="checkout__error" role="alert">{errors.expiry}</p>
                  )}
                </div>
                <div className="checkout__field">
                  <label htmlFor="co-cvc">CVC</label>
                  <input
                    id="co-cvc"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="123"
                    value={fields.cvc}
                    onChange={setField("cvc")}
                    aria-invalid={!!errors.cvc}
                  />
                  {errors.cvc && (
                    <p className="checkout__error" role="alert">{errors.cvc}</p>
                  )}
                </div>
              </div>
            </fieldset>

            <button type="submit" className="btn btn--primary btn--lg">
              Complete Booking - ${DEPOSIT_AMOUNT} deposit
            </button>
          </form>

          <aside className="checkout__summary">
            <h3>Your party</h3>
            <p className="checkout__when">
              {FULL_DATE_FORMAT.format(date)} at {draft.time}
              {draft.extraTime ? " (+30 min)" : ""}
              <br />
              Kid Play Zone! {loc.label}
            </p>
            <ul className="book__receipt">
              <li>
                <span>{pkg.name}</span>
                <span>${pkg.price}</span>
              </li>
              {draft.extraTime && (
                <li>
                  <span>Extra 30 minutes</span>
                  <span>${EXTRA_TIME_PRICE}</span>
                </li>
              )}
              {draft.pizzaGuests > 0 && (
                <li>
                  <span>Pizza &amp; drinks × {draft.pizzaGuests} guests</span>
                  <span>${draft.pizzaGuests * PIZZA_PRICE_PER_GUEST}</span>
                </li>
              )}
              {draft.cakes > 0 && (
                <li>
                  <span>Bakery cake × {draft.cakes}</span>
                  <span>${draft.cakes * CAKE_PRICE}</span>
                </li>
              )}
              <li className="book__receipt-total">
                <span>Total</span>
                <span>${total}</span>
              </li>
              <li>
                <span>Due today (deposit)</span>
                <span>${DEPOSIT_AMOUNT}</span>
              </li>
              <li>
                <span>Remaining balance (due before the party)</span>
                <span>${remainingBalance}</span>
              </li>
            </ul>
            <a className="book__back" href="#/book-party">
              ← Back to the calendar (we'll save your spot)
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
