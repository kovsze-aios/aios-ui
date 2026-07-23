export default function Welcome() {
  return (
    <section className="welcome">
      <svg
        className="welcome-house"
        viewBox="0 0 240 200"
        role="img"
        aria-label="Illustration of a house"
      >
        <rect x="0" y="180" width="240" height="20" fill="#5b8c5a" />
        <polygon points="120,30 20,110 220,110" fill="#c0453f" />
        <rect x="45" y="110" width="150" height="70" fill="#f2d5a0" />
        <rect x="70" y="130" width="30" height="30" fill="#7ec8e3" />
        <rect x="140" y="130" width="30" height="30" fill="#7ec8e3" />
        <rect x="105" y="140" width="30" height="40" fill="#8b5a2b" />
        <circle cx="128" cy="160" r="2.5" fill="#ffd700" />
        <rect x="150" y="45" width="18" height="35" fill="#8b5a2b" />
        <circle cx="200" cy="40" r="16" fill="#ffd76a" />
      </svg>

      <h1>Welcome to AIOS Homes</h1>
      <p className="welcome-lead">
        Browse listings, estimate your down payment, and check your credit
        readiness — all in one place.
      </p>
      <ul className="welcome-points">
        <li>See every available house in a sortable grid</li>
        <li>Down payment estimates calculated for you</li>
        <li>Quick credit score pre-check before you apply</li>
      </ul>
    </section>
  );
}
