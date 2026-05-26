import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { company_name, phone_number, whatsapp_number } from "./secrete";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12 19.79 19.79 0 0 1 1.65 3.38 2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/* ── Main Header ── */

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-stone-950/95 backdrop-blur-md border-b border-stone-800/80"
            : "bg-stone-950 border-b border-stone-900"
        }`}
      >
        {/* Amber top accent */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-3 group no-underline">
              <div className="w-10 h-10 rounded-sm overflow-hidden border border-stone-700 group-hover:border-amber-400/50 transition-colors duration-300 flex-shrink-0">
                <img
                  src="https://i.pinimg.com/736x/00/a3/73/00a373f84f5bb7778ab002feff728718.jpg"
                  alt="Logo"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div>
                <h1
                  className="text-stone-100 text-base font-black uppercase tracking-widest leading-none m-0"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {company_name}
                </h1>
                <p className="text-amber-400/70 text-[9px] tracking-[0.25em] uppercase font-medium mt-0.5">
                  Trusted Guidance Services
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.path} to={link.path}>
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${phone_number}`}
                className="
                  flex items-center gap-2
                  bg-amber-400 hover:bg-amber-300
                  text-stone-950 font-black
                  text-[10px] tracking-[0.15em] uppercase
                  px-5 py-2.5 rounded-sm
                  transition-colors duration-200
                  no-underline
                "
              >
                <PhoneIcon />
                Call Now
              </a>
              <a
                href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center gap-2
                  border border-stone-700 hover:border-amber-400/50
                  text-stone-400 hover:text-amber-400
                  font-bold text-[10px] tracking-[0.15em] uppercase
                  px-5 py-2.5 rounded-sm
                  transition-all duration-200
                  no-underline
                "
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>

            {/* Mobile: Call shortcut + Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={`tel:${phone_number}`}
                className="
                  flex items-center justify-center
                  w-9 h-9
                  bg-amber-400 hover:bg-amber-300
                  text-stone-950 rounded-sm
                  transition-colors duration-200
                "
                aria-label="Call us"
              >
                <PhoneIcon />
              </a>
              <button
                onClick={() => setMenuOpen(true)}
                className="
                  flex items-center justify-center
                  w-9 h-9
                  border border-stone-700
                  text-stone-400
                  rounded-sm
                  transition-colors duration-200
                  hover:border-amber-400/50 hover:text-amber-400
                "
                aria-label="Open menu"
              >
                <MenuIcon />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-screen Menu */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

/* ── Desktop NavLink ── */

const NavLink = ({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) => {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link
      to={to}
      className="no-underline relative group"
      style={{ textDecoration: "none" }}
    >
      <span
        className={`
          text-[11px] tracking-[0.18em] uppercase font-semibold
          transition-colors duration-200
          ${active ? "text-amber-400" : "text-stone-500 hover:text-stone-200"}
        `}
      >
        {children}
      </span>
      {/* Active underline */}
      <span
        className={`
          absolute -bottom-1 left-0 h-px bg-amber-400
          transition-all duration-300
          ${active ? "w-full" : "w-0 group-hover:w-full"}
        `}
      />
    </Link>
  );
};

/* ── Mobile Menu ── */

const MobileMenu = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    onClose();
  }, [location.pathname]);

  return (
    <div
      className={`
        fixed inset-0 z-[9999] lg:hidden
        transition-all duration-300
        ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer — slides in from right */}
      <div
        className={`
          absolute top-0 right-0 bottom-0 w-[80%] max-w-xs
          bg-stone-950 border-l border-stone-800
          flex flex-col
          transition-transform duration-300 ease-out
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-800">
          <div>
            <p
              className="text-white font-black text-sm uppercase tracking-widest leading-none"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              {company_name}
            </p>
            <p className="text-amber-400/60 text-[9px] tracking-[0.2em] uppercase mt-1">
              Trusted Guidance
            </p>
          </div>
          <button
            onClick={onClose}
            className="
              flex items-center justify-center w-8 h-8
              border border-stone-700 hover:border-amber-400/50
              text-stone-400 hover:text-amber-400
              rounded-sm transition-colors duration-200
            "
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Amber accent line */}
        <div className="h-px bg-gradient-to-r from-amber-400/60 via-amber-400/20 to-transparent" />

        {/* Nav Links */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1 overflow-y-auto">
          {NAV_LINKS.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={`
                  flex items-center justify-between
                  px-4 py-3.5
                  rounded-sm
                  text-sm font-bold uppercase tracking-[0.12em]
                  transition-all duration-200
                  no-underline
                  ${
                    active
                      ? "bg-amber-400/10 text-amber-400 border border-amber-400/30"
                      : "text-stone-400 hover:text-stone-100 border border-transparent hover:border-stone-800 hover:bg-stone-900"
                  }
                `}
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {item.name}
                {active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom CTAs */}
        <div className="px-4 pb-6 pt-4 border-t border-stone-800 flex flex-col gap-3">
          <a
            href={`tel:${phone_number}`}
            className="
              flex items-center justify-center gap-2
              bg-amber-400 hover:bg-amber-300
              text-stone-950 font-black
              text-[10px] tracking-[0.2em] uppercase
              py-3.5 rounded-sm
              transition-colors duration-200
              no-underline
            "
          >
            <PhoneIcon />
            Call Us Now
          </a>
          <a
            href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center justify-center gap-2
              border border-stone-700 hover:border-amber-400/40
              text-stone-400 hover:text-amber-400
              font-bold text-[10px] tracking-[0.2em] uppercase
              py-3.5 rounded-sm
              transition-all duration-200
              no-underline
            "
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
