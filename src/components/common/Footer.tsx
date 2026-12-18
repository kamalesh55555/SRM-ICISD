import { Mail, MapPin, ArrowUp } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Event Info", href: "#about" },
  { label: "Speakers", href: "#resource-persons" },
  { label: "Committee", href: "#committee" },
  { label: "College Info", href: "#college-info" },
  { label: "Contact", href: "#contact" },
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-plum-950 text-champagne-50 border-t border-champagne-400/15 overflow-hidden">
      {/* Subtle grain & top decorative gradient line */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-champagne-400/60 to-transparent" />

      <div className="container-conference pt-16 sm:pt-24 pb-8 sm:pb-12 relative z-10">
        <div className="grid gap-10 sm:gap-12 sm:grid-cols-2 lg:grid-cols-3 mb-10 sm:mb-14">
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold tracking-wide text-champagne-100">
              ICISD 2027
            </h3>

            <p className="text-plum-200/75 text-sm leading-relaxed">
              International Conference on Intelligent Systems and Digital Transformation (ICISD&apos;27), hosted by the Department of Computer Science &amp; Engineering, SRM Institute of Science and Technology, Vadapalani Campus.
            </p>

            <p className="text-champagne-300/80 text-xs font-medium">
              22nd &amp; 23rd April 2027 · Hybrid Mode
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4 sm:mb-5 text-champagne-200">
              Quick Links
            </h4>

            <ul className="space-y-2 sm:space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-plum-200/75 hover:text-champagne-300 transition-all duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4 sm:mb-5 text-champagne-200">
              Contact Co-ordinators
            </h4>

            <ul className="space-y-4 text-sm text-plum-200/75">
              <li className="flex gap-3 items-start">
                <div className="p-1.5 rounded-lg bg-plum-800/80 border border-plum-700 mt-0.5 shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-champagne-300" />
                </div>
                <span className="leading-relaxed">
                  Department of Computer Science &amp; Engineering
                  <br />
                  SRM Institute of Science &amp; Technology
                  <br />
                  Vadapalani Campus, Chennai – 600026
                </span>
              </li>

              <li className="flex gap-3 items-center">
                <div className="p-1.5 rounded-lg bg-plum-800/80 border border-plum-700 shrink-0">
                  <Mail className="w-3.5 h-3.5 text-champagne-300" />
                </div>
                <span>icisd.vdp@srmist.edu.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-champagne-300/15 to-transparent mb-6 sm:mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-4 sm:gap-6">
          <p className="text-plum-200/55 text-xs sm:text-sm text-center md:text-left">
            © 2027 ICISD 2027 · Department of Computer Science &amp; Engineering, SRM IST Vadapalani.
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="
              w-10 h-10 sm:w-11 sm:h-11 rounded-xl
              bg-gradient-to-r from-champagne-400 to-champagne-300 text-plum-950
              flex items-center justify-center
              hover:from-champagne-300 hover:to-champagne-200
              hover:-translate-y-1
              hover:shadow-lg hover:shadow-champagne-500/25
              transition-all duration-300
              active:scale-95
            "
          >
            <ArrowUp className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
