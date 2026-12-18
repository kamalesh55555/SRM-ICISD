import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const REGISTER_ROUTE = "/register";

export const FloatingRegisterButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6 md:bottom-10 md:right-10 flex flex-col items-end gap-2"
        >
          <div className="absolute inset-0 bg-plum-600 rounded-full blur-xl opacity-30 animate-pulse-glow pointer-events-none" />

          <Link
            to={REGISTER_ROUTE}
            className="
              relative group flex items-center gap-2 sm:gap-3 px-5 py-3 sm:px-6 sm:py-3.5 md:px-8 md:py-4
              rounded-full font-bold text-champagne-50 text-sm sm:text-base
              bg-plum-950/90 backdrop-blur-xl border border-champagne-400/35
              shadow-2xl shadow-plum-950/40
              overflow-hidden transition-all duration-300
              hover:bg-plum-900 hover:scale-105 hover:border-champagne-300/70
              active:scale-95
            "
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-plum-700/40 to-champagne-500/20 transition-opacity duration-300" />

            <span className="relative z-10 text-champagne-100 group-hover:text-champagne-200 transition-colors duration-300">
              Register Now
            </span>

            <div className="relative z-10 bg-gradient-to-r from-champagne-400 to-champagne-300 p-1.5 rounded-full group-hover:translate-x-1 transition-transform duration-300">
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-plum-950" />
            </div>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
