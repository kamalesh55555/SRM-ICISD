import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, AlertTriangle } from "lucide-react";
import { Navbar } from "@/components/common/Navbar";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Navbar />
      <div className="flex min-h-[100dvh] items-center justify-center bg-plum-950 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(143,103,194,0.22),transparent)]" />
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#e3c3a1_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute inset-0 noise-overlay pointer-events-none" />

        {/* Floating orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.14, 0.24, 0.14] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-plum-600/20 rounded-full blur-[110px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.12, 0.18, 0.12] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-champagne-500/15 rounded-full blur-[120px]"
        />

        <div className="text-center relative z-10 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="mb-6"
          >
            <h1 className="font-serif text-[120px] sm:text-[160px] md:text-[200px] font-bold leading-none tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-champagne-200/45 to-plum-400/10">
              404
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-champagne-500/15 border border-champagne-400/30 text-champagne-300 text-sm font-semibold mb-6"
          >
            <AlertTriangle className="w-4 h-4" />
            Page Not Found
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-plum-100/70 text-base md:text-lg mb-8 max-w-md mx-auto leading-relaxed"
          >
            The page you're looking for doesn't exist or registration is currently unavailable. Let's get you back to the conference.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-champagne-400 to-champagne-300 text-plum-950 font-bold hover:from-champagne-300 hover:to-champagne-200 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-plum-950/50"
            >
              <Home className="w-4.5 h-4.5 group-hover:-translate-x-0.5 transition-transform" />
              Return to Home
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
