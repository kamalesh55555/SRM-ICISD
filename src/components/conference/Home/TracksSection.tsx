import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Cpu, ShieldCheck, HeartPulse, Atom, BarChart3 } from "lucide-react";

const tracks = [
  {
    num: "01",
    title: "Artificial Intelligence and Machine Learning",
    desc: "Deep learning architectures, generative AI, foundation models, computer vision, natural language processing, and autonomous intelligent systems.",
    icon: <Brain className="w-6 h-6 text-plum-700" />,
    badgeBg: "bg-plum-100 border-plum-200",
  },
  {
    num: "02",
    title: "Internet of Things (IoT) and Edge Computing",
    desc: "Smart sensor networks, industrial IoT, low-latency edge intelligence, embedded systems, and cyber-physical digital transformation.",
    icon: <Cpu className="w-6 h-6 text-champagne-700" />,
    badgeBg: "bg-champagne-100 border-champagne-200",
  },
  {
    num: "03",
    title: "Cybersecurity and Privacy",
    desc: "Zero-trust architectures, post-quantum cryptography, threat intelligence, blockchain security, and privacy-preserving cloud computing.",
    icon: <ShieldCheck className="w-6 h-6 text-plum-700" />,
    badgeBg: "bg-plum-100 border-plum-200",
  },
  {
    num: "04",
    title: "Digital Healthcare and Biomedical Engineering",
    desc: "Medical imaging AI, wearable diagnostics, clinical decision support systems, bioinformatics, and smart telemedicine ecosystems.",
    icon: <HeartPulse className="w-6 h-6 text-champagne-700" />,
    badgeBg: "bg-champagne-100 border-champagne-200",
  },
  {
    num: "05",
    title: "Quantum Computing & Future Technologies",
    desc: "Quantum algorithms, quantum machine learning, sustainable green computing, and next-generation computational paradigms.",
    icon: <Atom className="w-6 h-6 text-plum-700" />,
    badgeBg: "bg-plum-100 border-plum-200",
  },
  {
    num: "06",
    title: "Data Science and Analytics",
    desc: "Big data engineering, predictive modeling, visual analytics, knowledge graphs, and scalable enterprise decision intelligence.",
    icon: <BarChart3 className="w-6 h-6 text-champagne-700" />,
    badgeBg: "bg-champagne-100 border-champagne-200",
  },
];

export const TracksSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-24 relative bg-white">
      <div className="container-conference relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-plum-600 font-bold mb-2">
            Technical Schematic Grid
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-plum-950 mb-4">
            6 Conference Tracks
          </h2>
          <div className="w-16 h-1 mx-auto rounded-full bg-gradient-to-r from-plum-600 to-champagne-400" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tracks.map((track, i) => (
            <motion.div
              key={track.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="group p-8 rounded-3xl bg-plum-50/50 border border-plum-200/70 shadow-card hover:shadow-card-hover hover:bg-white hover:border-plum-300 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`w-14 h-14 ${track.badgeBg} border rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform`}>
                  {track.icon}
                </div>
                <span className="font-mono text-xs font-bold tracking-widest text-plum-400 group-hover:text-champagne-600 transition-colors">
                  TRACK {track.num}
                </span>
              </div>
              <h3 className="text-xl font-bold text-plum-950 mb-3">{track.title}</h3>
              <p className="text-plum-900/70 leading-relaxed text-sm">{track.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
