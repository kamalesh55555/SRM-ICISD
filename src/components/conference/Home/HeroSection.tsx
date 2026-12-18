import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Sparkles, Clock, Monitor } from "lucide-react";
import { Link } from "react-router-dom";

const REGISTER_ROUTE = "/register";

const countdownLabels: Record<string, string> = {
  days: "DAYS",
  hours: "HOURS",
  minutes: "MINUTES",
  seconds: "SECONDS",
};

export const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const targetDate = new Date("2027-04-22T09:00:00");
    const pad = (n: number) => String(n).padStart(2, "0");

    const updateTime = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;
      if (distance <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      setTimeLeft({
        days: pad(Math.floor(distance / (1000 * 60 * 60 * 24))),
        hours: pad(
          Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        ),
        minutes: pad(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))),
        seconds: pad(Math.floor((distance % (1000 * 60)) / 1000)),
      });
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-plum-950"
    >
      {/* Background: Midnight Plum + Champagne Gold + Royal Violet Mesh */}
      <div className="absolute inset-0 bg-plum-950">
        <div className="absolute inset-0 bg-gradient-to-br from-plum-800/35 via-plum-950 to-champagne-900/20" />
        <div className="absolute inset-0 opacity-[0.045] bg-[radial-gradient(#e3c3a1_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_18%_82%,rgba(143,103,194,0.18),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_82%_18%,rgba(216,168,130,0.14),transparent)]" />
        <div className="absolute inset-0 noise-overlay pointer-events-none" />
      </div>

      {/* Animated Ambient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.18, 1],
            opacity: [0.14, 0.22, 0.14],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[520px] h-[520px] bg-plum-600/25 rounded-full blur-[130px]"
        />
        <motion.div
          animate={{
            scale: [1.18, 1, 1.18],
            opacity: [0.12, 0.2, 0.12],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 -right-40 w-[620px] h-[620px] bg-champagne-500/15 rounded-full blur-[140px]"
        />
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[15%] w-2 h-2 bg-champagne-300/35 rounded-full"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[60%] right-[20%] w-1.5 h-1.5 bg-plum-300/35 rounded-full"
        />
        <motion.div
          animate={{ y: [0, -15, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[40%] left-[72%] w-1.5 h-1.5 bg-champagne-400/25 rounded-full"
        />
        <motion.div
          animate={{ y: [0, 25, 0], x: [0, 12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-[75%] left-[28%] w-1.5 h-1.5 bg-plum-400/30 rounded-full"
        />
      </div>

      <div className="container-conference relative z-10 text-center px-4 sm:px-6 pt-28 sm:pt-32 pb-16 max-w-7xl mx-auto">
        {/* Badge Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-center mb-5"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-plum-800/50 border border-plum-400/25 backdrop-blur-md shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-champagne-300" />
            <span className="text-champagne-50 text-xs sm:text-sm font-semibold tracking-wide">
              International Conference · Hybrid Mode
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[10px] sm:text-sm tracking-[0.2em] uppercase text-plum-200/70 mb-4 font-medium"
        >
          SRM Institute of Science &amp; Technology · Faculty of Engineering &amp; Technology · Vadapalani Campus, Chennai - 26
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-champagne-50 mb-4 leading-tight tracking-tight"
        >
          ICISD{" "}
          <span className="font-serif italic font-semibold bg-clip-text text-transparent bg-gradient-to-r from-champagne-200 via-champagne-400 to-plum-300">
            2027
          </span>
        </motion.h1>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-base sm:text-xl md:text-2xl font-semibold text-plum-200 mb-3 tracking-wider uppercase"
        >
          Department of Computer Science and Engineering
        </motion.h3>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-champagne-300 mb-3 leading-tight max-w-4xl mx-auto"
        >
          International Conference on Intelligent Systems and Digital Transformation
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-sm sm:text-base md:text-lg lg:text-xl font-medium text-champagne-50/85 max-w-3xl mx-auto mb-2 leading-relaxed"
        >
          In association with Cardiff Metropolitan University &amp; King Mongkut&apos;s Institute of Technology Ladkrabang (KMITL)
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-serif text-lg sm:text-xl md:text-2xl font-medium text-champagne-200/80 mb-7 italic"
        >
          &ldquo;Pioneering AI, Quantum Computing, Secure Systems &amp; Sustainable Technologies.&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-8 max-w-4xl mx-auto flex justify-center"
        >
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm md:text-base text-plum-100/80">
              Hosted by{" "}
              <span className="text-champagne-300 font-semibold">
                Department of Computer Science &amp; Engineering, SRMIST Vadapalani
              </span>
            </p>
            <div className="bg-champagne-50 rounded-xl p-1.5 shadow-lg shadow-plum-950/40 ring-1 ring-champagne-300/30 hover:scale-105 transition-transform">
              <img
                src="/di-logo.png"
                alt="Design and Innovation Club Logo"
                className="h-8 w-auto sm:h-10 object-contain"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-champagne-50/85 mb-7"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-champagne-300" />
            <span className="font-semibold">22nd – 23rd April 2027</span>
          </div>

          <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-champagne-400" />

          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-champagne-300" />
            <span className="font-medium">9:00 AM TO 3:30 PM</span>
          </div>

          <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-champagne-400" />

          <div className="flex items-center gap-2">
            <Monitor className="w-5 h-5 text-plum-300" />
            <span className="font-semibold text-plum-200">Hybrid Mode</span>
          </div>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-10 flex justify-center"
        >
          <div className="flex flex-wrap sm:flex-nowrap justify-center gap-3 sm:gap-4 rounded-2xl bg-plum-900/55 border border-champagne-300/15 px-4 sm:px-8 py-5 backdrop-blur-xl shadow-2xl shadow-plum-950/60">
            {Object.entries(timeLeft).map(([key, value], index) => (
              <React.Fragment key={key}>
                {index > 0 && (
                  <div className="hidden sm:flex items-center">
                    <span className="text-champagne-300/35 text-2xl font-light">:</span>
                  </div>
                )}
                <div className="text-center min-w-[60px] sm:min-w-[78px]">
                  <div className="bg-plum-950/70 rounded-xl px-3 py-2.5 mb-1.5 border border-plum-400/20 shadow-inner">
                    <span className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold tabular-nums bg-clip-text text-transparent bg-gradient-to-b from-champagne-200 to-champagne-400">
                      {value}
                    </span>
                  </div>
                  <div className="text-[8px] sm:text-[10px] uppercase tracking-[0.2em] text-plum-200/65 font-semibold">
                    {countdownLabels[key]}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* Registration Cost & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 bg-plum-900/45 border border-champagne-300/20 rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto backdrop-blur-xl shadow-2xl shadow-plum-950/50"
        >
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="text-plum-200/75 text-xs sm:text-sm uppercase tracking-wider mb-2 font-semibold">
              Registration Fees (ICISD 2027)
            </span>
            <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
              <div className="flex items-baseline gap-1.5">
                <span className="text-champagne-300 font-bold text-2xl sm:text-3xl tabular-nums">₹100–200</span>
                <span className="text-xs sm:text-sm font-medium text-plum-200/60">Indian Delegates</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-champagne-400/40" />
              <div className="flex items-baseline gap-1.5">
                <span className="text-champagne-300 font-bold text-2xl sm:text-3xl tabular-nums">$100–350</span>
                <span className="text-xs sm:text-sm font-medium text-plum-200/60">International</span>
              </div>
            </div>
          </div>

          <div className="hidden sm:block w-px h-16 bg-champagne-300/20" />

          <Link
            to={REGISTER_ROUTE}
            className="group relative flex items-center justify-center gap-2 px-8 py-4 text-base sm:text-lg font-bold rounded-xl bg-gradient-to-r from-champagne-400 via-champagne-300 to-champagne-400 text-plum-950 hover:from-champagne-300 hover:to-champagne-200 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-champagne-900/30 animate-pulse-glow whitespace-nowrap"
          >
            Register Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
