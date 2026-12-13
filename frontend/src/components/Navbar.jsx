function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="brand-icon" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6.5 6.5h11" />
              <path d="M6.5 17.5h11" />
              <path d="M4 9v6" />
              <path d="M20 9v6" />
              <path d="M7 5v14" />
              <path d="M17 5v14" />
              <path d="M2 10.5v3" />
              <path d="M22 10.5v3" />
            </svg>
          </span>
          <h1 className="brand-title">Workout Buddy</h1>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
