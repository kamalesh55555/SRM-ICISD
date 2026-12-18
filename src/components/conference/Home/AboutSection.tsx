import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Sparkles, CalendarDays, Lightbulb, Globe, Maximize2, X } from "lucide-react";
import { useState, useEffect } from "react";

const importantDates = [
  { label: "Paper Submission Deadline", date: "5th February 2027" },
  { label: "Notification of Acceptance", date: "5th March 2027" },
  { label: "Camera Ready Paper", date: "25th March 2027" },
  { label: "Last Date of Registration", date: "31st March 2027" },
  { label: "Conference Dates", date: "22nd & 23rd April 2027" },
];

const highlights = [
  "Keynote Addresses",
  "Research Papers",
  "Technical Sessions",
  "Expert Talks",
];

const objectives = [
  "Advance research in Artificial Intelligence, Machine Learning, and Quantum Computing.",
  "Explore scalable Internet of Things (IoT), Edge Computing, and Data Science architectures.",
  "Strengthen Cybersecurity, Privacy, and resilient digital infrastructure.",
  "Promote Digital Healthcare and Biomedical Engineering innovations.",
  "Publish peer-reviewed Conference Proceedings with ISBN & journal indexing.",
  "Foster lasting global research collaborations between academia and industry.",
];

export const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [isPosterOpen, setIsPosterOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPosterOpen(false);
      }
    };

    if (isPosterOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isPosterOpen]);

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-plum-50">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-plum-200/60 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-champagne-200/60 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="container-conference relative z-10" ref={ref}>
        {/* TOP SECTION: About & Poster */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-plum-100 text-plum-800 text-sm font-semibold mb-6 border border-plum-200">
              <Sparkles className="w-3.5 h-3.5 text-plum-600" />
              About the Conference
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-plum-950 mb-6 leading-tight">
              About ICISD 2027
            </h2>

            <p className="text-plum-900/75 leading-relaxed mb-4 text-sm sm:text-base max-w-[65ch]">
              The International Conference on Intelligent Systems and Digital Transformation (ICISD&apos;27) unites researchers, academicians, and industry practitioners to exchange pioneering ideas and emerging solutions. Hosted in hybrid mode by the Department of Computer Science &amp; Engineering, SRMIST Vadapalani Campus, the event explores advancements across AI, quantum computing, secure systems, and sustainable technologies—fostering interdisciplinary dialogue, keynote insights, and lasting global research collaborations.
            </p>

            <p className="text-plum-900/75 leading-relaxed text-sm sm:text-base max-w-[65ch]">
              All papers submitted to ICISD&apos;27 will be peer-reviewed by domain expert committees. Selected papers will be published in the Conference Proceedings with ISBN, and extended versions will be considered for indexing in leading journals.
            </p>
          </motion.div>

          {/* RIGHT POSTER: Click to view full-scale page size */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="flex justify-center lg:justify-end"
          >
            <button
              type="button"
              onClick={() => setIsPosterOpen(true)}
              aria-label="Open full-scale conference poster"
              className="relative w-full max-w-lg xl:max-w-xl aspect-[2000/1414] rounded-2xl border-2 border-plum-300/60 bg-plum-950 shadow-2xl shadow-plum-950/20 overflow-hidden cursor-pointer group text-left"
            >
              <img
                src="/main_poster.jpg"
                alt="ICISD 2027 Conference Poster"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 text-[11px] px-3 py-1.5 bg-plum-950/85 text-champagne-100 rounded-full z-20 backdrop-blur-sm border border-champagne-300/30 font-semibold group-hover:bg-plum-900 transition-colors">
                <Maximize2 className="w-3 h-3 text-champagne-300" />
                Click to view full size
              </span>
            </button>
          </motion.div>
        </div>

        {/* MIDDLE SECTION: Important Dates & Highlights / Association */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-3xl shadow-card border border-plum-200/70 hover:border-plum-300 transition-colors"
          >
            <div className="w-12 h-12 bg-plum-100 rounded-2xl flex items-center justify-center mb-6 text-plum-700 border border-plum-200/70">
              <CalendarDays className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-plum-950 mb-5">Important Dates</h3>
            <ul className="space-y-3">
              {importantDates.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-4 border-b border-plum-100 pb-2.5 last:border-none last:pb-0 text-sm"
                >
                  <span className="text-plum-900/75 font-medium">{item.label}</span>
                  <span className="font-semibold text-plum-800 whitespace-nowrap tabular-nums">
                    {item.date}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white p-8 rounded-3xl shadow-card border border-plum-200/70 hover:border-champagne-300 transition-colors"
          >
            <div className="w-12 h-12 bg-champagne-100 rounded-2xl flex items-center justify-center mb-6 text-champagne-700 border border-champagne-200">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-plum-950 mb-4">Conference Highlights</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="px-3.5 py-2.5 rounded-xl bg-plum-50 border border-plum-200/70 text-plum-900 font-semibold text-xs sm:text-sm"
                >
                  {item}
                </div>
              ))}
            </div>
            <p className="text-xs uppercase tracking-wider text-plum-600 font-bold mb-1">
              In Association With
            </p>
            <p className="text-plum-900/80 text-sm leading-relaxed font-medium">
              Cardiff Metropolitan University &amp; King Mongkut&apos;s Institute of Technology Ladkrabang (KMITL)
            </p>
          </motion.div>
        </div>

        {/* BOTTOM SECTION: Objectives */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white p-8 rounded-3xl shadow-card border border-plum-200/70"
          >
            <h3 className="text-2xl font-bold text-plum-950 mb-6 flex items-center gap-3">
              <Lightbulb className="w-6 h-6 text-champagne-600" />
              Conference Objectives
            </h3>
            <ul className="space-y-4 grid sm:grid-cols-2 gap-x-8 gap-y-2">
              {objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-plum-600 mt-2 shrink-0" />
                  <span className="text-plum-900/80 leading-relaxed">{obj}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Full-Scale Page-Sized Poster Modal */}
      <AnimatePresence>
        {isPosterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsPosterOpen(false)}
            className="fixed inset-0 z-[100] bg-plum-950/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="ICISD 2027 Full Size Poster"
          >
            <button
              type="button"
              onClick={() => setIsPosterOpen(false)}
              aria-label="Close full-scale poster"
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[110] p-2.5 rounded-full bg-plum-900/90 text-champagne-100 border border-champagne-300/30 hover:bg-plum-800 hover:scale-105 transition-all shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.img
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              src="/main_poster.jpg"
              alt="ICISD 2027 Conference Poster Full View"
              onClick={(e) => e.stopPropagation()}
              className="max-w-[96vw] max-h-[92vh] w-auto h-auto object-contain rounded-xl shadow-2xl border border-champagne-300/20"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
