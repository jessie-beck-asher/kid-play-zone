// CTA band + wave divider, then site-wide contact/location/attribution links.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cta">
        <h2>Ready to run wild?</h2>
        <p>The jungle opens at 10 - the ball pit lagoon is waiting.</p>
        <a href="#pricing" className="btn btn--sunny btn--lg">
          Plan Your Visit
        </a>
      </div>
      <div className="footer__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path
            d="M0 40 C240 70 480 0 720 30 C960 60 1200 10 1440 45 L1440 70 L0 70 Z"
            fill="var(--night)"
          />
        </svg>
      </div>
      <div className="footer__main">
        <div className="footer__brand">
          <span className="nav__logo-text footer__logo">
            Kid Play <em>Zone!</em>
          </span>
          <p>
            Where fun roams free - indoor playgrounds in Orenhall &amp; Vespara,
            Missouri.
          </p>
        </div>
        <nav className="footer__col" aria-label="Explore">
          <h4>Explore</h4>
          <a href="#play">The Playground</a>
          <a href="#pricing">Pricing &amp; Memberships</a>
          <a href="#parties">Birthday Parties</a>
          <a href="#faq">FAQ</a>
          <h4>Say Hi</h4>
          <p>
            (573) 555-0123
            <br />
            hello@kidplayzone.fun
          </p>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noreferrer"
            className="footer__social"
          >
            Facebook →
          </a>
        </nav>
        <div className="footer__col">
          <h4>Orenhall</h4>
          <p>
            Liberty Mall
            <br />
            1234 Temp St
            <br />
            Orenhall, MO 85701
          </p>
          <h4>Vespara</h4>
          <p>
            Vespara Factory Outlet Mall
            <br />
            120 Fake Dr
            <br />
            Vespara, MO 84091
          </p>
        </div>
        <div className="footer__col">
          <h4>Attributions</h4>
          <a
            href="https://thenounproject.com/browse/icons/term/birthday-cake/"
            target="_blank"
            title="Birthday Cake Icons"
          >
            The Cake Icon
          </a>
          <a
            href="https://www.flaticon.com/free-icons/jungle"
            title="jungle icons"
          >
            The Jungle Leaf Icon
          </a>
          <a href="https://www.flaticon.com/free-icons/play" title="play icons">
            The Castle Icon
          </a>
          <a
            href="https://www.flaticon.com/free-icons/surprise"
            title="surprise icons"
          >
            The Gift Icon
          </a>
          <a
            href="https://www.flaticon.com/free-icons/garland"
            title="garland icons"
          >
            The Garland Icon
          </a>
          <a
            href="https://www.flaticon.com/free-icons/clean-up"
            title="clean up icons"
          >
            The Trash Can Icon
          </a>
        </div>
      </div>
      <p className="footer__fine">
        © {new Date().getFullYear()} Kid Play Zone! · Grip socks required ·
        Concept redesign for portfolio demonstration
      </p>
    </footer>
  );
}
