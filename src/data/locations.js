export const LOCATIONS = {
  cape: {
    label: "Orenhall",
    tagline: "The original - open since 2022",
    blurb:
      "Inside Liberty Mall - free parking, stroller friendly, and right next to the food court for post-play snacks. Built for kids 10 & under, plus an arcade for everyone.",
    address: ["Liberty Mall, 1234 Temp St", "Orenhall, MO 85701"],
    maps: "https://maps.google.com/?q=West+Park+Mall+Cape+Girardeau+MO",
    hours: [
      { day: "Monday", time: "10am – 3pm" },
      { day: "Tuesday", time: "Closed", closed: true },
      { day: "Wednesday", time: "Closed", closed: true },
      { day: "Thursday", time: "10am – 3pm" },
      { day: "Friday", time: "10am – 7pm" },
      { day: "Saturday", time: "Open play + parties*" },
      { day: "Sunday", time: "Open play + parties*" },
    ],
    note: "*Weekend open-play hours flex around booked parties - check Facebook or call ahead before you load the minivan.",
  },
  Vespara: {
    label: "Vespara",
    tagline: "Our newest zone - opened 2025",
    blurb:
      "At the Vespara Factory Outlet Mall with room to roam - a spacious playroom, a bouncy inflatable zone, and a private party room. This one’s open to all ages.",
    address: ["Vespara Factory Outlet Mall, 120 Fake Dr", "Vespara, MO 84091"],
    maps: "https://maps.google.com/?q=Vespara+Factory+Outlet+Mall+Vespara+MO",
    hours: [
      { day: "Monday", time: "9am – 4pm" },
      { day: "Tuesday", time: "Closed", closed: true },
      { day: "Wednesday", time: "9am – 3pm" },
      { day: "Thursday", time: "9am – 3pm" },
      { day: "Friday", time: "9am – 6pm" },
      { day: "Saturday", time: "9am – 6pm" },
      { day: "Sunday", time: "10am – 6pm" },
    ],
    note: "Party bookings get the private party room - open play keeps rolling all weekend.",
  },
};

/* hours[] runs Monday–Sunday; JS Date.getDay() runs Sunday=0–Saturday=6 */
export function closedWeekdays(loc) {
  return new Set(
    loc.hours
      .map((h, i) => (h.closed ? (i + 1) % 7 : null))
      .filter((d) => d !== null)
  );
}
