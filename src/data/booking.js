export const PARTY_TIMES = ["9:00 AM", "12:00 PM", "3:00 PM"];

export const PACKAGES = [
  {
    id: "diy",
    name: "The DIY",
    price: 150,
    desc: "You bring the decorations - we supply the playroom and handle cleanup.",
  },
  {
    id: "jungle",
    name: "The Jungle Jam",
    price: 250,
    desc: "Jungle decorations provided by us. Our staff sets up the whole party and cleans up after.",
  },
  {
    id: "dream",
    name: "The Dream Team",
    price: 300,
    desc: "Custom decorations in a theme you choose. Our staff sets up the whole party and cleans up after.",
  },
];

export const PIZZA_PRICE_PER_GUEST = 5;
export const CAKE_PRICE = 25;
export const EXTRA_TIME_PRICE = 30;

/* Charged at checkout; the remaining balance is collected before the event. */
export const DEPOSIT_AMOUNT = 50;

/*
 * Draft booking saved to localStorage so a parent who backs out of checkout
 * can pick up where they left off. Card details are never stored.
 */
const DRAFT_KEY = "kpz-booking-draft";

export function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const draft = JSON.parse(raw);
    return draft && typeof draft === "object" ? draft : null;
  } catch {
    return null;
  }
}

export function saveDraft(patch) {
  try {
    const draft = { ...(loadDraft() ?? {}), ...patch };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    /* private browsing / quota - the draft is a convenience, not a requirement */
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    /* ignore */
  }
}

export function bookingTotal({ packageId, extraTime, pizzaGuests, cakes }) {
  const pkg = PACKAGES.find((p) => p.id === packageId);
  if (!pkg) return 0;
  return (
    pkg.price +
    (extraTime ? EXTRA_TIME_PRICE : 0) +
    (pizzaGuests || 0) * PIZZA_PRICE_PER_GUEST +
    (cakes || 0) * CAKE_PRICE
  );
}
