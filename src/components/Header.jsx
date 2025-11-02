import React from "react";
import "./Header.css"; // ✅ Custom styling

const Header = () => {
  return (
    <nav className="header navbar px-3">
      {/* Left Message */}
      <div className="d-flex align-items-center text-muted small">
        <span className="me-1">🔥</span>
        <span>Something you love is now on sale! </span>
        <a href="#" className="ms-1 buy-link">
          Buy now !
        </a>
      </div>

      {/* Right Section */}
      <div className="d-flex align-items-center gap-3 header-right">

        {/* Language Selector */}
        <div className="d-flex align-items-center gap-1">
          <span className="flag-icon">🇺🇸</span> <span className="small">EN</span>
        </div>

        {/* Icons */}
        <i className="bi bi-circle small"></i>
        <i className="bi bi-star small"></i>

        {/* Cart with badge */}
        <div className="position-relative">
          <i className="bi bi-basket small"></i>
          <span className="badge bg-primary rounded-pill notif-badge">2</span>
        </div>

        {/* Bell with badge */}
        <div className="position-relative">
          <i className="bi bi-bell small"></i>
          <span className="badge bg-danger rounded-pill notif-badge">4</span>
        </div>

        {/* Profile */}
        <div className="d-flex align-items-center gap-2">
          <div className="profile-img rounded-circle"></div>
          <div className="profile-info text-end small">
            <strong>Emay Walter</strong>
            <div className="text-muted">Admin</div>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Header;
