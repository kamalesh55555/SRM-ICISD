import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Users, Mic2, Layers, BookOpen } from "lucide-react";

const stats = [
  { icon: Mic2, value: 10, suffix: "+", label: "Expert Speakers" },
  { icon: Users, value: 500, suffix: "+", label: "Expected Participants" },
  { icon: Layers, value: 8, suffix: "", label: "Research Themes" },
  { icon: BookOpen, value: 5, suffix: "+", label: "Workshops & Sessions" },
];

const AnimatedCounter = ({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 1500;
    const steps = 40;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const StatsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />

      <div className="container-conference relative z-10" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Conference at a <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-300">Glance</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            ICISD 2026 brings together leading researchers and industry experts to advance discussions on{" "}
            <span className="text-emerald-400 font-medium">sustainable development and digital innovation</span>.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative flex flex-col items-center text-center p-8 rounded-3xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm hover:border-emerald-500/40 hover:bg-white/[0.06] transition-all duration-300 hover:-translate-y-1">
                {/* Icon */}
                <div className="mb-6 flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                  <stat.icon className="w-7 h-7" />
                </div>

                {/* Number */}
                <div className="text-3xl md:text-5xl font-bold text-white mb-3 tabular-nums">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    inView={inView}
                  />
                </div>

                {/* Decorative divider */}
                <div className="w-8 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent mb-3 group-hover:w-12 transition-all duration-300" />

                {/* Label */}
                <p className="text-slate-400 font-medium text-sm md:text-base uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
