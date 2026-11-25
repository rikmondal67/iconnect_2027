import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigation } from "../../data/navigation";
import { conference } from "../../data/conference";
import { sponsors } from "../../data/sponsors";
import "./Navbar.css";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const navRef = useRef(null);
  const { pathname } = useLocation();

  // Close menus on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Close on outside click or Escape.
  useEffect(() => {
    const onPointer = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const linkClass = ({ isActive }) =>
    `nav__link${isActive ? " is-active" : ""}`;

  return (
    <header className="nav" ref={navRef}>
      <div className="container nav__inner">

        {/* Institute logo and conference name */}
        <Link to="/" className="nav__brand">

          <img
            src={sponsors.organizer.logo}
            alt="NIT Durgapur logo"
            className="nav__brand-logo"
          />

          <span className="nav__brand-text">
            {conference.shortName}
          </span>

        </Link>

        {/* Mobile navigation toggle */}
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setMobileOpen((o) => !o);
            setOpenMenu(null);
          }}
        >
          <span
            className="nav__toggle-bars"
            aria-hidden="true"
          />

          <span className="visually-hidden">
            {mobileOpen ? "Close menu" : "Open menu"}
          </span>
        </button>

        {/* Primary navigation */}
        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`nav__panel${mobileOpen ? " is-open" : ""}`}
        >
          <ul className="nav__list">

            {navigation.map((item) => {
              if (!item.children) {
                return (
                  <li key={item.label}>
                    <NavLink
                      to={item.to}
                      end
                      className={linkClass}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              const isOpen = openMenu === item.label;

              const groupActive = item.children.some(
                (child) => child.to === pathname
              );

              return (
                <li
                  key={item.label}
                  className={`nav__item${isOpen ? " is-open" : ""}`}
                >

                  {/* Dropdown toggle */}
                  <button
                    type="button"
                    className={`nav__link nav__link--button${
                      groupActive ? " is-active" : ""
                    }`}
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenMenu(isOpen ? null : item.label)
                    }
                  >
                    {item.label}

                    <span
                      className="nav__caret"
                      aria-hidden="true"
                    />
                  </button>

                  {/* Dropdown navigation */}
                  <ul className="nav__dropdown">
                    {item.children.map((child) => (
                      <li key={child.to}>
                        <NavLink
                          to={child.to}
                          className={({ isActive }) =>
                            `nav__sublink${isActive ? " is-active" : ""}`
                          }
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>

                </li>
              );
            })}

          </ul>
        </nav>
      </div>
    </header>
  );
}