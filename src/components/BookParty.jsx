import { useMemo, useState } from "react";
import { LOCATIONS, closedWeekdays } from "../data/locations.js";
import {
  PARTY_TIMES,
  PACKAGES,
  PIZZA_PRICE_PER_GUEST,
  CAKE_PRICE,
  EXTRA_TIME_PRICE,
  loadDraft,
  saveDraft,
} from "../data/booking.js";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS_BOOKABLE_AHEAD = 3;
/* Pizza & drinks has a 5-guest minimum order: the stepper jumps 0 ↔ 5,
 * then moves by 1 above that. */
const PIZZA_MIN_GUESTS = 5;

const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});
const FULL_DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date, count) {
  return new Date(date.getFullYear(), date.getMonth() + count, 1);
}

function sameMonth(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

/* Re-validate a saved draft so a stale date or renamed package can't sneak
 * back into the calendar. */
function restoreDraft() {
  const draft = loadDraft();
  if (!draft) return null;
  const locKey = LOCATIONS[draft.locKey] ? draft.locKey : "cape";
  const closed = closedWeekdays(LOCATIONS[locKey]);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const lastMonth = addMonths(startOfMonth(today), MONTHS_BOOKABLE_AHEAD);

  let date = draft.dateISO ? new Date(draft.dateISO) : null;
  if (
    !date ||
    Number.isNaN(date.getTime()) ||
    date <= today ||
    startOfMonth(date) > lastMonth ||
    closed.has(date.getDay())
  ) {
    date = null;
  }
  const time = date && PARTY_TIMES.includes(draft.time) ? draft.time : null;
  const packageId = PACKAGES.some((p) => p.id === draft.packageId)
    ? draft.packageId
    : null;
  return {
    locKey,
    date,
    time,
    packageId,
    extraTime: packageId === "diy" && draft.extraTime === true,
    pizzaGuests:
      Number.isInteger(draft.pizzaGuests) &&
      draft.pizzaGuests >= PIZZA_MIN_GUESTS
        ? draft.pizzaGuests
        : 0,
    cakes: Number.isInteger(draft.cakes) && draft.cakes > 0 ? draft.cakes : 0,
  };
}

export default function BookParty() {
  const [restored] = useState(restoreDraft);
  const [locKey, setLocKey] = useState(restored?.locKey ?? "cape");
  const [month, setMonth] = useState(() =>
    startOfMonth(restored?.date ?? new Date()),
  );
  const [selectedDate, setSelectedDate] = useState(restored?.date ?? null);
  const [selectedTime, setSelectedTime] = useState(restored?.time ?? null);
  const [packageId, setPackageId] = useState(restored?.packageId ?? null);
  const [extraTime, setExtraTime] = useState(restored?.extraTime ?? false);
  const [pizzaGuests, setPizzaGuests] = useState(restored?.pizzaGuests ?? 0);
  const [cakes, setCakes] = useState(restored?.cakes ?? 0);

  const loc = LOCATIONS[locKey];
  const closed = useMemo(() => closedWeekdays(loc), [loc]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const firstMonth = startOfMonth(today);
  const lastMonth = addMonths(firstMonth, MONTHS_BOOKABLE_AHEAD);

  const isAvailable = (date) => date > today && !closed.has(date.getDay());

  const weeks = useMemo(() => {
    const cells = [];
    const leadingBlanks = month.getDay();
    const daysInMonth = new Date(
      month.getFullYear(),
      month.getMonth() + 1,
      0,
    ).getDate();
    for (let i = 0; i < leadingBlanks; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(month.getFullYear(), month.getMonth(), d));
    }
    while (cells.length % 7 !== 0) cells.push(null);
    const rows = [];
    for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
    return rows;
  }, [month]);

  const pickLocation = (key) => {
    setLocKey(key);
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const pickDate = (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const changeMonth = (dir) => {
    setMonth((m) => {
      const next = addMonths(m, dir);
      if (next < firstMonth) return firstMonth;
      if (next > lastMonth) return lastMonth;
      return next;
    });
  };

  const pickPackage = (id) => {
    setPackageId(id);
    if (id !== "diy") setExtraTime(false);
  };

  const selectedPackage = PACKAGES.find((p) => p.id === packageId);
  const pizzaCost = pizzaGuests * PIZZA_PRICE_PER_GUEST;
  const cakeCost = cakes * CAKE_PRICE;
  const extraTimeCost = extraTime ? EXTRA_TIME_PRICE : 0;
  const total = selectedPackage
    ? selectedPackage.price + extraTimeCost + pizzaCost + cakeCost
    : 0;

  const booked = selectedDate && selectedTime && selectedPackage;

  const goToCheckout = () => {
    saveDraft({
      locKey,
      dateISO: selectedDate.toISOString(),
      time: selectedTime,
      packageId,
      extraTime,
      pizzaGuests,
      cakes,
    });
    window.location.hash = "#/checkout";
  };

  return (
    <section className="section section--tint book" id="book-party">
      <div className="section__inner">
        <div className="section__head">
          <p className="section__kicker">Book a Party</p>
          <h2>
            Pick your party <span className="squiggle">day</span>
          </h2>
          <p className="section__lede">
            Choose a zone, tap an open day, and grab a time. Parties run 2 hours
            with the playroom all to yourselves.
          </p>
          <div className="loc-tabs" role="group" aria-label="Choose a location">
            {Object.entries(LOCATIONS).map(([key, l]) => (
              <button
                key={key}
                className={`loc-tab ${locKey === key ? "is-active" : ""}`}
                aria-pressed={locKey === key}
                onClick={() => pickLocation(key)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="book__layout">
          <div className="book__calendar loc-swap" key={`${locKey}-${month}`}>
            <div className="book__cal-head">
              <button
                className="book__cal-nav"
                onClick={() => changeMonth(-1)}
                disabled={sameMonth(month, firstMonth)}
                aria-label="Previous month"
              >
                ‹
              </button>
              <strong aria-live="polite">{MONTH_FORMAT.format(month)}</strong>
              <button
                className="book__cal-nav"
                onClick={() => changeMonth(1)}
                disabled={sameMonth(month, lastMonth)}
                aria-label="Next month"
              >
                ›
              </button>
            </div>

            <table className="book__grid">
              <thead>
                <tr>
                  {WEEKDAY_LABELS.map((d) => (
                    <th key={d} scope="col">
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weeks.map((week, wi) => (
                  <tr key={wi}>
                    {week.map((date, di) => {
                      if (!date) return <td key={di} />;
                      const available = isAvailable(date);
                      const isSelected =
                        selectedDate &&
                        date.getTime() === selectedDate.getTime();
                      return (
                        <td key={di}>
                          <button
                            className={`book__day ${
                              isSelected ? "is-selected" : ""
                            }`}
                            disabled={!available}
                            aria-pressed={isSelected}
                            aria-label={`${FULL_DATE_FORMAT.format(date)}${
                              available ? "" : " (unavailable)"
                            }`}
                            onClick={() => pickDate(date)}
                          >
                            {date.getDate()}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="book__legend" aria-hidden="true">
              <span>
                <i className="book__dot book__dot--open" /> Open for parties
              </span>
              <span>
                <i className="book__dot book__dot--closed" /> Unavailable
              </span>
            </div>
          </div>

          <div className="book__side">
            {!selectedDate ? (
              <div className="book__hint">
                <span aria-hidden="true">🎈</span>
                <p>
                  Tap an open day on the calendar to see party times at{" "}
                  <strong>{loc.label}</strong>.
                </p>
              </div>
            ) : (
              <div className="book__times loc-swap" key={selectedDate}>
                <h3>{FULL_DATE_FORMAT.format(selectedDate)}</h3>
                <p className="book__times-lede">Pick a start time:</p>
                <div className="book__time-list">
                  {PARTY_TIMES.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        className={`book__time ${
                          isSelected ? "is-selected" : ""
                        }`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTime(time)}
                      >
                        <span aria-hidden="true">
                          {isSelected ? "✓" : "🕐"}
                        </span>{" "}
                        {time}
                      </button>
                    );
                  })}
                </div>

                {selectedTime && (
                  <div className="book__step loc-swap">
                    <p className="book__step-label">Pick a package:</p>
                    <div className="book__pkg-list">
                      {PACKAGES.map((pkg) => {
                        const isSelected = packageId === pkg.id;
                        return (
                          <button
                            key={pkg.id}
                            className={`book__pkg ${
                              isSelected ? "is-selected" : ""
                            }`}
                            aria-pressed={isSelected}
                            onClick={() => pickPackage(pkg.id)}
                          >
                            <span className="book__pkg-top">
                              <span>
                                {isSelected && (
                                  <span aria-hidden="true">✓ </span>
                                )}
                                {pkg.name}
                              </span>
                              <span className="book__pkg-price">
                                ${pkg.price}
                              </span>
                            </span>
                            <span className="book__pkg-desc">{pkg.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                    {packageId === "diy" && (
                      <label className="book__extra loc-swap">
                        <input
                          type="checkbox"
                          checked={extraTime}
                          onChange={(e) => setExtraTime(e.target.checked)}
                        />
                        Add 30 extra minutes to your time slot for decorating
                        (+${EXTRA_TIME_PRICE})
                      </label>
                    )}
                  </div>
                )}

                {selectedTime && selectedPackage && (
                  <div className="book__step loc-swap">
                    <p className="book__step-label">
                      Tasty add-ons{" "}
                      <span className="book__optional">
                        (optional) <br /> Don't have a head count yet? Add these
                        later.
                      </span>
                    </p>
                    <div className="book__addon">
                      <div className="book__addon-info">
                        <strong>Pizza &amp; drinks</strong>
                        <span>
                          ${PIZZA_PRICE_PER_GUEST} per guest with 5 guest
                          minimum
                        </span>
                      </div>
                      <div className="book__stepper">
                        <button
                          onClick={() =>
                            setPizzaGuests((n) =>
                              n <= PIZZA_MIN_GUESTS ? 0 : n - 1,
                            )
                          }
                          disabled={pizzaGuests === 0}
                          aria-label="Remove one pizza guest"
                        >
                          −
                        </button>
                        <span aria-live="polite">{pizzaGuests}</span>
                        <button
                          onClick={() =>
                            setPizzaGuests((n) =>
                              n === 0 ? PIZZA_MIN_GUESTS : n + 1,
                            )
                          }
                          aria-label="Add one pizza guest"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="book__addon">
                      <div className="book__addon-info">
                        <strong>Themed Bakery cake</strong>
                        <span>${CAKE_PRICE} each · feeds 8 guests</span>
                      </div>
                      <div className="book__stepper">
                        <button
                          onClick={() => setCakes((n) => n - 1)}
                          disabled={cakes === 0}
                          aria-label="Remove one cake"
                        >
                          −
                        </button>
                        <span aria-live="polite">{cakes}</span>
                        <button
                          onClick={() => setCakes((n) => n + 1)}
                          aria-label="Add one cake"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {booked && (
                  <div className="book__summary loc-swap">
                    <p>
                      <strong>Your party:</strong>{" "}
                      {FULL_DATE_FORMAT.format(selectedDate)} at {selectedTime}
                      {extraTime ? " (+30 min)" : ""} - Kid Play Zone!{" "}
                      {loc.label}
                    </p>
                    <ul className="book__receipt">
                      <li>
                        <span>{selectedPackage.name}</span>
                        <span>${selectedPackage.price}</span>
                      </li>
                      {extraTime && (
                        <li>
                          <span>Extra 30 minutes</span>
                          <span>${EXTRA_TIME_PRICE}</span>
                        </li>
                      )}
                      {pizzaGuests > 0 && (
                        <li>
                          <span>Pizza &amp; drinks × {pizzaGuests} guests</span>
                          <span>${pizzaCost}</span>
                        </li>
                      )}
                      {cakes > 0 && (
                        <li>
                          <span>
                            Bakery cake × {cakes}{" "}
                            {cakes === 1 ? "(feeds 8)" : `(feeds ${cakes * 8})`}
                          </span>
                          <span>${cakeCost}</span>
                        </li>
                      )}
                      <li className="book__receipt-total">
                        <span>Total</span>
                        <span>${total}</span>
                      </li>
                    </ul>
                    <button
                      className="btn btn--primary btn--lg"
                      onClick={goToCheckout}
                    >
                      Book this Party
                    </button>
                  </div>
                )}
              </div>
            )}
            <p className="book__note">{loc.note}</p>
            <a className="book__back" href="#parties">
              ← Back to party info
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
