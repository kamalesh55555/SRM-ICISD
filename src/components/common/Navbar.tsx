import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SignedIn, UserButton } from "@clerk/clerk-react";
import { useNavigate, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Event Info", href: "#about" },
  { label: "Speakers", href: "#resource-persons" },
  { label: "Committee", href: "#committee" },
  { label: "College Info", href: "#college-info" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);

    if (href.startsWith("/")) {
      navigate(href);
      window.scrollTo(0, 0);
      return;
    }

    const sectionId = href.substring(1);

    if (location.pathname === "/") {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    navigate("/");
    window.scrollTo(0, 0);
    setTimeout(() => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  const isActive = (href: string) => {
    if (href.startsWith("/")) {
      return location.pathname === href;
    }
    return false;
  };

  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-plum-50/85 backdrop-blur-2xl border-b border-plum-200/70 shadow-lg shadow-plum-950/[0.06] py-1"
          : "bg-plum-950/35 backdrop-blur-md border-b border-white/[0.06] py-3"
      }`}
    >
      {/* Scroll Progress Bar */}
      <div
        className="absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-plum-600 via-champagne-400 to-plum-500 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="container-conference px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logos - SRM logo on left */}
          <button
            onClick={() => handleNavClick("#hero")}
            className="hidden lg:flex items-center rounded-lg px-2 py-1 transition-transform hover:scale-[1.02]"
          >
            <img
              src="/logo.png"
              alt="SRM Logo"
              className="h-9 lg:h-11 object-contain"
            />
          </button>

          {/* Center nav items */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                  isScrolled
                    ? `text-plum-900/80 hover:text-plum-700 hover:bg-plum-100/80 ${isActive(link.href) ? "text-plum-800 bg-plum-100" : ""}`
                    : `text-champagne-50/90 hover:text-champagne-300 hover:bg-white/[0.08] ${isActive(link.href) ? "text-champagne-300 bg-white/15" : ""}`
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="activeNav"
                    className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                      isScrolled ? "bg-plum-600" : "bg-champagne-400"
                    }`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right section */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center justify-center overflow-hidden rounded-lg ring-1 ring-white/15 bg-white/95 p-0.5 shadow-sm">
              <img
                src="/sponsor-logo.jpeg"
                alt="CCRC Creative Computing Research Centre"
                className="h-9 w-auto object-contain rounded-md"
              />
            </div>

            {import.meta.env.VITE_CLERK_PUBLISHABLE_KEY && (
              <div className="flex items-center">
                <SignedIn>
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox:
                          "w-9 h-9 rounded-full ring-2 ring-champagne-400/50",
                      },
                    }}
                    afterSignOutUrl="/"
                  />
                </SignedIn>
              </div>
            )}
          </div>

          {/* Mobile */}
          <div className="flex items-center justify-between w-full lg:hidden">
            <button
              onClick={() => handleNavClick("#hero")}
              className="flex items-center gap-3"
            >
              <img
                src="/logo.png"
                alt="SRM Logo"
                className="h-7 object-contain"
              />
            </button>

            <button
              aria-label="Toggle menu"
              className={`p-2.5 rounded-xl transition ${
                isScrolled
                  ? "text-plum-900 bg-plum-100 hover:bg-plum-200/70"
                  : "text-champagne-100 bg-white/10 hover:bg-white/15 border border-white/10"
              }`}
              onClick={() => setIsMobileMenuOpen((p) => !p)}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden bg-plum-50/95 backdrop-blur-2xl border-t border-plum-200/70 shadow-xl max-h-[85vh] overflow-y-auto"
          >
            <div className="container-conference px-4 py-6 space-y-5">
              <div className="flex items-center justify-center gap-6 pb-4 border-b border-plum-200/60">
                <img src="/logo.png" className="h-8 object-contain" alt="SRM Logo" />
                <img
                  src="/sponsor-logo.jpeg"
                  className="h-8 object-contain rounded"
                  alt="Sponsor Logo"
                />
              </div>

              {/* Navigation Links */}
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`
                      w-full
                      px-5
                      py-3
                      rounded-xl
                      text-left
                      font-semibold
                      transition-all
                      text-sm
                      ${isActive(link.href)
                        ? "text-plum-800 bg-plum-100 border-l-4 border-plum-600"
                        : "text-plum-900/80 bg-white border border-plum-100 hover:bg-plum-100/70 hover:text-plum-800"
                      }
                    `}
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {import.meta.env.VITE_CLERK_PUBLISHABLE_KEY && (
                <SignedIn>
                  <div className="flex justify-center pt-4">
                    <UserButton
                      appearance={{
                        elements: {
                          avatarBox: "w-11 h-11 ring-2 ring-plum-500/40",
                        },
                      }}
                      afterSignOutUrl="/"
                    />
                  </div>
                </SignedIn>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
