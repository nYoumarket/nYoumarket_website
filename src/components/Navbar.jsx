import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useNavScroll } from "../hooks/useNavScroll";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const scrolled = useNavScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();

  const isActive = (path) => location.pathname === path;

  const handleToggle = () => setMobileOpen((prev) => !prev);
  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo" onClick={closeMobile}>
            n<span>You</span>Market
            <span className="logo-sub">AI Marketing Platform</span>
          </Link>

          {/* Desktop links */}
          <div className="nav-links">
            <Link
              to="/blog"
              className={`nav-link${isActive("/blog") ? " active" : ""}`}
            >
              Blog
            </Link>
            <Link
              to="/guide"
              className={`nav-link${isActive("/guide") ? " active" : ""}`}
            >
              Guides
            </Link>
            <Link
              to="/tools"
              className={`nav-link${isActive("/tools") ? " active" : ""}`}
            >
              Tools
            </Link>
            <Link
              to="/category"
              className={`nav-link${isActive("/category") ? " active" : ""}`}
            >
              Categories
            </Link>
            <Link
              to="/resources"
              className={`nav-link${isActive("/resources") ? " active" : ""}`}
            >
              Resources
            </Link>
          </div>

          {/* Nav right */}
          <div className="nav-right">
            {isAuthenticated ? (
              <>
                <Link to="/admin" className="btn btn-outline btn-sm">
                  Admin
                </Link>
                <button onClick={logout} className="btn btn-primary btn-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline btn-sm nav-sign-in"
                >
                  Sign in
                </Link>
                <a href="#newsletter" className="btn btn-primary btn-sm">
                  Free Newsletter
                </a>
              </>
            )}
            <button
              className={`nav-toggle${mobileOpen ? " open" : ""}`}
              onClick={handleToggle}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`nav-mobile${mobileOpen ? " open" : ""}`}>
        <Link to="/blog" className="nav-mobile-link" onClick={closeMobile}>
          Blog
        </Link>
        <Link to="/guide" className="nav-mobile-link" onClick={closeMobile}>
          Guides
        </Link>
        <Link to="/tools" className="nav-mobile-link" onClick={closeMobile}>
          Tools
        </Link>
        <Link to="/category" className="nav-mobile-link" onClick={closeMobile}>
          Categories
        </Link>
        <Link to="/resources" className="nav-mobile-link" onClick={closeMobile}>
          Resources
        </Link>
        <div className="nav-mobile-actions">
          {isAuthenticated ? (
            <>
              <Link
                to="/admin"
                className="btn btn-outline btn-sm"
                style={{ flex: 1, justifyContent: "center" }}
                onClick={closeMobile}
              >
                Admin
              </Link>
              <button
                onClick={() => {
                  logout();
                  closeMobile();
                }}
                className="btn btn-primary btn-sm"
                style={{ flex: 1, justifyContent: "center" }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn btn-outline btn-sm"
                style={{ flex: 1, justifyContent: "center" }}
                onClick={closeMobile}
              >
                Sign in
              </Link>
              <a
                href="#newsletter"
                className="btn btn-primary btn-sm"
                style={{ flex: 1, justifyContent: "center" }}
                onClick={closeMobile}
              >
                Newsletter
              </a>
            </>
          )}
        </div>
      </div>
    </>
  );
}
