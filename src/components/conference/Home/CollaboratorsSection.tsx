import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const accreditations = [
  {
    name: "NAAC A++ Grade",
    subtitle: "Accredited with A++ Grade",
    logo: "/naac.png",
  },
  {
    name: "Institution's Innovation Council",
    subtitle: "Ministry of HRD Initiative",
    logo: "/iic.png",
  },
];

const rankings = [
  { name: "NIRF", desc: "Ranked 11th University (2025)" },
  { name: "QS World University Rankings", desc: "Ranked one among 54 Indian Universities (2026)" },
  { name: "Times Higher Education (THE)", desc: "Ranked one among 91 Indian Universities (2025)" },
  { name: "Shanghai Ranking", desc: "Ranked 8-9 in Indian Universities (2025)" },
  { name: "Nature Index", desc: "Ranked one among 18 Indian Universities (2025)" },
  { name: "Green Metric", desc: "Ranked one among 3 Indian Universities (2024)" },
];

export const CollaboratorsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const cardHover = "hover:scale-[1.03] hover:-translate-y-1.5 hover:shadow-card-hover";

  return (
    <section id="college-info" className="py-20 bg-plum-50">
      <div className="container-conference" ref={ref}>
        {/* In Association With */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-plum-600 font-semibold mb-2">
            In Association With
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-plum-950 mb-6">
            International <span className="text-plum-700">Academic Partners</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <div className="bg-white border border-plum-200/80 rounded-2xl p-5 shadow-card">
              <h3 className="font-bold text-plum-900 text-base">Cardiff Metropolitan University</h3>
              <p className="text-xs text-plum-700/75 mt-1">United Kingdom</p>
            </div>
            <div className="bg-white border border-plum-200/80 rounded-2xl p-5 shadow-card">
              <h3 className="font-bold text-plum-900 text-base">King Mongkut&apos;s Institute of Technology Ladkrabang (KMITL)</h3>
              <p className="text-xs text-plum-700/75 mt-1">Thailand</p>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="hover:scale-105 transition-transform duration-300 rounded-3xl overflow-hidden shadow-card-hover border border-plum-200 bg-white p-2">
              <img
                src="/sponsor-logo.jpeg"
                alt="CCRC Creative Computing Research Centre Logo"
                className="h-32 md:h-40 object-contain rounded-2xl"
              />
            </div>
          </div>
        </motion.div>

        {/* Accreditations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-plum-600 font-semibold mb-2">
            Supported By
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-plum-950 mb-4">
            Institutional <span className="text-plum-700">Accreditations</span>
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8 mb-24">
          {accreditations.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`
                relative bg-white border border-plum-200/80 rounded-3xl
                h-48 w-72 flex flex-col items-center justify-center p-6 text-center
                shadow-card ${cardHover} transition-all duration-300
              `}
            >
              <div className="absolute inset-0 rounded-3xl bg-plum-400/5 blur-xl -z-10" />
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-[60%] max-w-[80%] object-contain mb-4"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://via.placeholder.com/150?text=" + partner.subtitle;
                }}
              />
              <h3 className="font-bold text-plum-950 text-sm">{partner.name}</h3>
            </motion.div>
          ))}
        </div>

        {/* Rankings */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-plum-950 mb-4">
            University <span className="text-plum-700">Rankings</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rankings.map((rank, index) => (
            <motion.div
              key={rank.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              className={`
                bg-white border border-plum-200/80 rounded-2xl p-6
                shadow-card ${cardHover} hover:border-plum-300 transition-all duration-300 flex flex-col justify-center items-center text-center
              `}
            >
              <h4 className="text-lg font-bold text-plum-700 mb-2">{rank.name}</h4>
              <p className="text-sm text-plum-900/70 font-medium">{rank.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
