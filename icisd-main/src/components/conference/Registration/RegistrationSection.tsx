import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Tag, Crown } from "lucide-react";

export const RegistrationSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const categories = [
    {
      title: "Author",
      subtitle: "UG / PG / Research Scholar (Indian)",
      earlyBird: "₹ 9,500",
      late: "₹ 11,000",
      popular: true,
    },
    {
      title: "Author",
      subtitle: "Foreign Participants",
      earlyBird: "$ 350",
      late: "$ 400",
      popular: false,
    },
    {
      title: "Industry Delegate",
      subtitle: "Industry Professionals",
      earlyBird: "₹ 11,000",
      late: "₹ 12,000",
      popular: false,
    },
  ];

  return (
    <section id="registration" className="py-16 md:py-20 bg-slate-50">
      <div ref={ref} className="container-conference max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Conference Registration
          </h2>

          <p className="text-slate-600 text-sm sm:text-base">
            Registration fees are applicable as per category. Early bird pricing
            is available until March 5th, 2026
          </p>
        </motion.div>

        {/* Desktop Table */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-x-auto hidden sm:block"
        >
          <table className="w-full bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xl shadow-slate-200/50">
            <thead>
              <tr className="bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-600 text-white">
                <th className="px-8 py-5 text-left text-base font-bold border-r border-emerald-500/50">
                  Registration Category
                </th>
                <th className="px-8 py-5 text-center text-base font-bold border-r border-emerald-500/50">
                  Early Bird Fee
                </th>
                <th className="px-8 py-5 text-center text-base font-bold">
                  Late Fee
                </th>
              </tr>
            </thead>

            <tbody className="text-slate-800 text-base">
              {categories.map((cat, i) => (
                <tr
                  key={i}
                  className={`
                    border-t border-slate-100
                    transition-all duration-200
                    hover:bg-emerald-50/50
                    ${i % 2 !== 0 ? "bg-slate-50/50" : ""}
                  `}
                >
                  <td className="px-8 py-6 border-r border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="font-semibold text-slate-900">{cat.title}</div>
                      {cat.popular && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold uppercase tracking-wide">
                          <Crown className="w-2.5 h-2.5" />
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-slate-500 mt-1">
                      {cat.subtitle}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center border-r border-slate-100">
                    <span className="font-bold text-lg text-emerald-700">{cat.earlyBird}</span>
                  </td>
                  <td className="px-8 py-6 text-center font-semibold text-lg text-slate-700">
                    {cat.late}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Card Layout */}
        <div className="sm:hidden space-y-4">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-md overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">{cat.title}</h4>
                  <p className="text-emerald-100 text-xs">{cat.subtitle}</p>
                </div>
                {cat.popular && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-wide backdrop-blur-sm">
                    <Crown className="w-2.5 h-2.5" />
                    Popular
                  </span>
                )}
              </div>
              {/* Pricing */}
              <div className="grid grid-cols-2 divide-x divide-slate-100">
                <div className="p-4 text-center">
                  <p className="text-[10px] uppercase tracking-wide text-slate-500 mb-1 font-medium">Early Bird</p>
                  <p className="text-xl font-bold text-emerald-700">{cat.earlyBird}</p>
                </div>
                <div className="p-4 text-center">
                  <p className="text-[10px] uppercase tracking-wide text-slate-500 mb-1 font-medium">Late Fee</p>
                  <p className="text-xl font-bold text-slate-700">{cat.late}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
